const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const base = path.resolve(process.env.MATRIX_CYBER_SOURCE_ROOT||path.join(__dirname,'../../../../pages/campaigns/cyber-monday'));
const gs = fs.readFileSync(path.join(base, 'google/CyberMondayOffers.gs'), 'utf8');
const core = fs.readFileSync(path.join(base, 'wix/cyberOfferCore.js'), 'utf8').replace(/export /g, '');
const dateFunction = fs.readFileSync(path.join(__dirname, 'fixtures/MatrixPromotions-date-helper.gs'), 'utf8');
const sheetId = '1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg';
const header = ['Include','Offer name','Price or deal','Duration','Description','Terms','Photo','Start date (CT)','Last day (CT)','Button label','Booking destination'];
let passed = 0;
const shared=fs.readFileSync(process.env.MATRIX_PROMOTIONS_SOURCE||path.resolve(__dirname,'../../banner/google/MatrixPromotions.gs'),'utf8');
const imageHelpers=shared.slice(shared.indexOf('const MATRIX_IMAGE_LIBRARY_HEADER'));

function ctDate(date) {
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
  return ['year','month','day'].map(key => parts.find(p => p.type === key).value).join('-');
}

function ctMidnight(day) {
  // Test fixture only: midnight Central is either 05:00Z or 06:00Z.
  for (const hour of ['05','06']) {
    const candidate = new Date(day + 'T' + hour + ':00:00.000Z');
    const parts = new Intl.DateTimeFormat('en-US', {timeZone:'America/Chicago',hourCycle:'h23',hour:'2-digit'}).formatToParts(candidate);
    if (ctDate(candidate) === day && parts.find(p => p.type === 'hour').value === '00') return candidate;
  }
  throw Error('Invalid fixture day');
}

function row(overrides = {}) {
  const values = [true,'Massage + Head Spa','$175','90 minutes','An evening at Matrix.','','Head Spa',new Date('2026-11-30T12:00:00Z'),new Date('2026-11-30T12:00:00Z'),'Text to book','sms:+12629399325'];
  for (const [key,value] of Object.entries(overrides)) values[Number(key)] = value;
  return values;
}

