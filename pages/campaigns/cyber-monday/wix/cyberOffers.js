import wixData from 'wix-data';
import { response } from 'wix-http-functions';
import { secrets } from 'wix-secrets-backend.v2';
import { elevate } from 'wix-auth';
import { clean, current, cleanImages, decodeSnapshot } from 'backend/cyberOfferCore';

const collection = 'MatrixWebsitePromotionsV1';
const options = {suppressAuth:true,consistentRead:true};
const readSecret = elevate(secrets.getSecretValue);
// Published automation writes the live record. Editor preview still writes only the private preview record.
const writeMode = 'live';
const ids = {preview:'matrix-cyber-offers-preview-v1',live:'matrix-cyber-offers-live-v1',test:'matrix-cyber-offers-test-v1'};
const reply = (status,body) => response({status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
function matches(a,b) {
  if (typeof a!=='string'||typeof b!=='string'||a.length!==64||b.length!==64) return false;
  let diff=0;
  for(let i=0;i<64;i++) diff |= a.charCodeAt(i)^b.charCodeAt(i);
  return diff===0;
}
async function getItem(mode) {
  const res = await wixData.query(collection).eq('_id',ids[mode]).limit(1).find(options);
  return res.items[0] || null;
}
export async function readContent(mode='live') {
  const item=await getItem(mode);
  const saved=item?decodeSnapshot(JSON.parse(item.payload)):{offers:[],images:cleanImages()};
  return {offers:current(saved.offers),images:saved.images};
}
// Compatibility for already-open v1 pages: their compiled Facial mapping is retired.
// Only this legacy presentation response uses safe water; Sheet cells and saved data stay intact.
export async function readActive(mode='live') {
  const saved=await readContent(mode);
  return saved.offers.map(o=>o.photo==='Facial'?{...o,photo:'Brand water'}:o);
}
export async function handleCyberOffers(request) {
  try {
    const editorRequest=new URL(request.url).pathname==='/_functions-dev/matrixCyberOffers';
    const permittedMode=editorRequest?'preview':writeMode;
    if (permittedMode==='disabled') return reply(403,{error:'Offer connection disabled.'});
    const key=(await readSecret('MATRIX_PROMOTION_SYNC_V1')).value;
    if (!matches(request.headers['x-matrix-promotion-key'],key)) return reply(403,{error:'Unauthorized.'});
    const raw = await request.body.text();
    if (raw.length>360000) return reply(400,{error:'Too many characters.'});
    const input=JSON.parse(raw);
    const {mode,action,revision,offers}=input;
    if (mode!==permittedMode || !Object.hasOwn(ids,mode)) return reply(403,{error:'Wrong mode.'});
    const old=await getItem(mode);
    if(action==='read') {
      const saved=old?decodeSnapshot(JSON.parse(old.payload)):{offers:[],images:cleanImages()};
      return reply(200,{revision:old?.revision||'',offers:saved.offers,images:saved.images});
    }
    if(action!=='apply'||typeof revision!=='string'||!/^\d{13}-[a-f0-9-]{36}$/.test(revision)) return reply(400,{error:'Invalid revision.'});
    const next=clean(offers);
    if(mode==='test'&&next.some(o=>!o.name.startsWith('QA ONLY'))) return reply(400,{error:'Synthetic QA offers only.'});
    // A legacy writer without page images preserves existing settings.
    const images=Object.hasOwn(input,'images')?cleanImages(input.images):
      old?decodeSnapshot(JSON.parse(old.payload)).images:cleanImages();
    const payload=JSON.stringify({version:2,offers:next,images});
    if(old && (revision<old.revision || (revision===old.revision && payload!==old.payload))) return reply(409,{error:'Stale revision.'});
    if(!old || old.revision!==revision) {
      const item={...old,_id:ids[mode],title:'Cyber Monday offers '+mode,revision,payload};
      if(old) await wixData.update(collection,item,{suppressAuth:true});
      else await wixData.insert(collection,item,{suppressAuth:true});
    }
    const saved=await getItem(mode);
    if(!saved || saved.revision!==revision || saved.payload!==payload) return reply(409,{error:'Readback did not match.'});
    return reply(200,{revision,offers:next,images});
  } catch {return reply(400,{error:'Check the offer fields or verify the last saved revision.'});}
}
