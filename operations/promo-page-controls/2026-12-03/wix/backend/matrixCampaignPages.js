import wixData from 'wix-data';
import { response } from 'wix-http-functions';
import { secrets } from 'wix-secrets-backend.v2';
import { elevate } from 'wix-auth';
import {mcDefaults,mcCleanSnapshot,mcActive,mcPublicLinks} from 'backend/matrixCampaignCore';
import {readContent as readCyberOffers} from 'backend/cyberOffers';
const collection='MatrixWebsitePromotionsV1',options={suppressAuth:true,consistentRead:true};
const ids={blackFriday:{preview:'matrix-bf-page-preview-v1',live:'matrix-bf-page-live-v1'},cyberPage:{preview:'matrix-cyber-page-preview-v1',live:'matrix-cyber-page-live-v1'}};
const readSecret=elevate(secrets.getSecretValue);
const reply=(status,body)=>response({status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
function matches(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==64||b.length!==64)return false;let diff=0;for(let i=0;i<64;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;}
function fallback(page){return {version:1,fields:mcDefaults(page),offers:[],links:[]};}
async function getItem(page,mode){const r=await wixData.query(collection).eq('_id',ids[page][mode]).limit(1).find(options);return r.items[0]||null;}
function decode(page,item){return item?mcCleanSnapshot(page,JSON.parse(item.payload)):fallback(page);}
export async function readCampaignPage(page,mode='live'){
 if(!Object.hasOwn(ids,page)||!Object.hasOwn(ids[page],mode))throw Error('Unknown page.');
 let snapshot=fallback(page);
 try{snapshot=decode(page,await getItem(page,mode));}catch{}
 if(page==='blackFriday'){
 const offers=mcActive(snapshot.offers);
 if(!offers.length){
  // Do not expose unpublished seasonal copy in the public off-season response.
  const fields=mcDefaults(page),visible=new Set(['hero.background','hero.logo','closed.heading','closed.intro','closed.button','closed.button.url']);
  for(const key of visible)fields[key]=snapshot.fields[key];
  return {fields,offers:[],links:snapshot.links.filter(l=>!l.offer&&visible.has(l.field))};
 }
 return {fields:snapshot.fields,offers,links:mcPublicLinks(snapshot.links,offers)};
}
 let cyber={offers:[],images:null};try{cyber=await readCyberOffers(mode);}catch{}
 const offers=Array.isArray(cyber.offers)?cyber.offers:[];
 return {fields:snapshot.fields,offers,images:cyber.images,links:mcPublicLinks(snapshot.links,offers)};
}
export async function handleCampaignPages(request){
 try{
 const pathname=new URL(request.url).pathname,permitted=pathname==='/_functions-dev/matrixCampaignPages'?'preview':pathname==='/_functions/matrixCampaignPages'?'live':null;
 if(!permitted)return reply(403,{error:'Wrong endpoint.'});
 const key=(await readSecret('MATRIX_PROMOTION_SYNC_V1')).value;
 if(!matches(request.headers['x-matrix-promotion-key'],key))return reply(403,{error:'Unauthorized.'});
 const raw=await request.body.text();if(raw.length>360000)return reply(400,{error:'Campaign content too large.'});
 const input=JSON.parse(raw),{page,mode,action,revision}=input;
 if(!Object.hasOwn(ids,page)||mode!==permitted)return reply(403,{error:'Wrong page or mode.'});
 const old=await getItem(page,mode);
 if(action==='read')return reply(200,{revision:old?.revision||'',snapshot:decode(page,old)});
 if(!['apply','off'].includes(action)||typeof revision!=='string'||!/^\d{13}-[a-f0-9-]{36}$/.test(revision))return reply(400,{error:'Invalid revision.'});
 let next;
 if(action==='off'){if(page!=='blackFriday')return reply(400,{error:'OFF applies only to Black Friday.'});try{next=decode(page,old);}catch{next=fallback(page);}next={...next,offers:[],links:next.links.filter(l=>!l.offer)};}
 else next=mcCleanSnapshot(page,input.snapshot);
 const payload=JSON.stringify(next);if(payload.length>340000)return reply(400,{error:'Campaign content too large.'});
 if(old&&(revision<old.revision||(revision===old.revision&&payload!==old.payload)))return reply(409,{error:'Stale revision.'});
 if(!old||old.revision!==revision){const item={...old,_id:ids[page][mode],title:page+' content '+mode,revision,payload};if(old)await wixData.update(collection,item,{suppressAuth:true});else await wixData.insert(collection,item,{suppressAuth:true});}
 const saved=await getItem(page,mode);if(!saved||saved.revision!==revision||saved.payload!==payload)return reply(409,{error:'Readback did not match.'});
 return reply(200,{revision,snapshot:next});
 }catch{return reply(400,{error:'Check campaign content or verify last saved revision.'});}
}
