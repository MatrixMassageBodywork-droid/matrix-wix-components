import wixData from 'wix-data';
import {response} from 'wix-http-functions';
import {secrets} from 'wix-secrets-backend.v2';
import {elevate} from 'wix-auth';
import {publicView,commercialIdentity} from 'backend/matrixLandingCore';
import {legacyVerifiedOffers} from 'backend/matrixLegacyCommercialCore';
import {COLLECTION,SNAPSHOT_IDS,UUID_REVISION,utf8,sha256,knownPage,modeForUrl,sameSecret,cleanLandingSnapshot,snapshotEventId,receiptEventId,receiptTitle,compareVersion,cleanReceipt,receiptMatches} from 'backend/matrixLandingProtocol';
import {fallbackLandingView} from 'public/matrixLandingFallback';

const options={suppressAuth:true,consistentRead:true};
const readSecret=elevate(secrets.getSecretValue);
const reply=(status,body)=>response({status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
function header(request,name){for(const key of Object.keys(request.headers||{}))if(key.toLowerCase()===name)return request.headers[key];return '';}
async function authorized(request,name,key){try{return sameSecret(header(request,key),(await readSecret(name)).value);}catch{return false;}}
async function item(id){const r=await wixData.query(COLLECTION).eq('_id',id).limit(1).find(options);return r.items[0]||null;}
async function insertImmutable(id,title,revision,payload){
  if(utf8(JSON.stringify({_id:id,title,revision,payload})).length>490000)throw Error('Stored record exceeds Wix item limit.');
  let saved=await item(id);
  if(!saved){try{await wixData.insert(COLLECTION,{_id:id,title,revision,payload},{suppressAuth:true});}catch{/* Insert may have persisted; read before any retry. */}saved=await item(id);}
  if(!saved||saved.title!==title||saved.revision!==revision||saved.payload!==payload)throw Error('Immutable readback did not match.');
  return saved;
}
async function latestSnapshot(mode){const r=await wixData.query(COLLECTION).eq('title',SNAPSHOT_IDS[mode]).descending('revision').limit(1).find(options);return r.items[0]||null;}
function snapshotFrom(row){return row?cleanLandingSnapshot(JSON.parse(row.payload)):null;}
function receiptFrom(row){if(!row)return null;const r=JSON.parse(row.payload);if(!r||!UUID_REVISION.test(r.authorityRevision||'')||r.commercialHash!==sha256(r.commercialIdentity))throw Error('Invalid stored receipt.');return r;}
async function receiptEvents(mode){
  const rows=[];let result=await wixData.query(COLLECTION).eq('title',receiptTitle(mode,'holiday-gifts')).descending('revision').limit(500).find(options),pages=0;
  while(true){
    for(const row of result.items){try{const r=receiptFrom(row);if(row._id===receiptEventId(mode,r.authorityRevision)&&row.revision===r.authorityRevision)rows.push(r);}catch{/* Invalid records confer no authority. */}}
    if(!result.hasNext())return rows;
    if(++pages>=40)throw Error('Receipt inventory exceeds the bounded scan.');
    result=await result.next();
  }
}
function latestOffer(events,page,id,hash){return events.filter(r=>r.page===page&&r.offerId===id&&(!hash||r.commercialHash===hash)).sort((a,b)=>a.authorityRevision<b.authorityRevision?1:a.authorityRevision>b.authorityRevision?-1:0)[0]||null;}
function latestVariation(events,id){return events.filter(r=>r.squareVariationId===id).sort((a,b)=>compareVersion(b.squareVersion,a.squareVersion)||(a.authorityRevision<b.authorityRevision?1:a.authorityRevision>b.authorityRevision?-1:0))[0]||null;}

// All writes are immutable inserts. Delayed requests cannot overwrite a newer revision.
export async function handleLandingPages(request){
  const mode=modeForUrl(request.url,'matrixLandingPages');if(!mode)return reply(403,{ok:false,error:'Wrong endpoint.'});
  if(!await authorized(request,'MATRIX_PROMOTION_SYNC_V1','x-matrix-promotion-key'))return reply(403,{ok:false,error:'Unauthorized.'});
  try{
    const raw=await request.body.text();if(utf8(raw).length>360000)return reply(413,{ok:false,error:'Landing content is too large.'});
    const input=JSON.parse(raw);if(input.version!==1||input.mode!==mode)return reply(403,{ok:false,error:'Wrong mode or protocol.'});
    const old=await latestSnapshot(mode);
    if(input.action==='read')return reply(200,{ok:true,mode,revision:old?.revision||'',snapshot:snapshotFrom(old)});
    if(input.action!=='apply'||!UUID_REVISION.test(input.revision||''))return reply(400,{ok:false,error:'Invalid action or revision.'});
    const snapshot=cleanLandingSnapshot(input.snapshot),payload=JSON.stringify(snapshot),revision=input.revision;
    if(old&&(revision<old.revision||(revision===old.revision&&payload!==old.payload)))return reply(409,{ok:false,error:'Stale or conflicting revision.'});
    await insertImmutable(snapshotEventId(mode,revision),SNAPSHOT_IDS[mode],revision,payload);
    const selected=await latestSnapshot(mode);
    if(!selected||selected.revision!==revision||selected.payload!==payload)return reply(409,{ok:false,error:'A newer snapshot won. Read the selected revision before retrying.'});
    return reply(200,{ok:true,mode,revision,snapshot});
  }catch{return reply(400,{ok:false,error:'Landing snapshot was not verified. Read the selected revision before retrying.'});}
}

// Only the existing Square worker holds this separate credential. Spreadsheet status is never proof.
export async function handleSeasonalReceipt(request){
  const mode=modeForUrl(request.url,'matrixSeasonalReceipt');if(!mode)return reply(403,{ok:false,error:'Wrong endpoint.'});
  if(!await authorized(request,'MATRIX_SEASONAL_RECEIPT_V1','x-matrix-seasonal-key'))return reply(403,{ok:false,error:'Unauthorized.'});
  try{
    const raw=await request.body.text();if(utf8(raw).length>14000)return reply(413,{ok:false,error:'Receipt is too large.'});
    const input=JSON.parse(raw);if(input.version!==1||input.mode!==mode)return reply(403,{ok:false,error:'Wrong mode or protocol.'});
    const page=knownPage(input.action==='read'?input.page:input.receipt?.page),offerId=input.action==='read'?input.offerId:input.receipt?.offerId;
    if(typeof offerId!=='string'||!offerId||offerId.length>80)throw Error('Invalid offer.');
    if(input.action==='read'&&input.authorityRevision){
      const exact=receiptFrom(await item(receiptEventId(mode,input.authorityRevision)));
      return reply(200,{ok:true,mode,receipt:exact&&exact.page===page&&exact.offerId===offerId&&(!input.commercialHash||exact.commercialHash===input.commercialHash)?exact:null});
    }
    if(input.action==='apply'&&UUID_REVISION.test(input.receipt?.authorityRevision||'')){
      const prior=await item(receiptEventId(mode,input.receipt.authorityRevision));
      if(prior){
        const saved=receiptFrom(prior),incoming=input.receipt;
        const equal=Object.keys(saved).every(k=>JSON.stringify(saved[k])===JSON.stringify(k==='squareVersion'?String(incoming[k]):incoming[k]));
        if(!equal)return reply(409,{ok:false,error:'Authority revision already identifies a different event.'});
        return reply(200,{ok:true,mode,receipt:saved});
      }
    }
    const events=await receiptEvents(mode),previous=latestOffer(events,page,offerId);
    if(input.action==='read')return reply(200,{ok:true,mode,receipt:latestOffer(events,page,offerId,input.commercialHash)});
    if(input.action!=='apply')return reply(400,{ok:false,error:'Invalid receipt action.'});
    const snapshot=snapshotFrom(await latestSnapshot(mode)),offer=snapshot?.offers.find(o=>o.page===page&&o.id===offerId);
    const receipt=cleanReceipt(input.receipt,offer,previous),payload=JSON.stringify(receipt);
    const observed=latestVariation(events,receipt.squareVariationId);
    if(receipt.status==='ACTIVE'&&observed&&compareVersion(receipt.squareVersion,observed.squareVersion)<0)return reply(409,{ok:false,error:'Older Square verification rejected.'});
    // Old events may be retained as history; selection never uses insertion order.
    await insertImmutable(receiptEventId(mode,receipt.authorityRevision),receiptTitle(mode,page),receipt.authorityRevision,payload);
    return reply(200,{ok:true,mode,receipt});
  }catch{return reply(400,{ok:false,error:'Receipt was not verified against the current offer or immutable event.'});}
}

function trustedReceipt(offer,identity,events,now){
  const current=latestOffer(events,offer.page,offer.id);
  if(!receiptMatches(offer,identity,current,now))return false;
  const observed=latestVariation(events,offer.squareVariationId);
  if(!observed||observed.status!=='ACTIVE')return false;
  const expected=offer.discountType==='PRICE_OVERRIDE'?offer.salePriceCents:offer.priceCents;
  return observed.squareItemId===offer.squareItemId&&(expected===null||observed.priceCents===expected)&&(offer.durationMinutes===null||observed.durationMinutes===offer.durationMinutes);
}
// Existing campaign renderers use this private adapter; no receipt or Square ID
// is returned. Direct and compatibility Cyber readers call the same gate.
export async function readVerifiedLegacyOffers(page,offers,mode='live'){
  if(!['black-friday','cyber-monday'].includes(page)||!Object.hasOwn(SNAPSHOT_IDS,mode))return [];
  try{
    const snapshot=snapshotFrom(await latestSnapshot(mode));
    if(!snapshot)return [];
    const events=await receiptEvents(mode),now=Date.now();
    return legacyVerifiedOffers(snapshot,page,offers,now,commercialIdentity,(offer,identity)=>trustedReceipt(offer,identity,events,now));
  }catch{return [];}
}
export async function readLandingPage(page='holiday-gifts',mode='live'){
  knownPage(page);if(!Object.hasOwn(SNAPSHOT_IDS,mode))throw Error('Unknown landing mode.');
  let now=Date.now();
  try{
    const snapshot=snapshotFrom(await latestSnapshot(mode));if(!snapshot)return {...fallbackLandingView(),serverNow:new Date(now).toISOString()};
    let receipts=[];try{receipts=await receiptEvents(mode);}catch{/* Missing receipt service withholds commercial cards. */}
    now=Date.now();
    const view=publicView(snapshot,page,now,(offer,identity)=>trustedReceipt(offer,identity,receipts,now));
    view.offers=view.offers.map(o=>({id:o.id,kind:o.kind,availability:o.availability,name:o.name,description:o.description,inclusions:o.inclusions,priceCents:o.priceCents,salePriceCents:o.salePriceCents,discountType:o.discountType,durationMinutes:o.durationMinutes,photo:o.photo,photoAlt:o.photoAlt,button:o.button,destination:o.destination,startAt:o.startAt,endAt:o.endAt}));
    view.links=view.links.map(l=>({field:l.field,offerId:l.offerId,words:l.words,destination:l.destination,start:l.start,end:l.end}));
    return {...view,serverNow:new Date(now).toISOString()};
  }catch{return {...fallbackLandingView(),serverNow:new Date(now).toISOString()};}
}
