// MATRIX-PROMO-01 / V1. No credentials. Shared deterministic validation.
export const PAGE_KEYS = ['home','massage','headspa','facials','beauty','lashes','giftcards'];
const HOST = /^(?:https:\/\/)(?:www\.matrixmassage\.net|matrixmassage\.net|book\.squareup\.com|squareup\.com|www\.squareup\.com|checkout\.square\.site|square\.link)(?:[/?#][^\s\\<>"']*)?$/i;
export function safeHref(s) {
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
export function validateSnapshot(input) {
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
export function selectPromotion(snapshot,page,now=Date.now()) {
  if(!PAGE_KEYS.includes(page)||!Number.isFinite(now)) return null;
  const s=validateSnapshot(snapshot); if(!s.enabled) return null;
  const p=s.promotions.find(x=>x.pages.includes(page)&&Date.parse(x.startAt)<=now&&now<Date.parse(x.endAt));
  return p?{title:p.title,body:p.body,cta:p.cta,href:p.href,endAt:p.endAt}:null;
}