function setup(options = {}) {
  const state = {
    rows:options.rows || [row()], status:'', calls:[], saved:{revision:'old',offers:[]},
    lockHeld:false, released:0, waited:null, mode:options.mode || 'live',
    lastRow:options.lastRow || 54, headers:header.slice(), readWhileUnlocked:false
  };
  const tab = {
    getName:() => 'Cyber Monday Offers',
    getLastRow:() => state.lastRow,
    getMaxColumns:()=>options.altColumn?12:11,
    getRange(a1) {
      if (a1 === 'B3') return {setValue(v) {state.status = v;}};
      if (a1 === 'A4:K4') return {getValues:() => [state.headers]};
      if(a1==='L4')return {getValues:()=>[[options.altHeader===undefined?'Photo alt text':options.altHeader]]};
      if (a1 !== 'A5:K54' && a1 !== 'A5:L54') throw Error('Unexpected range ' + a1);
      return {
        getValues() {if (!state.lockHeld) state.readWhileUnlocked = true; return state.rows;},
        getDisplayValues:() => state.rows.map(r => r.map(v => v instanceof Date ? ctDate(v) : String(v)))
      };
    }
  };
  const ss = {getId:() => options.sheetId || sheetId,getSpreadsheetTimeZone:() => options.timezone || 'America/Chicago',getSheetByName:name => name === 'Cyber Monday Offers' ? tab : options.sheets?.[name] || null};
  const context = vm.createContext({
    Date, URL, console,
    MATRIX_PROMO_SHEET:sheetId,MATRIX_PROMO_TZ:'America/Chicago',
    SpreadsheetApp:{getActiveSpreadsheet:() => {if (options.activeFails) throw Error('Must use event.source'); return ss;},flush:() => {}},
    LockService:{getScriptLock:() => ({
      waitLock(ms) {state.waited = ms; if (options.lockFails) throw Error('Lock unavailable'); state.lockHeld = true; if (options.onLock) options.onLock(state);},
      releaseLock() {state.lockHeld = false; state.released++;}
    })},
    PropertiesService:{getScriptProperties:() => ({getProperty:name => name === 'MATRIX_CYBER_OFFERS_MODE' ? state.mode : (options.badKey ? 'bad' : 'a'.repeat(64))})},
    Utilities:{
      formatDate:(date,tz,format) => format === 'yyyy-MM-dd' ? ctDate(date) : 'Nov 30, 10:00:00 AM',
      parseDate:(day,tz,format) => ctMidnight(day),
      getUuid:() => '00000000-0000-4000-8000-000000000001'
    },
    UrlFetchApp:{fetch(url,config) {
      const body = JSON.parse(config.payload);
      state.calls.push({url,body,config});
      if (body.action === 'apply') {
        if (!options.rejectApply) state.saved = {revision:body.revision,offers:body.offers,images:body.images};
        if (options.timeoutApply) throw Error('Timed out after persistence');
      }
      if (options.readFails && body.action === 'read') throw Error('Read failed');
      return {getResponseCode:() => options.rejectApply && body.action === 'apply' ? 400 : 200,getContentText:() => JSON.stringify(options.imageReadbackMismatch?{...state.saved,images:{}}:state.saved)};
    }}
  });
  vm.runInContext(dateFunction + '\n' + imageHelpers + '\n' + gs + '\n' + core, context);
  // Worker tests use a minimal coordinator adapter; real queue/drain concurrency is tested with the shared coordinator.
  context.matrixWebsiteQueueSync_ = (workbook,stream) => {
    const lock=context.LockService.getScriptLock();
    lock.waitLock(30000);
    try {return context.matrixCyberOfferUpdateLocked_(stream==='cyberPreview',workbook);}
    finally {lock.releaseLock();}
  };
  function event({name='Cyber Monday Offers',startRow=5,endRow=startRow,startColumn=3,endColumn=startColumn} = {}) {
    return {source:ss,range:{getSheet:() => ({getName:() => name}),getRow:() => startRow,getLastRow:() => endRow,getColumn:() => startColumn,getLastColumn:() => endColumn}};
  }
  return {state,context,event,ss};
}

function test(name, fn) {fn(); passed++; console.log('PASS ' + name);}

test('a normal user price edit writes then independently verifies the live snapshot', () => {
  const {context,state,event} = setup();
  assert.equal(context.matrixCyberOfferEdit_(event()), true);
  assert.deepEqual(state.calls.map(c => c.body.action), ['apply','read']);
  assert.equal(state.saved.offers[0].price, '$175');
  assert.match(state.status, /^LIVE VERIFIED · 1 included/);
  assert.equal(state.waited, 30000);
  assert.equal(state.readWhileUnlocked, false);
  assert.equal(state.released, 1);
});

test('installed trigger uses event workbook without depending on an active UI sheet', () => {
  const {context,event,state} = setup({activeFails:true});
  context.matrixCyberOfferEdit_(event());
  assert.equal(state.saved.offers.length, 1);
});

test('irrelevant tabs, status cells, unrelated columns, absent events, and other workbooks do not sync', () => {
  const {context,state,event} = setup();
  for (const e of [undefined,event({name:'Promotions'}),event({startRow:3}),event({startColumn:13})]) assert.equal(context.matrixCyberOfferEdit_(e), false);
  const e=event(); e.source={getId:()=>'another-workbook'};
  assert.equal(context.matrixCyberOfferEdit_(e), false);
  assert.equal(state.calls.length, 0);
});

test('multi-cell paste overlapping the offer table triggers automatic sync', () => {
  const {context,state,event} = setup();
  context.matrixCyberOfferEdit_(event({startRow:3,endRow:6,startColumn:1,endColumn:15}));
  assert.equal(state.saved.offers.length, 1);
});

