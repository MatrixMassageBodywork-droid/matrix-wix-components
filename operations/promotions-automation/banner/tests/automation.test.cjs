const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const script=fs.readFileSync(path.join(root,'google/MatrixPromotions.gs'),'utf8');
const cyberSource=fs.readFileSync(process.env.MATRIX_CYBER_SOURCE||'pages/campaigns/cyber-monday/google/CyberMondayOffers.gs','utf8');
const uiSource=fs.readFileSync(path.join(root,'wix/public/matrixPromoUi.js'),'utf8').replace(/^import .*;\n/gm,'').replace('export async function','async function');

function gas(){
  const writes=[],calls=[],waits=[],state={mode:'live',key:'a'.repeat(64),revision:0,saved:null,last:101,failApply:false,lockHook:null,fetchHook:null,locked:false,cyberMode:'live',cyberSaved:null};
  const props=new Map(),cyberStatus=new Map([['B3','']]);
  const control=new Map([['B2',false],['B3',true],['B4',''],['B5',''],['B6','']]);
  const rows=Array.from({length:100},()=>Array(15).fill(''));
  const cyberRows=Array.from({length:50},()=>Array(11).fill(''));
  const cyberHeaders=['Include','Offer name','Price or deal','Duration','Description','Terms','Photo','Start date (CT)','Last day (CT)','Button label','Booking destination'];
  const cyberTab={getLastRow:()=>54,getMaxColumns:()=>11,getRange:a1=>a1==='A4:K4'?{getValues:()=>[cyberHeaders]}:a1==='A5:K54'?{getValues:()=>cyberRows,getDisplayValues:()=>cyberRows.map(r=>r.map(v=>v instanceof Date?'11/30/2026':String(v)))}:{getValue:()=>cyberStatus.get(a1),setValue:v=>cyberStatus.set(a1,v)}};
  const range=(sheet,r,c,nr=1,nc=1,a1)=>({getValue:()=>control.get(a1),setValue:v=>{control.set(a1,v);writes.push([a1,v]);},getValues:()=>r===1?[headers]:rows.slice(r-2,r-2+nr).map(x=>x.slice(c-1,c-1+nc))});
  const sheets={Control:{getRange:a1=>range('Control',0,0,1,1,a1)},Promotions:{getRange:(...a)=>range('Promotions',...a),getLastRow:()=>state.last},'Cyber Monday Offers':cyberTab};
  const ss={getId:()=> '1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg',getSpreadsheetTimeZone:()=> 'America/Chicago',getSheetByName:n=>sheets[n]};
  const context=vm.createContext({Date,JSON,Number,String,Array,Set,RegExp,Error,PropertiesService:{getScriptProperties:()=>({getProperty:k=>k==='MATRIX_PROMOTION_MODE'?state.mode:k==='MATRIX_CYBER_OFFERS_MODE'?state.cyberMode:k==='MATRIX_PROMOTION_SYNC_V1'?state.key:props.get(k),setProperty:(k,v)=>props.set(k,v)})},
    SpreadsheetApp:{getActiveSpreadsheet:()=>ss,flush(){}},
    LockService:{getScriptLock:()=>({waitLock:ms=>{waits.push(ms);if(state.locked)throw new Error('Lock timeout');state.locked=true;if(state.lockHook)state.lockHook();},releaseLock(){state.locked=false;}})},
    Utilities:{getUuid:()=>`10000000-0000-0000-0000-${String(++state.revision).padStart(12,'0')}`,formatDate:(d,tz,p)=>p==='yyyy-MM-dd'?new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(d):'2026-11-30 11:00:00',parseDate:(s)=>new Date(s+'T06:00:00.000Z')},
    UrlFetchApp:{fetch:(url,options)=>{const p=JSON.parse(options.payload);calls.push({url,...p});if(p.action==='apply'){if(url.includes('matrixCyberOffers'))state.cyberSaved={revision:p.revision,offers:p.offers,images:p.images};else state.saved=p.snapshot;if(state.fetchHook){const hook=state.fetchHook;state.fetchHook=null;hook(url,p);}if(state.failApply)throw new Error('ambiguous network reply');}return {getResponseCode:()=>200,getContentText:()=>JSON.stringify(url.includes('matrixCyberOffers')?state.cyberSaved:{ok:true,mode:p.mode,snapshot:state.saved})};}}
  });
  vm.runInContext(script,context);
  vm.runInContext(cyberSource,context);
  const headers=Array.from(vm.runInContext('MATRIX_PROMO_HEADER',context));
  rows[0]=['Reusable 2027 offer',true,new Date('2027-11-29T16:00:00Z'),new Date('2027-11-29T16:00:00Z'),'Cyber Monday','Save on your visit','View specials','https://www.matrixmassage.net/cyber-monday-spa-deals-salem-wi',true,false,false,false,false,false,false];
  cyberRows[0]=[true,'Cyber offer','$175','90 minutes','An approved pairing','','Massage',new Date('2026-11-30T16:00:00Z'),new Date('2026-11-30T16:00:00Z'),'Text to book','sms:+12629399325'];
  const edit=(sheet='Promotions',r=2,c=5,nr=1,nc=1,source=ss)=>({source,range:{getSheet:()=>({getName:()=>sheet}),getRow:()=>r,getColumn:()=>c,getNumRows:()=>nr,getNumColumns:()=>nc,getLastRow:()=>r+nr-1,getLastColumn:()=>c+nc-1}});
  return {context,ss,rows,cyberRows,cyberStatus,control,state,calls,writes,waits,edit,props};
}

