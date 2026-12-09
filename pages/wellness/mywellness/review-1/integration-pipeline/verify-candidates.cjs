'use strict';
// Pure local contract tests. No application, customer, network or billing calls.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const HERE=__dirname,REVIEW=path.dirname(HERE);
const read=p=>fs.readFileSync(path.join(HERE,p),'utf8');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const json=x=>JSON.parse(JSON.stringify(x));
const pack=JSON.parse(fs.readFileSync(path.join(REVIEW,'integration/spreadsheet-import.json'),'utf8'));
const compiler=require(path.join(REVIEW,'integration/row-compiler.cjs'));
const defaults=JSON.parse(fs.readFileSync(path.join(REVIEW,'content.json'),'utf8'));
const contentRows=pack.tabs.find(x=>x.title==='MyWellness Content').rows;
const contentHeaders=pack.tabs.find(x=>x.title==='MyWellness Content').headers;
const linkHeaders=pack.tabs.find(x=>x.title==='MyWellness Links').headers;
const sheetId=pack.spreadsheetId;
let passed=0;
function check(name,fn){fn();passed++;console.log('PASS '+name);}
function workbook(rows=contentRows,links=[],options={}){
  const tabs={};
  if(!options.absentContent)tabs['MyWellness Content']={header:options.header||contentHeaders,rows:json(rows)};
  if(!options.absentLinks)tabs['MyWellness Links']={header:linkHeaders,rows:json(links)};
  return {getId:()=>sheetId,getSheetByName:name=>{
    const tab=tabs[name];if(!tab)return null;
    return {getLastRow:()=>tab.rows.length+4,getRange:(row,col,count,width)=>({getValues:()=>{
      if(row===4&&col===1&&count===1)return [tab.header.slice(0,width)];
      if(row===5&&col===1)return tab.rows.slice(0,count).map(r=>r.slice(0,width));
      throw Error('Unexpected read range');
    }})};
  }};
}
function makeContext(enabled=false){
  const queued=[];
  const ctx=vm.createContext({console,Set,Map,Date,JSON,Number,Object,Array,String,Error,RegExp,queued});
  vm.runInContext(read('baseline/google/MatrixPromotions.gs'),ctx);
  vm.runInContext(read('baseline/google/LandingPageCore.gs'),ctx);
  vm.runInContext(read('candidate/google/LandingPages.gs'),ctx);
  let source=read('candidate/google/MyWellnessPages.gs');
  if(enabled)source=source.replace('sourceEnabled:false,','sourceEnabled:true,');
  vm.runInContext(source,ctx);
  vm.runInContext('matrixWebsiteQueueMany_=function(ss,streams){queued.push(Array.from(streams));return {queued:true};};',ctx);
  return ctx;
}
function legacy(){
  return {version:1,pages:['holiday-gifts','black-friday','cyber-monday'].map(page=>({page,url:'https://www.matrixmassage.net/'+page,mode:'MANUAL',manualVersion:'evergreen',fallbackVersion:'evergreen',overrideVersion:'',overrideUntil:'',seoTitle:page,seoDescription:'Existing description'})),schedules:[],content:['holiday-gifts','black-friday','cyber-monday'].map(page=>({page,version:'evergreen',field:'theme',kind:'TEXT',value:'evergreen',alt:''})),offers:[],links:[],pickups:[]};
}
function edit(name,row=5,col=5){return {source:workbook(),range:{getSheet:()=>({getName:()=>name}),getLastRow:()=>row,getColumn:()=>col}};}
function changed(field,value,type){const rows=json(contentRows);const r=rows.find(x=>x[2]===field);assert.ok(r,field);r[4]=value;if(type)r[3]=type;return rows;}

