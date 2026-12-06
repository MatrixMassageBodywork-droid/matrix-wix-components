/*
 * R15 owner-maintained Google Sheet -> request-only schedule.
 * Square ordinary appointments remain the hard occupancy source.
 * Unknown staff/day hours suppress only that staff/day. Optional personal Busy
 * calendars and manual blocks are best effort; no automatic bookings are made.
 */
const ZONE='America/Chicago',DAY=86400000;
const K=/^[A-Za-z0-9_-]{1,128}$/;
const REGULAR=new Set(['massage','facials','head-spa','lashes']);
const ROOM_VARS=Object.freeze(['W5EIMCHNBZZW7SL3ELWTGIJB',
 'VC4XTO2AGWL55ZLVWQ7TBDOT','7C3LQKGBYVHE5VX45PPS6JZM',
 'OHOCF2WSJZOAZB4UXBRCJTBO']);
const OWNER_MASSAGES=Object.freeze(['NFKTO32K5ES3DEYF6T4JBJPK',
 'L6MM7BDH27CPUCUE7ZHUNCL7','DCLTEVH6QD4MRKGMXXKPWTW6',
 'SZKW5YREU44PNR7IJUEC5ZEB']);
function dateKey(ms){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{
  timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'
 }).formatToParts(new Date(ms)).map(x=>[x.type,x.value]));
 return p.year+'-'+p.month+'-'+p.day;
}
function localInstant(date,time){
 if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||
    typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('local time malformed');
 const [y,m,d]=date.split('-').map(Number),[hour,minute]=time.split(':').map(Number);
 const baseline=Date.UTC(y,m-1,d,hour,minute);
 if(new Date(Date.UTC(y,m-1,d)).toISOString().slice(0,10)!==date)throw Error('local date invalid');
 const format=t=>{
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{
   timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit',
   hour:'2-digit',minute:'2-digit',hourCycle:'h23'
  }).formatToParts(new Date(t)).map(x=>[x.type,x.value]));
  return p.year+'-'+p.month+'-'+p.day+' '+p.hour+':'+p.minute;
 };
 const matches=[baseline+5*3600000,baseline+6*3600000].filter(t=>format(t)===date+' '+time);
 if(matches.length!==1)throw Error('DST ambiguous or nonexistent local time');
 return matches[0];
}
function intervals(item){
 if(item.status==='CLOSED')return [];
 if(item.status!=='WORKING')throw Error('hours unset');
 const pairs=[[item.start1,item.end1],[item.start2,item.end2]];
 const out=[];
 for(const [start,end] of pairs){
  if(!start&&!end)continue;
  if(!start||!end)throw Error('incomplete interval');
  const a=localInstant(item.localDate,start),b=localInstant(item.localDate,end);
  if(b<=a||b-a>16*3600000)throw Error('working interval invalid');
  out.push({startAt:new Date(a).toISOString(),endAt:new Date(b).toISOString()});
 }
 if(out.length===0||out.some((x,i)=>i>0&&Date.parse(x.startAt)<Date.parse(out[i-1].endAt)))
   throw Error('working hours missing or overlapping');
 return out;
}
function optionalBlocks(snapshot,nowMs){
 const blockers=new Map(),roster=new Set();
 const add=(key,value)=>{
  if(!blockers.has(key))blockers.set(key,[]);
  blockers.get(key).push(value);
 };
 if(Array.isArray(snapshot.manualBlocks))for(const b of snapshot.manualBlocks){
  try{
   if(!K.test(b.providerKey||''))continue;
   const a=localInstant(b.localDate,b.startTime),z=localInstant(b.localDate,b.endTime);
   if(z>a&&z-a<=12*3600000)add(b.providerKey,{startAt:new Date(a).toISOString(),endAt:new Date(z).toISOString()});
  }catch{/* an optional manual block may be skipped, not a whole feed */}
 }
 if(Array.isArray(snapshot.personalCalendarBusy))for(const p of snapshot.personalCalendarBusy){
  if(!K.test(p?.providerKey||'')||!Array.isArray(p.busy))continue;
  for(const b of p.busy)try{
   const a=Date.parse(b.startAt),z=Date.parse(b.endAt);
   if(Number.isFinite(a)&&Number.isFinite(z)&&z>a&&z-a<=36*3600000)
    add(p.providerKey,{startAt:new Date(a).toISOString(),endAt:new Date(z).toISOString()});
  }catch{/* optional calendar read failure */}
 }
 return blockers;
}
function completeSource(snapshot,nowMs){
 if(!snapshot||snapshot.status!=='ok'||snapshot.timezone!==ZONE||
    !Array.isArray(snapshot.staffDays)||!Array.isArray(snapshot.recoveryDays)||
    !Array.isArray(snapshot.manualBlocks))throw Error('sheet source missing');
 const t=Date.parse(snapshot.generatedAt);
 if(!Number.isFinite(t)||t>nowMs+30000||nowMs-t>90000)throw Error('stale sheet source');
 return true;
}
export function fromWeeklySheet({snapshot,roster,services,nowMs=Date.now()}){
 completeSource(snapshot,nowMs);
 if(!Array.isArray(roster)||!roster.length||!Array.isArray(services))throw Error('Square roster or service map missing');
 const dateSet=new Set([dateKey(nowMs),dateKey(nowMs+DAY)]),rosterSet=new Set(roster);
 const blocks=optionalBlocks(snapshot,nowMs);
 const byProvider=new Map();
 for(const row of snapshot.staffDays){
  if(!row||!rosterSet.has(row.providerKey)||!dateSet.has(row.localDate)||!['WORKING','CLOSED','UNSET'].includes(row.status))continue;
  if(!byProvider.has(row.providerKey))byProvider.set(row.providerKey,new Map());
  const days=byProvider.get(row.providerKey);
  if(days.has(row.localDate))throw Error('duplicate staff day');
  if(row.status==='UNSET')continue;
  try{
   days.set(row.localDate,{
    covered:true,recurringCoverageVerified:true,personalBlockCoverageVerified:true,
    workIntervals:row.status==='CLOSED'?[]:intervals(row),
    blockIntervals:blocks.get(row.providerKey)||[]
   });
  }catch{/* this provider/date is not offered, everyone else continues */}
 }
 const providers=[];
 for(const id of roster){
  const actual=byProvider.get(id);
  if(!actual||actual.size===0)continue;
  providers.push({providerKey:id,days:Object.fromEntries(actual)});
 }
 const active=providers.map(x=>x.providerKey),activeSet=new Set(active);
 const publicServices=[];
 for(const service of services){
  if(!service||!REGULAR.has(service.family)||!Array.isArray(service.eligibleProviderKeys))continue;
  const eligible=service.eligibleProviderKeys.filter(id=>activeSet.has(id));
  if(!eligible.length)continue;
  if(!Number.isInteger(service.durationMinutes)||service.durationMinutes<1||
     !Number.isInteger(service.beforeBufferMinutes)||service.beforeBufferMinutes<0||
     !Number.isInteger(service.afterBufferMinutes)||service.afterBufferMinutes<0)continue;
  if(service.startsBefore&&nowMs>=Date.parse(service.startsBefore))continue;
  publicServices.push({...service,eligibleProviderKeys:eligible});
 }
 if(!providers.length||!publicServices.length)throw Error('no verified staff working hours with eligible services');
 const roomHours=[];
 for(const row of snapshot.recoveryDays){
  if(!row||!dateSet.has(row.localDate)||row.status!=='WORKING')continue;
  try{roomHours.push(...intervals(row));}catch{/*unknown room hours exclude recovery offers only*/}
 }
 const roomBusy=blocks.get('recoveryRoom')||[];
 const cfg=snapshot.recoveryTurnover||{};
 const sauna=Number(cfg.sauna),redLight=Number(cfg.redLight);
 let recovery=null;
 if(roomHours.length&&Number.isInteger(sauna)&&Number.isInteger(redLight)&&
    sauna>=0&&redLight>=0&&sauna<=120&&redLight<=120&&activeSet.has('TM9QAb_o_MEVYMVP')){
   recovery={
    ownerProviderKey:'TM9QAb_o_MEVYMVP',
    ownerMassageVariationIds:[...OWNER_MASSAGES],
    roomVariationIds:[...ROOM_VARS],
    wellnessOpenIntervals:roomHours,
    knownOccupied:{shared:roomBusy,sauna:[],'red-light':[]},
    options:{sauna:{turnoverMinutes:sauna},'red-light':{turnoverMinutes:redLight}}
   };
 }
 return {timezone:ZONE,activePractitioners:active,providers,
  services:publicServices,recovery,personalBlocksBestEffort:true};
}
