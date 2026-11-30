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
  const url=mode==='live'?MATRIX_PROMO_LIVE_URL:MATRIX_PROMO_LIVE_URL+'?rc=test-site';
  const payload={mode,action};if(snapshot)payload.snapshot=snapshot;
  const res=UrlFetchApp.fetch(url,{method:'post',contentType:'application/json',headers:{'X-Matrix-Promotion-Key':key},payload:JSON.stringify(payload),muteHttpExceptions:true,followRedirects:false,validateHttpsCertificates:true});
  let data;try{data=JSON.parse(res.getContentText());}catch(_){throw new Error('Connection response is not verified JSON.');}
  if(res.getResponseCode()!==200||data.ok!==true||data.mode!==mode)throw new Error('Connection not verified (HTTP '+res.getResponseCode()+'). '+(res.getResponseCode()===400?String(data.error||'').slice(0,150):''));
  return data.snapshot;
}
function matrixPromoApplyEdit(e){
  if(!e||!e.range||!e.source||e.source.getId()!==MATRIX_PROMO_SHEET||e.range.getSheet().getName()!=='Control'||e.range.getA1Notation()!=='B2'||e.range.getValue()!==true)return;
  const lock=LockService.getScriptLock();if(!lock.tryLock(1000))return;
  const c=e.source.getSheetByName('Control');
  let candidate=null,mode=null,verified=false,attempted=false;
  try{
    if(c.getRange('B2').getValue()!==true)return;
    c.getRange('B4').setValue('VALIDATING / APPLYING');SpreadsheetApp.flush();
    mode=PropertiesService.getScriptProperties().getProperty('MATRIX_PROMOTION_MODE');
    if(!['live','test'].includes(mode))throw new Error('Connection mode not configured.');
    candidate=matrixPromoCandidate_(e.source,Utilities.getUuid());
    attempted=true;
    try{const saved=matrixPromoTransport_(mode,'apply',candidate);verified=JSON.stringify(saved)===JSON.stringify(candidate);}catch(_){/* No second write. Read back before any retry. */}
    if(!verified){try{verified=JSON.stringify(matrixPromoTransport_(mode,'read'))===JSON.stringify(candidate);}catch(_){} }
    if(!verified)throw new Error('Readback not confirmed. Check live status before reapplying.');
    c.getRange('B4').setValue(mode==='test'?'QA VERIFIED — TEST ONLY':candidate.enabled?'APPLIED / VERIFIED':'ALL BANNERS OFF / VERIFIED');
    c.getRange('B5').setValue(Utilities.formatDate(new Date(),MATRIX_PROMO_TZ,'yyyy-MM-dd HH:mm:ss'));
    c.getRange('B6').setValue(candidate.revision);
  }catch(e){c.getRange('B4').setValue((attempted?'SYNC UNCERTAIN — ':'NOT APPLIED — ')+String(e.message).slice(0,180));}
  finally{c.getRange('B2').setValue(false);SpreadsheetApp.flush();lock.releaseLock();}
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
