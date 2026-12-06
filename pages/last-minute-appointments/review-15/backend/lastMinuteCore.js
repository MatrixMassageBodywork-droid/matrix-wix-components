/*
 * MATRIX Last-Minute Appointments — fully private read/selection pipeline.
 * Does not create bookings, pay, send messages or change Square settings.
 * An incomplete private staff/recurring/personal/resource source yields
 * 'unavailable', NEVER invented real appointment times.
 * R15: Owner-editable Google weekly Sheet supplies recurring hours and dated
 * changes; Square ordinary bookings provide hard occupancy. Personal Google
 * Busy calendars and recovery room are OPTIONAL for request-only suggestions.
 * No messages, booking holds or confirmation are automatically created.
 */
import {readSquareRoster} from './squareRosterReader.js';
import {readSquareBookings} from './squareBookingsReader.js';
import {fromWeeklySheet} from './sheetScheduleReader.js';
import {MATRIX_SERVICE_MAP} from './serviceMap.js';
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
  locationId,fetchJSON,loadSheetSnapshot,clock=()=>Date.now()
}){
 const started=clock();
 const no=()=>unavailable(clock());
 try{
  if(typeof fetchJSON!=='function'||typeof loadSheetSnapshot!=='function'||!Number.isFinite(started))return no();
  const [roster,bookingSnapshot,sheetSnapshot]=await Promise.all([
    readSquareRoster({locationId,fetchJSON}),
    readSquareBookings({locationId,fetchJSON,nowMs:started,clock}),
    loadSheetSnapshot()
  ]);
  const nowMs=clock();
  const schedule=fromWeeklySheet({
    snapshot:sheetSnapshot,roster:roster.ids,services:MATRIX_SERVICE_MAP,nowMs
  });
  // Seasonal catalog variation expires independently; never blank other services.
  schedule.services=schedule.services.filter(service=>{
    const spec=PUBLIC_SERVICES[service.serviceKey];
    return !!spec&&(!spec.startsBefore||nowMs<Date.parse(spec.startsBefore));
  });
  if(clock()-started>15000)return no(); // Do not restamp old paginated reads.
  const candidates=generateRegularCandidates({nowMs,schedule,busy:bookingSnapshot.busy});
  const regular=selectRegularPerPractitioner({
   timezone:ZONE,sourceCheckedAt:bookingSnapshot.checkedAt,completeCoverage:true,
   activePractitioners:schedule.activePractitioners,candidates
  },nowMs);
  if(regular.status!=='ok')return no();
  let recoverySlots=[];
  if(schedule.recovery){
   try{
    const rec=schedule.recovery;
    const ownerMassages=bookingSnapshot.segments.filter(x=>
      x.providerKey===rec.ownerProviderKey&&
      rec.ownerMassageVariationIds.includes(x.variationId)).map(x=>({
       startAt:x.startAt,endAt:x.treatmentEndAt,afterBufferMinutes:x.afterBufferMinutes
      }));
    const roomVariations=new Set(rec.roomVariationIds);
    const turnover=Math.max(rec.options.sauna.turnoverMinutes,
      rec.options['red-light'].turnoverMinutes);
    const busy=bookingSnapshot.segments.filter(x=>
      roomVariations.has(x.variationId)).map(x=>{
      const end=Date.parse(x.treatmentEndAt)+
        Math.max(x.afterBufferMinutes,turnover)*60000;
      if(!Number.isFinite(end))throw Error('room busy time unavailable');
      return {startAt:x.startAt,endAt:new Date(end).toISOString()};
    });
    const roomBlocks={...rec.knownOccupied,
      shared:[...rec.knownOccupied.shared,...busy]};
    const response=suggestRecoveryRequests({
      timezone:ZONE,sourceCheckedAt:bookingSnapshot.checkedAt,
      ownerMassages,wellnessOpenIntervals:rec.wellnessOpenIntervals,
      knownOccupied:roomBlocks,options:rec.options
    },nowMs);
    if(response.status==='ok')recoverySlots=response.slots;
   }catch{recoverySlots=[];}
  }
  const checked=Date.parse(bookingSnapshot.checkedAt);
  if(!Number.isFinite(checked)||checked<nowMs-15000||checked>nowMs+30000)return no();
  const slots=sanitize([...regular.slots,...recoverySlots],nowMs);
  const ids=new Set();for(const s of slots){if(ids.has(s.id))throw Error('duplicate public slot');ids.add(s.id);}
  return {status:'ok',generatedAt:bookingSnapshot.checkedAt,
    expiresAt:new Date(checked+MAX_AGE).toISOString(),timezone:ZONE,slots};
 }catch(_){return no();}
}