test('blank unchecked rows are ignored and unchecking all offers clears the saved list', () => {
  const {context,state,event} = setup({rows:[row({0:false,1:'',7:'',8:''}),Array(11).fill('')]});
  context.matrixCyberOfferEdit_(event({startColumn:1}));
  assert.equal(state.saved.offers.length, 0);
  assert.match(state.status, /0 included/);
});

test('invalid checked rows prevent any write and expose the exact sheet row', () => {
  const {context,state,event} = setup({rows:[row({2:''})]});
  assert.throws(() => context.matrixCyberOfferEdit_(event()), /Row 5: check price or deal/);
  assert.equal(state.calls.length, 0);
  assert.match(state.status, /^NOT UPDATED/);
  assert.equal(state.saved.revision,'old');
});

test('invalid inclusion values do not silently remove an existing live offer', () => {
  const {context,state,event} = setup({rows:[row({0:'yes'})]});
  assert.throws(() => context.matrixCyberOfferEdit_(event()), /Include checkbox/);
  assert.equal(state.calls.length, 0);
});

test('malicious, unapproved, credential-bearing, and non-HTTPS destinations are rejected', () => {
  for (const href of ['javascript:alert(1)','https://evil.example/','https://matrixmassage.net.evil.example/','https://user@matrixmassage.net/','https://matrixmassage.net:444/','https://matrixmassage.net/\n']) {
    const {context,state,event} = setup({rows:[row({10:href})]});
    // Trailing whitespace is normalized by the existing display-cell trim policy.
    if (href.endsWith('\n')) continue;
    assert.throws(() => context.matrixCyberOfferEdit_(event()), /booking link/);
    assert.equal(state.calls.length, 0);
  }
});

test('approved text-to-book and Square links retain exact destinations', () => {
  for (const href of ['sms:+12629399325','https://book.squareup.com/appointments/example','https://square.link/u/abc','https://www.matrixmassage.net/cyber-monday-spa-deals-salem-wi']) {
    const {context,state,event} = setup({rows:[row({10:href})]});
    context.matrixCyberOfferEdit_(event());
    assert.equal(state.saved.offers[0].href, href);
    assert.equal(context.clean(state.saved.offers).length,1);
  }
});

test('queued edit reads the most recent price after obtaining the lock', () => {
  const {context,state,event} = setup({onLock:s => {s.rows[0][2]='$185';}});
  context.matrixCyberOfferEdit_(event());
  assert.equal(state.saved.offers[0].price, '$185');
});

test('a response timeout after persistence is resolved by readback without another write', () => {
  const {context,state,event} = setup({timeoutApply:true});
  context.matrixCyberOfferEdit_(event());
  assert.deepEqual(state.calls.map(c=>c.body.action),['apply','read']);
  assert.match(state.status,/LIVE VERIFIED/);
});

test('rejected writes and unavailable readback never claim live success or repeat the write', () => {
  for (const options of [{rejectApply:true},{readFails:true}]) {
    const {context,state,event} = setup(options);
    assert.throws(() => context.matrixCyberOfferEdit_(event()));
    assert.match(state.status,/^SYNC UNCONFIRMED/);
    assert.equal(state.calls.filter(c=>c.body.action==='apply').length,1);
  }
});

test('disabled mode and bad credentials do not contact Wix', () => {
  for (const options of [{mode:'disabled'},{badKey:true}]) {
    const {context,state,event} = setup(options);
    assert.throws(() => context.matrixCyberOfferEdit_(event()));
    assert.equal(state.calls.length,0);
    assert.match(state.status,/^NOT UPDATED/);
  }
});

test('wrong timezone, changed headers, excess rows, and lock failure are explicit errors', () => {
  for (const options of [{timezone:'UTC'},{lastRow:55},{lockFails:true}]) {
    const {context,state,event} = setup(options);
    assert.throws(() => context.matrixCyberOfferEdit_(event()));
    assert.equal(state.calls.length,0);
  }
  const {context,state,event} = setup(); state.headers[0]='Unexpected';
  assert.throws(() => context.matrixCyberOfferEdit_(event()));
  assert.equal(state.calls.length,0);
});

