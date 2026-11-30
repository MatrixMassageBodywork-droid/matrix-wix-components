const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const base=path.resolve(process.env.MATRIX_CYBER_SOURCE_ROOT||path.join(__dirname,'../../../pages/campaigns/cyber-monday'));
const load=p=>fs.readFileSync(path.join(base,p),'utf8');
const core=vm.createContext({Date,URL});vm.runInContext(load('wix/cyberOfferCore.js').replace(/export /g,''),core);
const view=vm.createContext({Date,URL});vm.runInContext(load('wix/matrixCyberOfferView.js').replace(/export /g,''),view);
const shared=fs.readFileSync(process.env.MATRIX_PROMOTIONS_SOURCE||path.resolve(__dirname,'../../promotions-automation/banner/google/MatrixPromotions.gs'),'utf8');
const gas=vm.createContext({});vm.runInContext(shared.slice(shared.indexOf('const MATRIX_IMAGE_LIBRARY_HEADER')),gas);
const legacyEmpty=fs.readFileSync(path.join(__dirname,'fixtures/legacy-empty-page.html'),'utf8').trim();
const facial='https://static.wixstatic.com/media/e4cc43_f112c91dabaf413ea182eda711c97cb8~mv2.jpg';
const water='https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg';
const logo='https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg';
const offer={name:'Facial + Head Spa',price:'$135',duration:'90 minutes',description:'45 minutes of facial care plus45 minutes of Head Spa.',terms:'Text for availability',photo:'Facial',label:'Text for this pairing',href:'sms:+12629399325',startAt:'2026-11-30T06:00:00.000Z',endAt:'2026-12-01T06:00:00.000Z'};
function fixture({offers=[offer],images,now='2026-11-30T18:00:00.000Z'}={}){
  const state={now:Date.parse(now),timers:new Map(),count:0},registry=new Map();
  class FakeDate extends Date {constructor(...a){super(...(a.length?a:[state.now]));}static now(){return state.now;}}
  class Element {
    constructor(){this.attrs=new Map();this.isConnected=true;}
    getAttribute(k){return this.attrs.get(k)||null;}
    setAttribute(k,v){const old=this.getAttribute(k);this.attrs.set(k,v);if(old!==v)this.attributeChangedCallback?.(k,old,v);}
    attachShadow(){this.shadowRoot={innerHTML:'',events:new Map(),addEventListener(n,f,c){this.events.set(n,{fn:f,capture:c});},getElementById(){return {scrollIntoView(){}};}};return this.shadowRoot;}
  }
  const ctx=vm.createContext({Date:FakeDate,URL,HTMLElement:Element,customElements:{get:n=>registry.get(n),define:(n,c)=>registry.set(n,c)},setTimeout:(fn,ms)=>{state.timers.set(++state.count,{fn,ms});return state.count;},clearTimeout:id=>state.timers.delete(id)});
  vm.runInContext(load('wix/matrixCyberMonday.js'),ctx);const Class=registry.get('matrix-cyber-monday'),element=new Class();
  element.setAttribute('offer-data',JSON.stringify(offers));if(images)element.setAttribute('page-images',JSON.stringify(images));element.connectedCallback();
  return {element,state,Class};
}
test('Apps Script, backend and public renderer share one URL acceptance boundary',()=>{
  const yes=[facial,water,logo,'https://images.matrixmedia.com/custom.webp?width=800&fit=cover','https://photos.domain.org/a%20b.png','https://photos.domain.org/facial-treatment.jpg'];
  const no=['javascript:alert(1)','data:image/png;base64,x','http://photos.domain.org/a.jpg','https://127.0.0.1/a.jpg','https://[::1]/a.jpg','https://user:pass@photos.domain.org/a.jpg','https://photos.domain.org:443/a.jpg','https://localhost/a.jpg','https://private.local/a.jpg','https://photos.domain.org/a.jpg\n','https://photos.domain.org/%0a.jpg','https://photos.domain.org/\"x.jpg','https://static.wixstatic.com/media/e4cc43_4fd8d4df341349cf94f36d8937577367~mv2.jpg','https://static.wixstatic.com/media/e4cc43_ea6d3a31a61644a185ee752ab2c42716~mv2.jpg','https://static.wixstatic.com/media/e4cc43_51e016a7dec74483b77b2a66a6c3a108~mv2.jpg','https://drive.google.com/uc?id=1YLL2SxXPpyzFAEYSWMdEtFmFGjVpzxR_'];
  for(const size of [480,720,960])no.push('https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/facial-'+size+'.webp');
  no.push('https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@main/pages/home/performance-2026-11-09/facial-720.webp');
  no.push('https://raw.githubusercontent.com/MatrixMassageBodywork-droid/matrix-wix-components/ab3490ce9d3c9044ea9f3790899731e078c7a960/pages/home/performance-2026-11-09/facial-480.webp');
  for(const ext of ['.webp','-original.jpg'])no.push('https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@f9c063da3d7970ff13667252772af99c2874585e/pages/spa-beauty/facials/assets/review-2/facial-treatment'+ext);
  for(const [expected,list]of [[true,yes],[false,no]])for(const url of list)for(const fn of [gas.matrixWebsiteSafeImageUrl_,core.safeImageUrl,view.safeImageUrl])assert.equal(fn(url),expected,url);
});
test('new renderer immediately replaces legacy Facial default without waiting for a sheet migration',()=>{
  const {element}=fixture();assert.ok(element.shadowRoot.innerHTML.includes('src="'+facial+'"'));assert.ok(!element.shadowRoot.innerHTML.includes('src="https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@f9c063'));
});
test('safe legacy offer-data transformation leaves source records untouched and retains the actual resolved image',()=>{
  const original=JSON.stringify(offer),shown=view.legacySafeOffers([offer]);assert.equal(shown[0].photo,'Brand water');assert.equal(shown[0].image.src,facial);assert.equal(JSON.stringify(offer),original);assert.equal(shown[0].href,offer.href);assert.equal(shown[0].price,offer.price);
});
test('all existing page images use the supplied settings, with stable text and booking markup',()=>{
  const images={hero:{src:'https://images.matrixmedia.com/hero.jpg',alt:''},logo:{src:'https://images.matrixmedia.com/logo.png',alt:'Approved Matrix logo'}};
  const result=view.page([{...offer,image:{src:'https://images.matrixmedia.com/card.jpg',alt:'A custom facial photograph'}}],images);
  for(const url of [images.hero.src,images.logo.src,'https://images.matrixmedia.com/card.jpg'])assert.ok(result.includes('src="'+url+'"'));
  assert.ok(result.includes('aria-hidden="true"'));assert.ok(result.includes('href="sms:+12629399325"'));
  const visible=s=>s.replace(/<[^>]+>/g,'');assert.equal(visible(view.page([])),visible(legacyEmpty));
});
test('image attribute and alternative text escaping cannot create markup or handlers',()=>{
  const result=view.card({...offer,image:{src:'https://images.matrixmedia.com/card.jpg?a=1&b=2',alt:'A "photo" & care'},href:'javascript:alert(1)'});
  assert.ok(result.includes('a=1&amp;b=2'));assert.ok(result.includes('alt="A &quot;photo&quot; &amp; care"'));assert.ok(result.includes('href="sms:+12629399325"'));assert.ok(!result.includes('onerror='));
});
test('unsafe or retired URLs cannot enter either card or page image src values',()=>{
  const bad='https://static.wixstatic.com/media/e4cc43_51e016a7dec74483b77b2a66a6c3a108~mv2.jpg';
  const html=view.page([{...offer,image:{src:bad,alt:'retired'}}],{hero:{src:'javascript:alert(1)',alt:''},logo:{src:bad,alt:'retired'}});
  assert.ok(!html.includes('src="'+bad+'"'));assert.ok(html.includes('src="'+facial+'"'));assert.ok(html.includes('src="'+water+'"'));assert.ok(html.includes('src="'+logo+'"'));
});
test('only-image changes repaint an already-connected custom element',()=>{
  const {element}=fixture();const images={hero:{src:'https://images.matrixmedia.com/another.jpg',alt:''},logo:{src:logo,alt:'Matrix'}};
  element.setAttribute('page-images',JSON.stringify(images));assert.ok(element.shadowRoot.innerHTML.includes(images.hero.src));assert.ok(element.shadowRoot.innerHTML.includes('$135'));
});
test('failed external image falls back once, then hides a failed fallback without dropping layout',()=>{
  const {element}=fixture();const event=element.shadowRoot.events.get('error');assert.equal(event.capture,true);
  const attrs={src:'https://images.matrixmedia.com/missing.jpg','data-image-fallback':water,'data-image-fallback-alt':''},img={tagName:'IMG',style:{},getAttribute:n=>attrs[n],setAttribute:(n,v)=>attrs[n]=v};
  event.fn({target:img});assert.equal(attrs.src,water);assert.equal(attrs.alt,'');event.fn({target:img});assert.equal(img.style.visibility,'hidden');
});
test('automatic end-boundary removal keeps chosen hero and logo settings',()=>{
  const images={hero:{src:'https://images.matrixmedia.com/custom.jpg',alt:''},logo:{src:logo,alt:'Matrix'}};const {element,state}=fixture({images});
  const timer=[...state.timers.values()][0];assert.equal(timer.ms,12*60*60*1000);state.now=Date.parse(offer.endAt);timer.fn();
  assert.ok(!element.shadowRoot.innerHTML.includes('$135'));assert.ok(element.shadowRoot.innerHTML.includes('no Cyber Monday offers'));assert.ok(element.shadowRoot.innerHTML.includes(images.hero.src));
});
test('generated renderer contains the exact public view functions and CSS',()=>{
  const bundle=load('wix/matrixCyberMonday.js');assert.ok(bundle.includes(load('wix/matrixCyberOfferView.js').replace(/export /g,'')));assert.ok(bundle.includes('const css='+JSON.stringify(load('style.css'))+';'));
});
test('new public content method does not expose private preview or change existing API permissions',()=>{
  const api=vm.createContext({Permissions:{Anyone:'anyone',Admin:'admin'},webMethod:(permission,fn)=>({permission,fn}),readActive:()=>[],readContent:()=>({offers:[]})});
  vm.runInContext(load('wix/cyberOffers.web.js').replace(/^import .*;\n/gm,'').replace(/export /g,'')+'\nglobalThis.api={activeCyberOffers,testCyberOffers,previewCyberOffers,activeCyberContent,testCyberContent,previewCyberContent};',api);
  for(const name of ['activeCyberOffers','activeCyberContent'])assert.equal(api.api[name].permission,'anyone');for(const name of ['testCyberOffers','previewCyberOffers','testCyberContent','previewCyberContent'])assert.equal(api.api[name].permission,'admin');
});
// Keep the authoring template identical to the pure dynamic view's safe empty state.
test('authoring empty-state body matches the same dynamic page markup',()=>assert.equal(load('body.html'),view.page([])+'\n'));
