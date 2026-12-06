/*
 * Private last-minute schedule control decoder.
 * Input is owner-verified Wix CMS data, not the Square Dashboard API.
 * Square-only personal events DO NOT synchronize here. Strict mode must
 * not mark coverage complete unless an independent supported source exists.
 */
const ZONE='America/Chicago', ID=/^[A-Za-z0-9_-]{1,128}$/;
function arrayJson(value,label){
 if(typeof value!=='string'||value.length>200000)throw Error(label+' missing');
 let arr;try{arr=JSON.parse(value)}catch{throw Error(label+' malformed')}
 if(!Array.isArray(arr)||arr.length>1000)throw Error(label+' invalid');
 return arr;
}
export function decodePrivateSchedule({rows,roster,nowMs=Date.now()}){
 if(!Array.isArray(rows)||rows.length>10000||!Array.isArray(roster)||!roster.length)throw Error('private source missing');
 const rosterSet=new Set(roster);
 if(rosterSet.size!==roster.length||roster.some(k=>!ID.test(k)))throw Error('private roster invalid');
 const dayRows=rows.filter(x=>x.kind==='staff_day'&&x.enabled===true),serviceRows=rows.filter(x=>x.kind==='service'&&x.enabled===true);
 const owners=new Map(roster.map(k=>[k,{providerKey:k,days:{}}]));
 const wanted=[nowMs,nowMs+86400000].map(t=>{
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(t)).map(v=>[v.type,v.value]));
  return p.year+'-'+p.month+'-'+p.day;
 });
 for(const row of dayRows){
  if(!rosterSet.has(row.providerKey))continue;
  if(!wanted.includes(row.localDate))continue;
  const record=owners.get(row.providerKey);
  if(Object.prototype.hasOwnProperty.call(record.days,row.localDate))throw Error('duplicate provider date');
  if(row.covered!==true||row.personalBlockCoverageVerified!==true||row.recurringCoverageVerified!==true)throw Error('incomplete provider date');
  if(typeof row.lastReconciledAt!=='string'||!Number.isFinite(Date.parse(row.lastReconciledAt)))throw Error('missing reconciliation');
  if(Date.parse(row.lastReconciledAt)>nowMs+300000)throw Error('future reconciliation');
  record.days[row.localDate]={
   covered:true,
   personalBlockCoverageVerified:true,
   recurringCoverageVerified:true,
   workIntervals:arrayJson(row.workIntervalsJson,'work intervals'),
   blockIntervals:arrayJson(row.blockIntervalsJson,'blocks')
  };
 }
 for(const p of owners.values())for(const date of wanted)if(!p.days[date])throw Error('provider date not covered');
 const services=[];const seen=new Set();
 for(const row of serviceRows){
  if(!row.serviceKey||seen.has(row.serviceKey))throw Error('duplicated service');
  seen.add(row.serviceKey);
  const qualified=arrayJson(row.eligibleProviderKeysJson,'service eligibility');
  if(!qualified.length||qualified.some(k=>!rosterSet.has(k)))throw Error('service eligibility not verified');
  services.push({serviceKey:row.serviceKey,serviceName:row.serviceName,family:row.family,
   durationMinutes:row.durationMinutes,beforeBufferMinutes:row.beforeBufferMinutes,
   afterBufferMinutes:row.afterBufferMinutes,eligibleProviderKeys:qualified});
 }
 if(!services.length)throw Error('no confirmed service map');
 const recoveryRows=rows.filter(x=>x.kind==='recovery_control'&&x.enabled===true);
 if(recoveryRows.length!==1)throw Error('recovery control missing');
 const rec=recoveryRows[0];
 if(rec.covered!==true||rec.roomOccupancyCovered!==true||
   rec.ownerHandoffCovered!==true||rec.roomBookingCoverageVerified!==true||
   !rosterSet.has(rec.ownerProviderKey))throw Error('recovery coverage incomplete');
 if(!Number.isSafeInteger(rec.saunaTurnoverMinutes)||rec.saunaTurnoverMinutes<0||rec.saunaTurnoverMinutes>120||
    !Number.isSafeInteger(rec.redLightTurnoverMinutes)||rec.redLightTurnoverMinutes<0||rec.redLightTurnoverMinutes>120)throw Error('recovery turnover unknown');
 const recovery={
   ownerProviderKey:rec.ownerProviderKey,
   ownerMassageVariationIds:arrayJson(rec.ownerMassageVariationIdsJson,'owner massage variations'),
   roomVariationIds:arrayJson(rec.roomVariationIdsJson,'recovery room service variations'),
   wellnessOpenIntervals:arrayJson(rec.wellnessOpenIntervalsJson,'wellness hours'),
   knownOccupied:{
     shared:arrayJson(rec.sharedBusyJson,'shared room conflicts'),
     sauna:arrayJson(rec.saunaBusyJson,'sauna conflicts'),
     'red-light':arrayJson(rec.redLightBusyJson,'red light conflicts')
   },
   options:{
     sauna:{turnoverMinutes:rec.saunaTurnoverMinutes},
     'red-light':{turnoverMinutes:rec.redLightTurnoverMinutes}
   }
 };
 if(!recovery.ownerMassageVariationIds.length||recovery.ownerMassageVariationIds.some(k=>!ID.test(k)))throw Error('massage variation coverage unknown');
 if(!recovery.roomVariationIds.length||recovery.roomVariationIds.some(k=>!ID.test(k)))throw Error('Square room service map incomplete');
 return {timezone:ZONE,activePractitioners:roster,
    providers:[...owners.values()],services,recovery};
}