check('All archived baselines exactly match the recorded SHA256',()=>{
  const manifest=JSON.parse(read('BASELINE_MANIFEST.json'));
  for(const [name,def] of Object.entries(manifest.files))assert.equal(digest(read('baseline/'+name)),def.sha256,name);
});
check('Only the three reviewed existing files change at their exact named locations',()=>{
  const m=JSON.parse(read('PATCH_MANIFEST.json'));assert.equal(m.existingFileChanges.length,3);
  for(const f of m.existingFileChanges){let s=read('baseline/'+f.path);for(const r of f.replacements){assert.equal(s.split(r.before).length-1,1);s=s.replace(r.before,r.after);}assert.equal(s,read('candidate/'+f.path));assert.equal(digest(s),f.candidateSha256);}
});
check('Saved helper is inert; even corrupt draft source leaves the old snapshot exact',()=>{
  const c=makeContext(),s=legacy(),before=JSON.stringify(s);c.matrixMyWellnessAppendV1_(workbook([['bad']]),s);assert.equal(JSON.stringify(s),before);
  assert.equal(c.matrixLandingEdit_(edit('MyWellness Content')),true);assert.equal(c.queued.length,0);
});
check('Native read-only preview validates dedicated rows without enabling or queueing them',()=>{
  const c=makeContext();c.SpreadsheetApp={getActiveSpreadsheet:()=>workbook()};const result=c.matrixMyWellnessReadOnlyPreviewV1();
  assert.equal(result.valid,true);assert.equal(result.contentFields,contentRows.length);assert.equal(result.sourceEnabled,false);assert.equal(result.externalWrites,0);assert.equal(c.queued.length,0);
});
check('Absent or empty new tabs preserve every legacy snapshot byte',()=>{
  const c=makeContext(true);for(const w of [workbook([]),workbook([] ,[],{absentContent:true,absentLinks:true})]){const s=legacy(),before=JSON.stringify(s);c.matrixMyWellnessAppendV1_(w,s);assert.equal(JSON.stringify(s),before);}
});
check('Enabled helper appends one page and433public content rows with no offers/schedules/pickups',()=>{
  const c=makeContext(true),s=legacy(),before=json(s);c.matrixMyWellnessAppendV1_(workbook(),s);
  assert.equal(s.pages.length,4);assert.equal(s.content.length,before.content.length+contentRows.length);
  for(const key of Object.keys(before).filter(k=>Array.isArray(before[k])))assert.deepEqual(json(s[key].slice(0,before[key].length)),before[key],key);
  for(const key of ['schedules','offers','pickups'])assert.deepEqual(json(s[key]),before[key],key);
  const page=s.pages.at(-1);assert.equal(page.page,'mywellness');assert.equal(page.url,'https://www.matrixmassage.net/mywellness');assert.equal(page.manualVersion,'mywellness-r1');
  const view=c.MATRIX_LANDING_CORE_V1.publicView(s,'mywellness');
  const compiled=compiler.compilePublicView(json(view),{defaults});
  assert.equal(compiled.services.length,14);assert.equal(compiled.sections.length,7);assert.equal(compiled.checkoutEnabled,false);
  assert.equal(Object.values(compiled.memberships[0].checkoutUrls).every(x=>x===''),true);
});
check('The shared public selection retains all14 blank photos and editable alt fields',()=>{
  const c=makeContext(true),s=legacy();c.matrixMyWellnessAppendV1_(workbook(),s);const fields=c.MATRIX_LANDING_CORE_V1.publicView(s,'mywellness').fields;
  for(const service of defaults.services){assert.equal(fields['services.'+service.id+'.imageUrl'],'');assert.equal(fields['services.'+service.id+'.imageUrl.alt'],'');}
});
check('Only the two named MyWellness source tabs queue the existing landing stream',()=>{
  const c=makeContext(true);for(const name of ['MyWellness Content','MyWellness Links'])assert.equal(c.matrixLandingEdit_(edit(name)),true);
  assert.deepEqual(json(c.queued),[['landingPages'],['landingPages']]);
  assert.equal(c.matrixLandingEdit_(edit('Unrelated Tab')),false);assert.equal(c.queued.length,2);
  c.matrixLandingEdit_(edit('MyWellness Content',2));c.matrixLandingEdit_(edit('MyWellness Links',5,9));assert.equal(c.queued.length,2);
});
check('An original Landing Page source edit still queues the same existing stream',()=>{
  const c=makeContext();assert.equal(c.matrixLandingEdit_(edit('Landing Page Content')),true);assert.deepEqual(json(c.queued),[['landingPages']]);
});
function invalid(name,rows,pattern,links=[]){check(name,()=>{const c=makeContext(true),s=legacy(),before=JSON.stringify(s);assert.throws(()=>c.matrixMyWellnessAppendV1_(workbook(rows,links),s),pattern);assert.equal(JSON.stringify(s),before);});}
invalid('A partial record cannot replace current public content',contentRows.slice(1),/missing required field/);
invalid('Duplicate fields fail before any snapshot array changes',[...contentRows,contentRows[0]],/Duplicate field/);
invalid('An unregistered public field is rejected',[...contentRows,['mywellness','mywellness-r1','checkoutEnabled','BOOLEAN',true,'','']],/Unknown or protected/);
invalid('An attempted provider intake URL is rejected',changed('copy.heroMemberHref','https://health.matrixmassage.net'),/MATRIX branded/);
invalid('Clinical provider naming in public copy is rejected',changed('copy.heroIntro','Sign up for LegUpRx'),/MATRIX branded/);
invalid('Arbitrary external CTA hosts are rejected',changed('copy.heroMemberHref','https://example.org/login'),/approved Matrix/);
invalid('Relative CTA routes are rejected by the existing public URL contract',changed('copy.heroMemberHref','/my-wellness'),/approved Matrix/);
invalid('Boolean visibility requires a native checkbox value',changed('services.primary-care.visible','true'),/checkbox/);
invalid('A5001character text value is rejected',changed('copy.heroIntro','a'.repeat(5001)),/supported length/);
invalid('Member display pricing cannot diverge from the approved billing specification',changed('memberships.skin.price','150'),/approved membership/);
invalid('Missing service photo alt text rejects a new nonempty photo',changed('services.primary-care.imageUrl',defaults.assets.logo),/descriptive alt/);
invalid('Unknown versions cannot silently override the page',contentRows.map((r,i)=>i===0?['mywellness','future',...r.slice(2)]:r),/Page and Version/);
check('Existing legacy MyWellness duplicate records are rejected without mutation',()=>{const c=makeContext(true),s=legacy();s.pages.push({page:'mywellness'});const before=JSON.stringify(s);assert.throws(()=>c.matrixMyWellnessAppendV1_(workbook(),s),/dedicated source/);assert.equal(JSON.stringify(s),before);});
check('One exact inline phrase produces a current shared public link range',()=>{
  const c=makeContext(true),s=legacy(),field='copy.heroIntro',words='MATRIX',row=[true,'mywellness','mywellness-r1',field,'',words,'https://www.matrixmassage.net/mywellness',''];
  c.matrixMyWellnessAppendV1_(workbook(contentRows,[row]),s);const view=c.MATRIX_LANDING_CORE_V1.publicView(s,'mywellness');assert.equal(view.links.length,1);assert.equal(view.links[0].words,words);assert.ok(view.links[0].start>=0);
});
invalid('External inline destinations cannot escape the MATRIX site',contentRows,/approved Matrix/,[ [true,'mywellness','mywellness-r1','copy.heroIntro','','MATRIX','https://example.org',''] ]);
invalid('MyWellness links cannot refer to commercial Offer IDs',contentRows,/do not use Offer ID/,[ [true,'mywellness','mywellness-r1','copy.heroIntro','private-offer','MATRIX','https://www.matrixmassage.net',''] ]);
invalid('Repeated or overlapping inline phrases cannot introduce ambiguous links',contentRows,/overlap/,[ [true,'mywellness','mywellness-r1','copy.heroIntro','','MATRIX','https://www.matrixmassage.net',''], [true,'mywellness','mywellness-r1','copy.heroIntro','','MATRIX','https://www.matrixmassage.net',''] ]);
check('Registry patch preserves all existing routes and allows only the one added route',()=>{
  const c=makeContext(true);const core=c.MATRIX_LANDING_CORE_V1;
  const p=vm.createContext({cleanSnapshot:core.cleanSnapshot,commercialIdentity:core.commercialIdentity,timestamp:core.timestamp,URL});
  const s=read('candidate/wix/backend/matrixLandingProtocol.js').replace(/^import .*;\n/m,'').replace(/^export \{[^\n]+\};?\s*$/m,'');vm.runInContext(s,p);
  assert.deepEqual(json(vm.runInContext('Object.keys(REGISTRY)',p)),['holiday-gifts','black-friday','cyber-monday','mywellness']);
  assert.equal(p.knownPage('mywellness'),'mywellness');assert.throws(()=>p.knownPage('arbitrary-page'),/Unregistered/);
  const only={version:1,pages:[],schedules:[],content:[],offers:[],links:[],pickups:[]};c.matrixMyWellnessAppendV1_(workbook(),only);assert.equal(p.cleanLandingSnapshot(only).pages.length,1);
  only.pages[0].url='https://www.matrixmassage.net/other';assert.throws(()=>p.cleanLandingSnapshot(only),/registered route/);
});
function seoContext(pageKey='hub'){
  const c=vm.createContext({wixSeoFrontend:{metaTags:[],structuredData:[]},$w:{onReady:()=>{}}});
  const source=read('WIX_PAGE_CODE.js').replace(/^import .*;\n/gm,'').replace("const PAGE_KEY='hub';","const PAGE_KEY='"+pageKey+"';");vm.runInContext(source,c);return c;
}
check('FAQ structured data follows visible records and their current order',()=>{
  const c=seoContext(),config=json(defaults);config.faqs[0].visible=false;config.faqs.at(-1).order=0;
  const nodes=c.currentFaqSchema(config),expected=config.faqs.filter(f=>f.visible!==false).sort((a,b)=>a.order-b.order);
  assert.equal(nodes.length,1);assert.deepEqual(json(nodes[0].mainEntity.map(q=>q.name)),expected.map(f=>f.question));
  assert.deepEqual(json(nodes[0].mainEntity.map(q=>q.acceptedAnswer.text)),expected.map(f=>f.answer));
});
check('Hidden FAQ sections and every leaf page omit hub FAQ schema',()=>{
  const hidden=json(defaults);hidden.sections.filter(s=>s.type==='faq').forEach(s=>s.visible=false);
  assert.equal(seoContext().currentFaqSchema(hidden).length,0);
  for(const s of defaults.services)assert.equal(seoContext(s.id).currentFaqSchema(defaults).length,0);
});
check('Only the owned FAQ node is replaced, preserving unrelated native schema and graphs',()=>{
  const c=seoContext(),owned={'@id':'https://www.matrixmassage.net/mywellness#faq','@type':'FAQPage'},org={'@type':'Organization',name:'MATRIX'},other={'@type':'FAQPage','@id':'https://example.org/other#faq'};
  assert.deepEqual(json(c.preserveUnrelatedSchema([org,owned,other,{'@graph':[owned,org]}])),[org,other,{'@graph':[org]}]);
});

