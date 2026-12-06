/*
 * MATRIX R14 request-only schedule: Square confirmed bookings + verified
 * private working hours. Personal blocks from Google are OPTIONAL.
 * No provider/day without verified hours can be offered; unknown personal
 * blocks are tolerated only because no appointment is booked automatically.
 */
const ZONE='America/Chicago',DAY=86400000;
const ID=/^[A-Za-z0-9_-]{1,128}$/;
const DATE=/^\d{4}-\d{2}-\d{2}$/;
const SERVICE_FAMILIES=new Set(['massage','facials','head-spa','lashes']);
function stamp(s){
 if(typeof s!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/.test(s))throw Error('invalid time');
 const n=Date.parse(s);if(!Number.isFinite(n))throw Error('invalid time');return n;
}
function localDay(t){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:ZONE,
  year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(t)).map(x=>[x.type,x.value]));
 return p.year+'-'+p.month+'-'+p.day;
}
function parseIntervals(json,name,allowAbsent=false){
 if((json==null||json==='')&&allowAbsent)return [];
 if(typeof json!=='string'||json.length>100000)throw Error(name+' missing');
 let items;try{items=JSON.parse(json);}catch{throw Error(name+' malformed');}
 if(!Array.isArray(items)||items.length>300)throw Error(name+' invalid');
 return items.map(i=>{
  if(!i||typeof i!=='object')throw Error(name+' entry missing');
  const start=stamp(i.startAt),end=stamp(i.endAt);
  if(end<=start||end-start>36*3600000)throw Error(name+' invalid interval');
  return {startAt:new Date(start).toISOString(),endAt:new Date(end).toISOString()};
 });
}
function parseIds(json,name){
 let arr;try{arr=JSON.parse(json);}catch{throw Error(name+' malformed');}
 if(!Array.isArray(arr)||arr.length<1||arr.length>150||
    arr.some(k=>typeof k!=='string'||!ID.test(k)))throw Error(name+' invalid');
 return [...new Set(arr)];
}
function usableGoogle(google,roster,nowMs){
 if(!google||google.status!=='ok'||google.timezone!==ZONE||
    !Array.isArray(google.providers))return new Map();
 const t=Date.parse(google.generatedAt);
 if(!Number.isFinite(t)||t>nowMs+30000||t<nowMs-90000)return new Map();
 const valid=new Map(),rosterSet=new Set(roster);
 for(const p of google.providers){
  if(!p||!rosterSet.has(p.providerKey)||valid.has(p.providerKey))return new Map();
  try{
   const intervals=parseIntervals(JSON.stringify(p.busy),'Google personal blocks');
   valid.set(p.providerKey,intervals);
  }catch{return new Map();}
 }
 return valid;
}
export function decodeRequestOnlySchedule({rows,roster,nowMs=Date.now(),google=null}){
 if(!Number.isFinite(nowMs)||!Array.isArray(rows)||rows.length>10000||
    !Array.isArray(roster)||roster.length===0||roster.length>100||
    roster.some(k=>typeof k!=='string'||!ID.test(k))||
    new Set(roster).size!==roster.length)throw Error('private source unavailable');
 const allowed=new Set(roster);
 const days=[...new Set([localDay(nowMs),localDay(nowMs+DAY)])];
 const googleBlocks=usableGoogle(google,roster,nowMs);
 const dayRows=new Map();
 for(const r of rows.filter(x=>x&&x.kind==='staff_day'&&x.enabled===true)){
  if(!allowed.has(r.providerKey)||!days.includes(r.localDate))continue;
  const key=r.providerKey+'|'+r.localDate;
  if(dayRows.has(key))throw Error('duplicate dated hours');
  dayRows.set(key,r);
 }
 const providers=[],verifiedIds=[];
 for(const key of roster){
  const dayMap={};let complete=true;
  for(const date of days){
   const row=dayRows.get(key+'|'+date);
   if(!row||row.covered!==true||row.hoursVerified!==true||
      row.ownerApproved!==true||row.localDate!==date||!DATE.test(date)||
      !Number.isFinite(Date.parse(row.lastHoursReviewedAt))) {
     complete=false;break;
   }
   try{
    const work=parseIntervals(row.workIntervalsJson,'verified working hours');
    const approvedBlocks=parseIntervals(row.blockIntervalsJson,'known private blocks',true);
    dayMap[date]={
     covered:true,recurringCoverageVerified:true,personalBlockCoverageVerified:true,
     workIntervals:work,
     blockIntervals:[...approvedBlocks,...(googleBlocks.get(key)||[])]
    };
   }catch{complete=false;break;}
  }
  if(complete){verifiedIds.push(key);providers.push({providerKey:key,days:dayMap});}
 }
 if(verifiedIds.length===0)throw Error('no staff with verified effective working hours');
 const activeSet=new Set(verifiedIds),services=[];
 const serviceKeys=new Set();
 for(const r of rows.filter(x=>x&&x.kind==='service'&&x.enabled===true)){
  if(serviceKeys.has(r.serviceKey))throw Error('duplicate enabled service');
  serviceKeys.add(r.serviceKey);
  if(!SERVICE_FAMILIES.has(r.family))continue;
  const ids=parseIds(r.eligibleProviderKeysJson,'service assignment').filter(k=>activeSet.has(k));
  if(!ids.length)continue;
  if(typeof r.serviceKey!=='string'||typeof r.serviceName!=='string'||
     !Number.isInteger(r.durationMinutes)||r.durationMinutes<1||
     !Number.isInteger(r.beforeBufferMinutes)||r.beforeBufferMinutes<0||
     !Number.isInteger(r.afterBufferMinutes)||r.afterBufferMinutes<0)throw Error('service mapping invalid');
  services.push({serviceKey:r.serviceKey,serviceName:r.serviceName,family:r.family,
   durationMinutes:r.durationMinutes,beforeBufferMinutes:r.beforeBufferMinutes,
   afterBufferMinutes:r.afterBufferMinutes,eligibleProviderKeys:ids});
 }
 if(!services.length)throw Error('no matched eligible services');
 // Recovery is a separate best-effort family: unknown room state must not
 // disable otherwise valid massage/facial/head spa/lash suggestions.
 let recovery=null;
 const rec=rows.filter(x=>x&&x.kind==='recovery_control'&&x.enabled===true);
 if(rec.length===1){
  const row=rec[0];
  try{
   if(row.covered!==true||row.roomOccupancyCovered!==true||
      row.ownerHandoffCovered!==true||row.roomBookingCoverageVerified!==true||
      !activeSet.has(row.ownerProviderKey)||!Number.isInteger(row.saunaTurnoverMinutes)||
      !Number.isInteger(row.redLightTurnoverMinutes)||
      row.saunaTurnoverMinutes<0||row.redLightTurnoverMinutes<0||
      row.saunaTurnoverMinutes>120||row.redLightTurnoverMinutes>120)throw Error('room unknown');
   recovery={
    ownerProviderKey:row.ownerProviderKey,
    ownerMassageVariationIds:parseIds(row.ownerMassageVariationIdsJson,'owner massage variations'),
    roomVariationIds:parseIds(row.roomVariationIdsJson,'room-consuming Square variations'),
    wellnessOpenIntervals:parseIntervals(row.wellnessOpenIntervalsJson,'room working hours'),
    knownOccupied:{
      shared:parseIntervals(row.sharedBusyJson,'shared room blocks'),
      sauna:parseIntervals(row.saunaBusyJson,'sauna blocks'),
      'red-light':parseIntervals(row.redLightBusyJson,'red light blocks')
    },
    options:{
     sauna:{turnoverMinutes:row.saunaTurnoverMinutes},
     'red-light':{turnoverMinutes:row.redLightTurnoverMinutes}
    }
   };
  }catch{recovery=null;}
 }
 return {timezone:ZONE,activePractitioners:verifiedIds,providers,services,recovery,
         googleBlocksUsed:googleBlocks.size>0};
}
