/* Generated from scheduler/landing-core.cjs; do not edit separately. */
var MATRIX_LANDING_CORE_V1=(function(){
/* Matrix landing-page scheduling core v1. Candidate; no network or writes.
 * One source serves tests/build tooling. Build script emits an ES-module copy.
 * Square verification receipts are supplied by a trusted adapter, never sheet cells.
 */

const MAX_OFFERS = 500;
const MODES = ['MANUAL', 'SCHEDULED', 'PAUSED'];
const KINDS = ['SERVICE', 'RETAIL', 'GIFT_SET', 'GIFT_CARD'];
const RELEASES = ['READY', 'INQUIRY', 'HOLD', 'DRAFT'];
const SYNCS = ['DISPLAY_ONLY', 'SQUARE_SERVICE', 'SQUARE_RETAIL'];
function fail(message) { throw new Error(message); }
function text(v, limit = 2000, required = false) {
  if (typeof v !== 'string' || v.length > limit || /[<>\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(v) || (required && !v.trim())) fail('Invalid plain text.');
  return v;
}
function key(v) { if (typeof v !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/.test(v)) fail('Invalid stable ID.'); return v; }
function timestamp(v) {
  if (typeof v !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(v) || !Number.isFinite(Date.parse(v)) || new Date(v).toISOString() !== v) fail('Use a valid timestamp.');
  return v;
}
function href(v, internalOnly = false) {
  if (typeof v !== 'string' || v.length > 2048 || /[\s\\<>"'`\u0000-\u001f\u007f]|%(?:0[ad]|00)/i.test(v)) fail('Invalid destination.');
  if (!internalOnly && (v === 'sms:+12629399325' || /^#[a-z][\w-]*$/i.test(v))) return v;
  const m = v.match(/^https:\/\/([^/?#]+)(?:[/?#].*)?$/i);
  const hosts = ['matrixmassage.net','www.matrixmassage.net'];
  if (!internalOnly) hosts.push('app.squareup.com','book.squareup.com','squareup.com','www.squareup.com','square.link','checkout.square.site');
  if (!m || !hosts.includes(m[1].toLowerCase())) fail('Destination must use an approved Matrix or Square host.');
  return v;
}
function image(v) {
  if (v === '') return '';
  if (typeof v !== 'string' || v.length > 2048 || /[\u0000-\u0020\u007f\\<>"'`]|%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(v)) fail('Photo must be a public HTTPS image URL.');
  const match=/^https:\/\/([^/?#]+)(?:[/?#][^\s]*)?$/i.exec(v);
  if(!match)fail('Photo must use HTTPS.');
  const host=match[1].toLowerCase(),labels=host.split('.');
  if(host.length>253||labels.length<2||labels.some(x=>x.length>63||!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(x))||!/^[a-z]{2,63}$/.test(labels[labels.length-1])||/(?:^|\.)(?:localhost|local|internal|invalid|test|example|home|lan|onion)$/.test(host))fail('Use a public photo host.');
  let decoded;try{decoded=decodeURIComponent(v);}catch(_){fail('Invalid photo URL encoding.');}
  if(/(?:e4cc43_4fd8d4df341349cf94f36d8937577367|e4cc43_ea6d3a31a61644a185ee752ab2c42716|e4cc43_51e016a7dec74483b77b2a66a6c3a108|1YLL2SxXPpyzFAEYSWMdEtFmFGjVpzxR_|\/pages\/spa-beauty\/facials\/assets\/review-2\/facial-treatment(?:-original)?\.(?:webp|jpg)(?:[/?#]|$)|\/pages\/home\/performance-2026-11-09\/facial-(?:480|720|960)\.webp(?:[/?#]|$))/i.test(decoded))fail('This photo is excluded by the existing Matrix image rules.');
  return v;
}
function cents(v, nullable = true) { if (nullable && (v === null || v === '')) return null; if (!Number.isSafeInteger(v) || v < 0 || v > 100000000) fail('Invalid price in cents.'); return v; }
function windowOf(startAt, endAt, optional = false) {
  if (optional && !startAt && !endAt) return {startAt:null,endAt:null};
  timestamp(startAt); timestamp(endAt); if (Date.parse(endAt) <= Date.parse(startAt)) fail('End must be after start.'); return {startAt,endAt};
}
function inWindow(w, now) { return (!w.startAt || Date.parse(w.startAt) <= now) && (!w.endAt || now < Date.parse(w.endAt)); }
function overlaps(a, b) { return (a.startAt ? Date.parse(a.startAt) : -Infinity) < (b.endAt ? Date.parse(b.endAt) : Infinity) && (b.startAt ? Date.parse(b.startAt) : -Infinity) < (a.endAt ? Date.parse(a.endAt) : Infinity); }
function cleanOffer(o) {
  if (!o || typeof o !== 'object') fail('Invalid offer.');
  key(o.id); key(o.page); if (typeof o.enabled !== 'boolean') fail('Use Include checkbox.');
  if (!KINDS.includes(o.kind) || !RELEASES.includes(o.availability) || !SYNCS.includes(o.syncMode)) fail('Invalid offer type or state.');
  if (!Number.isInteger(o.sort) || Math.abs(o.sort)>100000) fail('Invalid offer order.');
  const priceCents = cents(o.priceCents), salePriceCents = cents(o.salePriceCents);
  const durationMinutes = o.durationMinutes == null ? null : o.durationMinutes;
  if (durationMinutes !== null && (!Number.isInteger(durationMinutes) || durationMinutes <= 0 || durationMinutes > 1440 || o.kind !== 'SERVICE')) fail('Only a service may have a valid duration.');
  const discountType = o.discountType || 'NONE';
  if (!['NONE','PRICE_OVERRIDE','PERCENT_OFF','AMOUNT_OFF','CODE'].includes(discountType)) fail('Invalid discount type.');
  if (discountType === 'PRICE_OVERRIDE' && (priceCents === null || salePriceCents === null || salePriceCents >= priceCents)) fail('A sale price must be below its confirmed regular price.');
  if (o.syncMode === 'SQUARE_SERVICE' && o.kind !== 'SERVICE') fail('Retail must not enter the service worker.');
  if (o.syncMode === 'SQUARE_RETAIL' && !['RETAIL','GIFT_SET'].includes(o.kind)) fail('Invalid retail mapping.');
  const onExpiry = o.onExpiry || 'RESTORE';
  if (!['RESTORE','DISABLE_BOOKING'].includes(onExpiry)) fail('Unsupported seasonal expiry behavior.');
  if (onExpiry === 'DISABLE_BOOKING' && (o.kind !== 'SERVICE' || o.syncMode !== 'SQUARE_SERVICE' || !o.squareItemId || !o.squareVariationId || !o.startAt || !o.endAt)) fail('Booking expiry requires an exact mapped service and an explicit start/end.');
  return {id:o.id,page:o.page,enabled:o.enabled,kind:o.kind,sort:o.sort,name:text(o.name,160,true),description:text(o.description||'',2000),inclusions:text(o.inclusions||'',1000),priceCents,salePriceCents,durationMinutes,photo:image(o.photo||''),photoAlt:text(o.photoAlt||'',240),button:text(o.button,100,true),destination:href(o.destination),...windowOf(o.startAt,o.endAt,true),availability:o.availability,squareItemId:text(o.squareItemId||'',100),squareVariationId:text(o.squareVariationId||'',100),syncMode:o.syncMode,discountType,discountValue:text(String(o.discountValue??''),100),onExpiry:o.onExpiry||'RESTORE'};
}
function commercialIdentity(o) {
  return JSON.stringify([o.id,o.squareItemId,o.squareVariationId,o.kind,o.priceCents,o.salePriceCents,o.durationMinutes,o.discountType,o.discountValue,o.startAt,o.endAt,o.onExpiry]);
}
function squareValues(o) { return JSON.stringify([o.squareItemId,o.squareVariationId,o.discountType==='PRICE_OVERRIDE'?o.salePriceCents:o.priceCents,o.durationMinutes,o.discountType,o.discountValue,o.onExpiry]); }
function cleanSnapshot(raw) {
  if (!raw || raw.version !== 1 || !Array.isArray(raw.pages) || !Array.isArray(raw.schedules) || !Array.isArray(raw.content) || !Array.isArray(raw.offers) || !Array.isArray(raw.links)) fail('Invalid landing-page snapshot.');
  if (raw.pages.length > 30 || raw.schedules.length > 300 || raw.content.length > 6000 || raw.offers.length > MAX_OFFERS || raw.links.length > 500) fail('Configured capacity exceeded.');
  const pageKeys = new Set();
  const pages = raw.pages.map(p => {
    key(p.page); if(pageKeys.has(p.page)) fail('Duplicate page.'); pageKeys.add(p.page);
    if (!MODES.includes(p.mode)) fail('Invalid page mode.');
    if (p.overrideVersion && !p.overrideUntil) fail('A temporary override needs an expiry.');
    if (p.overrideUntil) timestamp(p.overrideUntil);
    return {page:p.page,url:href(p.url,true),mode:p.mode,manualVersion:key(p.manualVersion),fallbackVersion:key(p.fallbackVersion),overrideVersion:p.overrideVersion?key(p.overrideVersion):'',overrideUntil:p.overrideUntil||'',seoTitle:text(p.seoTitle,160,true),seoDescription:text(p.seoDescription,400,true)};
  });
  const contentKeys = new Set(), versions = new Set();
  const content = raw.content.map(c => {
    if(!pageKeys.has(c.page)) fail('Content page is not configured.'); key(c.version); key(c.field);
    const ck = [c.page,c.version,c.field].join('|'); if(contentKeys.has(ck)) fail('Duplicate page/version/field.'); contentKeys.add(ck); versions.add(c.page+'|'+c.version);
    const kind = c.kind || 'TEXT'; if(!['TEXT','URL','PHOTO','BOOLEAN'].includes(kind)) fail('Unknown field type.');
    let value = kind==='URL'?href(c.value):kind==='PHOTO'?image(c.value):kind==='BOOLEAN'?(typeof c.value==='boolean'?c.value:fail('Use a checkbox for this field.')):text(c.value,5000);
    return {page:c.page,version:c.version,field:c.field,kind,value,alt:text(c.alt||'',240)};
  });
  for(const p of pages) for(const v of [p.manualVersion,p.fallbackVersion,p.overrideVersion].filter(Boolean)) if(!versions.has(p.page+'|'+v)) fail('Page references a missing content version.');
  const schedules = raw.schedules.filter(s => s.enabled === true).map(s => {
    if(!pageKeys.has(s.page) || !versions.has(s.page+'|'+s.version)) fail('Schedule references missing page or content.');
    return {enabled:true,id:key(s.id),page:s.page,version:key(s.version),name:text(s.name,160,true),...windowOf(s.startAt,s.endAt)};
  });
  if(new Set(schedules.map(s=>s.id)).size!==schedules.length) fail('Duplicate schedule ID.');
  for(let i=0;i<schedules.length;i++) for(let j=i+1;j<schedules.length;j++) if(schedules[i].page===schedules[j].page && overlaps(schedules[i],schedules[j])) fail('Two enabled phases overlap on one page.');
  const offers = raw.offers.filter(o=>o.enabled===true).map(cleanOffer);
  if(new Set(offers.map(o=>o.id)).size!==offers.length) fail('Offer IDs must be unique.');
  for(const o of offers) if(!pageKeys.has(o.page)) fail('Offer page is not configured.');
  for(let i=0;i<offers.length;i++) for(let j=i+1;j<offers.length;j++) {
    const a=offers[i],b=offers[j]; if(a.squareVariationId && a.squareVariationId===b.squareVariationId && overlaps(a,b) && squareValues(a)!==squareValues(b)) fail('Conflicting simultaneous prices/durations for one Square variation.');
  }
  const links=raw.links.filter(l=>l.enabled===true).map(l=>{
    if(!pageKeys.has(l.page)) fail('Link page is not configured.');
    return {enabled:true,page:l.page,version:l.version?key(l.version):'',field:key(l.field),offerId:l.offerId?key(l.offerId):'',words:text(l.words,200,true),destination:href(l.destination,true)};
  });
  const pickupInput=Array.isArray(raw.pickups)?raw.pickups:(raw.pickup?[raw.pickup]:[]);
  if(pickupInput.length>30)fail('Too many pickup windows.');
  const pickups=pickupInput.map(p=>({...windowOf(p.startAt,p.endAt),page:key(p.page)}));
  if(pickups.some(p=>!pageKeys.has(p.page))||new Set(pickups.map(p=>p.page)).size!==pickups.length)fail('Use one pickup window per configured page.');
  return {version:1,pages,schedules,content,offers,links,pickups};
}
function validLinkRanges(links,fields,offers,version) {
  const accepted=[],occupied=new Map();
  for(const l of links) {
    if(l.version && l.version!==version)continue;
    const offer=l.offerId?offers.find(o=>o.id===l.offerId):null;
    const source=l.offerId?(offer&&['description','inclusions'].includes(l.field)?offer[l.field]:null):fields[l.field];
    if(typeof source!=='string')continue;
    const start=source.indexOf(l.words);if(start<0||source.indexOf(l.words,start+1)!==-1)continue;
    const id=l.offerId+'|'+l.field,end=start+l.words.length,ranges=occupied.get(id)||[];
    if(ranges.some(r=>start<r.end&&r.start<end))fail('Inline links overlap.');
    ranges.push({start,end});occupied.set(id,ranges);accepted.push({...l,start,end});
  }return accepted;
}
function publicView(raw,page,now=Date.now(),receiptMatches=()=>false) {
  if(!Number.isFinite(now))fail('Invalid current time.');
  const s=cleanSnapshot(raw),p=s.pages.find(p=>p.page===page);if(!p)fail('Unknown page.');
  let version=p.fallbackVersion,phase='Evergreen';
  if(p.mode!=='PAUSED'){
    if(p.overrideVersion&&now<Date.parse(p.overrideUntil)){version=p.overrideVersion;phase='Temporary override';}
    else if(p.mode==='MANUAL'){version=p.manualVersion;phase='Manual';}
    else{const active=s.schedules.find(x=>x.page===page&&inWindow(x,now));if(active){version=active.version;phase=active.name;}}
  }
  const fields={};
  for(const v of [p.fallbackVersion,version])for(const c of s.content)if(c.page===page&&c.version===v){fields[c.field]=c.value;if(c.kind==='PHOTO')fields[c.field+'.alt']=c.alt;}
  const offers=s.offers.filter(o=>p.mode!=='PAUSED'&&o.page===page&&inWindow(o,now)&&['READY','INQUIRY'].includes(o.availability)).filter(o=>{
    if(o.availability==='INQUIRY')return o.priceCents===null&&o.salePriceCents===null&&o.durationMinutes===null&&o.discountType==='NONE';
    if(o.syncMode==='DISPLAY_ONLY')return o.priceCents===null&&o.salePriceCents===null&&o.durationMinutes===null&&o.discountType==='NONE';
    if(o.discountType!=='NONE'&&o.discountType!=='PRICE_OVERRIDE')return false;
    return !!o.squareItemId&&!!o.squareVariationId&&receiptMatches(o,commercialIdentity(o))===true;
  }).sort((a,b)=>a.sort-b.sort||a.id.localeCompare(b.id));
  const pickup=s.pickups.find(p=>p.page===page)||null;
  const pickupState=!pickup?'none':now<Date.parse(pickup.startAt)?'before':now<Date.parse(pickup.endAt)?'open':'after';
  const future=[...s.schedules.filter(x=>x.page===page).flatMap(x=>[x.startAt,x.endAt]),...s.offers.filter(o=>o.page===page).flatMap(o=>[o.startAt,o.endAt]),p.overrideUntil,...(pickup?[pickup.startAt,pickup.endAt]:[])].filter(Boolean).map(Date.parse).filter(t=>t>now);
  // Future and held rows never leave the backend public response.
  return {page,version,phase,theme:['holiday','winter','evergreen'].includes(fields['theme'])?fields['theme']:'evergreen',fields,offers:offers.map(({squareItemId,squareVariationId,syncMode,onExpiry,...o})=>o),links:validLinkRanges(s.links.filter(l=>l.page===page),fields,offers,version),pickupState,nextBoundary:future.length?new Date(Math.min(...future)).toISOString():null,seoTitle:p.seoTitle,seoDescription:p.seoDescription};
}
return {MAX_OFFERS,cleanSnapshot,cleanOffer,publicView,commercialIdentity,squareValues,href,image,timestamp,windowOf,inWindow,overlaps};

})();
