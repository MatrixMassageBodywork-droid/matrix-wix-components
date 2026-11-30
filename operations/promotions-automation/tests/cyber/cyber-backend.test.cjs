const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const base = path.join(path.resolve(process.env.MATRIX_CYBER_SOURCE_ROOT||path.join(__dirname,'../../../../pages/campaigns/cyber-monday')),'wix');
const core = fs.readFileSync(path.join(base, 'cyberOfferCore.js'), 'utf8').replace(/export /g, '');
const backend = fs.readFileSync(path.join(base, 'cyberOffers.js'), 'utf8').replace(/^import .*;\n/gm, '').replace(/export /g, '');
const secret = 'a'.repeat(64);
const revision = '1796054400000-00000000-0000-4000-8000-000000000001';
const offer = {name:'Massage + Head Spa',price:'$175',duration:'90 minutes',description:'An evening at Matrix.',terms:'',photo:'Head Spa',label:'Text to book',href:'sms:+12629399325',startAt:'2026-11-30T06:00:00.000Z',endAt:'2026-12-01T06:00:00.000Z'};
let passed = 0;
class FixedDate extends Date {constructor(...a){super(...(a.length?a:['2026-11-30T18:00:00.000Z']));}static now(){return Date.parse('2026-11-30T18:00:00.000Z');}}

function setup({mode='live'} = {}) {
  const records = new Map();
  const writes = [];
  const context = vm.createContext({Date:FixedDate,URL,
    wixData:{
      query:collection => ({eq:(field,id) => ({limit:() => ({find:async options => ({items:records.has(id)?[records.get(id)]:[]})})})}),
      update:async (collection,item) => {writes.push(item._id);records.set(item._id,item);return item;},
      insert:async (collection,item) => {writes.push(item._id);records.set(item._id,item);return item;}
    },
    response:value => value,
    secrets:{getSecretValue:async () => ({value:secret})},
    elevate:fn => fn
  });
  vm.runInContext(core+'\n'+backend.replace("const writeMode = 'live';", "const writeMode = '"+mode+"';"),context);
  function request(body = {}, options = {}) {
    return {url:options.url || 'https://www.matrixmassage.net/_functions/matrixCyberOffers',headers:{'x-matrix-promotion-key':options.key === undefined ? secret : options.key},body:{text:async () => JSON.stringify({mode:'live',action:'apply',revision,offers:[offer],...body})}};
  }
  return {context,records,writes,request};
}

async function test(name,fn) {await fn();passed++;console.log('PASS '+name);}

