import wixData from 'wix-data';
import { validateSnapshot, selectPromotion } from 'backend/matrixPromoCore';
const COLLECTION='MatrixWebsitePromotionsV1';
const ID={live:'matrix-promo-live-v1',test:'matrix-promo-test-v1'};
const opts={suppressAuth:true,consistentRead:true};
function recordId(mode){if(!Object.prototype.hasOwnProperty.call(ID,mode))throw new Error('Invalid mode.');return ID[mode];}
export async function readSnapshot(mode){
  const item=await wixData.get(COLLECTION,recordId(mode),opts);
  if(!item||typeof item.payload!=='string')return null;
  const s=validateSnapshot(JSON.parse(item.payload));
  if(item.revision!==s.revision)throw new Error('Snapshot revision mismatch.');
  return s;
}
export async function writeSnapshot(mode,input){
  const snap=validateSnapshot(input), id=recordId(mode), payload=JSON.stringify(snap);
  // Dedicated records only. No arbitrary collection/id input. Idempotent by same revision+payload.
  const existing=await wixData.get(COLLECTION,id,opts);
  if(!existing)throw new Error('Required OFF record has not been seeded.');
  if(existing.revision===snap.revision){if(existing.payload!==payload)throw new Error('Revision collision.');return snap;}
  await wixData.update(COLLECTION,{...existing,_id:id,title:mode==='live'?'Matrix promotions live':'Matrix promotions QA',revision:snap.revision,payload},{suppressAuth:true});
  const after=await wixData.get(COLLECTION,id,opts);
  if(!after||after.revision!==snap.revision||after.payload!==payload)throw new Error('Readback not verified.');
  return snap;
}
export async function activeBanner(mode,page){
  try{const s=await readSnapshot(mode);return s?selectPromotion(s,page):null;}catch(_){return null;}
}
