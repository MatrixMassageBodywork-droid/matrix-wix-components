import test from 'node:test';
import assert from 'node:assert/strict';
import {buildLastMinuteFeed} from '../lastMinuteCore.js';
import {readSquareBookings} from '../squareBookingsReader.js';
import {selectRegularPerPractitioner} from '../regularPerPractitioner.js';
import {createSquareReadTransport} from '../squareReadTransport.js';
const NOW=Date.parse('2026-12-07T14:00:00Z'),LOC='TEST_LOCATION';
const iso=(h,m=0)=>new Date(Date.parse('2026-12-07T00:00:00Z')+(h*60+m)*60000).toISOString();
const staff=['PROV_OWNER','PROV_LEXY','PROV_APRIL'];
const json=x=>JSON.stringify(x);
const day=(providerKey,date)=>({
 kind:'staff_day',enabled:true,providerKey,localDate:date,
 covered:true,personalBlockCoverageVerified:true,recurringCoverageVerified:true,
 lastReconciledAt:new Date(NOW).toISOString(),
 workIntervalsJson:json(date==='2026-12-07'?[{startAt:iso(16),endAt:iso(23)}]:[]),
 blockIntervalsJson:'[]'
});
const service=(key,name,family,qualified)=>({
 kind:'service',enabled:true,serviceKey:key,serviceName:name,family,
 durationMinutes:60,beforeBufferMinutes:0,afterBufferMinutes:15,
 eligibleProviderKeysJson:json(qualified)
});
function privateRows(){
 return [
  ...staff.flatMap(p=>[day(p,'2026-12-07'),day(p,'2026-12-08')]),
  service('massage','Massage','massage',['PROV_OWNER']),
  service('facial','Facial','facials',['PROV_LEXY','PROV_APRIL']),
  service('head-spa','Head Spa','head-spa',['PROV_LEXY','PROV_APRIL']),
  service('lashes','Lashes','lashes',['PROV_LEXY','PROV_APRIL']),
  {kind:'recovery_control',enabled:true,covered:true,
   roomOccupancyCovered:true,ownerHandoffCovered:true,
   ownerProviderKey:'PROV_OWNER',ownerMassageVariationIdsJson:'["MASS_VAR"]',
   wellnessOpenIntervalsJson:json([{startAt:iso(16),endAt:iso(23)}]),
   sharedBusyJson:'[]',saunaBusyJson:'[]',redLightBusyJson:'[]',
   saunaTurnoverMinutes:15,redLightTurnoverMinutes:15}
 ];
}
const booking=(id,start,status='ACCEPTED')=>({
 id,location_id:LOC,status,start_at:start,transition_time_minutes:15,
 appointment_segments:[{team_member_id:'PROV_OWNER',service_variation_id:'MASS_VAR',
 duration_minutes:60,intermission_minutes:0}]
});
function setup({rows=privateRows(),bookings=[
 booking('A',iso(16)),booking('B',iso(18))],people=staff}={}){
 const get=async path=>path.includes('team-member-booking-profiles')
  ?{team_member_booking_profiles:people.map(team_member_id=>({team_member_id,is_bookable:true}))}
  :{bookings};
 return {locationId:LOC,fetchJSON:get,loadPrivateRows:async()=>rows,clock:()=>NOW};
}
test('real Square booking structure produces bounded public request-only times',async()=>{
 const out=await buildLastMinuteFeed(setup());
 assert.equal(out.status,'ok');
 assert.ok(out.slots.length>0);
 assert.ok(out.slots.some(s=>s.family==='sauna'));
 assert.ok(out.slots.some(s=>s.family==='red-light'));
 assert.ok(out.slots.some(s=>s.family==='facials'));
 const safe=['durationMinutes','family','id','requestDeadlineAt','serviceKey','serviceName','startAt'];
 for(const slot of out.slots){
  assert.deepEqual(Object.keys(slot).sort(),safe);
  assert.ok(Date.parse(slot.startAt)>NOW);
  assert.ok(Date.parse(slot.startAt)<=NOW+86400000);
 }
 assert.equal(JSON.stringify(out).includes('PROV_'),false);
});
test('personal/recurring coverage uncertainty hides ALL public times',async()=>{
 for(const field of ['personalBlockCoverageVerified','recurringCoverageVerified']){
  const rows=privateRows();rows[0][field]=false;
  const out=await buildLastMinuteFeed(setup({rows}));
  assert.equal(out.status,'unavailable');
  assert.equal(out.slots.length,0);
 }
});
test('new Square provider without dated source fails closed instead of guessing hours',async()=>{
 const out=await buildLastMinuteFeed(setup({people:[...staff,'PROV_NEW']}));
 assert.equal(out.status,'unavailable');
});
test('recovery room conflict removes recovery suggestions without inventing alternatives',async()=>{
 const rows=privateRows();
 const rec=rows.find(x=>x.kind==='recovery_control');
 rec.sharedBusyJson=json([{startAt:iso(16),endAt:iso(23)}]);
 const out=await buildLastMinuteFeed(setup({rows}));
 assert.equal(out.status,'ok');
 assert.equal(out.slots.filter(x=>x.family==='sauna'||x.family==='red-light').length,0);
});
test('Square cancellation affects candidate engine on the next successful read',async()=>{
 const original=await buildLastMinuteFeed(setup());
 const changed=await buildLastMinuteFeed(setup({bookings:[booking('A',iso(16),'CANCELLED_BY_CUSTOMER')]}));
 assert.equal(original.status,'ok');
 assert.equal(changed.status,'ok');
 assert.ok(original.slots.some(x=>x.family==='sauna'));
 assert.equal(changed.slots.some(x=>x.family==='sauna'),false);
});
test('Square reader handles pagination, deduplication, and buffer occupancy',async()=>{
 let count=0;
 const get=async()=>++count===1?{bookings:[booking('A',iso(16))],cursor:'PAGE2'}
   :{bookings:[booking('A',iso(16)),booking('B',iso(18))]};
 const r=await readSquareBookings({locationId:LOC,fetchJSON:get,nowMs:NOW,clock:()=>NOW});
 assert.equal(r.pages,2);
 assert.equal(r.bookingsRead,2);
 assert.equal(r.busy.length,2);
 assert.equal(Date.parse(r.busy[0].endAt)-Date.parse(r.busy[0].startAt),75*60000);
});
test('failed pagination or source errors must never yield time cards',async()=>{
 const bad=setup();bad.fetchJSON=async path=>path.includes('team-member-booking-profiles')?
 {team_member_booking_profiles:staff.map(team_member_id=>({team_member_id,is_bookable:true}))}
 :{bookings:[booking('A',iso(16))],cursor:'REPEATS'};
 const out=await buildLastMinuteFeed(bad);
 assert.equal(out.status,'unavailable');
 assert.equal(out.slots.length,0);
});
test('up to three regular offers per practitioner, adding staff grows capacity',()=>{
 const sourceTime=new Date(NOW).toISOString();
 for(let count=1;count<=5;count++){
  const keys=Array.from({length:count},(_,i)=>'PROV_'+i);
  const candidates=keys.flatMap((providerKey,i)=>
   Array.from({length:3},(_,j)=>({
     providerKey,serviceKey:'massage',serviceName:'Massage',family:'massage',
     durationMinutes:60,startAt:new Date(NOW+(2+i*3+j)*3600000).toISOString(),
     requestDeadlineAt:new Date(NOW+(2+i*3+j)*3600000).toISOString()
   })));
  // This fixture only spans the rolling 24-hour window.
  const out=selectRegularPerPractitioner({
   timezone:'America/Chicago',completeCoverage:true,sourceCheckedAt:sourceTime,
   activePractitioners:keys,candidates},NOW);
  assert.equal(out.status,'ok');
  assert.equal(out.slots.length,count*3);
 }
});
test('Square transport sends GET only and never returns or logs a bearer',async()=>{
 let call;
 const client=createSquareReadTransport({accessToken:'SQUARE_TEST_TOKEN_NOT_REAL',
  fetchImpl:async(url,options)=>{call={url,options};return{ok:true,json:async()=>({bookings:[]})}}});
 const value=await client('/v2/bookings?location_id='+LOC);
 assert.deepEqual(value,{bookings:[]});
 assert.equal(call.options.method,'get');
 assert.equal(JSON.stringify(value).includes('SQUARE_TEST'),false);
 await assert.rejects(()=>client('/v2/payments'),/unapproved/);
});
