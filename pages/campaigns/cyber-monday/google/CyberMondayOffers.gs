// A manually applied Sheets macro. Uses only the current workbook and its existing scopes.
function matrixApplyCyberMondayOffers() {
  return matrixCyberOfferUpdate_(false);
}

// Private editor preview includes all named rows, even while public inclusion is unchecked.
function matrixPreviewCyberMondayOffers() {
  return matrixCyberOfferUpdate_(true);
}

function matrixCyberOfferUpdate_(preview) {
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  if(ss.getId()!==MATRIX_PROMO_SHEET || ss.getSpreadsheetTimeZone()!==MATRIX_PROMO_TZ) throw Error('Open the Matrix promotions workbook.');
  const tab=ss.getSheetByName('Cyber Monday Offers'), status=tab.getRange('B3');
  const lock=LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props=PropertiesService.getScriptProperties();
    const mode=preview?'preview':props.getProperty('MATRIX_CYBER_OFFERS_MODE');
    if(!(preview?mode==='preview':['live','test'].includes(mode))) throw Error('Live offers are off. Use Preview Cyber Monday offers.');
    const key=props.getProperty('MATRIX_PROMOTION_SYNC_V1');
    if(!key || key.length!==64) throw Error('Connection is not ready.');
    const header=['Include','Offer name','Price or deal','Duration','Description','Terms','Photo','Start date (CT)','Last day (CT)','Button label','Booking destination'];
    if(JSON.stringify(tab.getRange('A4:K4').getValues()[0])!==JSON.stringify(header) || tab.getLastRow()>54) throw Error('Check the header and the 50 offer rows.');
    const range=tab.getRange('A5:K54'), rows=range.getValues(), display=range.getDisplayValues();
    const offers=[];
    rows.forEach((row,i)=>{
      if(preview ? !String(row[1]).trim() : row[0]!==true)return;
      const [include,name,price,duration,description,terms,photo,start,end,label,href]=display[i].map(String).map(x=>x.trim());
      offers.push({name,price,duration,description,terms,photo,label,href,startAt:matrixPromoDate_(row[7],false),endAt:matrixPromoDate_(row[8],true)});
    });
    const revision=String(Date.now())+'-'+Utilities.getUuid();
    const endpoint=preview?'https://www.matrixmassage.net/_functions-dev/matrixCyberOffers':'https://www.matrixmassage.net/_functions/matrixCyberOffers'+(mode==='test'?'?rc=test-site':'');
    function send(action) {
      const body=action==='apply'?{action,mode,revision,offers}:{action,mode};
      const r=UrlFetchApp.fetch(endpoint,{method:'post',contentType:'application/json',headers:{'X-Matrix-Promotion-Key':key},payload:JSON.stringify(body),muteHttpExceptions:true,followRedirects:false});
      if(r.getResponseCode()!==200)throw Error('Connection returned '+r.getResponseCode()+'.');
      return JSON.parse(r.getContentText());
    }
    status.setValue('Verifying offer update…');SpreadsheetApp.flush();
    try {send('apply');} catch(e) { /* Read before any additional write. */ }
    const saved=send('read');
    if(saved.revision!==revision || JSON.stringify(saved.offers)!==JSON.stringify(offers)) throw Error('Update unconfirmed. Check the saved revision before retrying.');
    status.setValue((preview?'PRIVATE PREVIEW VERIFIED':mode==='test'?'TEST ONLY':'APPLIED')+' · '+offers.length+(preview?' in draft · ':' included · ')+Utilities.formatDate(new Date(),MATRIX_PROMO_TZ,'MMM d, h:mm a'));
  } catch(e) {status.setValue(String(e.message).slice(0,160)); throw e;}
  finally {lock.releaseLock();}
}
