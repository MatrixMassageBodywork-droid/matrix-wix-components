import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readWeeklySheetHttp } from './weeklySheetHttpReader.js';
const now=Date.parse('2026-12-06T23:10:00.000Z');
const url='https://script.google.com/macros/s/AbC_123/exec';
const goodKey='x'.repeat(48);
const good={status:'ok',timezone:'America/Chicago',generatedAt:new Date(now).toISOString(),staffDays:[1,2,3,4,5,6],recoveryDays:[1,2],manualBlocks:[]};
const response=(status,body,location)=>({status,headers:{get:(k)=>k==='location'?location:null},text:async()=>body});
const payload=JSON.stringify(good),redir='https://script.googleusercontent.com/macros/echo?user_content_key=HIDDEN';
test('manual 302 -> safe googleusercontent GET validates JSON',async()=>{
  const calls=[];
  const fetchImpl=async(u,o)=>{calls.push({u,method:o.method,hasSecret:JSON.stringify(o).includes(goodKey)});return u===url?response(302,'',redir):response(200,payload)};
  const result=await readWeeklySheetHttp({url,key:goodKey,fetchImpl,now:()=>now});
  assert.equal(result.staffDays.length,6); assert.deepEqual(calls.map(x=>x.method),['post','get']);
  assert.equal(calls[1].hasSecret,false); assert.equal(calls[1].u,redir);
});
test('automatic redirect works as fallback when manual location absent',async()=>{
  const calls=[];
  const f=async(u,o)=>{calls.push(o.redirect); return o.redirect==='manual'?response(302,'',null):response(200,payload)};
  const r=await readWeeklySheetHttp({url,key:goodKey,fetchImpl:f,now:()=>now});
  assert.equal(r.status,'ok');assert.deepEqual(calls,['manual','follow']);
});
test('credentials never sent to redirect if Google returns external location',async()=>{
  const calls=[];
  const f=async(u,o)=>{calls.push(u);return response(302,'','https://evil.example/steal')};
  await assert.rejects(readWeeklySheetHttp({url,key:goodKey,fetchImpl:f,now:()=>now}),/weekly Google source unavailable/);
  assert.equal(calls.length,4);assert(calls.every(u=>u===url));
});
test('redirect bounce to original exec never requested as GET',async()=>{
  const calls=[];
  const f=async(u,o)=>{calls.push(o.method);return response(302,'',url)};
  await assert.rejects(readWeeklySheetHttp({url,key:goodKey,fetchImpl:f,now:()=>now}));
  assert(calls.every(v=>v==='post'));
});
test('valid HTTP but invalid key app status fails closed',async()=>{
  const f=async()=>response(200,JSON.stringify({...good,status:'unavailable'}));
  await assert.rejects(readWeeklySheetHttp({url,key:goodKey,fetchImpl:f,now:()=>now}),/weekly Google source unavailable/);
});
test('stale response fails closed',async()=>{
  const f=async()=>response(200,JSON.stringify({...good,generatedAt:new Date(now-110000).toISOString()}));
  await assert.rejects(readWeeklySheetHttp({url,key:goodKey,fetchImpl:f,now:()=>now}),/weekly Google source unavailable/);
});
test('invalid url and short key rejected with no network',async()=>{
  let calls=0;const f=async()=>{calls++};
  await assert.rejects(readWeeklySheetHttp({url:'https://example.com',key:goodKey,fetchImpl:f,now:()=>now}));
  await assert.rejects(readWeeklySheetHttp({url,key:'abc',fetchImpl:f,now:()=>now}));
  assert.equal(calls,0);
});
test('no logged secret or unredacted errors',async()=>{
  const key='a-secret-key-longer-than-32-characters-xxxx';
  const f=async()=>{throw Error('auth failed '+key)};
  try{await readWeeklySheetHttp({url,key,fetchImpl:f,now:()=>now});assert.fail('should fail');}catch(e){assert.equal(e.message,'weekly Google source unavailable');}
});
