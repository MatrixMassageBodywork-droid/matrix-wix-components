const fields = {name:80,price:34,duration:50,description:460,terms:260,photo:2048,label:40,href:600,startAt:24,endAt:24};
const photos = ['Massage','Facial','Head Spa','Lashes','Brand water'];
const destinations = ['matrixmassage.net','www.matrixmassage.net','book.squareup.com','checkout.square.site','square.link'];
function allowed(href) {
  if (href === 'sms:+12629399325') return true;
  try {
    const u = new URL(href);
    return u.protocol === 'https:' && !u.port && !u.username && !u.password &&
      destinations.includes(u.hostname) && !/[\s\\<>"]/.test(href);
  } catch { return false; }
}
export function clean(rows) {
  if (!Array.isArray(rows) || rows.length > 50) throw Error('Use up to 50 offers.');
  return rows.map((row,index) => {
    const o = {};
    for (const [field,max] of Object.entries(fields)) {
      const v = row[field];
      if (typeof v !== 'string' || (!v.trim() && field !== 'terms') || v.length > max || /[\u0000-\u001f]/.test(v)) throw Error('Offer '+(index+1)+': check '+field+'.');
      o[field] = v.trim();
    }
    if ((!photos.includes(o.photo) && !safeImageUrl(o.photo) && !Object.hasOwn(row,'image')) || !allowed(o.href)) throw Error('Check photo or booking destination.');
    for (const stamp of [o.startAt,o.endAt]) {
      if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.000Z$/.test(stamp) || !Number.isFinite(Date.parse(stamp)) || new Date(stamp).toISOString() !== stamp) throw Error('Check the date cells.');
    }
    if (o.endAt <= o.startAt) throw Error('Last day must be on or after start date.');
    if (Object.hasOwn(row,'image')) o.image=cleanImage(row.image,'offer image');
    return o;
  });
}
export function current(rows, now = new Date().toISOString()) {
  return clean(rows).filter(o => o.startAt <= now && now < o.endAt);
}

export function safeImageUrl(value){
  if(typeof value!=='string'||!value||value.length>2048||value.trim()!==value||/[\u0000-\u0020\u007f\\<>"'`]/.test(value)||/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(value))return false;
  const match=/^https:\/\/([^/?#]+)(?:[/?#][^\s]*)?$/i.exec(value);
  if(!match)return false;
  const host=match[1].toLowerCase(),labels=host.split('.');
  if(host.length>253||labels.length<2||labels.some(x=>x.length>63||!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(x))||!/^[a-z]{2,63}$/.test(labels[labels.length-1]))return false;
  if(/(?:^|\.)(?:localhost|local|internal|invalid|test|example|home|lan|onion)$/.test(host))return false;
  let decoded;try{decoded=decodeURIComponent(value);}catch(_){return false;}
  return !/(?:e4cc43_4fd8d4df341349cf94f36d8937577367|e4cc43_ea6d3a31a61644a185ee752ab2c42716|e4cc43_51e016a7dec74483b77b2a66a6c3a108|1YLL2SxXPpyzFAEYSWMdEtFmFGjVpzxR_|\/pages\/spa-beauty\/facials\/assets\/review-2\/facial-treatment(?:-original)?\.(?:webp|jpg)(?:[/?#]|$)|\/pages\/home\/performance-2026-11-09\/facial-(?:480|720|960)\.webp(?:[/?#]|$))/i.test(decoded);
}

export const defaultImages = {
  hero:{src:'https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg',alt:''},
  logo:{src:'https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg',alt:'Matrix Massage & Bodywork'}
};
export function cleanImage(value,label='image') {
  if (!value || typeof value!=='object' || Array.isArray(value) || !safeImageUrl(value.src) ||
      typeof value.alt!=='string' || [...value.alt].length>160 || /[<>\u0000-\u001f\u007f]/.test(value.alt)) {
    throw Error('Check '+label+' URL or alternative text.');
  }
  return {src:value.src,alt:value.alt.trim()};
}
export function cleanImages(value=defaultImages) {
  if (!value || typeof value!=='object' || Array.isArray(value)) throw Error('Check page images.');
  const hero=cleanImage(value.hero,'hero background'),logo=cleanImage(value.logo,'logo');
  return {hero:{src:hero.src,alt:''},logo:{src:logo.src,alt:logo.alt||'Matrix Massage & Bodywork'}};
}
// Existing v1 records contain an offers array. Read them safely before the first v2 sheet sync.
export function decodeSnapshot(value) {
  if (Array.isArray(value)) return {offers:clean(value),images:cleanImages()};
  if (!value || value.version!==2 || !Array.isArray(value.offers)) throw Error('Check saved offer format.');
  return {offers:clean(value.offers),images:cleanImages(value.images)};
}