(async()=>{
  let ready;const element={attributes:{},setAttribute(name,value){this.attributes[name]=value;}};const seoCalls={};
  const w=selector=>{assert.equal(selector,'#matrixMyWellnessPage');return element;};w.onReady=fn=>{ready=fn;};
  const draft=vm.createContext({$w:w,wixSeoFrontend:{metaTags:[{name:'robots',content:'noindex'}],structuredData:[{'@type':'Organization',name:'MATRIX'}],setTitle:async value=>{seoCalls.title=value;},setMetaTags:async value=>{seoCalls.meta=json(value);},setStructuredData:async value=>{seoCalls.structured=json(value);}}});
  vm.runInContext(read('WIX_PAGE_CODE_STATIC_DRAFT.js').replace(/^import .*;\n/gm,''),draft);await ready();
  assert.equal(element.seoMarkup,fs.readFileSync(path.join(REVIEW,'body.html'),'utf8'));assert.equal(element.attributes['page-key'],'hub');assert.equal(seoCalls.title,defaults.copy.seoTitle);
  assert.deepEqual(seoCalls.meta.find(t=>t.name==='robots'),{name:'robots',content:'noindex'});assert.equal(seoCalls.structured.find(t=>t['@type']==='FAQPage').mainEntity.length,5);assert.equal(seoCalls.structured[0].name,'MATRIX');
  passed++;console.log('PASS Static draft runs without uninstalled modules or network and matches complete build5 SEO markup');
  const requests=[];let result={page:'holiday-gifts',version:'evergreen',fields:{}};
  const c=vm.createContext({Permissions:{Anyone:'Anyone',Admin:'Admin'},webMethod:(permission,fn)=>({permission,fn}),readLandingPage:async(page,mode)=>{requests.push({page,mode});return result;}});
  const source=read('candidate/wix/backend/matrixLandingPages.web.js').replace(/^import .*;\n/gm,'').replace(/export const /g,'const ');vm.runInContext(source,c);
  const active=vm.runInContext('activeMyWellness',c),preview=vm.runInContext('previewMyWellness',c);
  assert.equal(active.permission,'Anyone');assert.equal(preview.permission,'Admin');assert.equal(await active.fn('preview'),null);assert.deepEqual(requests[0],{page:'mywellness',mode:'live'});passed++;console.log('PASS Public method cannot select a private mode and refuses Holiday fallback');
  result={page:'mywellness',version:'mywellness-r1',fields:{'copy.heroTitle':'MATRIX'},offers:[],links:[],serverNow:'2026-12-09T00:00:00.000Z'};
  assert.equal((await preview.fn()).page,'mywellness');assert.deepEqual(requests.at(-1),{page:'mywellness',mode:'preview'});passed++;console.log('PASS Preview method is Admin-only and hardcodes preview mode');
  result={...result,offers:[{id:'commercial'}]};assert.equal(await active.fn(),null);passed++;console.log('PASS Commercial offer payloads cannot enter MyWellness');
  const receipt={status:'PASS_LOCAL_PURE_CONTRACTS',passed,liveCalls:0,liveWrites:0,browserTests:false,sourceEnabled:false,fieldCount:contentRows.length};
  fs.writeFileSync(path.join(HERE,'TEST-RECEIPT.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt));
})().catch(error=>{console.error(error);process.exitCode=1;});