test('ordinary offer text edit automatically writes a verified snapshot without Apply',()=>{
  const h=gas();h.rows[0][4]='Updated automatically';h.context.matrixPromoApplyEdit(h.edit());
  assert.equal(h.calls.length,1);assert.equal(h.calls[0].snapshot.promotions[0].title,'Updated automatically');
  assert.equal(h.control.get('B2'),false);assert.equal(h.control.get('B4'),'AUTOMATIC UPDATES ON / VERIFIED');
});
test('bulk paste and an edit beyond row limit are detected rather than silently ignored',()=>{
  const h=gas();h.context.matrixPromoApplyEdit(h.edit('Promotions',2,1,6,15));assert.equal(h.calls.length,1);
  h.state.last=102;h.context.matrixPromoApplyEdit(h.edit('Promotions',102,5));assert.equal(h.calls.length,1);
  assert.match(h.control.get('B4'),/Maximum 100/);
});
test('master OFF automatically clears banners even while an enabled row is invalid',()=>{
  const h=gas();h.rows[0][7]='javascript:alert(1)';h.control.set('B3',false);h.context.matrixPromoApplyEdit(h.edit('Control',3,2));
  assert.equal(h.calls.length,1);assert.equal(h.calls[0].snapshot.enabled,false);assert.equal(h.calls[0].snapshot.promotions.length,0);
});
test('guide, status and unrelated workbook edits do not synchronize',()=>{
  const h=gas();h.context.matrixPromoApplyEdit(h.edit('Guide',2,2));h.context.matrixPromoApplyEdit(h.edit('Control',4,2));h.context.matrixPromoApplyEdit(h.edit('Promotions',2,5,1,1,{getId:()=> 'wrong'}));
  assert.equal(h.calls.length,0);assert.equal(h.waits.length,0);
});
test('Cyber tab routes to its handler without acquiring banner lock',()=>{
  const h=gas();let received=null;h.context.matrixCyberOfferEdit_=e=>{received=e;};const e=h.edit('Cyber Monday Offers',5,4);h.context.matrixPromoApplyEdit(e);
  assert.equal(received,e);assert.equal(h.waits.length,0);assert.equal(h.calls.length,0);
});
test('latest workbook is read only after waiting for preceding edit',()=>{
  const h=gas();h.state.lockHook=()=>{h.rows[0][4]='Latest rapid edit';};h.context.matrixPromoApplyEdit(h.edit());
  assert.deepEqual(h.waits,[30000]);assert.equal(h.calls[0].snapshot.promotions[0].title,'Latest rapid edit');
});
test('ambiguous write is followed by read verification, never a duplicate write',()=>{
  const h=gas();h.state.failApply=true;h.context.matrixPromoApplyEdit(h.edit());
  assert.deepEqual(h.calls.map(x=>x.action),['apply','read']);assert.equal(h.control.get('B4'),'AUTOMATIC UPDATES ON / VERIFIED');
});
test('invalid destination and overlaps leave the existing public snapshot unchanged',()=>{
  const h=gas();h.context.matrixPromoApplyEdit(h.edit());const saved=h.state.saved;
  h.rows[0][7]='https://unapproved.example/';h.context.matrixPromoApplyEdit(h.edit());assert.equal(h.state.saved,saved);
  h.rows[0][7]='https://www.matrixmassage.net/';h.rows[1]=h.rows[0].slice();h.context.matrixPromoApplyEdit(h.edit('Promotions',3,2));assert.equal(h.state.saved,saved);assert.match(h.control.get('B4'),/overlapping/);
});
test('last rapid banner edit survives its waiter lock timeout and is drained by predecessor',()=>{
  const h=gas();h.state.fetchHook=()=>{h.rows[0][4]='Final newest banner';h.context.matrixPromoApplyEdit(h.edit());};
  h.context.matrixPromoApplyEdit(h.edit());
  assert.equal(h.state.saved.promotions[0].title,'Final newest banner');assert.equal(h.calls.filter(x=>x.action==='apply').length,2);assert.equal(h.control.get('B4'),'AUTOMATIC UPDATES ON / VERIFIED');
  assert.equal(h.props.get('MATRIX_WEBSITE_REQUEST_banners'),h.props.get('MATRIX_WEBSITE_PROCESSED_banners'));
});
test('banner edit queued behind a slow Cyber sync is drained without a new trigger',()=>{
  const h=gas();h.state.fetchHook=()=>{h.rows[0][4]='Banner after Cyber';h.context.matrixPromoApplyEdit(h.edit());};
  h.context.matrixPromoApplyEdit(h.edit('Cyber Monday Offers',5,2));
  assert.equal(h.state.saved.promotions[0].title,'Banner after Cyber');assert.equal(h.state.cyberSaved.offers[0].name,'Cyber offer');assert.equal(h.state.locked,false);
});
test('Cyber edit queued behind a slow banner sync is drained using actual Cyber worker',()=>{
  const h=gas();h.state.fetchHook=()=>{h.cyberRows[0][1]='Cyber final edit';h.context.matrixPromoApplyEdit(h.edit('Cyber Monday Offers',5,2));};
  h.context.matrixPromoApplyEdit(h.edit());
  assert.equal(h.state.cyberSaved.offers[0].name,'Cyber final edit');assert.equal(h.props.get('MATRIX_WEBSITE_REQUEST_cyber'),h.props.get('MATRIX_WEBSITE_PROCESSED_cyber'));assert.match(h.cyberStatus.get('B3'),/^LIVE VERIFIED/);
});
test('validation failure is processed once, retains error status and does not loop retry',()=>{
  const h=gas();h.rows[0][7]='https://unapproved.example/';h.context.matrixPromoApplyEdit(h.edit());
  assert.equal(h.calls.length,0);assert.match(h.control.get('B4'),/^NOT UPDATED/);assert.equal(h.props.get('MATRIX_WEBSITE_REQUEST_banners'),h.props.get('MATRIX_WEBSITE_PROCESSED_banners'));
});
test('execution budget is checked before each worker and leaves skipped generations pending',()=>{
  const h=gas();let now=0,cyberCalls=0;h.context.Date={now:()=>now};
  h.context.matrixPromoSyncLocked_=()=>{now=181000;return {ok:true};};
  h.context.matrixCyberOfferUpdateLocked_=()=>{cyberCalls++;return {};};
  h.props.set('MATRIX_WEBSITE_REQUEST_cyber','pending-cyber-generation');
  const result=h.context.matrixWebsiteQueueSync_(h.ss,'banners');
  assert.equal(result.queued,true);assert.equal(cyberCalls,0);assert.equal(h.props.get('MATRIX_WEBSITE_PROCESSED_cyber'),undefined);assert.match(h.cyberStatus.get('B3'),/^UPDATE PENDING/);
});
test('future-year dates are retained, with last day inclusive in Central time',()=>{
  const h=gas();h.context.matrixPromoApplyEdit(h.edit());const p=h.state.saved.promotions[0];
  assert.equal(p.startAt,'2027-11-29T06:00:00.000Z');assert.equal(p.endAt,'2027-11-30T06:00:00.000Z');
});
test('optional recovery Apply and manual sync use the same automatic code path',()=>{
  const h=gas();h.control.set('B2',true);h.context.matrixPromoApplyEdit(h.edit('Control',2,2));assert.equal(h.calls.length,1);assert.equal(h.control.get('B2'),false);
  assert.equal(h.context.matrixPromoSyncNow().ok,true);assert.equal(h.calls.length,2);
});
test('test mode targets current saved draft while live mode uses published endpoint',()=>{
  const h=gas();h.state.mode='test';h.context.matrixPromoApplyEdit(h.edit());assert.equal(h.calls[0].url,'https://www.matrixmassage.net/_functions-dev/matrixPromotionApply');assert.equal(h.calls[0].mode,'test');assert.equal(h.control.get('B4'),'QA VERIFIED — TEST ONLY');
  h.state.mode='live';h.context.matrixPromoApplyEdit(h.edit());assert.equal(h.calls[1].url,'https://www.matrixmassage.net/_functions/matrixPromotionApply');assert.equal(h.calls[1].mode,'live');
});
test('disabled connection performs no write and reports the unfinished connection',()=>{
  const h=gas();h.state.mode='disabled';h.context.matrixPromoApplyEdit(h.edit());assert.equal(h.calls.length,0);assert.match(h.control.get('B4'),/not live yet/);
});

