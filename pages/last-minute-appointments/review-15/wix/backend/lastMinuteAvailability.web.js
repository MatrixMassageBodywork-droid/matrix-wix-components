/*
 * MATRIX R15 Wix Classic Editor backend. NO LIVE INSTALL.
 * Square confirmed bookings + owner-editable Google Sheet source.
 * Personal calendar Busy blocks OPTIONAL; requests are never confirmations.
 */
import {webMethod,Permissions} from 'wix-web-module';
import {secrets} from 'wix-secrets-backend.v2';
import {elevate} from 'wix-auth';
import {fetch as wixFetch} from 'wix-fetch';
import {createSquareReadTransport} from './squareReadTransport.js';
import {buildLastMinuteFeed} from './lastMinuteCore.js';
import {readSquareRoster} from './squareRosterReader.js';
import {readSquareBookings} from './squareBookingsReader.js';
import {fromWeeklySheet} from './sheetScheduleReader.js';
import {MATRIX_SERVICE_MAP} from './serviceMap.js';

const LOCATION_ID='LGNQ4P8GPMSEQ';
const PAT_NAME='MATRIX_SQUARE_LM_PRODUCTION_PAT';
const SHEET_URL_NAME='MATRIX_R15_SHEET_BRIDGE_URL';
const SHEET_KEY_NAME='MATRIX_R15_SHEET_BRIDGE_KEY';
const ZONE='America/Chicago';
const FEED_ENABLED=false; // Activate only after live QA and exact-release approval.
const getSecretValue=elevate(secrets.getSecretValue);
let pending=null,cached=null,cachedAt=0;
function no(){
 const n=Date.now();
 return {status:'unavailable',generatedAt:new Date(n).toISOString(),
  expiresAt:new Date(n+30000).toISOString(),timezone:ZONE,slots:[]};
}
async function textSecret(name){
 const secret=await getSecretValue(name);
 const value=typeof secret==='string'?secret:secret&&typeof secret==='object'&&
  Object.prototype.hasOwnProperty.call(secret,'value')?secret.value:null;
 if(typeof value!=='string'||!value)throw Error('backend secret missing');
 return value;
}
async function sheetSource(){
 const [url,key]=await Promise.all([
  textSecret(SHEET_URL_NAME),textSecret(SHEET_KEY_NAME)
 ]);
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)||
    typeof key!=='string'||key.length<32||key.length>512)
   throw Error('source authorization invalid');
 // Google ContentService redirects to googleusercontent. Retrying the original
 // read-only POST once is safe if its transient response redirect fails.
 for(let attempt=0;attempt<2;attempt++){
  try{
   const response=await wixFetch(url,{
    method:'post',redirect:'follow',
    headers:{'Content-Type':'text/plain;charset=utf-8'},
    body:JSON.stringify({sentAt:new Date().toISOString(),sharedKey:key})
   });
   if(!response||!response.ok)throw Error('Google response unavailable');
   const json=await response.json();
   if(!json||json.status!=='ok'||json.timezone!==ZONE||
      !Array.isArray(json.staffDays))throw Error('weekly source unavailable');
   return json;
  }catch(_){
   if(attempt===1)throw Error('weekly Google source unavailable');
  }
 }
 throw Error('source absent');
}
async function compute(){
 const pat=await textSecret(PAT_NAME);
 if(pat.length<10||pat.length>4096)throw Error('Square access unavailable');
 const squareGet=createSquareReadTransport({accessToken:pat,fetchImpl:wixFetch});
 return buildLastMinuteFeed({
  locationId:LOCATION_ID,fetchJSON:squareGet,loadSheetSnapshot:sheetSource
 });
}
export const getLastMinuteFeed=webMethod(Permissions.Anyone,async()=>{
 if(!FEED_ENABLED)return no();
 const now=Date.now();
 if(cached&&cached.status==='ok'&&now-cachedAt<12000&&
    Date.parse(cached.expiresAt)>now+15000)return cached;
 if(!pending){
  pending=compute().then(result=>{
   if(result?.status==='ok'){cached=result;cachedAt=Date.now();}
   else cached=null;
   return result||no();
  }).catch(()=>{cached=null;return no();}).finally(()=>{pending=null;});
 }
 return JSON.parse(JSON.stringify(await pending));
});
export const getLastMinuteFeedForAdmin=webMethod(Permissions.Admin,async()=>{
 try{return await compute();}catch{return no();}
});
export const getLastMinutePreflightForAdmin=webMethod(Permissions.Admin,async()=>{
 let stage='square-secret',practitioners=0,datedHours=0;
 try{
  const pat=await textSecret(PAT_NAME);
  const squareGet=createSquareReadTransport({accessToken:pat,fetchImpl:wixFetch});
  stage='square-roster';
  const roster=await readSquareRoster({locationId:LOCATION_ID,fetchJSON:squareGet});
  practitioners=roster.ids.length;
  stage='square-bookings';
  await readSquareBookings({locationId:LOCATION_ID,fetchJSON:squareGet});
  stage='weekly-sheet';
  const sheet=await sheetSource();
  stage='verified-hours';
  const model=fromWeeklySheet({
    snapshot:sheet,roster:roster.ids,services:MATRIX_SERVICE_MAP,nowMs:Date.now()
  });
  datedHours=model.providers.reduce((sum,p)=>sum+Object.keys(p.days).length,0);
  return {status:'ready',stage:'complete',checkedAt:new Date().toISOString(),
   practitioners,providerDaysWithHours:datedHours,optionalPersonalBlocks:true};
 }catch(_){
  return {status:'blocked',stage,checkedAt:new Date().toISOString(),
   practitioners,providerDaysWithHours:datedHours};
 }
});
