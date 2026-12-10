/* Matrix landing-page controls V1. Additive candidate; installation required.
 * Uses the existing container-bound workbook, secret, trigger and coordinator.
 * No new OAuth scopes, recurring AI task, or timer trigger is required for page phases.
 */
const ML_HEADERS_V1={"Landing Page Settings":["Page","Landing page URL","Mode","Manual version","Fallback version","Temporary version","Override ends at (CT)","SEO title","SEO description","Pickup starts at (CT)","Pickup ends at (CT)","Notes"],"Landing Page Schedule":["Enabled","Schedule ID","Page","Version","Phase name","Start at (CT)","End at (CT)","Notes"],"Landing Page Content":["Page","Version","Field","Type","Value","Photo alt","Notes"],"Landing Page Offers":["Offer ID","Page","Include","Kind","Sort","Name","Description","Inclusions","Price","Duration minutes","Photo URL","Photo alt","Button","Destination","Start at (CT)","End at (CT)","Availability","Square item ID","Square variation ID","Square sync","Discount type","Sale price","Discount value","On expiry","Notes"],"Landing Page Links":["Enabled","Page","Version","Field","Offer ID","Exact words","Destination","Notes"],"Landing Page Status":["Area","State","Detail","Updated at (CT)","Revision"]};
const ML_LIMITS_V1={'Landing Page Settings':30,'Landing Page Schedule':300,'Landing Page Content':6000,'Landing Page Offers':500,'Landing Page Links':500};
function matrixLandingEnabled_(){return ['preview','live'].includes(PropertiesService.getScriptProperties().getProperty('MATRIX_LANDING_PAGES_MODE'));}
function matrixLandingEdit_(e){
  if(typeof matrixMyWellnessEditV1_==='function'&&matrixMyWellnessEditV1_(e))return true;
  if(typeof matrixVirtualCareEditV1_==='function'&&matrixVirtualCareEditV1_(e))return true;
  const name=e.range.getSheet().getName();
  if(!Object.prototype.hasOwnProperty.call(ML_LIMITS_V1,name))return false;
  if(e.range.getLastRow()>=4&&e.range.getColumn()<=ML_HEADERS_V1[name].length)matrixWebsiteQueueMany_(e.source,['landingPages']);
  return true;
}
function matrixLandingStatus_(ss,state,detail,revision){
  const tab=ss.getSheetByName('Landing Page Status');if(!tab)throw Error('Landing Page Status tab is missing.');
  tab.getRange('B5:E5').setValues([[String(state).slice(0,100),String(detail||'').slice(0,500),new Date(),String(revision||'')]]);
}
function matrixLandingRows_(ss,name){
  const tab=ss.getSheetByName(name),h=ML_HEADERS_V1[name],max=ML_LIMITS_V1[name];
  if(!tab||JSON.stringify(tab.getRange(4,1,1,h.length).getValues()[0])!==JSON.stringify(h))throw Error('Keep the '+name+' headers unchanged.');
  const last=tab.getLastRow();if(last>max+4)throw Error(name+': supported row capacity exceeded.');
  if(last<5)return [];
  return tab.getRange(5,1,last-4,h.length).getValues().map((r,i)=>({r,row:i+5})).filter(x=>x.r.some(v=>v!==''&&v!==null&&v!==false));
}
function matrixLandingDate_(v,optional){
  if((v===''||v===null)&&optional)return null;
  if(!(v instanceof Date)||!Number.isFinite(v.getTime()))throw Error('Use a real date/time cell in Central Time.');
  return v.toISOString(); // Native Date retains hour/minute; unlike the existing day-only campaign converter.
}
function matrixLandingMoney_(v){
  if(v===''||v===null)return null;
  if(typeof v!=='number'||!Number.isFinite(v)||v<0||Math.abs(v*100-Math.round(v*100))>0.000001)throw Error('Use a numeric dollar amount with at most two decimal places.');
  return Math.round(v*100);
}
function matrixLandingString_(v){return v===null||v===undefined?'':String(v).trim();}
function matrixLandingCheck_(v){if(![true,false,''].includes(v))throw Error('Use the checkbox.');return v===true;}
function matrixLandingCandidate_(ss){
  if(!ss||ss.getId()!==MATRIX_PROMO_SHEET||ss.getSpreadsheetTimeZone()!=='America/Chicago')throw Error('Wrong workbook or time zone.');
  const s={version:1,pages:[],schedules:[],content:[],offers:[],links:[],pickups:[]};
  function rows(name,fn){for(const {r,row} of matrixLandingRows_(ss,name)){try{fn(r);}catch(error){throw Error(name+' row '+row+': '+error.message);}}}
  rows('Landing Page Settings',r=>{
    s.pages.push({page:matrixLandingString_(r[0]),url:matrixLandingString_(r[1]),mode:matrixLandingString_(r[2]),manualVersion:matrixLandingString_(r[3]),fallbackVersion:matrixLandingString_(r[4]),overrideVersion:matrixLandingString_(r[5]),overrideUntil:matrixLandingDate_(r[6],true)||'',seoTitle:matrixLandingString_(r[7]),seoDescription:matrixLandingString_(r[8])});
    if(r[9]!==''||r[10]!==''){
      s.pickups.push({page:matrixLandingString_(r[0]),startAt:matrixLandingDate_(r[9]),endAt:matrixLandingDate_(r[10])});
    }
  });
  rows('Landing Page Schedule',r=>{
    if(!matrixLandingCheck_(r[0]))return;
    s.schedules.push({enabled:true,id:matrixLandingString_(r[1]),page:matrixLandingString_(r[2]),version:matrixLandingString_(r[3]),name:matrixLandingString_(r[4]),startAt:matrixLandingDate_(r[5]),endAt:matrixLandingDate_(r[6])});
  });
  rows('Landing Page Content',r=>{
    const kind=matrixLandingString_(r[3]);
    // Multiline text is preserved. Do not execute text as markup or formulas.
    s.content.push({page:matrixLandingString_(r[0]),version:matrixLandingString_(r[1]),field:matrixLandingString_(r[2]),kind,value:kind==='BOOLEAN'?r[4]:String(r[4]??''),alt:matrixLandingString_(r[5])});
  });
  rows('Landing Page Offers',r=>{
    if(!matrixLandingCheck_(r[2]))return; // Unfinished disabled rows are safe to draft.
    if(['HOLD','DRAFT'].includes(matrixLandingString_(r[16])))return; // Held legacy drafts may contain historical display-only commercial strings.
    const duration=r[9]===''?null:r[9];
    s.offers.push({id:matrixLandingString_(r[0]),page:matrixLandingString_(r[1]),enabled:true,kind:matrixLandingString_(r[3]),sort:r[4],name:matrixLandingString_(r[5]),description:matrixLandingString_(r[6]),inclusions:matrixLandingString_(r[7]),priceCents:matrixLandingMoney_(r[8]),durationMinutes:duration,photo:matrixLandingString_(r[10]),photoAlt:matrixLandingString_(r[11]),button:matrixLandingString_(r[12]),destination:matrixLandingString_(r[13]),startAt:matrixLandingDate_(r[14],true),endAt:matrixLandingDate_(r[15],true),availability:matrixLandingString_(r[16]),squareItemId:matrixLandingString_(r[17]),squareVariationId:matrixLandingString_(r[18]),syncMode:matrixLandingString_(r[19]),discountType:matrixLandingString_(r[20]),salePriceCents:matrixLandingMoney_(r[21]),discountValue:matrixLandingString_(r[22]),onExpiry:matrixLandingString_(r[23])});
  });
  rows('Landing Page Links',r=>{
    if(!matrixLandingCheck_(r[0]))return;
    s.links.push({enabled:true,page:matrixLandingString_(r[1]),version:matrixLandingString_(r[2]),field:matrixLandingString_(r[3]),offerId:matrixLandingString_(r[4]),words:matrixLandingString_(r[5]),destination:matrixLandingString_(r[6])});
  });
  if(typeof matrixMyWellnessAppendV1_==='function')matrixMyWellnessAppendV1_(ss,s);
  if(typeof matrixVirtualCareAppendV1_==='function')matrixVirtualCareAppendV1_(ss,s);
  return MATRIX_LANDING_CORE_V1.cleanSnapshot(s);
}
function matrixLandingTransport_(mode,body){
  const key=PropertiesService.getScriptProperties().getProperty('MATRIX_PROMOTION_SYNC_V1');
  if(!['preview','live'].includes(mode)||!key||!/^[0-9a-f]{64}$/i.test(key))throw Error('Landing connection is not configured.');
  const payload=JSON.stringify({...body,version:1,mode});if(payload.length>360000)throw Error('Landing snapshot exceeds the current CMS item capacity. Split the integration by page before expanding further.');
  const response=UrlFetchApp.fetch('https://www.matrixmassage.net/'+(mode==='preview'?'_functions-dev':'_functions')+'/matrixLandingPages',{method:'post',contentType:'application/json',headers:{'X-Matrix-Promotion-Key':key},payload,muteHttpExceptions:true,followRedirects:false,validateHttpsCertificates:true});
  let data;try{data=JSON.parse(response.getContentText());}catch(_){throw Error('Landing endpoint did not return verified JSON.');}
  if(response.getResponseCode()!==200||data.ok!==true||data.mode!==mode)throw Error('Landing connection returned HTTP '+response.getResponseCode()+'.');
  return data;
}
function matrixLandingUpdateLocked_(ss){
  let attempted=false;
  try{
    const mode=PropertiesService.getScriptProperties().getProperty('MATRIX_LANDING_PAGES_MODE');
    if(!['preview','live'].includes(mode))throw Error('Landing controls are staged; connection is disabled.');
    if(typeof matrixLegacySeasonalPrepareLockedV1_==='function')matrixLegacySeasonalPrepareLockedV1_(ss);
    const snapshot=matrixLandingCandidate_(ss),revision=String(Date.now())+'-'+Utilities.getUuid();
    matrixLandingStatus_(ss,'UPDATING / VERIFYING','Saving validated landing content.',revision);SpreadsheetApp.flush();
    attempted=true;
    try{matrixLandingTransport_(mode,{action:'apply',revision,snapshot});}catch(_){/* Read back before any retry; never blindly duplicate a write. */}
    const saved=matrixLandingTransport_(mode,{action:'read'});
    if(saved.revision!==revision||JSON.stringify(saved.snapshot)!==JSON.stringify(snapshot))throw Error('Readback did not match. Check the saved revision before retrying.');
    matrixLandingStatus_(ss,mode==='live'?'LIVE CONTENT VERIFIED':'PRIVATE PREVIEW VERIFIED','Content snapshot verified. Square-linked prices/durations remain hidden until a matching private Square verification receipt exists.',revision);
    return {mode,revision,pages:snapshot.pages.length,offers:snapshot.offers.length};
  }catch(error){matrixLandingStatus_(ss,attempted?'SYNC UNCONFIRMED':'NOT UPDATED',String(error.message).slice(0,400));throw error;}
}
function matrixLandingSyncNow(){return matrixWebsiteQueueMany_(SpreadsheetApp.getActiveSpreadsheet(),['landingPages']);}
function matrixLandingValidateOnly(){const snapshot=matrixLandingCandidate_(SpreadsheetApp.getActiveSpreadsheet());return {valid:true,pages:snapshot.pages.length,offers:snapshot.offers.length,schedules:snapshot.schedules.length,contentFields:snapshot.content.length};}

