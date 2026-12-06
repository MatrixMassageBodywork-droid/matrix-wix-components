/* Pure request-only recovery suggestion helper. Not a Square transport.
   A 15-minute owner transition is a check-in HANDOFF, not a 15-minute session.
   R13: competing recovery families share one room; never advertise overlapping
   room intervals within a generated set of time-specific requests.
   The 30-minute sauna/red-light session + configured recovery-room turnover can
   continue while the owner performs a separate massage. No auto-confirm/payment.
*/
'use strict';
const MIN=60000, DAY=86400000, ZONE='America/Chicago', MAX_AGE=120000;
const OPTIONS={
 sauna:{serviceKey:'sauna-30',serviceName:'Infrared Sauna',durationMinutes:30},
 'red-light':{serviceKey:'red-light-30',serviceName:'Full-Body Red Light',durationMinutes:30}
};
function stamp(s){
 if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(s))throw Error('timestamp');
 const t=Date.parse(s);if(!Number.isFinite(t))throw Error('timestamp');return t;
}
function dayKey(t){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(t)).map(v=>[v.type,v.value]));
 return p.year+'-'+p.month+'-'+p.day;
}
function ranges(source){
 if(!Array.isArray(source))throw Error('missing range');
 return source.map(r=>{
   const start=stamp(r.startAt),end=stamp(r.endAt);
   if(!(end>start))throw Error('invalid range');
   return [start,end];
 });
}
function payload(now,sourceAt,status,slots){
 const base=sourceAt===null?now:sourceAt;
 return {status,generatedAt:new Date(base).toISOString(),expiresAt:new Date(base+90000).toISOString(),timezone:ZONE,slots};
}
function suggestRecoveryRequests(snapshot,nowInput){
 let now;try{now=nowInput===undefined?Date.now():typeof nowInput==='number'?nowInput:stamp(nowInput);}
 catch{now=Date.now();}
 const unavailable=()=>payload(now,null,'unavailable',[]);
 try{
   if(snapshot?.timezone!==ZONE)return unavailable();
   const checked=stamp(snapshot.sourceCheckedAt);
   if(checked>now||now-checked>=MAX_AGE)return unavailable();
   if(!Array.isArray(snapshot.ownerMassages))return unavailable();
   const massages=snapshot.ownerMassages.map(m=>{
     const start=stamp(m.startAt),end=stamp(m.endAt),after=m.afterBufferMinutes;
     if(!(end>start)||!Number.isInteger(after)||after<0||after>240)throw Error('bad massage');
     return {start,end,after};
   }).sort((a,b)=>a.start-b.start);
   const open=ranges(snapshot.wellnessOpenIntervals);
   const busy=snapshot.knownOccupied||{}, occupied={
     shared:ranges(busy.shared||[]),
     sauna:ranges(busy.sauna||[]),
     'red-light':ranges(busy['red-light']||[])
   };
   const opts=snapshot.options||{};
   for(const name of Object.keys(OPTIONS)){
     if(!Number.isInteger(opts[name]?.turnoverMinutes)||opts[name].turnoverMinutes<0||opts[name].turnoverMinutes>120)return unavailable();
   }
   // A single recovery room cannot safely host simultaneous sauna and red-light
   // offers. Track newly advertised full occupancy to prevent any overlap.
   const slots=[],totals=new Map(),last=new Map(),advertisedBusy=[];
   for(let i=0;i<massages.length-1;i++){
     const current=massages[i],next=massages[i+1],start=current.end;
     // This is an arrival/start request at a massage buffer. The complete
     // recovery appointment occupies the INDEPENDENT recovery area, not the
     // massage room or the owner's next hands-on timeslot.
     if(current.after<15||next.start<start+15*MIN||start<=now||start>now+DAY)continue;
     // Alternate first-choice family across genuine handoff gaps; never
     // manufacture extra starts to fill a category cap.
     const familyOrder=i%2===0?['sauna','red-light']:['red-light','sauna'];
     for(const family of familyOrder){
       const spec=OPTIONS[family],resourceEnd=start+(spec.durationMinutes+opts[family].turnoverMinutes)*MIN;
       const fitsHours=open.some(([a,b])=>a<=start&&b>=resourceEnd);
       const conflicts=(list)=>list.some(([a,b])=>start<b&&resourceEnd>a);
       if(!fitsHours||conflicts(occupied.shared)||conflicts(occupied[family])||
          conflicts(advertisedBusy))continue;
       const key=dayKey(start)+'|'+family;
       if((totals.get(key)||0)>=3||(last.has(key)&&start-last.get(key)<15*MIN))continue;
       slots.push({
         id:'lm_'+spec.serviceKey.replace(/-/g,'_')+'_'+start.toString(36),
         serviceKey:spec.serviceKey,serviceName:spec.serviceName,family,
         durationMinutes:spec.durationMinutes,startAt:new Date(start).toISOString(),
         requestDeadlineAt:new Date(start).toISOString()
       });
       advertisedBusy.push([start,resourceEnd]);
       totals.set(key,(totals.get(key)||0)+1);last.set(key,start);
     }
   }
   return payload(now,checked,'ok',slots);
 }catch{return unavailable();}
}
export {suggestRecoveryRequests};
