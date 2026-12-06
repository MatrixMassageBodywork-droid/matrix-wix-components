/*
 * MATRIX Velo Classic Editor — isolated last-minute public web method.
 * R11: installer requires owner-approved long-lived own-seller Square token
 * in backend secrets (Square says single-seller production PAT is permitted),
 * and a separate authenticated owner-only Google Apps Script bridge.
 * INSTALL ONLY after read-only seller Square auth + private calendar/room
 * coverage are verified. This file is NOT installed on the live site.
 * This public method accepts no user-provided Square paths, data or IDs.
 * No raw staff/booking data or Square bearer token is ever returned.
 */
import {webMethod,Permissions} from '@wix/web-methods';
import {secrets} from '@wix/secrets';
import {auth} from '@wix/essentials';
import wixData from 'wix-data';
import {fetch as wixFetch} from 'wix-fetch';

import {createSquareReadTransport} from './squareReadTransport.js';
import {buildLastMinuteFeed} from './lastMinuteCore.js';

const LOCATION_ID='LGNQ4P8GPMSEQ'; // private backend-only
const CONTROL_COLLECTION='MatrixLastMinutePrivateCoverage';
const SECRET_NAME='MATRIX_SQUARE_LM_READ_ONLY_TOKEN';
const FEED_ENABLED=false; // RELEASE GATE: publish only after full QA/authorization.
const GOOGLE_BRIDGE_URL_SECRET='MATRIX_R11_GOOGLE_BRIDGE_URL';
const GOOGLE_BRIDGE_KEY_SECRET='MATRIX_R11_GOOGLE_BRIDGE_KEY';
const ZONE='America/Chicago';
const getSecretValue=auth.elevate(secrets.getSecretValue);
let active=null,cached=null,cachedAt=0;
function unavailable(){
 const n=Date.now();
 return {status:'unavailable',generatedAt:new Date(n).toISOString(),
   expiresAt:new Date(n+30000).toISOString(),timezone:ZONE,slots:[]};
}
async function readControlRows(){
 let page=await wixData.query(CONTROL_COLLECTION).limit(1000).find({suppressAuth:true});
 const rows=[];
 for(let guard=0;guard<20;guard++){
  if(!page||!Array.isArray(page.items))throw Error('private schedule unavailable');
  for(const item of page.items){
    // Whitelist private fields before forwarding to the internal decoder.
    const {kind,enabled,providerKey,localDate,covered,
      personalBlockCoverageVerified,recurringCoverageVerified,lastReconciledAt,
      workIntervalsJson,blockIntervalsJson,
      serviceKey,serviceName,family,durationMinutes,beforeBufferMinutes,
      afterBufferMinutes,eligibleProviderKeysJson,
      roomOccupancyCovered,ownerHandoffCovered,ownerProviderKey,
      ownerApproved,googleCanonicalConfirmed,squareLegacyReconciled,
      ownerMassageVariationIdsJson,wellnessOpenIntervalsJson,
      sharedBusyJson,saunaBusyJson,redLightBusyJson,
      saunaTurnoverMinutes,redLightTurnoverMinutes}=item;
    rows.push({kind,enabled,providerKey,localDate,covered,
      personalBlockCoverageVerified,recurringCoverageVerified,lastReconciledAt,
      workIntervalsJson,blockIntervalsJson,
      serviceKey,serviceName,family,durationMinutes,beforeBufferMinutes,
      afterBufferMinutes,eligibleProviderKeysJson,
      roomOccupancyCovered,ownerHandoffCovered,ownerProviderKey,
      ownerApproved,googleCanonicalConfirmed,squareLegacyReconciled,
      ownerMassageVariationIdsJson,wellnessOpenIntervalsJson,
      sharedBusyJson,saunaBusyJson,redLightBusyJson,
      saunaTurnoverMinutes,redLightTurnoverMinutes});
  }
  if(rows.length>10000)throw Error('too many private coverage rows');
  if(!page.hasNext())return rows;
  page=await page.next();
 }
 throw Error('incomplete private CMS pagination');
}
async function readGoogleBridge(){
 const [urlSecret,keySecret]=await Promise.all([
   getSecretValue(GOOGLE_BRIDGE_URL_SECRET),getSecretValue(GOOGLE_BRIDGE_KEY_SECRET)
 ]);
 const url=urlSecret&&urlSecret.value,key=keySecret&&keySecret.value;
 if(typeof url!=='string'||!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)||
    typeof key!=='string'||key.length<32||key.length>512)throw Error('Google bridge authorization incomplete');
 const response=await wixFetch(url,{
   method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({sentAt:new Date().toISOString(),sharedKey:key})
 });
 if(!response||!response.ok)throw Error('Google calendar transport failed');
 const data=await response.json();
 if(!data||data.status!=='ok')throw Error('Google calendar coverage unavailable');
 return data;
}
async function compute(){
 const secret=await getSecretValue(SECRET_NAME);
 if(!secret||typeof secret.value!=='string')throw Error('Square seller authorization not configured');
 const squareGet=createSquareReadTransport({accessToken:secret.value,fetchImpl:wixFetch});
 return buildLastMinuteFeed({
   locationId:LOCATION_ID,fetchJSON:squareGet,loadPrivateRows:readControlRows,
   loadGoogleBridge:readGoogleBridge
 });
}
export const getLastMinuteFeed=webMethod(Permissions.Anyone,async()=>{
 if(!FEED_ENABLED)return unavailable();
 const now=Date.now();
 if(cached&&cached.status==='ok'&&now-cachedAt<15000&&
    Date.parse(cached.expiresAt)>now+15000)return cached;
 if(!active){
  active=compute().then(value=>{
    if(value&&value.status==='ok'){
      cached=value;cachedAt=Date.now();
    }else cached=null;
    return value;
  }).catch(()=>{
    cached=null;return unavailable();
  }).finally(()=>{active=null;});
 }
 const output=await active;
 // Defensively copy the already sanitized, serializable public envelope.
 return JSON.parse(JSON.stringify(output||unavailable()));
});

// Private signed-in site-admin diagnostic. Never returns raw bookings, events, staff or tokens.
export const getLastMinuteFeedForAdmin=webMethod(Permissions.Admin,async()=>{
 try{return await compute();}catch(_){return unavailable();}
});