test('preview remains isolated and can include unchecked named rows', () => {
  const {context,state} = setup({rows:[row({0:false})],mode:'disabled'});
  context.matrixPreviewCyberMondayOffers();
  assert.equal(state.calls[0].url,'https://www.matrixmassage.net/_functions-dev/matrixCyberOffers');
  assert.equal(state.calls[0].body.mode,'preview');
  assert.equal(state.saved.offers.length,1);
  assert.match(state.status,/^PRIVATE PREVIEW VERIFIED/);
});

test('automatic preview edits respect Include and can switch to live without another trigger', () => {
  const {context,state,event} = setup({rows:[row(),row({0:false,1:'Unchecked draft'})],mode:'preview'});
  context.matrixCyberOfferEdit_(event());
  assert.equal(state.calls[0].url,'https://www.matrixmassage.net/_functions-dev/matrixCyberOffers');
  assert.equal(state.calls[0].body.mode,'preview');
  assert.equal(state.saved.offers.length,1);
  assert.equal(state.saved.offers[0].name,'Massage + Head Spa');
  assert.match(state.status,/^PRIVATE PREVIEW VERIFIED/);
  state.rows[0][0]=false;
  context.matrixCyberOfferEdit_(event({startColumn:1}));
  assert.equal(state.saved.offers.length,0);
  state.mode='live';state.rows[0][0]=true;state.rows[0][2]='$185';
  context.matrixCyberOfferEdit_(event());
  assert.equal(state.calls.at(-2).url,'https://www.matrixmassage.net/_functions/matrixCyberOffers');
  assert.equal(state.calls.at(-2).body.mode,'live');
  assert.equal(state.saved.offers.length,1);
  assert.equal(state.saved.offers[0].price,'$185');
  assert.match(state.status,/^LIVE VERIFIED/);
});

test('test mode uses the established test-site route', () => {
  const {context,state,event} = setup({mode:'test',rows:[row({1:'QA ONLY example'})]});
  context.matrixCyberOfferEdit_(event());
  assert.match(state.calls[0].url,/\?rc=test-site$/);
  assert.equal(state.calls[0].body.mode,'test');
  assert.match(state.status,/^TEST ONLY VERIFIED/);
});

test('yearly reuse and inclusive last-day dates convert correctly in Central time', () => {
  const {context,state,event} = setup({rows:[row({7:new Date('2027-11-29T12:00:00Z'),8:new Date('2027-11-29T12:00:00Z')})]});
  context.matrixCyberOfferEdit_(event());
  const offer=state.saved.offers[0];
  assert.equal(offer.startAt,'2027-11-29T06:00:00.000Z');
  assert.equal(offer.endAt,'2027-11-30T06:00:00.000Z');
  assert.equal(context.current([offer],'2027-11-29T05:59:59.999Z').length,0);
  assert.equal(context.current([offer],offer.startAt).length,1);
  assert.equal(context.current([offer],'2027-11-30T05:59:59.999Z').length,1);
  assert.equal(context.current([offer],offer.endAt).length,0);
});

test('date conversion respects 23-hour spring and 25-hour fall Central days', () => {
  for (const [day,hours] of [['2027-03-14',23],['2027-11-07',25]]) {
    const {context,state,event} = setup({rows:[row({7:new Date(day+'T12:00:00Z'),8:new Date(day+'T12:00:00Z')})]});
    context.matrixCyberOfferEdit_(event());
    const offer=state.saved.offers[0];
    assert.equal((Date.parse(offer.endAt)-Date.parse(offer.startAt))/3600000,hours);
  }
});

console.log('\n' + passed + ' behavioral tests passed. These are local tests; live Google/Wix verification is still required.');

