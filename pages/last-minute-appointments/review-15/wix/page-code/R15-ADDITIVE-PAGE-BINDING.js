/*
 * MATRIX R15 — add only these statements to existing Wix page p8iyg.
 * Place import at TOP LEVEL. Place binding statements INSIDE the existing
 * $w.onReady callback, after the active SEO-markup assignment.
 * DO NOT paste this entire file over the page, add a second onReady,
 * overwrite SEO/FAQ markup, or modify unrelated page handlers.
 */
import {getLastMinuteFeed} from 'backend/lastMinuteAvailability.web';

// BEGIN add inside existing $w.onReady:
const matrixLastMinuteElement=$w('#matrixLastMinutePage');
let matrixAvailabilityPending=false;
function matrixUnavailablePayload(){
 const t=Date.now();
 return {status:'unavailable',generatedAt:new Date(t).toISOString(),
  expiresAt:new Date(t+30000).toISOString(),
  timezone:'America/Chicago',slots:[]};
}
async function matrixRefreshRequestTimes(){
 if(matrixAvailabilityPending)return;
 matrixAvailabilityPending=true;
 try{
  const result=await getLastMinuteFeed();
  matrixLastMinuteElement.setAttribute(
   'availability-data',JSON.stringify(result||matrixUnavailablePayload())
  );
 }catch{
  matrixLastMinuteElement.setAttribute(
   'availability-data',JSON.stringify(matrixUnavailablePayload())
  );
 }finally{matrixAvailabilityPending=false;}
}
matrixLastMinuteElement.on('matrix-availability-refresh',matrixRefreshRequestTimes);
// Custom element may mount before onReady registration.
matrixRefreshRequestTimes();
// END add inside existing $w.onReady.
