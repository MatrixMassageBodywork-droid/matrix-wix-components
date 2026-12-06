/*
 * MATRIX private regular-service candidate generator.
 * INPUTS MUST COME FROM AUTHORITATIVE SOURCES AND FULL PROVIDER-DATE
 * COVERAGE. Square ordinary bookings alone DO NOT meet that condition.
 * This module never talks to Square, changes bookings, or publishes data.
 */
const MS=60000, DAY=86400000, ZONE='America/Chicago';
const REGULAR=new Set(['massage','facials','head-spa','lashes']);
function stamp(s){
 if(typeof s!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/.test(s))throw Error('timestamp');
 const n=Date.parse(s);if(!Number.isFinite(n))throw Error('timestamp');return n;
}
function day(ms){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms)).map(x=>[x.type,x.value]));
 return p.year+'-'+p.month+'-'+p.day;
}
function interval(i){
 if(!i||typeof i!=='object')throw Error('interval missing');
 const a=stamp(i.startAt),b=stamp(i.endAt);
 if(b<=a||b-a>36*60*MS)throw Error('interval invalid');
 return [a,b];
}
function minutes(m,max=240){if(!Number.isSafeInteger(m)||m<0||m>max)throw Error('minute field');return m;}
function overlaps(a,b,x,y){return a<y&&b>x}
export function generateRegularCandidates({nowMs=Date.now(),schedule,busy}){
 if(!Number.isFinite(nowMs)||!schedule||schedule.timezone!==ZONE||
   !Array.isArray(schedule.activePractitioners)||!schedule.activePractitioners.length||
   !Array.isArray(schedule.providers)||!Array.isArray(schedule.services)||
   !Array.isArray(busy)||busy.length>20000)throw Error('missing complete calendar');
 const roster=new Set(schedule.activePractitioners);
 if(roster.size!==schedule.activePractitioners.length)throw Error('duplicated roster');
 const profileMap=new Map();
 for(const p of schedule.providers){
  if(!p||!roster.has(p.providerKey)||profileMap.has(p.providerKey)||
    !p.days||typeof p.days!=='object')throw Error('provider schedule missing');
  profileMap.set(p.providerKey,p);
 }
 if(profileMap.size!==roster.size)throw Error('provider coverage missing');
 const dayKeys=new Set([day(nowMs),day(nowMs+DAY)]);
 const services=schedule.services.map(s=>{
  if(!s||!REGULAR.has(s.family)||typeof s.serviceKey!=='string'||
    typeof s.serviceName!=='string'||!Array.isArray(s.eligibleProviderKeys)||
    !s.eligibleProviderKeys.every(p=>roster.has(p)))throw Error('service coverage');
  return {...s,durationMinutes:minutes(s.durationMinutes,480),
    beforeBufferMinutes:minutes(s.beforeBufferMinutes),afterBufferMinutes:minutes(s.afterBufferMinutes)};
 });
 const occupied=new Map([...roster].map(k=>[k,[]]));
 for(const b of busy){
  if(!b||typeof b.providerKey!=='string'||!roster.has(b.providerKey))continue;
  if(b.kind!=='booking')throw Error('unverified ordinary booking');
  occupied.get(b.providerKey).push(interval(b));
 }
 const candidates=[];const seen=new Set();
 for(const key of roster){
  const provider=profileMap.get(key),booked=occupied.get(key);
  for(const date of dayKeys){
   const detail=provider.days[date];
   // 'covered' is a private owner-verified complete date status; it is NEVER
   // inferred from an empty Square bookings response.
   // In request-only mode an UNSET provider/day suppresses THAT day,
   // not the other practitioners or already verified days.
   if(!detail||detail.covered!==true||
     !Array.isArray(detail.workIntervals)||!Array.isArray(detail.blockIntervals)||
     detail.recurringCoverageVerified!==true||
     detail.personalBlockCoverageVerified!==true)continue;
   const hours=detail.workIntervals.map(interval),blocks=detail.blockIntervals.map(interval);
   for(let k=0;k<hours.length;k++)for(let j=k+1;j<hours.length;j++)
    if(overlaps(...hours[k],...hours[j]))throw Error('overlapping work intervals');
   const dayBooked=booked.filter(([a,b])=>day(a)===date||day(b-1)===date);
   const starts=[];
   if(dayBooked.length){
    for(const [a,b] of dayBooked)starts.push({kind:'end',ms:b},{kind:'start',ms:a});
   }else{
    for(const [a,b] of hours)for(let cursor=a;cursor<b;cursor+=60*MS){
      if(day(cursor)===date)starts.push({kind:'hour',ms:cursor});
      if(starts.length>2000)throw Error('excessive candidates');
    }
   }
   for(const service of services){
    if(!service.eligibleProviderKeys.includes(key))continue;
    const before=service.beforeBufferMinutes*MS,dur=service.durationMinutes*MS,
      after=service.afterBufferMinutes*MS;
    for(const anchor of starts){
      const start=anchor.kind==='start'?anchor.ms-dur-after:anchor.ms+before;
      if(start<=nowMs||start>nowMs+DAY||day(start)!==date)continue;
      const windowStart=start-before,windowEnd=start+dur+after;
      if(!hours.some(([a,b])=>windowStart>=a&&windowEnd<=b))continue;
      if(booked.some(([a,b])=>overlaps(windowStart,windowEnd,a,b)))continue;
      if(blocks.some(([a,b])=>overlaps(windowStart,windowEnd,a,b)))continue;
      const id=key+'|'+service.serviceKey+'|'+start;
      if(seen.has(id))continue;
      seen.add(id);
      candidates.push({providerKey:key,serviceKey:service.serviceKey,
        serviceName:service.serviceName,family:service.family,
        durationMinutes:service.durationMinutes,startAt:new Date(start).toISOString(),
        requestDeadlineAt:new Date(start).toISOString()});
      if(candidates.length>10000)throw Error('excessive candidates');
    }
   }
  }
 }
 return candidates;
}
