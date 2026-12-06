/*
 * MATRIX Last-Minute Appointments — fully private read/selection pipeline.
 * Does not create bookings, pay, send messages or change Square settings.
 * An incomplete private staff/recurring/personal/resource source yields
 * 'unavailable', NEVER invented real appointment times.
 */
import {readSquareRoster} from './squareRosterReader.js';
import {readSquareBookings} from './squareBookingsReader.js';
import {decodePrivateSchedule} from './privateScheduleReader.js';
import {generateRegularCandidates} from './regularCandidateGenerator.js';
import {selectRegularPerPractitioner} from './regularPerPractitioner.js';
import {suggestRecoveryRequests} from './recoveryRequests.js';
const ZONE='America/Chicago', MAX_AGE=90000;
const PUBLIC={
 'massage':['Massage','massage',60],
 'facial':['Facial','facials',60],
 'head-spa':['Head Spa','head-spa',60],
 'lashes':['Lashes','lashes',60],
 'sauna-30':['Infrared Sauna','sauna',30],
 'red-light-30':['Full-Body Red Light','red-light',30]
};
function unavailable(nowMs){return {status:'unavailable',generatedAt:new Date(nowMs).toISOString(),
 expiresAt:new Date(nowMs+Math.min(MAX_AGE,30000)).toISOString(),timezone:ZONE,slots:[]};}
function sanitize(slots,nowMs){
 if(!Array.isArray(slots)||slots.length>1000)throw Error('invalid public count');
 return slots.map(s=>{
  if(!s||!Object.prototype.hasOwnProperty.call(PUBLIC,s.serviceKey))throw Error('public service not approved');
  const [serviceName,family,durationMinutes]=PUBLIC[s.serviceKey];
  if(s.serviceName!==serviceName||s.family!==family||s.durationMinutes!==durationMinutes)throw Error('service binding mismatch');
  const start=Date.parse(s.startAt);
  if(!Number.isFinite(start)||start<=nowMs||start>nowMs+86400000)throw Error('out-of-horizon time');
  const deadline=Date.parse(s.requestDeadlineAt);
  if(!Number.isFinite(deadline)||deadline>start||deadline<=nowMs)throw Error('request deadline invalid');
  if(typeof s.id!=='string'||!/^[A-Za-z0-9_-]{6,96}$/.test(s.id))throw Error('public slot id');
  return {id:s.id,serviceKey:s.serviceKey,serviceName,family,durationMinutes,
          startAt:s.startAt,requestDeadlineAt:s.requestDeadlineAt};
 });
}
export async function buildLastMinuteFeed({
  locationId,fetchJSON,loadPrivateRows,clock=()=>Date.now()
}){
 const started=clock();
 const no=()=>unavailable(clock());
 try{
  if(typeof fetchJSON!=='function'||typeof loadPrivateRows!=='function'||!Number.isFinite(started))return no();
  const roster=await readSquareRoster({locationId,fetchJSON});
  const [bookingSnapshot,rows]=await Promise.all([
   readSquareBookings({locationId,fetchJSON,nowMs:started,clock}),loadPrivateRows()
  ]);
  // Can't infer that personal/recurring/room blocks are covered merely
  // because Square's ordinary booking pagination succeeded.
  const nowMs=clock();
  const schedule=decodePrivateSchedule({rows,roster:roster.ids,nowMs});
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
  const recovery=suggestRecoveryRequests({
   timezone:ZONE,sourceCheckedAt:bookingSnapshot.checkedAt,
   ownerMassages,wellnessOpenIntervals:rec.wellnessOpenIntervals,
   knownOccupied:rec.knownOccupied,options:rec.options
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
