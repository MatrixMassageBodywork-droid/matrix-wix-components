/*
 * MATRIX R16.3 — Replace only the existing R15 availability-binding block
 * inside the already-present $w.onReady on Wix page p8iyg.
 * Keep the original top-level getLastMinuteFeed import and add ONE top-level
 * import: import { session } from 'wix-storage-frontend';
 * Keep original $w.onReady, SEO/FAQ, other handlers and backend unchanged.
 * DO NOT paste the file wholesale over the Wix page.
 */
const matrixLastMinuteElement=$w('#matrixLastMinutePage');
let matrixAvailabilityPending=false;
let matrixCurrentPublicFeed=null;
const matrixAllowedFamilies=new Set(['all','massage','facials','head-spa','lashes','sauna','red-light']);
const matrixFamilySessionKey='matrix:lastminute:p8iyg:family';
function matrixRestoreFamily(){
 try {
  const stored=session.getItem(matrixFamilySessionKey);
  return matrixAllowedFamilies.has(stored)?stored:'all';
 }catch(_){return 'all';}
}
let matrixSelectedFamily=matrixRestoreFamily();
function matrixUnavailablePayload(){
 const t=Date.now();
 return {status:'unavailable',generatedAt:new Date(t).toISOString(),
  expiresAt:new Date(t+30000).toISOString(),
  timezone:'America/Chicago',slots:[]};
}
function matrixPresentAvailability(feed){
 matrixCurrentPublicFeed=feed||matrixUnavailablePayload();
 // One atomic element-attribute update avoids losing the choice on Wix's
 // private Preview iframe reconstruction. No customer/provider secrets.
 const packet={view:{selectedFamily:matrixSelectedFamily},feed:matrixCurrentPublicFeed};
 matrixLastMinuteElement.setAttribute('availability-data',JSON.stringify(packet));
}
async function matrixRefreshRequestTimes(){
 if(matrixAvailabilityPending)return;
 matrixAvailabilityPending=true;
 try{
  const result=await getLastMinuteFeed();
  matrixPresentAvailability(result||matrixUnavailablePayload());
 }catch{
  matrixPresentAvailability(matrixUnavailablePayload());
 }finally{matrixAvailabilityPending=false;}
}
// Capture service choice in parent page memory so the category survives when
// Wix replaces/remounts its custom-element iframe.
matrixLastMinuteElement.on('matrix-family-selected',(event)=>{
 const requested=event&&event.detail&&event.detail.family;
 if(!matrixAllowedFamilies.has(requested))return;
 if(matrixSelectedFamily===requested)return;
 matrixSelectedFamily=requested;
 try{session.setItem(matrixFamilySessionKey,requested);}catch(_){}
 // Immediately reflect selection in the single authoritative page-owned
 // transport attribute; next 60-second refresh updates only the feed value.
 matrixPresentAvailability(matrixCurrentPublicFeed||matrixUnavailablePayload());
});
matrixLastMinuteElement.on('matrix-availability-refresh',matrixRefreshRequestTimes);
// Keep exactly ONE initial fetch in the original page onReady.
matrixRefreshRequestTimes();
