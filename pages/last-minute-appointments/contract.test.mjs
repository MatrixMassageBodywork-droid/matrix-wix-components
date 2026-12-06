import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {COVERAGE_FIELDS,selectSlots} from './backend/select-slots.mjs';
const {validatePayload,filterSlots}=createRequire(import.meta.url)('./runtime.js');
const now=Date.parse('2026-12-07T15:00:00Z');
const iso=ms=>new Date(ms).toISOString();
const cover=()=>Object.fromEntries(COVERAGE_FIELDS.map(key=>[key,true]));
function snapshot(){
 const day=(date,start,end)=>({providerId:'synthetic-provider',date,dayStartAt:start,dayEndAt:end,verifiedAt:iso(now),coverage:cover(),workIntervals:[{startAt:date+'T16:00:00Z',endAt:date+'T23:00:00Z'}],appointments:[],blockedIntervals:[],candidates:[]});
 const first=day('2026-12-07','2026-12-07T06:00:00Z','2026-12-08T06:00:00Z');
 first.candidates=[{serviceId:'synthetic-service',authoritativelyAvailable:true,startAt:'2026-12-07T16:00:00Z',endAt:'2026-12-07T17:00:00Z',occupiedStartAt:'2026-12-07T16:00:00Z',occupiedEndAt:'2026-12-07T17:15:00Z',verifiedAt:iso(now)}];
 return {schemaVersion:1,generatedAt:iso(now),timezone:'America/Chicago',coverage:cover(),providerIds:['synthetic-provider'],services:[{id:'synthetic-service',serviceKey:'massage-custom-therapeutic-massage-60',serviceName:'Custom Therapeutic Massage',family:'massage',publicLabelsApproved:true,catalogDurationMinutes:60,advertisedDurationMinutes:60,bufferBeforeMinutes:0,bufferAfterMinutes:15}],providerDays:[first,day('2026-12-08','2026-12-08T06:00:00Z','2026-12-09T06:00:00Z')]};
}
test('selector public output passes the actual frontend whitelist and schema',()=>{
 const result=selectSlots(snapshot(),{now});
 assert.equal(result.status,'ok');assert.equal(result.slots.length,1);
 const accepted=validatePayload(result,now);assert.ok(accepted);
 assert.equal(filterSlots(accepted,now).length,1);
 assert.equal(JSON.stringify(result).includes('synthetic-provider'),false);
});
test('a newly booked interval removes the actual rendered candidate on refresh',()=>{
 const state=snapshot();const before=validatePayload(selectSlots(state,{now}),now);assert.equal(filterSlots(before,now).length,1);
 state.providerDays[0].appointments=[{startAt:'2026-12-07T16:00:00Z',endAt:'2026-12-07T17:15:00Z'}];
 const after=validatePayload(selectSlots(state,{now}),now);assert.ok(after);assert.equal(filterSlots(after,now).length,0);
});
test('unproven coverage produces no public or frontend candidates',()=>{
 const state=snapshot();state.coverage.allBookingsIncludingRecurringComplete=false;
 const result=selectSlots(state,{now});assert.equal(result.status,'unavailable');assert.deepEqual(result.slots,[]);
 const accepted=validatePayload(result,now);assert.ok(accepted);assert.equal(filterSlots(accepted,now).length,0);
});