(async () => {
  await test('live release accepts the authenticated live snapshot and returns exact readback',async () => {
    const {context,records,writes,request}=setup();
    const response=await context.handleCyberOffers(request());
    assert.equal(response.status,200);
    assert.deepEqual(JSON.parse(response.body).offers,[offer]);assert.match(JSON.parse(response.body).images.logo.src,/c35a32fb07bc4445bb822ed185350e25/);
    assert.deepEqual(writes,['matrix-cyber-offers-live-v1']);
    assert.equal(records.size,1);
  });
  await test('missing or incorrect credentials reject before any write',async () => {
    for (const key of ['', 'b'.repeat(64)]) {
      const {context,writes,request}=setup();
      assert.equal((await context.handleCyberOffers(request({}, {key}))).status,403);
      assert.equal(writes.length,0);
    }
  });
  await test('private preview keeps its separate record after live release',async () => {
    const {context,records,writes,request}=setup();
    assert.equal((await context.handleCyberOffers(request({mode:'preview'},{url:'https://www.matrixmassage.net/_functions-dev/matrixCyberOffers'}))).status,200);
    assert.deepEqual(writes,['matrix-cyber-offers-preview-v1']);
    assert.equal(records.has('matrix-cyber-offers-live-v1'),false);
  });
  await test('production, preview, and isolated test modes cannot cross-write one another',async () => {
    const {context,writes,request}=setup();
    assert.equal((await context.handleCyberOffers(request({mode:'test'}))).status,403);
    assert.equal((await context.handleCyberOffers(request({mode:'preview'}))).status,403);
    assert.equal((await context.handleCyberOffers(request({mode:'live'},{url:'https://www.matrixmassage.net/_functions-dev/matrixCyberOffers'}))).status,403);
    assert.equal(writes.length,0);
  });
  await test('isolated test release accepts only synthetic QA offers and only test mode',async () => {
    const {context,writes,request}=setup({mode:'test'});
    assert.equal((await context.handleCyberOffers(request({mode:'test'}))).status,400);
    assert.equal((await context.handleCyberOffers(request({mode:'test',offers:[{...offer,name:'QA ONLY temporary'}]}))).status,200);
    assert.deepEqual(writes,['matrix-cyber-offers-test-v1']);
  });
  await test('invalid payloads and unsafe destinations leave the saved record unchanged',async () => {
    const {context,writes,records,request}=setup();
    await context.handleCyberOffers(request());
    const old=records.get('matrix-cyber-offers-live-v1').payload;
    for (const invalid of [{...offer,price:''},{...offer,href:'https://evil.example/'},{...offer,endAt:offer.startAt}]) {
      assert.equal((await context.handleCyberOffers(request({revision:'1796054400001-00000000-0000-4000-8000-000000000001',offers:[invalid]}))).status,400);
      assert.equal(records.get('matrix-cyber-offers-live-v1').payload,old);
    }
    assert.equal(writes.length,1);
  });
  await test('readbacks and identical retries do not repeat writes; stale revisions are rejected',async () => {
    const {context,writes,request}=setup();
    await context.handleCyberOffers(request());
    assert.equal((await context.handleCyberOffers(request())).status,200);
    assert.equal((await context.handleCyberOffers(request({action:'read'}))).status,200);
    assert.equal((await context.handleCyberOffers(request({revision:'1796054399999-00000000-0000-4000-8000-000000000001'}))).status,409);
    assert.equal(writes.length,1);
  });
  await test('unchecking all offers clears the live record with an empty valid snapshot',async () => {
    const {context,records,request}=setup();
    await context.handleCyberOffers(request());
    assert.equal((await context.handleCyberOffers(request({revision:'1796054400001-00000000-0000-4000-8000-000000000001',offers:[]}))).status,200);
    assert.deepEqual(JSON.parse(records.get('matrix-cyber-offers-live-v1').payload).offers,[]);
  });

  await test('legacy array snapshots have safe page defaults before the first image sync',async()=>{
    const {context,records}=setup();const stored={_id:'matrix-cyber-offers-live-v1',revision,payload:JSON.stringify([{...offer,photo:'Facial'}])};records.set(stored._id,stored);
    const content=await context.readContent();assert.equal(content.offers[0].photo,'Facial');assert.ok(content.images.logo.src);assert.ok(content.images.hero.src);
    const legacy=await context.readActive();assert.equal(legacy[0].photo,'Brand water');assert.equal(legacy[0].name,offer.name);assert.equal(legacy[0].href,offer.href);
    assert.equal(JSON.parse(records.get(stored._id).payload)[0].photo,'Facial');
  });
  await test('new images persist atomically while later legacy writers preserve page settings',async()=>{
    const {context,records,request}=setup();
    const images={hero:{src:'https://images.matrixmedia.com/hero.jpg',alt:''},logo:{src:'https://images.matrixmedia.com/logo.png',alt:'Custom Matrix logo'}};
    const photo={src:'https://images.matrixmedia.com/facial.jpg',alt:'Facial skincare'};
    const result=await context.handleCyberOffers(request({images,offers:[{...offer,photo:'Custom facial',image:photo}]}));assert.equal(result.status,200);assert.deepEqual(JSON.parse(result.body).images,images);
    const payload=JSON.parse(records.get('matrix-cyber-offers-live-v1').payload);assert.equal(payload.version,2);assert.deepEqual(payload.offers[0].image,photo);
    const next=await context.handleCyberOffers(request({revision:'1796054400001-00000000-0000-4000-8000-000000000001'}));assert.equal(next.status,200);assert.deepEqual(JSON.parse(next.body).images,images);
  });
  await test('invalid image or logo rejects the entire change without overwriting valid content',async()=>{
    const {context,records,request,writes}=setup();await context.handleCyberOffers(request());const before=records.get('matrix-cyber-offers-live-v1').payload;
    for(const image of [{src:'javascript:alert(1)',alt:''},{src:'https://user:pass@images.matrixmedia.com/x.jpg',alt:''},{src:'https://images.matrixmedia.com/x.jpg',alt:'<script>'}]){
      assert.equal((await context.handleCyberOffers(request({revision:'1796054400001-00000000-0000-4000-8000-000000000001',offers:[{...offer,image}]}))).status,400);
      assert.equal(records.get('matrix-cyber-offers-live-v1').payload,before);
    }assert.equal(writes.length,1);
  });
  await test('all fifty offers at documented maximum field sizes fit the bounded request cap',async()=>{
    const {context,request}=setup();const url='https://images.matrixmedia.com/'+ 'a'.repeat(2048-'https://images.matrixmedia.com/'.length);
    const full={...offer,name:'N'.repeat(80),price:'P'.repeat(34),duration:'D'.repeat(50),description:'d'.repeat(460),terms:'t'.repeat(260),photo:url,label:'L'.repeat(40),href:'https://www.matrixmassage.net/'+ 'b'.repeat(600-'https://www.matrixmassage.net/'.length),image:{src:url,alt:'A'.repeat(160)}};
    const offers=Array.from({length:50},()=>({...full}));const images={hero:{src:url,alt:''},logo:{src:url,alt:'L'.repeat(160)}};
    const req=request({offers,images});const raw=await req.body.text();assert.ok(raw.length>250000);assert.ok(raw.length<360000);assert.equal((await context.handleCyberOffers(req)).status,200);
    const huge=request();huge.body.text=async()=> 'x'.repeat(360001);assert.equal((await context.handleCyberOffers(huge)).status,400);
  });
  console.log('\n'+passed+' backend isolation/authentication tests passed. Live Wix verification is still required.');
})().catch(error => {console.error(error);process.exitCode=1;});
