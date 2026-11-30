const base = 'https://www.matrixmassage.net';
const cdn = 'https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@';
export const water = 'https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg';
export const logo = 'https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg';
export const photos = {
  Massage: [cdn + '6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/massage-720.webp','Hands working across the shoulder during a Matrix massage'],
  Facial: ['https://static.wixstatic.com/media/e4cc43_f112c91dabaf413ea182eda711c97cb8~mv2.jpg','Facial skincare with a white headband at Matrix Massage & Bodywork'],
  'Head Spa': [cdn + 'f9c063da3d7970ff13667252772af99c2874585e/pages/spa-beauty/head-spa/assets/review-2/matrix-waterfall.webp','Waterfall rinse during a Japanese Head Spa treatment'],
  Lashes: [cdn + 'e949d41c1b782c57d5002c4d514ce0d4f3675c6e/pages/spa-beauty/lash-extensions/assets/hybrid.webp','Hybrid lash extensions from the Matrix portfolio'],
  'Brand water': [water,'']
};
export const sms = 'sms:+12629399325';
const esc = str => String(str ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
export function validDestination(value) {
  if (value === sms) return true;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password && !u.port &&
      !/[\s\\<>"]/.test(value) && ['www.matrixmassage.net','matrixmassage.net','book.squareup.com','square.link','checkout.square.site'].includes(u.hostname);
  } catch { return false; }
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

export function offerImage(o) {
  if (o && o.image && safeImageUrl(o.image.src)) return {src:o.image.src,alt:typeof o.image.alt==='string'?o.image.alt:String(o.name||'')};
  if (o && safeImageUrl(o.photo)) return {src:o.photo,alt:String(o.name||'')};
  const fallback=Object.hasOwn(photos,o?.photo)?photos[o.photo]:photos['Brand water'];
  return {src:fallback[0],alt:fallback[1]};
}
export function pageImages(value) {
  return {
    hero:{src:safeImageUrl(value?.hero?.src)?value.hero.src:water,alt:''},
    logo:{src:safeImageUrl(value?.logo?.src)?value.logo.src:logo,alt:typeof value?.logo?.alt==='string'&&value.logo.alt.trim()?value.logo.alt:'Matrix Massage & Bodywork'}
  };
}
// Keep the existing offer-data array contract, even if a cached old custom element is present.
// New renderers use image; old renderers receive safe water for their retired Facial choice.
export function legacySafeOffers(offers) {
  return offers.map(o=>({...o,image:offerImage(o),photo:o.photo==='Facial'?'Brand water':o.photo}));
}

export function card(o) {
  const photo = offerImage(o);
  const dest = validDestination(o.href) ? o.href : sms;
  return `<article class="offer"><img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" referrerpolicy="no-referrer" data-image-fallback="${water}" data-image-fallback-alt=""><div class="inside"><p class="kicker">${esc(o.duration)}</p><div class="offer-title"><h3>${esc(o.name)}</h3><b class="price">${esc(o.price)}</b></div><p>${esc(o.description)}</p>${o.terms ? '<p class="terms">'+esc(o.terms)+'</p>' : ''}<a class="button" href="${esc(dest)}">${esc(o.label)}</a></div></article>`;
}
export function page(offers,settings) {
  const images=pageImages(settings);
  return `<section class="matrix-cm"><header class="hero"><img class="hero-background" src="${esc(images.hero.src)}" alt="" aria-hidden="true" referrerpolicy="no-referrer" data-image-fallback="${water}" data-image-fallback-alt=""><div class="logo"><img src="${esc(images.logo.src)}" alt="${esc(images.logo.alt)}" referrerpolicy="no-referrer" data-image-fallback="${logo}" data-image-fallback-alt="Matrix Massage &amp; Bodywork"></div><p class="eyebrow">Salem, Wisconsin · Near Paddock Lake</p><h1>Cyber Monday Spa Deals<br>in Salem, WI</h1><p class="intro">Give your shoulders some attention, your skin a fresh start, or yourself an evening with nowhere else to be.</p><a class="light button" href="#cm-offers">Explore the offers</a></header><section class="offers wrap" id="cm-offers"><p class="kicker">At the Salem studio</p><h2>Choose your spa experience</h2>${offers.length ? '<div class="grid">'+offers.map(card).join('')+'</div>' : '<div class="empty"><p>There are no Cyber Monday offers available right now.</p><a href="'+base+'/spa-and-beauty-services-salem-wi">Explore spa and beauty services</a></div>'}</section><section class="visit"><div class="wrap"><div><h2>Visit Matrix in Salem</h2><p>Find us at <strong>24804 75th St, Salem, WI 53168</strong>, near Paddock Lake. The studio welcomes guests from Bristol, Trevor, Twin Lakes and Pleasant Prairie, and from just across the state line in Antioch, Illinois.</p></div><div><h3>Questions about an offer?</h3><p>Text the name of the experience and your preferred time. The studio will reply with availability.</p><a href="${sms}">Text 262-939-9325</a></div></div></section><nav class="more wrap" aria-label="Explore Matrix treatments"><a href="${base}/massage-therapy-services-salem-wi">Massage therapy</a><a href="${base}/japanese-head-spa-salem-wi">Japanese Head Spa</a><a href="${base}/spa-and-beauty-services-salem-wi/facials-salem-wi">Custom facials</a></nav></section>`;
}
