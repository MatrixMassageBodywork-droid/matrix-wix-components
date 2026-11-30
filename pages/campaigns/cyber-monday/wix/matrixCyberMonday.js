(() => {
const base = 'https://www.matrixmassage.net';
const cdn = 'https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@';
const water = 'https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg';
const logo = 'https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg';
const photos = {
  Massage: [cdn + '6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/massage-720.webp','Hands working across the shoulder during a Matrix massage'],
  Facial: [cdn + 'f9c063da3d7970ff13667252772af99c2874585e/pages/spa-beauty/facials/assets/review-2/facial-treatment.webp','Facial treatment at Matrix Massage & Bodywork'],
  'Head Spa': [cdn + 'f9c063da3d7970ff13667252772af99c2874585e/pages/spa-beauty/head-spa/assets/review-2/matrix-waterfall.webp','Waterfall rinse during a Japanese Head Spa treatment'],
  Lashes: [cdn + 'e949d41c1b782c57d5002c4d514ce0d4f3675c6e/pages/spa-beauty/lash-extensions/assets/hybrid.webp','Hybrid lash extensions from the Matrix portfolio'],
  'Brand water': [water,'']
};
const sms = 'sms:+12629399325';
const esc = str => String(str ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function validDestination(value) {
  if (value === sms) return true;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password && !u.port &&
      !/[\s\\<>"]/.test(value) && ['www.matrixmassage.net','matrixmassage.net','book.squareup.com','square.link','checkout.square.site'].includes(u.hostname);
  } catch { return false; }
}
function card(o) {
  const photo = Object.hasOwn(photos,o.photo) ? photos[o.photo] : photos['Brand water'];
  const dest = validDestination(o.href) ? o.href : sms;
  return `<article class="offer"><img src="${photo[0]}" alt="${esc(photo[1])}" loading="lazy"><div class="inside"><p class="kicker">${esc(o.duration)}</p><div class="offer-title"><h3>${esc(o.name)}</h3><b class="price">${esc(o.price)}</b></div><p>${esc(o.description)}</p>${o.terms ? '<p class="terms">'+esc(o.terms)+'</p>' : ''}<a class="button" href="${esc(dest)}">${esc(o.label)}</a></div></article>`;
}
function page(offers) {
  return `<section class="matrix-cm"><header class="hero"><div class="logo"><img src="${logo}" alt="Matrix Massage &amp; Bodywork"></div><p class="eyebrow">Salem, Wisconsin · Near Paddock Lake</p><h1>Cyber Monday Spa Deals<br>in Salem, WI</h1><p class="intro">Give your shoulders some attention, your skin a fresh start, or yourself an evening with nowhere else to be.</p><a class="light button" href="#cm-offers">Explore the offers</a></header><section class="offers wrap" id="cm-offers"><p class="kicker">At the Salem studio</p><h2>Choose your spa experience</h2>${offers.length ? '<div class="grid">'+offers.map(card).join('')+'</div>' : '<div class="empty"><p>There are no Cyber Monday offers available right now.</p><a href="'+base+'/spa-and-beauty-services-salem-wi">Explore spa and beauty services</a></div>'}</section><section class="visit"><div class="wrap"><div><h2>Visit Matrix in Salem</h2><p>Find us at <strong>24804 75th St, Salem, WI 53168</strong>, near Paddock Lake. The studio welcomes guests from Bristol, Trevor, Twin Lakes and Pleasant Prairie, and from just across the state line in Antioch, Illinois.</p></div><div><h3>Questions about an offer?</h3><p>Text the name of the experience and your preferred time. The studio will reply with availability.</p><a href="${sms}">Text 262-939-9325</a></div></div></section><nav class="more wrap" aria-label="Explore Matrix treatments"><a href="${base}/massage-therapy-services-salem-wi">Massage therapy</a><a href="${base}/japanese-head-spa-salem-wi">Japanese Head Spa</a><a href="${base}/spa-and-beauty-services-salem-wi/facials-salem-wi">Custom facials</a></nav></section>`;
}

const css=":host(matrix-cyber-monday){display:block;width:100%}.matrix-cm{--ink:#123d40;--cream:#f7f1e8;--paper:#fffdfa;--teal:#075b58;color:var(--ink);background:var(--cream);font:17px/1.58 Arial,sans-serif;overflow-wrap:break-word}.matrix-cm *{box-sizing:border-box}.matrix-cm h1,.matrix-cm h2,.matrix-cm h3{font-family:Georgia,serif;font-weight:400;line-height:1.08;margin:0;text-wrap:balance}.matrix-cm p{margin:0}.matrix-cm .wrap{width:min(100%,1120px);padding-inline:clamp(20px,5vw,64px);margin:auto}.matrix-cm .hero{text-align:center;color:white;background:linear-gradient(105deg,rgba(11,36,37,.83),rgba(9,44,47,.72)),url('https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg') center/cover;padding:clamp(32px,4vw,54px) 20px 52px}.matrix-cm .logo{width:min(100%,660px);aspect-ratio:2;margin:0 auto 30px;background:white;border:6px solid #141414;overflow:hidden;display:grid;place-items:center}.matrix-cm .logo img{width:100%;height:100%;object-fit:cover;display:block;min-height:0}.matrix-cm .eyebrow,.matrix-cm .kicker{font:700 12px/1.5 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}.matrix-cm .eyebrow{color:#c3e6df}.matrix-cm h1{font-size:clamp(2.5rem,5.4vw,4.9rem);margin:12px 0 17px}.matrix-cm .intro{max-width:610px;margin:0 auto;font-size:clamp(17px,1.5vw,20px)}.matrix-cm .button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:11px 24px;margin-top:20px;font-weight:700;font-size:15px;text-decoration:none;color:white;background:var(--teal);border-radius:3px}.matrix-cm .button.light{color:#103c3a;background:#eef7f1}.matrix-cm a:focus-visible{outline:3px solid #d59545;outline-offset:4px}.matrix-cm h2{font-size:clamp(31px,3.9vw,54px)}.matrix-cm .offers{padding-top:52px;padding-bottom:56px}.matrix-cm .kicker{color:#426762}.matrix-cm .offers h2{margin:6px 0 26px}.matrix-cm .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px}.matrix-cm .offer{background:var(--paper);border:1px solid #d8d9cc;display:flex;flex-direction:column;min-width:0}.matrix-cm .offer img{width:100%;aspect-ratio:1.85;object-fit:cover;display:block}.matrix-cm .inside{padding:clamp(18px,3vw,30px);flex:1;display:flex;flex-direction:column;align-items:flex-start}.matrix-cm .offer-title{width:100%;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 14px;margin:8px 0 14px}.matrix-cm h3{font-size:clamp(25px,2.5vw,34px)}.matrix-cm .price{font:600 26px/1.2 Georgia,serif;overflow-wrap:anywhere}.matrix-cm .terms{font-size:14px;color:#49605b;margin:15px 0 20px}.matrix-cm .inside .button{margin-top:auto}.matrix-cm .empty{padding:24px;background:var(--paper)}.matrix-cm a{color:var(--teal);text-underline-offset:3px}.matrix-cm .visit{padding:42px 0;background:#e3eeea}.matrix-cm .visit .wrap{display:grid;grid-template-columns:1.6fr 1fr;gap:36px}.matrix-cm .visit p{margin:14px 0 8px}.matrix-cm .more{display:flex;flex-wrap:wrap;gap:0 28px;padding-block:22px}.matrix-cm .more a,.matrix-cm .visit a,.matrix-cm .empty a{display:inline-flex;align-items:center;min-height:44px;font-weight:bold}.matrix-cm .empty a{margin-top:4px}@media(max-width:680px){.matrix-cm .logo{border-width:4px}.matrix-cm .visit .wrap{grid-template-columns:1fr;gap:26px}.matrix-cm .offers{padding-top:36px;padding-bottom:40px}.matrix-cm .hero{padding-bottom:35px}.matrix-cm .grid{grid-template-columns:1fr}.matrix-cm .offer-title{display:grid;gap:6px}}\n";
class CyberMonday extends HTMLElement {
  static get observedAttributes(){return ['offer-data'];}
  connectedCallback(){if (!this.shadowRoot) {this.attachShadow({mode:'open'});this.shadowRoot.addEventListener('click',e=>{const anchor=e.target.closest('a[href="#cm-offers"]');if(anchor){e.preventDefault();this.shadowRoot.getElementById('cm-offers')?.scrollIntoView();}});}this.paint();}
  disconnectedCallback(){clearTimeout(this.expiry);}
  attributeChangedCallback(){if(this.isConnected&&this.shadowRoot)this.paint();}
  paint(){
    clearTimeout(this.expiry);
    let offers=[];
    try{offers=JSON.parse(this.getAttribute('offer-data')||'[]');}catch{}
    const now=Date.now();
    offers=Array.isArray(offers)?offers.filter(o=>o && Date.parse(o.startAt)<=now && now<Date.parse(o.endAt)):[];
    this.shadowRoot.innerHTML='<style>'+css+'</style>'+page(offers);
    if(offers.length){const next=Math.min(...offers.map(o=>Date.parse(o.endAt)));this.expiry=setTimeout(()=>this.paint(),Math.min(2147483647,Math.max(1,next-now)));}
  }
}
if(!customElements.get('matrix-cyber-monday'))customElements.define('matrix-cyber-monday',CyberMonday);
})();
