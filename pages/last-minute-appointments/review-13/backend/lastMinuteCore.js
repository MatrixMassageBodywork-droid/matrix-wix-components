/*
 * MATRIX Last-Minute Appointments — fully private read/selection pipeline.
 * Does not create bookings, pay, send messages or change Square settings.
 * An incomplete private staff/recurring/personal/resource source yields
 * 'unavailable', NEVER invented real appointment times.
 * R13 also excludes Square room-booked recovery service occupancy.
 * R12 merges verified Google Busy/Free windows, expires seasonal services and
 * rejects source reads whose total duration exceeds 15 seconds.
 */
import {readSquareRoster} from './squareRosterReader.js';
import {readSquareBookings} from './squareBookingsReader.js';
import {decodePrivateSchedule} from './privateScheduleReader.js';
import {mergeLiveGoogleCoverage} from './googleCalendarReader.js';
import {generateRegularCandidates} from './regularCandidateGenerator.js';
import {selectRegularPerPractitioner} from './regularPerPractitioner.js';
import {suggestRecoveryRequests} from './recoveryRequests.js';
import {PUBLIC_SERVICES} from './publicServiceRegistry.js';
const ZONE='America/Chicago', MAX_AGE=90000;

function unavailable(nowMs){return {status:'unavailable',generatedAt:new Date(nowMs).toISOString(),
 expiresAt:new Date(nowMs+Math.min(MAX_AGE,30000)).toISOString(),timezone:ZONE,slots:[]};}
function sanitize(slots,nowMs){
 if(!Array.isArray(slots)||slots.length>1000)throw Error('invalid public count');
 return slots.map(s=>{
  if(!s||!Object.prototype.hasOwnProperty.call(PUBLIC_SERVICES,s.serviceKey))throw Error('public service not approved');
  const spec=PUBLIC_SERVICES[s.serviceKey];
  const {serviceName,family,durationMinutes}=spec;
  if(s.serviceName!==serviceName||s.family!==family||s.durationMinutes!==durationMinutes)throw Error('service binding mismatch');
  const start=Date.parse(s.startAt);
  if(!Number.isFinite(start)||start<=nowMs||start>nowMs+86400000)throw Error('out-of-horizon time');
  if(spec.startsBefore&&start>=Date.parse(spec.startsBefore))throw Error('expired seasonal service');
  const deadline=Date.parse(s.requestDeadlineAt);
  if(!Number.isFinite(deadline)||deadline>start||deadline<=nowMs)throw Error('request deadline invalid');
  if(typeof s.id!=='string'||!/^[A-Za-z0-9_-]{6,96}$/.test(s.id))throw Error('public slot id');
  return {id:s.id,serviceKey:s.serviceKey,serviceName,family,durationMinutes,
          startAt:s.startAt,requestDeadlineAt:s.requestDeadlineAt};
 });
}
export async function buildLastMinuteFeed({
  locationId,fetchJSON,loadPrivateRows,loadGoogleBridge,clock=()=>Date.now()
}){
 const started=clock();
 const no=()=>unavailable(clock());
 try{
  if(typeof fetchJSON!=='function'||typeof loadPrivateRows!=='function'||typeof loadGoogleBridge!=='function'||!Number.isFinite(started))return no();
  const roster=await readSquareRoster({locationId,fetchJSON});
  const [bookingSnapshot,rows,googleBridge]=await Promise.all([
   readSquareBookings({locationId,fetchJSON,nowMs:started,clock}),loadPrivateRows(),loadGoogleBridge()
  ]);
  // Can't infer that personal/recurring/room blocks are covered merely
  // because Square's ordinary booking pagination succeeded.
  const nowMs=clock();
  const mergedRows=mergeLiveGoogleCoverage({rows,roster:roster.ids,bridge:googleBridge,nowMs});
  const schedule=decodePrivateSchedule({rows:mergedRows,roster:roster.ids,nowMs});
  // Expired seasonal options must disappear without making all other services
  // unavailable. A stale private CMS service row is not an active offer.
  schedule.services=schedule.services.filter(service=>{
    const spec=PUBLIC_SERVICES[service.serviceKey];
    return !!spec&&(!spec.startsBefore||nowMs<Date.parse(spec.startsBefore));
  });
  if(clock()-started>15000)return no(); // Do not restamp old paginated reads.
  const candidates=generateRegularCandidates({nowMs,schedule,busy:bookingSnapshot.busy});
  const regular=selectRegularPerPractitioner({
   timezone:ZONE,sourceCheckedAt:bookingSnapshot.checkedAt,completeCoverage:true,
   activePractitioners:roster.ids,candidates
  },nowMs);
  if(regular.status!=='ok')return no();
  const rec=schedule.recovery;
  const ownerMassages=bookingSnapshot.segments.filter(x=>x.providerKey===rec.ownerProviderKey&&
    rec.ownerMassageVariationIds.includes(x.variationId)).map(x=>({
      startAt:x.startAt,endAt:x.treatmentEndAt,afterBufferMinutes:x.afterBufferMinutes
    }));
  // Square books sauna/red-light/add-on room services as ordinary appointments.
  // Remove their occupied intervals even if the separate Google room ledger has
  // not yet imported the same bookings. Keep the legacy Google room overlay too.
  // Service-variation coverage itself is an owner-verified strict release gate.
  const roomSet=new Set(rec.roomVariationIds);
  const maxTurnover=Math.max(rec.options.sauna.turnoverMinutes,
    rec.options['red-light'].turnoverMinutes);
  const squareRoomBusy=bookingSnapshot.segments.filter(s=>
    roomSet.has(s.variationId)
  ).map(s=>{
    const treatmentEnd=Date.parse(s.treatmentEndAt);
    const occupiedEnd=treatmentEnd+
      Math.max(s.afterBufferMinutes,maxTurnover)*60000;
    if(!Number.isFinite(treatmentEnd)||!Number.isFinite(occupiedEnd)||
       occupiedEnd<=Date.parse(s.startAt))throw Error('room booking interval invalid');
    return {startAt:s.startAt,endAt:new Date(occupiedEnd).toISOString()};
  });
  const occupied={
    ...rec.knownOccupied,
    shared:[...rec.knownOccupied.shared,...squareRoomBusy]
  };
  const recovery=suggestRecoveryRequests({
   timezone:ZONE,sourceCheckedAt:bookingSnapshot.checkedAt,
   ownerMassages,wellnessOpenIntervals:rec.wellnessOpenIntervals,
   knownOccupied:occupied,options:rec.options
  },nowMs);
  if(recovery.status!=='ok')return no();
  const checked=Date.parse(bookingSnapshot.checkedAt);
  if(!Number.isFinite(checked)||checked<nowMs-15000||checked>nowMs+30000)return no();
  const slots=sanitize([...regular.slots,...recovery.slots],nowMs);
  const ids=new Set();for(const s of slots){if(ids.has(s.id))throw Error('duplicate public slot');ids.add(s.id);}
  return {status:'ok',generatedAt:bookingSnapshot.checkedAt,
    expiresAt:new Date(checked+MAX_AGE).toISOString(),timezone:ZONE,slots};
 }catch(_){return no();}
}
