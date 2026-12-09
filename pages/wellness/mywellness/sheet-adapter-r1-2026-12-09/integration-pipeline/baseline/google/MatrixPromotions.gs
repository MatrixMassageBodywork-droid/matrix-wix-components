// MATRIX-PROMO-01 / V1. No credentials. Shared deterministic validation.
const PAGE_KEYS = ['home','massage','headspa','facials','beauty','lashes','giftcards'];
const HOST = /^(?:https:\/\/)(?:www\.matrixmassage\.net|matrixmassage\.net|book\.squareup\.com|squareup\.com|www\.squareup\.com|checkout\.square\.site|square\.link)(?:[/?#][^\s\\<>"']*)?$/i;
function safeHref(s) {
  return typeof s === 'string' && s.length <= 1500 && HOST.test(s) && !/[\u0000-\u001f\u007f]|%0[ad]/i.test(s);
}
function copyText(s, n, field, row) {
  if (typeof s !== 'string' || s.trim() !== s || !s || [...s].length > n || /[<>\u0000-\u001f\u007f]/.test(s)) throw new Error(`Campaign ${row}: invalid ${field} (1–${n} plain-text characters).`);
  return s;
}
function time(s,row) {
  if(typeof s !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(s)) throw new Error(`Campaign ${row}: invalid date.`);
  const t=Date.parse(s); if(!Number.isFinite(t)||new Date(t).toISOString()!==s) throw new Error(`Campaign ${row}: invalid date.`); return t;
}
function validateSnapshot(input) {
  if(!input || input.version!==1 || typeof input.enabled!=='boolean' || !Array.isArray(input.promotions) || input.promotions.length>100 || typeof input.revision!=='string' || !/^[a-f0-9-]{36}$/i.test(input.revision)) throw new Error('Invalid snapshot.');
  if(!input.enabled) return {version:1,revision:input.revision,enabled:false,promotions:[]};
  const promotions=input.promotions.map((p,i)=>{
    if(!p || typeof p!=='object') throw new Error(`Campaign ${i+1}: invalid row.`);
    const row=i+1, start=time(p.startAt,row), end=time(p.endAt,row);
    if(end<=start) throw new Error(`Campaign ${row}: end must follow start.`);
    if(!Array.isArray(p.pages)||!p.pages.length||p.pages.some(x=>!PAGE_KEYS.includes(x))||new Set(p.pages).size!==p.pages.length) throw new Error(`Campaign ${row}: select supported pages.`);
    if(!safeHref(p.href)) throw new Error(`Campaign ${row}: invalid or unapproved HTTPS destination.`);
    return {startAt:p.startAt,endAt:p.endAt,title:copyText(p.title,60,'headline',row),body:copyText(p.body,120,'message',row),cta:copyText(p.cta,24,'button label',row),href:p.href,pages:PAGE_KEYS.filter(x=>p.pages.includes(x))};
  });
  for(let i=0;i<promotions.length;i++) for(let j=i+1;j<promotions.length;j++){
    const a=promotions[i],b=promotions[j];
    if(Date.parse(a.startAt)<Date.parse(b.endAt)&&Date.parse(b.startAt)<Date.parse(a.endAt)&&a.pages.some(x=>b.pages.includes(x))) throw new Error(`Campaigns ${i+1} and ${j+1}: overlapping date/page selections.`);
  }
  return {version:1,revision:input.revision,enabled:true,promotions};
}
function selectPromotion(snapshot,page,now=Date.now()) {
  if(!PAGE_KEYS.includes(page)||!Number.isFinite(now)) return null;
  const s=validateSnapshot(snapshot); if(!s.enabled) return null;
  const p=s.promotions.find(x=>x.pages.includes(page)&&Date.parse(x.startAt)<=now&&now<Date.parse(x.endAt));
  return p?{title:p.title,body:p.body,cta:p.cta,href:p.href,endAt:p.endAt}:null;
}

// Apps Script container-bound to the exact private spreadsheet.
const MATRIX_PROMO_SHEET='1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg';
const MATRIX_PROMO_TZ='America/Chicago';
const MATRIX_PROMO_HEADER=['Campaign name','Enabled','Start date (CT)','Last day (CT)','Headline','Short message','Button label','Destination URL','Home','Massage','Head Spa','Facials','Spa & Beauty','Lashes','Gift Cards'];
const MATRIX_PROMO_LIVE_URL='https://www.matrixmassage.net/_functions/matrixPromotionApply';
const MATRIX_PROMO_TEST_URL='https://www.matrixmassage.net/_functions-dev/matrixPromotionApply';
function matrixPromoDate_(value,lastDay){
  if(!(value instanceof Date)||!Number.isFinite(value.getTime()))throw new Error('Use valid date cells.');
  let date=Utilities.formatDate(value,MATRIX_PROMO_TZ,'yyyy-MM-dd');
  if(lastDay){const d=new Date(date+'T00:00:00.000Z');d.setUTCDate(d.getUTCDate()+1);date=d.toISOString().slice(0,10);}
  return Utilities.parseDate(date,MATRIX_PROMO_TZ,'yyyy-MM-dd').toISOString();
}
function matrixPromoCandidate_(ss,revision){
  if(ss.getId()!==MATRIX_PROMO_SHEET||ss.getSpreadsheetTimeZone()!==MATRIX_PROMO_TZ)throw new Error('Wrong sheet or time zone.');
  const ctrl=ss.getSheetByName('Control'),tab=ss.getSheetByName('Promotions');
  const enabled=ctrl.getRange('B3').getValue();
  if(typeof enabled!=='boolean')throw new Error('Show promotions must be a checkbox.');
  const snap={version:1,revision,enabled,promotions:[]};
  if(!enabled)return validateSnapshot(snap); // Emergency OFF always works, even with unfinished rows.
  const headers=tab.getRange(1,1,1,15).getValues()[0];if(JSON.stringify(headers)!==JSON.stringify(MATRIX_PROMO_HEADER))throw new Error('Promotion columns changed. Restore the header.');
  const last=tab.getLastRow();if(last>101)throw new Error('Maximum 100 campaign rows in V1.');
  if(last<2)return validateSnapshot(snap);
  const rows=tab.getRange(2,1,last-1,15).getValues();
  rows.forEach((r,i)=>{
    if(r[1]===false||r[1]==='')return;
    try{
      if(r[1]!==true||typeof r[0]!=='string'||!r[0].trim())throw new Error('Enabled checkbox and campaign name required.');
      if(r.slice(8).some(v=>v!==true&&v!==false&&v!==''))throw new Error('Use page checkboxes.');
      const p={startAt:matrixPromoDate_(r[2],false),endAt:matrixPromoDate_(r[3],true),title:String(r[4]).trim(),body:String(r[5]).trim(),cta:String(r[6]).trim(),href:String(r[7]).trim(),pages:PAGE_KEYS.filter((_,j)=>r[8+j]===true)};
      validateSnapshot({version:1,revision,enabled:true,promotions:[p]});snap.promotions.push(p);
    }catch(e){throw new Error('Promotions row '+(i+2)+': '+e.message);}
  });
  return validateSnapshot(snap);
}
function matrixPromoTransport_(mode,action,snapshot){
  const props=PropertiesService.getScriptProperties(), key=props.getProperty('MATRIX_PROMOTION_SYNC_V1');
  if(!key||!(/^[0-9a-f]{64}$/i.test(key)))throw new Error('Connection key missing.');
  if(mode!=='live'&&mode!=='test')throw new Error('Connection mode missing.');
  const url=mode==='live'?MATRIX_PROMO_LIVE_URL:MATRIX_PROMO_TEST_URL;
  const payload={mode,action};if(snapshot)payload.snapshot=snapshot;
  const res=UrlFetchApp.fetch(url,{method:'post',contentType:'application/json',headers:{'X-Matrix-Promotion-Key':key},payload:JSON.stringify(payload),muteHttpExceptions:true,followRedirects:false,validateHttpsCertificates:true});
  let data;try{data=JSON.parse(res.getContentText());}catch(_){throw new Error('Connection response is not verified JSON.');}
  if(res.getResponseCode()!==200||data.ok!==true||data.mode!==mode)throw new Error('Connection not verified (HTTP '+res.getResponseCode()+'). '+(res.getResponseCode()===400?String(data.error||'').slice(0,150):''));
  return data.snapshot;
}
// Keep the existing owner-installed trigger. It now routes normal edits automatically.
function matrixPromoApplyEdit(e){
  if(!e||!e.range||!e.source||e.source.getId()!==MATRIX_PROMO_SHEET)return;
  const name=e.range.getSheet().getName();
  if(typeof matrixLegacySeasonalEditV1_==='function'&&matrixLegacySeasonalEditV1_(e))return;
  if(typeof matrixLandingEnabled_==='function'&&matrixLandingEnabled_()&&matrixLandingEdit_(e))return;
  // New streams are inert until the explicit preview/live property is set.
  if(typeof matrixCampaignEnabled_==='function'&&matrixCampaignEnabled_()){
    const r=e.range,last=r.getLastRow(),first=r.getColumn(),end=r.getLastColumn();
    if(name==='Black Friday Offers'||name==='Black Friday Page'){if(last>=4&&first<=(name==='Black Friday Offers'?16:6))matrixWebsiteQueueMany_(e.source,['blackFriday']);return;}
    if(name==='Cyber Monday Page'){if(last>=4&&first<=6)matrixWebsiteQueueMany_(e.source,['cyberPage']);return;}
    if(name==='Promotion Links'){if(last>=4&&first<=6)matrixWebsiteQueueMany_(e.source,['blackFriday','cyberPage']);return;}
    if(name==='Cyber Monday Offers'){if(last>=4&&first<=12&&end>=1)matrixWebsiteQueueMany_(e.source,['cyber','cyberPage']);return;}
    if(name==='Photo Library'&&first<=3&&end>=1){matrixWebsiteQueueMany_(e.source,['cyber','blackFriday']);return;}
  }
  // Cyber queues through the same coordinator; do not hold an outer lock around this dispatch.
  if(name==='Cyber Monday Offers'){
    if(typeof matrixCyberOfferEdit_==='function')matrixCyberOfferEdit_(e);
    return;
  }
  const row=e.range.getRow(),column=e.range.getColumn();
  const lastRow=row+e.range.getNumRows()-1,lastColumn=column+e.range.getNumColumns()-1;
  // Formula previews in Photo Library column D are display-only; A:C feed Cyber images.
  const imageEdit=(name==='Photo Library'||name==='Image Settings')&&column<=3&&lastColumn>=1;
  if(imageEdit){matrixWebsiteQueueSync_(e.source,'cyber');return;}
  const campaignEdit=name==='Promotions'&&lastRow>=1&&column<=15&&lastColumn>=1;
  const masterEdit=name==='Control'&&row<=3&&lastRow>=3&&column<=2&&lastColumn>=2;
  const retryEdit=name==='Control'&&row<=2&&lastRow>=2&&column<=2&&lastColumn>=2&&e.source.getSheetByName('Control').getRange('B2').getValue()===true;
  if(campaignEdit||masterEdit||retryEdit)matrixPromoSync_(e.source);
}
// Requested/processed generations coalesce edits across both tabs under one existing lock.
// Mark the request before waiting: the current lock holder can finish it even if this waiter times out.
const MATRIX_WEBSITE_STREAMS=['banners','cyberPreview','cyber','blackFriday','cyberPage','landingPages'];
function matrixWebsiteQueueSync_(ss,stream){return matrixWebsiteQueueMany_(ss,[stream]);}
function matrixWebsiteQueueMany_(ss,streams){
  if(!ss||ss.getId()!==MATRIX_PROMO_SHEET||!Array.isArray(streams)||!streams.length||streams.some(stream=>!MATRIX_WEBSITE_STREAMS.includes(stream)))throw new Error('Wrong workbook or update stream.');
  const stream=streams[0],props=PropertiesService.getScriptProperties();
  for(const requested of streams)props.setProperty('MATRIX_WEBSITE_REQUEST_'+requested,Utilities.getUuid());
  const lock=LockService.getScriptLock();
  try{lock.waitLock(30000);}catch(_){
    // Do not clear the request or overwrite the active worker's status.
    return {ok:false,queued:true,stream};
  }
  try{return matrixWebsiteDrainLocked_(ss,stream);}
  finally{SpreadsheetApp.flush();lock.releaseLock();}
}
function matrixWebsitePendingStatus_(ss,stream){
  if(stream==='landingPages'){matrixLandingStatus_(ss,'UPDATE PENDING','Newer spreadsheet edits are waiting.');return;}
  if(stream==='blackFriday'||stream==='cyberPage'){matrixCampaignStatus_(ss,stream,'UPDATE PENDING — newer spreadsheet edits are waiting.');return;}
  const target=stream==='banners'?ss.getSheetByName('Control').getRange('B4'):ss.getSheetByName('Cyber Monday Offers').getRange('B3');
  target.setValue('UPDATE PENDING — newer spreadsheet edits are waiting.');
}
function matrixWebsiteDrainLocked_(ss,requestedStream){
  const props=PropertiesService.getScriptProperties(),results={};
  const started=Date.now();
  while(true){
    const pending=MATRIX_WEBSITE_STREAMS.filter(stream=>{
      const token=props.getProperty('MATRIX_WEBSITE_REQUEST_'+stream);
      return token&&token!==props.getProperty('MATRIX_WEBSITE_PROCESSED_'+stream);
    });
    if(!pending.length)return results[requestedStream]||{ok:true,alreadyHandled:true,stream:requestedStream};
    for(const stream of pending){
      // Check before every worker, leaving time for its apply/read and initial lock wait.
      // Sustained edits must remain visibly pending rather than falsely verified at the time limit.
      if(Date.now()-started>=180000){
        MATRIX_WEBSITE_STREAMS.forEach(waiting=>{
          const request=props.getProperty('MATRIX_WEBSITE_REQUEST_'+waiting);
          if(request&&request!==props.getProperty('MATRIX_WEBSITE_PROCESSED_'+waiting))matrixWebsitePendingStatus_(ss,waiting);
        });
        return {ok:false,queued:true,stream:requestedStream};
      }
      const token=props.getProperty('MATRIX_WEBSITE_REQUEST_'+stream);
      try{
        if(stream==='landingPages'){
          if(typeof matrixLandingUpdateLocked_!=='function')throw new Error('Landing-page synchronization source missing.');
          results[stream]={ok:true,...matrixLandingUpdateLocked_(ss)};
        }else if(stream==='banners')results[stream]=matrixPromoSyncLocked_(ss);
        else if(stream==='blackFriday'||stream==='cyberPage'){
          if(typeof matrixCampaignUpdateLocked_!=='function')throw new Error('Campaign page synchronization source missing.');
          results[stream]={ok:true,...matrixCampaignUpdateLocked_(stream,ss)};
        }else{
          if(typeof matrixCyberOfferUpdateLocked_!=='function')throw new Error('Cyber Monday synchronization source is missing.');
          results[stream]={ok:true,...matrixCyberOfferUpdateLocked_(stream==='cyberPreview',ss)};
        }
      }catch(error){results[stream]={ok:false,error:String(error.message||error).slice(0,180)};}
      // Acknowledge this captured request, not the latest token. Never delete a dirty marker:
      // an edit arriving between comparison and deletion would otherwise be lost.
      props.setProperty('MATRIX_WEBSITE_PROCESSED_'+stream,token);
      if(props.getProperty('MATRIX_WEBSITE_REQUEST_'+stream)!==token)matrixWebsitePendingStatus_(ss,stream);
    }
  }
}
function matrixPromoSync_(ss){return matrixWebsiteQueueSync_(ss,'banners');}
function matrixPromoSyncLocked_(ss){
  const c=ss.getSheetByName('Control');
  let candidate=null,mode=null,verified=false,attempted=false;
  try{
    c.getRange('B4').setValue('CHECKING / UPDATING AUTOMATICALLY');SpreadsheetApp.flush();
    mode=PropertiesService.getScriptProperties().getProperty('MATRIX_PROMOTION_MODE');
    if(!['live','test'].includes(mode))throw new Error('Automatic updates are not live yet.');
    candidate=matrixPromoCandidate_(ss,Utilities.getUuid());
    attempted=true;
    try{const saved=matrixPromoTransport_(mode,'apply',candidate);verified=JSON.stringify(saved)===JSON.stringify(candidate);}catch(_){/* No second write. Read back before any retry. */}
    if(!verified){try{verified=JSON.stringify(matrixPromoTransport_(mode,'read'))===JSON.stringify(candidate);}catch(_){} }
    if(!verified)throw new Error('Readback not confirmed. Last live update is uncertain; check before retrying.');
    c.getRange('B4').setValue(mode==='test'?'QA VERIFIED — TEST ONLY':candidate.enabled?'AUTOMATIC UPDATES ON / VERIFIED':'ALL BANNERS OFF / VERIFIED');
    c.getRange('B5').setValue(Utilities.formatDate(new Date(),MATRIX_PROMO_TZ,'yyyy-MM-dd HH:mm:ss'));
    c.getRange('B6').setValue(candidate.revision);
    return {ok:true,mode,revision:candidate.revision,enabled:candidate.enabled,count:candidate.promotions.length};
  }catch(error){
    const message=String(error.message||error).slice(0,180);
    c.getRange('B4').setValue((attempted?'SYNC UNCERTAIN — ':'NOT UPDATED — ')+message);
    return {ok:false,attempted,error:message};
  }finally{c.getRange('B2').setValue(false);SpreadsheetApp.flush();}
}
// Optional one-time launch/recovery command. Everyday sheet edits use the existing trigger.
function matrixPromoSyncNow(){
  const result=matrixPromoSync_(SpreadsheetApp.getActiveSpreadsheet());
  if(!result.ok&&!result.queued)throw new Error(result.error);
  return result;
}
function matrixPromoInstallTrigger(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();if(ss.getId()!==MATRIX_PROMO_SHEET)throw new Error('Wrong workbook.');
  const existing=ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='matrixPromoApplyEdit');
  if(existing.length>1)throw new Error('Duplicate triggers. Stop for evidence.');
  if(existing.length===0)ScriptApp.newTrigger('matrixPromoApplyEdit').forSpreadsheet(ss).onEdit().create();
}
function matrixPromoReadOnlyStatus(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();if(ss.getId()!==MATRIX_PROMO_SHEET)throw new Error('Wrong workbook.');
  const mode=PropertiesService.getScriptProperties().getProperty('MATRIX_PROMOTION_MODE');
  const snap=matrixPromoTransport_(mode,'read');
  if(!snap)throw new Error('No snapshot.');
  const s=validateSnapshot(snap);return {mode,revision:s.revision,enabled:s.enabled,scheduledCount:s.promotions.length};
}

// Shared image choices remain in this same workbook. No Drive scopes or image-server fetches.
const MATRIX_IMAGE_LIBRARY_HEADER=['Key','Public HTTPS image URL','Alt text'];
const MATRIX_IMAGE_SETTINGS_HEADER=['Setting','Image reference','Alt override'];
const MATRIX_IMAGE_SETTING_KEYS=['Cyber Monday hero/background','Cyber Monday logo'];
const MATRIX_IMAGE_DEFAULTS=[
  ['Massage','https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/massage-720.webp','Hands working across the shoulder during a Matrix massage'],
  ['Facial','https://static.wixstatic.com/media/e4cc43_f112c91dabaf413ea182eda711c97cb8~mv2.jpg','Facial treatment at Matrix Massage & Bodywork'],
  ['Head Spa','https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@f9c063da3d7970ff13667252772af99c2874585e/pages/spa-beauty/head-spa/assets/review-2/matrix-waterfall.webp','Waterfall rinse during a Japanese Head Spa treatment'],
  ['Lashes','https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@e949d41c1b782c57d5002c4d514ce0d4f3675c6e/pages/spa-beauty/lash-extensions/assets/hybrid.webp','Hybrid lash extensions from the Matrix portfolio'],
  ['Brand water','https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg',''],
  ['Matrix logo','https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg','Matrix Massage & Bodywork']
];
function matrixWebsiteSafeImageUrl_(value){
  if(typeof value!=='string'||!value||value.length>2048||value.trim()!==value||/[\u0000-\u0020\u007f\\<>"'`]/.test(value)||/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(value))return false;
  const match=/^https:\/\/([^/?#]+)(?:[/?#][^\s]*)?$/i.exec(value);
  if(!match)return false;
  const host=match[1].toLowerCase(),labels=host.split('.');
  if(host.length>253||labels.length<2||labels.some(x=>x.length>63||!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(x))||!/^[a-z]{2,63}$/.test(labels[labels.length-1]))return false;
  if(/(?:^|\.)(?:localhost|local|internal|invalid|test|example|home|lan|onion)$/.test(host))return false;
  let decoded;try{decoded=decodeURIComponent(value);}catch(_){return false;}
  return !/(?:e4cc43_4fd8d4df341349cf94f36d8937577367|e4cc43_ea6d3a31a61644a185ee752ab2c42716|e4cc43_51e016a7dec74483b77b2a66a6c3a108|1YLL2SxXPpyzFAEYSWMdEtFmFGjVpzxR_|\/pages\/spa-beauty\/facials\/assets\/review-2\/facial-treatment(?:-original)?\.(?:webp|jpg)(?:[/?#]|$)|\/pages\/home\/performance-2026-11-09\/facial-(?:480|720|960)\.webp(?:[/?#]|$))/i.test(decoded);
}
function matrixWebsiteImageAlt_(value){
  if(value==null||value==='')return '';
  if(typeof value!=='string')throw new Error('Photo alt text must be plain text.');
  const result=value.trim();
  if([...result].length>160||/[<>\u0000-\u001f\u007f]/.test(result))throw new Error('Photo alt text must be at most 160 plain-text characters.');
  return result;
}
function matrixWebsiteImages_(ss){
  if(!ss||ss.getId()!==MATRIX_PROMO_SHEET||ss.getSpreadsheetTimeZone()!==MATRIX_PROMO_TZ)throw new Error('Wrong sheet or time zone.');
  let library=null;
  function readLibrary(){
    if(library)return library;
    const tab=ss.getSheetByName('Photo Library');
    let rows;
    if(!tab)rows=MATRIX_IMAGE_DEFAULTS;
    else{
      const header=tab.getRange(1,1,1,3).getValues()[0];
      if(JSON.stringify(header)!==JSON.stringify(MATRIX_IMAGE_LIBRARY_HEADER))throw new Error('Photo Library columns changed. Restore Key, Public HTTPS image URL, Alt text.');
      if(tab.getLastRow()>101)throw new Error('Photo Library supports 100 entries in rows 2–101.');
      rows=tab.getRange(2,1,100,3).getValues();
    }
    const byKey=Object.create(null);
    rows.forEach((row,index)=>{
      // An unfinished unused library row must not interrupt already-approved offers.
      const key=typeof row[0]==='string'?row[0].trim():'';
      if(!key)return;
      if(!Object.prototype.hasOwnProperty.call(byKey,key))byKey[key]=[];
      byKey[key].push({row:index+2,value:row});
    });
    library=byKey;return library;
  }
  function resolve(reference,altOverride,required){
    if(reference==null||reference==='')reference='';
    if(typeof reference!=='string')throw new Error('Choose a Photo Library key or paste a public HTTPS image URL.');
    const ref=reference.trim(),override=matrixWebsiteImageAlt_(altOverride);
    if(!ref){if(required)throw new Error('A photo reference is required.');return null;}
    if(/^https?:\/\//i.test(ref)){
      if(!matrixWebsiteSafeImageUrl_(ref))throw new Error('Use a public HTTPS image URL (maximum 2048 characters), without credentials, ports, or a removed photo.');
      return {src:ref,alt:override};
    }
    if([...ref].length>60||/[<>\u0000-\u001f\u007f]/.test(ref))throw new Error('Photo Library keys must be 1–60 plain-text characters.');
    const matches=readLibrary()[ref];
    if(!matches)throw new Error('Photo Library key not found: '+ref+'.');
    if(matches.length!==1)throw new Error('Photo Library key is duplicated: '+ref+'.');
    const row=matches[0].value,src=typeof row[1]==='string'?row[1].trim():'';
    if(!matrixWebsiteSafeImageUrl_(src))throw new Error('Photo Library row '+matches[0].row+': use a public HTTPS image URL, maximum 2048 characters; the removed photo is not allowed.');
    return {src,alt:override||matrixWebsiteImageAlt_(row[2])};
  }
  return {
    resolve,
    get settings(){
      const tab=ss.getSheetByName('Image Settings');
      let rows;
      if(!tab)rows=[[MATRIX_IMAGE_SETTING_KEYS[0],'Brand water',''],[MATRIX_IMAGE_SETTING_KEYS[1],'Matrix logo','']];
      else{
        const header=tab.getRange(1,1,1,3).getValues()[0];
        if(JSON.stringify(header)!==JSON.stringify(MATRIX_IMAGE_SETTINGS_HEADER))throw new Error('Image Settings columns changed. Restore Setting, Image reference, Alt override.');
        if(tab.getLastRow()>3)throw new Error('Keep only the two named image settings in rows 2–3.');
        rows=tab.getRange(2,1,2,3).getValues();
      }
      const ordered=MATRIX_IMAGE_SETTING_KEYS.map(key=>{
        const found=rows.filter(row=>typeof row[0]==='string'&&row[0].trim()===key);
        if(found.length!==1)throw new Error('Image Settings must contain one '+key+' row.');
        return found[0];
      });
      const hero=resolve(ordered[0][1],'',true);
      const logo=resolve(ordered[1][1],ordered[1][2],true);
      // Background photos are decorative; logos retain a descriptive alternative.
      return {hero:{src:hero.src,alt:''},logo:{src:logo.src,alt:logo.alt||'Matrix Massage & Bodywork'}};
    }
  };
}
