// Shares the existing matrixPromoApplyEdit installable trigger and workbook-only scopes.
// Ordinary edits to the offer table sync automatically. These commands remain recovery/preview tools.
function matrixApplyCyberMondayOffers() {
  return matrixCyberOfferUpdate_(false);
}

function matrixPreviewCyberMondayOffers() {
  return matrixCyberOfferUpdate_(true);
}

function matrixCyberOfferSync_() {
  return matrixCyberOfferUpdate_(false);
}

// Called by matrixPromoApplyEdit; the shared coordinator serializes both website streams.
function matrixCyberOfferEdit_(e) {
  if (!e || !e.source || !e.range || e.source.getId() !== MATRIX_PROMO_SHEET) return false;
  const range = e.range;
  if (range.getSheet().getName() !== 'Cyber Monday Offers' || range.getLastRow() < 4 ||
      range.getColumn() > 12 || range.getLastColumn() < 1) return false;
  matrixCyberOfferUpdate_(false, e.source);
  return true;
}

function matrixCyberOfferValidate_(offer, rowNumber) {
  const fields = {name:80,price:34,duration:50,description:460,terms:260,photo:2048,label:40,href:600,startAt:24,endAt:24};
  const labels = {name:'offer name',price:'price or deal',duration:'duration',description:'description',terms:'terms',photo:'photo',label:'button label',href:'booking destination',startAt:'start date',endAt:'last day'};
  for (const field of Object.keys(fields)) {
    const value = offer[field];
    if (typeof value !== 'string' || (!value.trim() && field !== 'terms') ||
        value.length > fields[field] || /[\u0000-\u001f]/.test(value)) {
      throw Error('Row ' + rowNumber + ': check ' + labels[field] + ' (maximum ' + fields[field] + ' characters).');
    }
  }
  if (!offer.image || !matrixWebsiteSafeImageUrl_(offer.image.src) || typeof offer.image.alt!=='string' ||
      [...offer.image.alt].length>160 || /[<>\u0000-\u001f\u007f]/.test(offer.image.alt)) {
    throw Error('Row ' + rowNumber + ': check Photo and Photo alt text.');
  }
  const destination = /^(?:https:\/\/)(?:www\.matrixmassage\.net|matrixmassage\.net|book\.squareup\.com|checkout\.square\.site|square\.link)(?:[/?#][^\s\\<>"]*)?$/i;
  if (offer.href !== 'sms:+12629399325' && !destination.test(offer.href)) {
    throw Error('Row ' + rowNumber + ': use a Matrix or approved Square booking link.');
  }
  for (const stamp of [offer.startAt, offer.endAt]) {
    if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.000Z$/.test(stamp) ||
        !Number.isFinite(Date.parse(stamp)) || new Date(stamp).toISOString() !== stamp) {
      throw Error('Row ' + rowNumber + ': use valid date cells.');
    }
  }
  if (offer.endAt <= offer.startAt) throw Error('Row ' + rowNumber + ': last day must be on or after start date.');
  return offer;
}

function matrixCyberOfferUpdate_(preview, workbook) {
  const ss = workbook || SpreadsheetApp.getActiveSpreadsheet();
  return matrixWebsiteQueueSync_(ss, preview ? 'cyberPreview' : 'cyber');
}

// Only the shared coordinator calls this worker while it owns the existing script lock.
function matrixCyberOfferUpdateLocked_(preview, workbook) {
  const ss = workbook || SpreadsheetApp.getActiveSpreadsheet();
  if (!ss || ss.getId() !== MATRIX_PROMO_SHEET || ss.getSpreadsheetTimeZone() !== MATRIX_PROMO_TZ) {
    throw Error('Open the Matrix promotions workbook with Central time selected.');
  }
  const tab = ss.getSheetByName('Cyber Monday Offers');
  if (!tab) throw Error('Cyber Monday Offers tab is missing.');
  const status = tab.getRange('B3');
  let attempted = false;
  try {
    const props = PropertiesService.getScriptProperties();
    const mode = preview ? 'preview' : props.getProperty('MATRIX_CYBER_OFFERS_MODE');
    if (!['preview','live','test'].includes(mode)) {
      throw Error('Automatic live connection is not enabled.');
    }
    const privatePreview = mode === 'preview';
    const key = props.getProperty('MATRIX_PROMOTION_SYNC_V1');
    if (!key || !/^[0-9a-f]{64}$/i.test(key)) throw Error('Connection is not ready.');
    const header = ['Include','Offer name','Price or deal','Duration','Description','Terms','Photo','Start date (CT)','Last day (CT)','Button label','Booking destination'];
    if (JSON.stringify(tab.getRange('A4:K4').getValues()[0]) !== JSON.stringify(header) || tab.getLastRow() > 54) {
      throw Error('Keep the original header and use offer rows 5–54.');
    }
    // Read the latest cells only after acquiring the shared lock; queued edits never replay stale event values.
    const altHeader=tab.getMaxColumns()>=12?String(tab.getRange('L4').getValues()[0][0]||''):'';
    if (altHeader && altHeader!=='Photo alt text') throw Error('Keep Photo alt text in L4.');
    const imageCatalog=matrixWebsiteImages_(ss);
    const images=imageCatalog.settings;
    const range = tab.getRange(altHeader?'A5:L54':'A5:K54');
    const rows = range.getValues();
    const display = range.getDisplayValues();
    const offers = [];
    rows.forEach((row, i) => {
      if (!preview && row[0] !== true && row[0] !== false && row[0] !== '') {
        throw Error('Row ' + (i + 5) + ': use the Include checkbox.');
      }
      if (preview ? !String(row[1]).trim() : row[0] !== true) return;
      const [include,name,price,duration,description,terms,photo,start,end,label,href] = display[i].map(String).map(x => x.trim());
      let offer;
      try {
        offer = {name,price,duration,description,terms,photo,label,href,
          startAt:matrixPromoDate_(row[7],false),endAt:matrixPromoDate_(row[8],true)};
      } catch (_) { throw Error('Row ' + (i + 5) + ': use valid start and last-day date cells.'); }
      try {
        offer.image=imageCatalog.resolve(photo,altHeader?String(display[i][11]||'').trim():'',true);
        if (!offer.image.alt) offer.image.alt=name;
      } catch (error) {throw Error('Row '+(i+5)+': '+error.message);}
      offers.push(matrixCyberOfferValidate_(offer, i + 5));
    });
    const revision = String(Date.now()) + '-' + Utilities.getUuid();
    const endpoint = privatePreview ? 'https://www.matrixmassage.net/_functions-dev/matrixCyberOffers' :
      'https://www.matrixmassage.net/_functions/matrixCyberOffers' + (mode === 'test' ? '?rc=test-site' : '');
    function send(action) {
      const body = action === 'apply' ? {action,mode,revision,offers,images} : {action,mode};
      const response = UrlFetchApp.fetch(endpoint, {
        method:'post',contentType:'application/json',headers:{'X-Matrix-Promotion-Key':key},
        payload:JSON.stringify(body),muteHttpExceptions:true,followRedirects:false,validateHttpsCertificates:true
      });
      if (response.getResponseCode() !== 200) throw Error('Connection returned ' + response.getResponseCode() + '.');
      return JSON.parse(response.getContentText());
    }
    status.setValue('UPDATING · Checking the saved offers…');
    SpreadsheetApp.flush();
    attempted = true;
    try { send('apply'); } catch (_) { /* Read before any additional write. */ }
    const saved = send('read');
    if (saved.revision !== revision || JSON.stringify(saved.offers) !== JSON.stringify(offers) || JSON.stringify(saved.images) !== JSON.stringify(images)) {
      throw Error('Saved offers could not be confirmed. Check the connection before retrying.');
    }
    status.setValue((privatePreview ? 'PRIVATE PREVIEW VERIFIED' : mode === 'test' ? 'TEST ONLY VERIFIED' : 'LIVE VERIFIED') +
      ' · ' + offers.length + (privatePreview ? ' in draft · ' : ' included · ') +
      Utilities.formatDate(new Date(),MATRIX_PROMO_TZ,'MMM d, h:mm:ss a'));
    return {mode,revision,count:offers.length};
  } catch (error) {
    status.setValue((attempted ? 'SYNC UNCONFIRMED · ' : 'NOT UPDATED · ') + String(error.message).slice(0,180));
    throw error;
  }
}