function ui(){
  let now=0,id=0,answer=null,fetcher=null,fetches=0;
  const timers=new Map(),elements={};
  const section=()=>({visible:false,expandCount:0,collapseCount:0,async collapse(){this.visible=false;this.collapseCount++;},async expand(){this.visible=true;this.expandCount++;}});
  for(const p of ['mpHome','mpLashes']){elements['#'+p+'Section']=section();for(const s of ['Headline','Message','Button'])elements['#'+p+s]={};}
  class ClockDate extends Date{static now(){return now;}}
  const context=vm.createContext({Date:ClockDate,JSON,Number,Promise,Math,wixWindowFrontend:{rendering:{env:'browser'}},getMatrixPromotion:async page=>{fetches++;return fetcher?fetcher(page):answer;},getMatrixPromotionTest:async()=>{throw new Error('test reader must not be used in release');},setTimeout:(fn,delay)=>{const token=++id;timers.set(token,{fn,at:now+delay});return token;},clearTimeout:token=>timers.delete(token)});
  vm.runInContext(uiSource,context);
  const flush=async()=>{for(let i=0;i<15;i++)await Promise.resolve();};
  const advance=async ms=>{const until=now+ms;while(true){const next=[...timers.entries()].filter(([,x])=>x.at<=until).sort((a,b)=>a[1].at-b[1].at)[0];if(!next)break;now=next[1].at;timers.delete(next[0]);next[1].fn();await flush();}now=until;await flush();};
  const offer=(title='First',end=120000)=>({title,body:'Details',cta:'View',href:'https://www.matrixmassage.net/',endAt:new Date(end).toISOString()});
  return {context,elements,timers,offer,advance,flush,setAnswer:v=>answer=v,setFetcher:f=>fetcher=f,getFetches:()=>fetches,init:page=>context.initMatrixPromotion(k=>elements[k],page||'home')};
}
test('open banner reflects a new sheet value on polling without page reload',async()=>{
  const h=ui();h.setAnswer(h.offer());await h.init();assert.equal(h.elements['#mpHomeSection'].visible,true);
  h.setAnswer(h.offer('Changed from the sheet'));await h.advance(30000);
  assert.equal(h.elements['#mpHomeHeadline'].text,'Changed from the sheet');assert.equal(h.elements['#mpHomeSection'].expandCount,1);assert.equal(h.elements['#mpHomeButton'].target,'_self');
});
test('unchanged polling does not collapse or expand the visible banner repeatedly',async()=>{
  const h=ui();h.setAnswer(h.offer());await h.init();await h.advance(60000);
  assert.equal(h.elements['#mpHomeSection'].collapseCount,1);assert.equal(h.elements['#mpHomeSection'].expandCount,1);assert.equal(h.getFetches(),3);
});
test('master OFF clears an already-open banner on the next poll',async()=>{
  const h=ui();h.setAnswer(h.offer());await h.init();h.setAnswer(null);await h.advance(30000);assert.equal(h.elements['#mpHomeSection'].visible,false);
});
test('future scheduled activation is detected without another sheet edit or reload',async()=>{
  const h=ui();await h.init();assert.equal(h.elements['#mpHomeSection'].visible,false);h.setAnswer(h.offer());await h.advance(30000);assert.equal(h.elements['#mpHomeSection'].visible,true);
});
test('expiry clears at its exact boundary and checks for a following scheduled banner',async()=>{
  const h=ui();h.setAnswer(h.offer('Ending',10000));await h.init();h.setAnswer(h.offer('Following',60000));await h.advance(9999);assert.equal(h.elements['#mpHomeHeadline'].text,'Ending');await h.advance(1);
  assert.equal(h.elements['#mpHomeHeadline'].text,'Following');assert.equal(h.elements['#mpHomeSection'].visible,true);
});
test('a rejected read fails closed and recovers on a later polling cycle',async()=>{
  const h=ui();h.setAnswer(h.offer());await h.init();h.setFetcher(()=>Promise.reject(new Error('offline')));await h.advance(30000);assert.equal(h.elements['#mpHomeSection'].visible,false);
  h.setFetcher(null);await h.advance(30000);assert.equal(h.elements['#mpHomeSection'].visible,true);
});
test('timeout collapses stale banner, never overlaps requests, and retries later',async()=>{
  const h=ui();h.setAnswer(h.offer());await h.init();let resolve;h.setFetcher(()=>new Promise(r=>{resolve=r;}));await h.advance(30000);assert.equal(h.getFetches(),2);await h.advance(2500);assert.equal(h.elements['#mpHomeSection'].visible,false);assert.equal(h.getFetches(),2);
  resolve(h.offer('Late stale response'));await h.flush();assert.equal(h.elements['#mpHomeSection'].visible,false);
  h.setFetcher(null);await h.advance(30000);assert.equal(h.getFetches(),3);assert.equal(h.elements['#mpHomeSection'].visible,true);
});
test('reinitialization cancels an old response and leaves only the new polling loop',async()=>{
  const h=ui();let resolve;h.setFetcher(()=>new Promise(r=>{resolve=r;}));const first=h.init('home');await h.flush();h.setFetcher(null);h.setAnswer(h.offer('Lashes'));await h.init('lashes');resolve(h.offer('Stale Home'));await first;
  assert.equal(h.elements['#mpHomeSection'].visible,false);assert.equal(h.elements['#mpLashesHeadline'].text,'Lashes');const before=h.getFetches();await h.advance(30000);assert.equal(h.getFetches(),before+1);
});


