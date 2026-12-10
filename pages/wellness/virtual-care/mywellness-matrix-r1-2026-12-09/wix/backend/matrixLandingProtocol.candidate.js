// Pure protocol/receipt validation. No credentials, network, or browser data.
import {cleanSnapshot, commercialIdentity, timestamp} from 'backend/matrixLandingCore';

const COLLECTION = 'MatrixWebsitePromotionsV1';
const SNAPSHOT_IDS = Object.freeze({preview:'matrix-landing-preview-v1',live:'matrix-landing-live-v1'});
const REGISTRY = Object.freeze({'holiday-gifts':'https://www.matrixmassage.net/christmas-holiday-gifts-salem-wi','black-friday':'https://www.matrixmassage.net/black-friday-deals-salem-wi','cyber-monday':'https://www.matrixmassage.net/cyber-monday-spa-deals-salem-wi','mywellness':'https://www.matrixmassage.net/health-wellness','virtual-care':'https://www.matrixmassage.net/virtual-care'});
const MAX_PAYLOAD_BYTES = 340000;
const UUID_REVISION = /^\d{13}-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function utf8(value) {
  const out=[];
  for(const ch of String(value)) {
    let n=ch.codePointAt(0); if(n>=0xd800&&n<=0xdfff)n=0xfffd;
    if(n<0x80)out.push(n);
    else if(n<0x800)out.push(0xc0|(n>>>6),0x80|(n&63));
    else if(n<0x10000)out.push(0xe0|(n>>>12),0x80|((n>>>6)&63),0x80|(n&63));
    else out.push(0xf0|(n>>>18),0x80|((n>>>12)&63),0x80|((n>>>6)&63),0x80|(n&63));
  }
  return out;
}
// Portable SHA-256 avoids adding a runtime/npm dependency to this existing site.
function sha256(value) {
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const b=utf8(value),bits=b.length*8;b.push(0x80);while(b.length%64!==56)b.push(0);
  const hi=Math.floor(bits/4294967296),lo=bits>>>0;
  for(let i=3;i>=0;i--)b.push((hi>>>(i*8))&255);
  for(let i=3;i>=0;i--)b.push((lo>>>(i*8))&255);
  const rot=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let at=0;at<b.length;at+=64){
    const w=new Array(64);
    for(let i=0;i<16;i++){const j=at+i*4;w[i]=((b[j]<<24)|(b[j+1]<<16)|(b[j+2]<<8)|b[j+3])>>>0;}
    for(let i=16;i<64;i++){const a=w[i-15],z=w[i-2],s0=rot(a,7)^rot(a,18)^(a>>>3),s1=rot(z,17)^rot(z,19)^(z>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;}
    let [a,c,d,e,f,g,h,j]=H;
    for(let i=0;i<64;i++){const s1=rot(f,6)^rot(f,11)^rot(f,25),ch=(f&g)^(~f&h),t1=(j+s1+ch+K[i]+w[i])>>>0,s0=rot(a,2)^rot(a,13)^rot(a,22),maj=(a&c)^(a&d)^(c&d),t2=(s0+maj)>>>0;j=h;h=g;g=f;f=(e+t1)>>>0;e=d;d=c;c=a;a=(t1+t2)>>>0;}
    [a,c,d,e,f,g,h,j].forEach((x,i)=>{H[i]=(H[i]+x)>>>0;});
  }
  return H.map(x=>x.toString(16).padStart(8,'0')).join('');
}
function plain(value,max,required=false){if(typeof value!=='string'||value.length>max||/[<>\u0000-\u001f\u007f]/.test(value)||(required&&!value))throw Error('Invalid receipt text.');return value;}
function knownPage(page){if(!Object.prototype.hasOwnProperty.call(REGISTRY,page))throw Error('Unregistered landing page.');return page;}
function modeForUrl(url,name){try{const path=new URL(url).pathname;return path==='/_functions/'+name?'live':path==='/_functions-dev/'+name?'preview':null;}catch{return null;}}
function sameSecret(a,b){if(typeof a!=='string'||typeof b!=='string'||!/^[0-9a-f]{64}$/i.test(a)||!/^[0-9a-f]{64}$/i.test(b))return false;let diff=0;for(let i=0;i<64;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;}
function cleanLandingSnapshot(raw){
  const s=cleanSnapshot(raw);
  if(!s.pages.length)throw Error('At least one registered landing page is required.');
  for(const p of s.pages){knownPage(p.page);if(p.url!==REGISTRY[p.page])throw Error('Landing URL differs from its registered route.');}
  if(utf8(JSON.stringify(s)).length>MAX_PAYLOAD_BYTES)throw Error('Landing snapshot exceeds the supported payload size.');
  return s;
}
function receiptId(mode,page,offerId){knownPage(page);if(!Object.hasOwn(SNAPSHOT_IDS,mode))throw Error('Wrong receipt mode.');plain(offerId,80,true);return 'mlr-'+sha256(JSON.stringify([mode,page,offerId])).slice(0,32);}
function snapshotEventId(mode,revision){if(!Object.hasOwn(SNAPSHOT_IDS,mode)||!UUID_REVISION.test(revision||''))throw Error('Invalid snapshot revision.');return 'mls-'+sha256(JSON.stringify([mode,revision])).slice(0,32);}
function receiptEventId(mode,revision){if(!Object.hasOwn(SNAPSHOT_IDS,mode)||!UUID_REVISION.test(revision||''))throw Error('Invalid receipt authority revision.');return 'mle-'+sha256(JSON.stringify([mode,revision])).slice(0,32);}
function revokedReceiptId(mode,page,offerId,hash){receiptId(mode,page,offerId);if(typeof hash!=='string'||!/^[0-9a-f]{64}$/.test(hash))throw Error('Invalid receipt digest.');return 'mlt-'+sha256(JSON.stringify([mode,page,offerId,hash])).slice(0,32);}
function receiptTitle(mode,page){knownPage(page);if(!Object.hasOwn(SNAPSHOT_IDS,mode))throw Error('Wrong receipt mode.');return 'landing-receipt:'+mode;}
function versionString(v){const s=typeof v==='number'&&Number.isSafeInteger(v)?String(v):v;if(typeof s!=='string'||!/^[1-9]\d{0,30}$/.test(s))throw Error('Missing verified Square version.');return s;}
function compareVersion(a,b){a=versionString(a);b=versionString(b);return a.length-b.length||(a>b?1:a<b?-1:0);}
function cleanReceipt(raw,offer,previous,now=Date.now()){
  if(!raw||typeof raw!=='object')throw Error('Missing verification receipt.');
  const page=knownPage(raw.page),offerId=plain(raw.offerId,80,true);
  const identity=plain(raw.commercialIdentity,3000,true),hash=plain(raw.commercialHash,64,true);
  if(!/^[0-9a-f]{64}$/.test(hash)||sha256(identity)!==hash)throw Error('Commercial identity digest mismatch.');
  let tuple;try{tuple=JSON.parse(identity);}catch{throw Error('Invalid commercial identity.');}
  if(!Array.isArray(tuple)||tuple.length!==12||tuple[0]!==offerId)throw Error('Commercial identity does not identify the offer.');
  const item=plain(raw.squareItemId,100,true),variation=plain(raw.squareVariationId,100,true);
  if(tuple[1]!==item||tuple[2]!==variation)throw Error('Square object IDs differ from the identity.');
  const status=raw.status;if(!['ACTIVE','REVOKED'].includes(status)||raw.currency!=='USD')throw Error('Unsupported verification receipt.');
  const price=raw.priceCents,duration=raw.durationMinutes;
  if(price!==null&&(!Number.isSafeInteger(price)||price<0||price>100000000))throw Error('Invalid verified price.');
  if(duration!==null&&(!Number.isInteger(duration)||duration<=0||duration>1440))throw Error('Invalid verified duration.');
  const start=raw.effectiveStart,end=raw.effectiveEnd;
  if(start!==null||end!==null){timestamp(start);timestamp(end);if(start>=end)throw Error('Invalid effective interval.');}
  if(start!==tuple[9]||end!==tuple[10])throw Error('Receipt interval differs from the commercial identity.');
  const squareVersion=versionString(raw.squareVersion),verifiedAt=timestamp(raw.verifiedAt),authorityRevision=raw.authorityRevision;
  if(!UUID_REVISION.test(authorityRevision||''))throw Error('Missing monotonic receipt authority revision.');
  if(Date.parse(verifiedAt)>now+120000)throw Error('Receipt verification time is in the future.');
  const matchesOffer=offer&&offer.page===page&&commercialIdentity(offer)===identity;
  if(status==='ACTIVE'){
    if(!matchesOffer||!['SQUARE_SERVICE','SQUARE_RETAIL'].includes(offer.syncMode)||!['NONE','PRICE_OVERRIDE'].includes(offer.discountType))throw Error('Receipt does not match the current source offer.');
    const expected=offer.discountType==='PRICE_OVERRIDE'?offer.salePriceCents:offer.priceCents;
    if((expected!==null&&price!==expected)||(offer.durationMinutes!==null&&duration!==offer.durationMinutes))throw Error('Verified Square values differ from the advertised values.');
    if(offer.kind!=='SERVICE'&&duration!==null)throw Error('Retail receipt has a service duration.');
  }
  // REVOKED may acknowledge an old/unknown digest after source changes. It can
  // only create a nonauthorizing tombstone and can never mint ACTIVE permission.
  return {page,offerId,commercialIdentity:identity,commercialHash:hash,squareItemId:item,squareVariationId:variation,priceCents:price,durationMinutes:duration,currency:'USD',squareVersion,effectiveStart:start,effectiveEnd:end,status,requestId:plain(raw.requestId,200,true),proposalFingerprint:plain(raw.proposalFingerprint,200,true),verifiedAt,authorityRevision};
}
function receiptMatches(offer,identity,receipt,now){
  if(!receipt||receipt.status!=='ACTIVE'||receipt.page!==offer.page||receipt.offerId!==offer.id||receipt.commercialIdentity!==identity||receipt.commercialHash!==sha256(identity))return false;
  if(receipt.squareItemId!==offer.squareItemId||receipt.squareVariationId!==offer.squareVariationId||receipt.effectiveStart!==offer.startAt||receipt.effectiveEnd!==offer.endAt)return false;
  if((receipt.effectiveStart&&now<Date.parse(receipt.effectiveStart))||(receipt.effectiveEnd&&now>=Date.parse(receipt.effectiveEnd)))return false;
  try{versionString(receipt.squareVersion);timestamp(receipt.verifiedAt);}catch{return false;}
  const expected=offer.discountType==='PRICE_OVERRIDE'?offer.salePriceCents:offer.priceCents;
  return receipt.currency==='USD'&&(expected===null||receipt.priceCents===expected)&&(offer.durationMinutes===null||receipt.durationMinutes===offer.durationMinutes);
}
export {COLLECTION,SNAPSHOT_IDS,REGISTRY,MAX_PAYLOAD_BYTES,UUID_REVISION,utf8,sha256,knownPage,modeForUrl,sameSecret,cleanLandingSnapshot,receiptId,snapshotEventId,receiptEventId,revokedReceiptId,receiptTitle,versionString,compareVersion,cleanReceipt,receiptMatches};

