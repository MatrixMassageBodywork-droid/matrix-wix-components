/* MATRIX request-only regular openings — pure private selection.
 * Maximum THREE displayed regular service/time opportunities PER verified
 * active practitioner PER Chicago local day (N providers -> <= 3N).
 * It accepts prevalidated, genuinely feasible candidate windows from an
 * authenticated complete source. It does NOT fetch Square bookings or
 * discover private blocks, work hours, recurrence or service eligibility.
 * Until source coverage is real, the caller MUST fail closed.
 * Never place provider keys or raw booking data in the public payload.
 */
'use strict';
const ZONE = 'America/Chicago', DAY_MS = 86400000, MIN_SPACING_MS = 15*60000;
const MAX_AGE_MS = 90000, REGULAR = new Set(['massage','facials','head-spa','lashes']);
const isoStamp = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/.test(value)) throw Error('timestamp');
  const ms=Date.parse(value); if (!Number.isFinite(ms)) throw Error('timestamp');
  return ms;
};
function chicagoDay(ms) {
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{
    timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(new Date(ms)).map(p=>[p.type,p.value]));
  return parts.year+'-'+parts.month+'-'+parts.day;
}
function failed(now) {
  return {status:'unavailable',generatedAt:new Date(now).toISOString(),
    expiresAt:new Date(now+MAX_AGE_MS).toISOString(),timezone:ZONE,slots:[]};
}
function selectRegularPerPractitioner(snapshot, nowInput=Date.now()) {
  let now;try{now=typeof nowInput==='number'?nowInput:isoStamp(nowInput);
    if(!Number.isFinite(now))throw Error('bad now');
  } catch {return failed(Date.now());}
  const unavailable=()=>failed(now);
  try {
    if(!snapshot||snapshot.timezone!==ZONE||snapshot.completeCoverage!==true||
      !Array.isArray(snapshot.activePractitioners)||!Array.isArray(snapshot.candidates))return unavailable();
    const checked=isoStamp(snapshot.sourceCheckedAt);
    if(checked>now+5000||now-checked>=MAX_AGE_MS)return unavailable();
    // This Boolean is a mandatory result of the separately audited live
    // adapter's coverage checks, NOT proof by itself. Never set it from a
    // stale copy of Square working hours or a partial personal-block source.
    const practitioners=snapshot.activePractitioners;
    const keys=new Set();
    for(const p of practitioners){
      if(typeof p!=='string'||!/^[-_A-Za-z0-9]{1,96}$/.test(p)||keys.has(p))return unavailable();
      keys.add(p);
    }
    const candidateDays=new Map();
    for(const c of snapshot.candidates){
      if(!c||typeof c!=='object'||!keys.has(c.providerKey)||!REGULAR.has(c.family)||
        typeof c.serviceKey!=='string'||!/^[-_a-z0-9]{2,80}$/.test(c.serviceKey)||
        typeof c.serviceName!=='string'||!/^[^<>\u0000-\u001f]{1,120}$/.test(c.serviceName)||
        !Number.isInteger(c.durationMinutes)||c.durationMinutes<1||c.durationMinutes>480)return unavailable();
      const start=isoStamp(c.startAt), deadline=isoStamp(c.requestDeadlineAt||c.startAt);
      if(deadline>start)return unavailable();
      if(start<=now||start>now+DAY_MS||deadline<=now)continue;
      const day=chicagoDay(start);
      if(!candidateDays.has(day))candidateDays.set(day,[]);
      candidateDays.get(day).push({...c,ms:start,day});
    }
    const selected=[];
    const providerOrder=new Map(practitioners.map((p,i)=>[p,i]));
    for(const day of [...candidateDays.keys()].sort()){
      const all=candidateDays.get(day).sort((a,b)=>a.ms-b.ms||
        providerOrder.get(a.providerKey)-providerOrder.get(b.providerKey)||
        a.family.localeCompare(b.family)||a.serviceKey.localeCompare(b.serviceKey));
      const pickedPublic=new Set(),pickedProviderClock=new Set(),clockTimesByFamily=new Map();
      for(let pass=0;pass<3;pass++){
        for(const providerKey of practitioners){
          const chosen=all.find(c=>{
            if(c.providerKey!==providerKey)return false;
            if(pickedPublic.has(c.family+'|'+c.startAt))return false;
            if(pickedProviderClock.has(providerKey+'|'+c.startAt))return false;
            if((clockTimesByFamily.get(c.family)||[]).some(t=>t!==c.ms&&Math.abs(t-c.ms)<MIN_SPACING_MS))return false;
            return true;
          });
          if(!chosen)continue;
          pickedPublic.add(chosen.family+'|'+chosen.startAt);
          pickedProviderClock.add(providerKey+'|'+chosen.startAt);
          if(!clockTimesByFamily.has(chosen.family))clockTimesByFamily.set(chosen.family,[]);
          if(!clockTimesByFamily.get(chosen.family).includes(chosen.ms))clockTimesByFamily.get(chosen.family).push(chosen.ms);
          // This is a service/category + start, not a provider booking or hold.
          selected.push({id:'lm_'+chosen.family.replace(/-/g,'_')+'_'+chosen.ms.toString(36),
            serviceKey:chosen.serviceKey,serviceName:chosen.serviceName,family:chosen.family,
            durationMinutes:chosen.durationMinutes,startAt:chosen.startAt,
            requestDeadlineAt:chosen.requestDeadlineAt||chosen.startAt});
        }
      }
    }
    selected.sort((a,b)=>isoStamp(a.startAt)-isoStamp(b.startAt)||a.family.localeCompare(b.family));
    return {status:'ok',generatedAt:new Date(checked).toISOString(),
      expiresAt:new Date(checked+MAX_AGE_MS).toISOString(),timezone:ZONE,slots:selected};
  }catch{return unavailable();}
}
module.exports={selectRegularPerPractitioner};