function http(){
  const reads=[],writes=[],key='c'.repeat(64);
  const context=vm.createContext({URL,Date,JSON,Number,String,Array,Set,RegExp,Error,response:x=>x,secrets:{getSecretValue:async()=>({value:key})},elevate:f=>f,
    readSnapshot:async mode=>{reads.push(mode);return null;},writeSnapshot:async(mode,snapshot)=>{writes.push({mode,snapshot});return snapshot;}});
  const core=fs.readFileSync(process.env.MATRIX_PROMO_CORE_SOURCE||path.join(root,'wix/backend/matrixPromoCore.js'),'utf8').replace(/export /g,'');
  const source=fs.readFileSync(path.join(root,'wix/backend/matrixPromoHttp.js'),'utf8').replace(/^import .*;\n/gm,'').replace('export async function','async function');
  vm.runInContext(core,context);vm.runInContext(source,context);
  const snapshot=(title='QA ONLY — layout')=>({version:1,revision:'00000000-0000-0000-0000-000000000001',enabled:true,promotions:[{startAt:'2027-11-29T06:00:00.000Z',endAt:'2027-11-30T06:00:00.000Z',title,body:'Details',cta:'View',href:'https://www.matrixmassage.net/',pages:['home']}]});
  const call=async(route,mode,action='apply',snap=snapshot(),header=key)=>context.handleMatrixPromotionApply({url:'https://www.matrixmassage.net/'+route+'/matrixPromotionApply',headers:{'x-matrix-promotion-key':header},body:{text:async()=>JSON.stringify({mode,action,snapshot:snap})}});
  return {reads,writes,call,snapshot};
}
test('saved draft test endpoint writes only the fixed test mode',async()=>{
  const h=http();const r=await h.call('_functions-dev','test');assert.equal(r.status,200);assert.equal(h.writes[0].mode,'test');
});
test('published endpoint writes only live mode',async()=>{
  const h=http();const r=await h.call('_functions','live','apply',h.snapshot('Authorized live headline'));assert.equal(r.status,200);assert.equal(h.writes[0].mode,'live');
});
test('draft endpoint rejects live reads and writes before touching records',async()=>{
  const h=http();for(const action of ['read','apply'])assert.equal((await h.call('_functions-dev','live',action)).status,403);assert.equal(h.reads.length,0);assert.equal(h.writes.length,0);
});
test('published endpoint rejects test reads and writes before touching records',async()=>{
  const h=http();for(const action of ['read','apply'])assert.equal((await h.call('_functions','test',action)).status,403);assert.equal(h.reads.length,0);assert.equal(h.writes.length,0);
});
test('unknown endpoint paths fail closed before records',async()=>{
  const h=http();assert.equal((await h.call('unknown','live')).status,403);assert.equal(h.reads.length,0);assert.equal(h.writes.length,0);
});
test('authentication remains required for both permitted routes',async()=>{
  const h=http();for(const [route,mode] of [['_functions-dev','test'],['_functions','live']])for(const key of [undefined,'wrong'])assert.equal((await h.call(route,mode,'apply',h.snapshot(),key||'')).status,403);assert.equal(h.writes.length,0);assert.equal(h.reads.length,0);
});
test('test mode still requires synthetic QA titles',async()=>{
  const h=http();assert.equal((await h.call('_functions-dev','test','apply',h.snapshot('Real customer offer'))).status,400);assert.equal(h.writes.length,0);
});
test('authorized route still rejects invalid destination without writes',async()=>{
  const h=http(),snap=h.snapshot();snap.promotions[0].href='https://unapproved.example/';assert.equal((await h.call('_functions','live','apply',snap)).status,400);assert.equal(h.writes.length,0);
});
test('test and live reads retain mode-specific record selection',async()=>{
  const h=http();assert.equal((await h.call('_functions-dev','test','read')).status,200);assert.equal((await h.call('_functions','live','read')).status,200);assert.deepEqual(h.reads,['test','live']);assert.equal(h.writes.length,0);
});
