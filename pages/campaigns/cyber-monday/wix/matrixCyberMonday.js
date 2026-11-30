(() => {
const base = 'https://www.matrixmassage.net';
const cdn = 'https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@';
const water = 'https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg';
const logo = 'https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg';
const photos = {
  Massage: [cdn + '6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/massage-720.webp','Hands working across the shoulder during a Matrix massage'],
  Facial: ['https://static.wixstatic.com/media/e4cc43_f112c91dabaf413ea182eda711c97cb8~mv2.jpg','Facial skincare with a white headband at Matrix Massage & Bodywork'],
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
function safeImageUrl(value){
  if(typeof value!=='string'||!value||value.length>2048||value.trim()!==value||/[\u0000-\u0020\u007f\\<>"'`]/.test(value)||/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(value))return false;
  const match=/^https:\/\/([^/?#]+)(?:[/?#][^\s]*)?$/i.exec(value);
  if(!match)return false;
  const host=match[1].toLowerCase(),labels=host.split('.');
  if(host.length>253||labels.length<2||labels.some(x=>x.length>63||!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(x))||!/^[a-z]{2,63}$/.test(labels[labels.length-1]))return false;
  if(/(?:^|\.)(?:localhost|local|internal|invalid|test|example|home|lan|onion)$/.test(host))return false;
  let decoded;try{decoded=decodeURIComponent(value);}catch(_){return false;}
  return !/(?:e4cc43_4fd8d4df341349cf94f36d8937577367|e4cc43_ea6d3a31a61644a185ee752ab2c42716|e4cc43_51e016a7dec74483b77b2a66a6c3a108|1YLL2SxXPpyzFAEYSWMdEtFmFGjVpzxR_|\/pages\/spa-beauty\/facials\/assets\/review-2\/facial-treatment(?:-original)?\.(?:webp|jpg)(?:[/?#]|$)|\/pages\/home\/performance-2026-11-09\/facial-(?:480|720|960)\.webp(?:[/?#]|$))/i.test(decoded);
}

function offerImage(o) {
  if (o && o.image && safeImageUrl(o.image.src)) return {src:o.image.src,alt:typeof o.image.alt==='string'?o.image.alt:String(o.name||'')};
  if (o && safeImageUrl(o.photo)) return {src:o.photo,alt:String(o.name||'')};
  const fallback=Object.hasOwn(photos,o?.photo)?photos[o.photo]:photos['Brand water'];
  return {src:fallback[0],alt:fallback[1]};
}
function pageImages(value) {
  return {
    hero:{src:safeImageUrl(value?.hero?.src)?value.hero.src:water,alt:''},
    logo:{src:safeImageUrl(value?.logo?.src)?value.logo.src:logo,alt:typeof value?.logo?.alt==='string'&&value.logo.alt.trim()?value.logo.alt:'Matrix Massage & Bodywork'}
  };
}
// Keep the existing offer-data array contract, even if a cached old custom element is present.
// New renderers use image; old renderers receive safe water for their retired Facial choice.
function legacySafeOffers(offers) {
  return offers.map(o=>({...o,image:offerImage(o),photo:o.photo==='Facial'?'Brand water':o.photo}));
}

function card(o) {
  const photo = offerImage(o);
  const dest = validDestination(o.href) ? o.href : sms;
  return `<article class="offer"><img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" referrerpolicy="no-referrer" data-image-fallback="${water}" data-image-fallback-alt=""><div class="inside"><p class="kicker">${esc(o.duration)}</p><div class="offer-title"><h3>${esc(o.name)}</h3><b class="price">${esc(o.price)}</b></div><p>${esc(o.description)}</p>${o.terms ? '<p class="terms">'+esc(o.terms)+'</p>' : ''}<a class="button" href="${esc(dest)}">${esc(o.label)}</a></div></article>`;
}
function page(offers,settings) {
  const images=pageImages(settings);
  return `<section class="matrix-cm"><header class="hero"><img class="hero-background" src="${esc(images.hero.src)}" alt="" aria-hidden="true" referrerpolicy="no-referrer" data-image-fallback="${water}" data-image-fallback-alt=""><div class="logo"><img src="${esc(images.logo.src)}" alt="${esc(images.logo.alt)}" referrerpolicy="no-referrer" data-image-fallback="${logo}" data-image-fallback-alt="Matrix Massage &amp; Bodywork"></div><p class="eyebrow">Salem, Wisconsin · Near Paddock Lake</p><h1>Cyber Monday Spa Deals<br>in Salem, WI</h1><p class="intro">Give your shoulders some attention, your skin a fresh start, or yourself an evening with nowhere else to be.</p><a class="light button" href="#cm-offers">Explore the offers</a></header><section class="offers wrap" id="cm-offers"><p class="kicker">At the Salem studio</p><h2>Choose your spa experience</h2>${offers.length ? '<div class="grid">'+offers.map(card).join('')+'</div>' : '<div class="empty"><p>There are no Cyber Monday offers available right now.</p><a href="'+base+'/spa-and-beauty-services-salem-wi">Explore spa and beauty services</a></div>'}</section><section class="visit"><div class="wrap"><div><h2>Visit Matrix in Salem</h2><p>Find us at <strong>24804 75th St, Salem, WI 53168</strong>, near Paddock Lake. The studio welcomes guests from Bristol, Trevor, Twin Lakes and Pleasant Prairie, and from just across the state line in Antioch, Illinois.</p></div><div><h3>Questions about an offer?</h3><p>Text the name of the experience and your preferred time. The studio will reply with availability.</p><a href="${sms}">Text 262-939-9325</a></div></div></section><nav class="more wrap" aria-label="Explore Matrix treatments"><a href="${base}/massage-therapy-services-salem-wi">Massage therapy</a><a href="${base}/japanese-head-spa-salem-wi">Japanese Head Spa</a><a href="${base}/spa-and-beauty-services-salem-wi/facials-salem-wi">Custom facials</a></nav></section>`;
}

const css=":host(matrix-cyber-monday){display:block;width:100%}.matrix-cm{--ink:#123d40;--cream:#f7f1e8;--paper:#fffdfa;--teal:#075b58;color:var(--ink);background:var(--cream);font:17px/1.58 Arial,sans-serif;overflow-wrap:break-word}.matrix-cm *{box-sizing:border-box}.matrix-cm h1,.matrix-cm h2,.matrix-cm h3{font-family:Georgia,serif;font-weight:400;line-height:1.08;margin:0;text-wrap:balance}.matrix-cm p{margin:0}.matrix-cm .wrap{width:min(100%,1120px);padding-inline:clamp(20px,5vw,64px);margin:auto}.matrix-cm .hero{position:relative;isolation:isolate;overflow:hidden;text-align:center;color:white;background:#0b2425;padding:clamp(32px,4vw,54px) 20px 52px}.matrix-cm .hero::before{content:\"\";position:absolute;inset:0;background:linear-gradient(105deg,rgba(11,36,37,.83),rgba(9,44,47,.72));z-index:-1;pointer-events:none}.matrix-cm .hero-background{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;pointer-events:none}.matrix-cm .logo{width:min(100%,660px);aspect-ratio:2;margin:0 auto 30px;background:white;border:6px solid #141414;overflow:hidden;display:grid;place-items:center}.matrix-cm .logo img{width:100%;height:100%;object-fit:cover;display:block;min-height:0}.matrix-cm .eyebrow,.matrix-cm .kicker{font:700 12px/1.5 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}.matrix-cm .eyebrow{color:#c3e6df}.matrix-cm h1{font-size:clamp(2.5rem,5.4vw,4.9rem);margin:12px 0 17px}.matrix-cm .intro{max-width:610px;margin:0 auto;font-size:clamp(17px,1.5vw,20px)}.matrix-cm .button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:11px 24px;margin-top:20px;font-weight:700;font-size:15px;text-decoration:none;color:white;background:var(--teal);border-radius:3px}.matrix-cm .button.light{color:#103c3a;background:#eef7f1}.matrix-cm a:focus-visible{outline:3px solid #d59545;outline-offset:4px}.matrix-cm h2{font-size:clamp(31px,3.9vw,54px)}.matrix-cm .offers{padding-top:52px;padding-bottom:56px}.matrix-cm .kicker{color:#426762}.matrix-cm .offers h2{margin:6px 0 26px}.matrix-cm .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px}.matrix-cm .offer{background:var(--paper);border:1px solid #d8d9cc;display:flex;flex-direction:column;min-width:0}.matrix-cm .offer img{width:100%;aspect-ratio:1.85;object-fit:cover;display:block}.matrix-cm .inside{padding:clamp(18px,3vw,30px);flex:1;display:flex;flex-direction:column;align-items:flex-start}.matrix-cm .offer-title{width:100%;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 14px;margin:8px 0 14px}.matrix-cm h3{font-size:clamp(25px,2.5vw,34px)}.matrix-cm .price{font:600 26px/1.2 Georgia,serif;overflow-wrap:anywhere}.matrix-cm .terms{font-size:14px;color:#49605b;margin:15px 0 20px}.matrix-cm .inside .button{margin-top:auto}.matrix-cm .empty{padding:24px;background:var(--paper)}.matrix-cm a{color:var(--teal);text-underline-offset:3px}.matrix-cm .visit{padding:42px 0;background:#e3eeea}.matrix-cm .visit .wrap{display:grid;grid-template-columns:1.6fr 1fr;gap:36px}.matrix-cm .visit p{margin:14px 0 8px}.matrix-cm .more{display:flex;flex-wrap:wrap;gap:0 28px;padding-block:22px}.matrix-cm .more a,.matrix-cm .visit a,.matrix-cm .empty a{display:inline-flex;align-items:center;min-height:44px;font-weight:bold}.matrix-cm .empty a{margin-top:4px}@media(max-width:680px){.matrix-cm .logo{border-width:4px}.matrix-cm .visit .wrap{grid-template-columns:1fr;gap:26px}.matrix-cm .offers{padding-top:36px;padding-bottom:40px}.matrix-cm .hero{padding-bottom:35px}.matrix-cm .grid{grid-template-columns:1fr}.matrix-cm .offer-title{display:grid;gap:6px}}\n";

class CyberMonday extends HTMLElement {
  static get observedAttributes(){return ['offer-data','page-images'];}
  connectedCallback(){
    if (!this.shadowRoot) {
      this.attachShadow({mode:'open'});
      this.shadowRoot.addEventListener('click',e=>{const anchor=e.target.closest('a[href="#cm-offers"]');if(anchor){e.preventDefault();this.shadowRoot.getElementById('cm-offers')?.scrollIntoView();}});
      this.shadowRoot.addEventListener('error',e=>{
        const img=e.target;
        if(!img||img.tagName!=='IMG')return;
        const fallback=img.getAttribute('data-image-fallback');
        if(safeImageUrl(fallback)&&img.getAttribute('src')!==fallback){
          img.setAttribute('src',fallback);img.setAttribute('alt',img.getAttribute('data-image-fallback-alt')||'');
        }else{img.style.visibility='hidden';}
      },true);
    }
    this.paint();
  }
  disconnectedCallback(){clearTimeout(this.expiry);}
  attributeChangedCallback(){if(this.isConnected&&this.shadowRoot)this.paint();}
  paint(){
    clearTimeout(this.expiry);
    let offers=[],images;
    try{offers=JSON.parse(this.getAttribute('offer-data')||'[]');}catch{}
    try{images=JSON.parse(this.getAttribute('page-images')||'null');}catch{}
    const now=Date.now();
    offers=Array.isArray(offers)?offers.filter(o=>o && Date.parse(o.startAt)<=now && now<Date.parse(o.endAt)):[];
    this.shadowRoot.innerHTML='<style>'+css+'</style>'+page(offers,images);
    if(offers.length){const next=Math.min(...offers.map(o=>Date.parse(o.endAt)));this.expiry=setTimeout(()=>this.paint(),Math.min(2147483647,Math.max(1,next-now)));}
  }
}
if(!customElements.get('matrix-cyber-monday'))customElements.define('matrix-cyber-monday',CyberMonday);
})();