function imageTab(header,rows){return {getLastRow:()=>rows.length+1,getRange:(r,c,n,w)=>({getValues:()=>r===1?[header]:rows})};}
test('direct public image URL and optional L alternative text synchronize with existing offer data',()=>{
  const url='https://images.matrixmedia.com/custom.jpg?width=900&fit=cover';
  const {context,state,event}=setup({altColumn:true,rows:[row({6:url,11:'Woman receiving a relaxing facial'})]});
  context.matrixCyberOfferEdit_(event({startColumn:12}));
  assert.equal(state.saved.offers[0].image.src,url);assert.equal(state.saved.offers[0].image.alt,'Woman receiving a relaxing facial');
  assert.equal(state.saved.offers[0].photo,url);assert.equal(state.saved.offers[0].price,'$175');assert.equal(state.saved.offers[0].href,'sms:+12629399325');
});
test('legacy eleven-column worksheet resolves safe defaults before image tabs exist',()=>{
  const {context,state,event}=setup({rows:[row({6:'Facial'})]});context.matrixCyberOfferEdit_(event());
  assert.match(state.saved.offers[0].image.src,/f112c91dabaf413ea182eda711c97cb8/);
  assert.match(state.saved.images.logo.src,/c35a32fb07bc4445bb822ed185350e25/);
  assert.match(state.saved.images.hero.src,/2413040bb0e142369d76f3878b966792/);
});
test('named library reference and page settings resolve in the same verified snapshot',()=>{
  const sheets={
    'Photo Library':imageTab(['Key','Public HTTPS image URL','Alt text'],[['Custom facial','https://images.matrixmedia.com/female.jpg','Skincare'],['Water','https://images.matrixmedia.com/water.jpg',''],['Logo','https://images.matrixmedia.com/logo.png','Matrix logo']]),
    'Image Settings':imageTab(['Setting','Image reference','Alt override'],[['Cyber Monday hero/background','Water','Ignored background alt'],['Cyber Monday logo','Logo','Owner logo']])
  };
  const {context,state,event}=setup({rows:[row({6:'Custom facial'})],sheets});context.matrixCyberOfferEdit_(event());
  assert.equal(state.saved.offers[0].image.alt,'Skincare');assert.equal(state.saved.images.hero.alt,'');assert.equal(state.saved.images.logo.alt,'Owner logo');
});
test('rejected or non-public image values leave the last verified snapshot untouched',()=>{
  for(const photo of ['https://127.0.0.1/image.jpg','http://images.matrixmedia.com/image.jpg','https://static.wixstatic.com/media/e4cc43_51e016a7dec74483b77b2a66a6c3a108~mv2.jpg']){
    const {context,state,event}=setup({rows:[row({6:photo})]});assert.throws(()=>context.matrixCyberOfferEdit_(event()),/Row 5:/);assert.equal(state.calls.length,0);assert.equal(state.saved.revision,'old');assert.match(state.status,/NOT UPDATED/);
  }
});
test('unused unchecked image rows may remain incomplete',()=>{
  const {context,state,event}=setup({rows:[row(),row({0:false,6:'incomplete future photo'})]});context.matrixCyberOfferEdit_(event());assert.equal(state.saved.offers.length,1);
});
test('image readback mismatch does not claim verified success or retry the write',()=>{
  const {context,state,event}=setup({imageReadbackMismatch:true});assert.throws(()=>context.matrixCyberOfferEdit_(event()),/could not be confirmed/);assert.match(state.status,/SYNC UNCONFIRMED/);assert.equal(state.calls.filter(x=>x.body.action==='apply').length,1);
});
test('unchecking all offers retains independently editable hero and logo settings',()=>{
  const {context,state,event}=setup({rows:[row({0:false})]});context.matrixCyberOfferEdit_(event());assert.equal(state.saved.offers.length,0);assert.ok(state.saved.images.hero.src);assert.ok(state.saved.images.logo.src);
});
console.log(passed+' total Cyber worker checks passed.');
