/*
 * MATRIX Square bookings reader (read-only).
 * Square ListBookings returns ordinary bookings but NOT all personal blocks
 * and recurring schedule facts. This module NEVER represents full calendar coverage.
 * No customer names, notes, ids, contacts or payment details leave this module.
 * Designed for Wix backend via an authenticated fetchJSON injected from Velo.
 */
const DAY=86400000, MIN=60000;
const VALID_BOOKING=/^[A-Za-z0-9_-]{1,128}$/;
const cancelled=new Set(['CANCELLED_BY_CUSTOMER','CANCELLED_BY_SELLER','DECLINED']);
const busyStatuses=new Set(['ACCEPTED','PENDING','NO_SHOW','UNKNOWN']);
function parseTime(x){
 if(typeof x!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/.test(x))throw Error('invalid booking start');
 const n=Date.parse(x);if(!Number.isFinite(n))throw Error('invalid booking start');return n;
}
function whole(x,max=1440){
 if(!Number.isSafeInteger(x)||x<0||x>max)throw Error('invalid booking minute field');return x;
}
function normalizeBooking(b,locationId){
 if(!b||typeof b!=='object'||b.location_id!==locationId||
    !VALID_BOOKING.test(b.id||''))throw Error('invalid booking identity');
 if(cancelled.has(b.status))return {occupancy:[],segments:[]};
 if(!busyStatuses.has(b.status))throw Error('unrecognized booking status');
 if(!Array.isArray(b.appointment_segments)||b.appointment_segments.length===0||
    b.appointment_segments.length>20)throw Error('invalid segments');
 const start=parseTime(b.start_at);
 const transition=whole(b.transition_time_minutes,240);
 const occupancy=[],segments=[];let t=start;
 for(let i=0;i<b.appointment_segments.length;i++){
   const seg=b.appointment_segments[i];
   if(!seg||!VALID_BOOKING.test(seg.team_member_id||'')||
      !VALID_BOOKING.test(seg.service_variation_id||''))throw Error('invalid appointment segment');
   const minutes=whole(seg.duration_minutes,480);
   if(minutes===0)throw Error('zero duration');
   const intermission=whole(seg.intermission_minutes,240);
   const after=intermission+(i===b.appointment_segments.length-1?transition:0);
   const treatmentEnd=t+minutes*MIN,end=t+(minutes+after)*MIN;
   occupancy.push({providerKey:seg.team_member_id,startAt:new Date(t).toISOString(),endAt:new Date(end).toISOString(),kind:'booking'});
   segments.push({providerKey:seg.team_member_id,variationId:seg.service_variation_id,
      startAt:new Date(t).toISOString(),treatmentEndAt:new Date(treatmentEnd).toISOString(),
      afterBufferMinutes:after});
   t=t+(minutes+intermission)*MIN;
 }
 return {occupancy,segments};
}
function buildQuery({locationId,nowMs,cursor,limit=100}){
 if(!VALID_BOOKING.test(locationId||''))throw Error('invalid location');
 const pairs=[
  ['location_id',locationId],
  ['start_at_min',new Date(nowMs-DAY).toISOString()],
  ['start_at_max',new Date(nowMs+DAY).toISOString()],
  ['limit',String(limit)]
 ];
 if(cursor)pairs.push(['cursor',cursor]);
 return '/v2/bookings?'+pairs.map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');
}
export async function readSquareBookings({locationId,fetchJSON,nowMs=Date.now(),clock=()=>Date.now(),maxPages=25}){
 if(typeof fetchJSON!=='function'||!Number.isFinite(nowMs)||
   !Number.isInteger(maxPages)||maxPages<1||maxPages>100)throw Error('bad reader setup');
 let cursor=null, pages=0;const cursors=new Set(),all=new Map();
 while(true){
   if(++pages>maxPages)throw Error('booking pagination incomplete');
   const response=await fetchJSON(buildQuery({locationId,nowMs,cursor}));
   if(!response||typeof response!=='object'||!Array.isArray(response.bookings)||
      (Array.isArray(response.errors)&&response.errors.length))throw Error('booking read unavailable');
   for(const b of response.bookings){
     const normalized=normalizeBooking(b,locationId);
     // Square may repeat a booking across pages; first complete identity wins.
     // Do not use its booking ID in public data.
     const k=b.id;
     if(!all.has(k))all.set(k,normalized);
   }
   if(!response.cursor)break;
   if(typeof response.cursor!=='string'||response.cursor.length>65536||
      cursors.has(response.cursor))throw Error('booking cursor invalid');
   cursors.add(response.cursor);cursor=response.cursor;
 }
 const busy=[...all.values()].flatMap(x=>x.occupancy);
 const segments=[...all.values()].flatMap(x=>x.segments);
 const completedAt=clock();
 if(!Number.isFinite(completedAt))throw Error('read clock invalid');
 return {ordinaryBookingsComplete:true,checkedAt:new Date(completedAt).toISOString(),
   busy,segments,bookingsRead:all.size,pages};
}
