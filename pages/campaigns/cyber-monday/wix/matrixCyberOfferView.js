const base = 'https://www.matrixmassage.net';
const cdn = 'https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@';
export const water = 'https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg';
export const logo = 'https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg';
export const photos = {
  Massage: [cdn + '6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/massage-720.webp','Hands working across the shoulder during a Matrix massage'],
  Facial: [cdn + 'f9c063da3d7970ff13667252772af99c2874585e/pages/spa-beauty/facials/assets/review-2/facial-treatment.webp','Facial treatment at Matrix Massage & Bodywork'],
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
export function card(o) {
  const photo = Object.hasOwn(photos,o.photo) ? photos[o.photo] : photos['Brand water'];
  const dest = validDestination(o.href) ? o.href : sms;
  return `<article class="offer"><img src="${photo[0]}" alt="${esc(photo[1])}" loading="lazy"><div class="inside"><p class="kicker">${esc(o.duration)}</p><div class="offer-title"><h3>${esc(o.name)}</h3><b class="price">${esc(o.price)}</b></div><p>${esc(o.description)}</p>${o.terms ? '<p class="terms">'+esc(o.terms)+'</p>' : ''}<a class="button" href="${esc(dest)}">${esc(o.label)}</a></div></article>`;
}
export function page(offers) {
  return `<section class="matrix-cm"><header class="hero"><div class="logo"><img src="${logo}" alt="Matrix Massage &amp; Bodywork"></div><p class="eyebrow">Salem, Wisconsin · Near Paddock Lake</p><h1>Cyber Monday Spa Deals<br>in Salem, WI</h1><p class="intro">Give your shoulders some attention, your skin a fresh start, or yourself an evening with nowhere else to be.</p><a class="light button" href="#cm-offers">Explore the offers</a></header><section class="offers wrap" id="cm-offers"><p class="kicker">At the Salem studio</p><h2>Choose your spa experience</h2>${offers.length ? '<div class="grid">'+offers.map(card).join('')+'</div>' : '<div class="empty"><p>There are no Cyber Monday offers available right now.</p><a href="'+base+'/spa-and-beauty-services-salem-wi">Explore spa and beauty services</a></div>'}</section><section class="visit"><div class="wrap"><div><h2>Visit Matrix in Salem</h2><p>Find us at <strong>24804 75th St, Salem, WI 53168</strong>, near Paddock Lake. The studio welcomes guests from Bristol, Trevor, Twin Lakes and Pleasant Prairie, and from just across the state line in Antioch, Illinois.</p></div><div><h3>Questions about an offer?</h3><p>Text the name of the experience and your preferred time. The studio will reply with availability.</p><a href="${sms}">Text 262-939-9325</a></div></div></section><nav class="more wrap" aria-label="Explore Matrix treatments"><a href="${base}/massage-therapy-services-salem-wi">Massage therapy</a><a href="${base}/japanese-head-spa-salem-wi">Japanese Head Spa</a><a href="${base}/spa-and-beauty-services-salem-wi/facials-salem-wi">Custom facials</a></nav></section>`;
}
