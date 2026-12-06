/*
 * MATRIX R11 private Google work-window / busy bridge normalizer.
 * Produces R10's existing staff_day rows from LIVE Google calendar snapshots,
 * and merges private recovery room Busy times. No public data or HTTP access.
 * Fails closed when any roster, day, policy, date or room is not covered.
 */
const DAY=86400000;
const ZONE='America/Chicago';
const ID=/^[A-Za-z0-9_-]{1,128}$/;
const DATE=/^\d{4}-\d{2}-\d{2}$/;
function stamp(x){
  if(typeof x!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/.test(x))throw Error('invalid timestamp');
  const t=Date.parse(x);if(!Number.isFinite(t))throw Error('invalid timestamp');return t;
}
function localDate(ms){
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{
    timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(new Date(ms)).map(p=>[p.type,p.value]));
  return parts.year+'-'+parts.month+'-'+parts.day;
}
function ranges(data,label){
 if(!Array.isArray(data)||data.length>1000)throw Error(label+' source incomplete');
 return data.map(r=>{
   if(!r||typeof r!=='object')throw Error(label+' interval missing');
   const a=stamp(r.startAt),b=stamp(r.endAt);
   if(!(b>a)||b-a>90*DAY)throw Error(label+' interval invalid');
   return {startAt:new Date(a).toISOString(),endAt:new Date(b).toISOString()};
 });
}
function touchesDate(interval,date){
 return localDate(stamp(interval.startAt))===date||
        localDate(stamp(interval.endAt)-1)===date||
        (localDate(stamp(interval.startAt))<date&&localDate(stamp(interval.endAt)-1)>date);
}
function parseExisting(json,label){
 let arr;try{arr=JSON.parse(json)}catch{throw Error(label+' malformed')}
 return ranges(arr,label);
}
function exactRows(rows,kind){
 return rows.filter(r=>r&&r.kind===kind&&r.enabled===true);
}
export function mergeLiveGoogleCoverage({rows,roster,bridge,nowMs=Date.now()}){
 if(!Array.isArray(rows)||rows.length>10000||
    !Array.isArray(roster)||!roster.length||roster.length>25||
    roster.some(id=>typeof id!=='string'||!ID.test(id))||
    new Set(roster).size!==roster.length)throw Error('private roster unavailable');
 if(!bridge||bridge.status!=='ok'||bridge.timezone!==ZONE||
    !Array.isArray(bridge.providers)||!Array.isArray(bridge.resources))throw Error('Google source unavailable');
 const checked=stamp(bridge.generatedAt),rangeStart=stamp(bridge.rangeStartAt),
       rangeEnd=stamp(bridge.rangeEndAt);
 if(checked>nowMs+30000||checked<nowMs-30000||
    rangeStart>nowMs-60000||rangeEnd<nowMs+DAY+60000)throw Error('Google source stale or incomplete');
 const providers=new Map(),resources=new Map();
 for(const p of bridge.providers){
   if(!p||!ID.test(p.providerKey||'')||providers.has(p.providerKey))throw Error('duplicate Google provider');
   providers.set(p.providerKey,p);
 }
 if(providers.size!==roster.length||roster.some(key=>!providers.has(key)))throw Error('Google roster coverage incomplete');
 for(const resource of bridge.resources){
   if(!resource||typeof resource.name!=='string'||resources.has(resource.name))throw Error('duplicate resource');
   resources.set(resource.name,{
     busy:ranges(resource.busy,'resource busy'),
     work:ranges(resource.work,'resource work'),
     closedDates:resource.closedDates
   });
 }
 if(!resources.has('recoveryRoom')||!resources.has('redLightPanel'))throw Error('recovery calendars incomplete');
 const policies=new Map();
 for(const p of exactRows(rows,'staff_policy')){
   if(!ID.test(p.providerKey||'')||policies.has(p.providerKey))throw Error('bad Google source policy');
   policies.set(p.providerKey,p);
 }
 if(policies.size!==roster.length)throw Error('staff policy coverage incomplete');
 const days=[...new Set([localDate(nowMs),localDate(nowMs+DAY)])];
 const staffDays=[];
 for(const providerKey of roster){
   const p=providers.get(providerKey),policy=policies.get(providerKey);
   if(!policy||policy.ownerApproved!==true||policy.googleCanonicalConfirmed!==true||
      policy.squareLegacyReconciled!==true||policy.recurringCoverageVerified!==true)throw Error('staff schedule policy incomplete');
   const work=ranges(p.work,'work window'),busy=ranges(p.busy,'personal busy');
   const closed=p.closedDates;
   if(!Array.isArray(closed)||closed.length>30||
      closed.some(d=>typeof d!=='string'||!DATE.test(d)))throw Error('closed calendar dates invalid');
   for(const localDateValue of days){
     const selected=work.filter(x=>touchesDate(x,localDateValue));
     const closedExplicit=closed.includes(localDateValue);
     if(!selected.length&&!closedExplicit)throw Error('staff working-day coverage missing');
     if(selected.length&&closedExplicit)throw Error('staff day closed and working simultaneously');
     const blockers=busy.filter(x=>touchesDate(x,localDateValue));
     staffDays.push({
       kind:'staff_day',enabled:true,providerKey,localDate:localDateValue,
       covered:true,personalBlockCoverageVerified:true,recurringCoverageVerified:true,
       lastReconciledAt:bridge.generatedAt,workIntervalsJson:JSON.stringify(selected),
       blockIntervalsJson:JSON.stringify(blockers)
     });
   }
 }
 const recoveryRows=exactRows(rows,'recovery_control');
 if(recoveryRows.length!==1)throw Error('recovery policy missing');
 const rec=recoveryRows[0];
 if(rec.roomOccupancyCovered!==true||rec.ownerHandoffCovered!==true)throw Error('recovery policy incomplete');
 const room=resources.get('recoveryRoom'),panel=resources.get('redLightPanel');
 if(!Array.isArray(room.closedDates)||room.closedDates.length>30||
    room.closedDates.some(d=>typeof d!=='string'||!DATE.test(d)))throw Error('recovery closures incomplete');
 for(const date of days){
   const workOnDay=room.work.filter(x=>touchesDate(x,date));
   const closedExplicit=room.closedDates.includes(date);
   if((!workOnDay.length&&!closedExplicit)||(workOnDay.length&&closedExplicit)){
     throw Error('recovery operating window not verified');
   }
 }
 const mergedRec={...rec,
   wellnessOpenIntervalsJson:JSON.stringify(room.work),
   sharedBusyJson:JSON.stringify([
     ...parseExisting(rec.sharedBusyJson,'private room blocks'),...room.busy,...panel.busy
   ])
 };
 const rest=rows.filter(x=>x.kind!=='staff_day'&&x.kind!=='staff_policy'&&x.kind!=='recovery_control');
 return [...rest,...staffDays,mergedRec];
}
