'use strict';
// Offline verifier only. snapshot is the fresh A1:G546 values array.
const assert=require('node:assert/strict');
const normalize=row=>Array.from({length:7},(_,i)=>row&&row[i]!=null?row[i]:'');
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function prepareContentWrites(snapshot,delta){
 assert.ok(Array.isArray(snapshot),'Snapshot must be a grid beginning at A1');
 const keys=Array.from({length:433},(_,i)=>normalize(snapshot[i+4]).slice(0,4));
 assert.deepEqual(keys,delta.expectedOriginalKeys,'Existing A:D identities/types changed; stop');
 const writes=[],alreadyApplied=[];
 for(const u of delta.updates){
  const row=normalize(snapshot[u.row-1]),cell=row[u.column-1];
  assert.equal(row[2],u.field,'Field moved or replaced at row '+u.row);
  if(same(cell,u.after)){alreadyApplied.push({row:u.row,column:u.column});continue;}
  assert.ok(same(cell,u.before),'Concurrent cell conflict at row '+u.row+' column '+u.column+'; preserve it');
  writes.push({range:"'MyWellness Content'!"+String.fromCharCode(64+u.column)+u.row,values:[[u.after]]});
 }
 for(let i=0;i<delta.additionsRows.length;i++){
  const number=delta.rangeStartRow+i,target=delta.additionsRows[i],current=normalize(snapshot[number-1]);
  if(same(current,target)){alreadyApplied.push({row:number,append:true});continue;}
  assert.ok(current.every(v=>v===''),'Append range contains a different row at '+number+'; stop');
  writes.push({range:"'MyWellness Content'!A"+number+':G'+number,values:[target]});
 }
 // Deliberately excludes header notes and Links activation; root reviews those separately.
 return {status:'PRECONDITIONS PASS; NO WRITES EXECUTED',writes,alreadyApplied};
}
module.exports={prepareContentWrites};
