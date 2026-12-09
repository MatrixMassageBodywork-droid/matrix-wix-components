'use strict';
// Local contracts only: no network, credentials, customer data or application writes.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const HERE=__dirname,ROOT=path.dirname(HERE);
const read=p=>fs.readFileSync(path.join(HERE,p),'utf8');
const file=p=>fs.readFileSync(path.join(ROOT,p),'utf8');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const plain=x=>JSON.parse(JSON.stringify(x));
const compiler=require(path.join(ROOT,'integration/row-compiler.cjs'));
const templates=require(path.join(ROOT,'wellness-template.js'));
const menus=require(path.join(HERE,'matrixMyWellnessMenu.cjs'));
const defaults=JSON.parse(file('integration/compiled-content.json'));
const contentRows=JSON.parse(file('integration/candidate-content-rows.json'));
const contentHeaders=['Page','Version','Field','Type','Value','Photo alt','Notes'];
const linkHeaders=['Enabled','Page','Version','Field','Offer ID','Exact words','Destination','Notes'];
const disabledLink=[false,'mywellness','mywellness-r1','faqs.faq-5.answer','','Studio details and directions','https://www.matrixmassage.net/about-5#ma-visit','Preserved existing row'];
const sheetId='1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg';
let passed=0;const names=[];
function check(name,fn){fn();passed++;names.push(name);console.log('PASS '+name);}
async function checkAsync(name,fn){await fn();passed++;names.push(name);console.log('PASS '+name);}
function workbook(rows=contentRows,links=[disabledLink],options={}){
 const tabs={};
 if(!options.absentContent)tabs['MyWellness Content']={header:options.header||contentHeaders,rows:plain(rows)};
 if(!options.absentLinks)tabs['MyWellness Links']={header:linkHeaders,rows:plain(links)};
 return {getId:()=>sheetId,getSheetByName:name=>{const tab=tabs[name];if(!tab)return null;return {getLastRow:()=>tab.rows.length+4,getRange:(row,col,count,width)=>({getValues:()=>{if(row===4&&col===1&&count===1)return [tab.header.slice(0,width)];if(row===5&&col===1)return tab.rows.slice(0,count).map(r=>r.slice(0,width));throw Error('Unexpected range');}})};}};
}
function context(enabled=false){
 const queued=[],c=vm.createContext({console:{log:()=>{}},Set,Map,Date,JSON,Number,Object,Array,String,Error,RegExp,queued});
 for(const f of ['baseline/google/MatrixPromotions.gs','baseline/google/LandingPageCore.gs','candidate/google/LandingPages.gs'])vm.runInContext(read(f),c);
 let source=read('candidate/google/MyWellnessPages.gs');if(enabled)source=source.replace('sourceEnabled:false,','sourceEnabled:true,');vm.runInContext(source,c);
 vm.runInContext('matrixWebsiteQueueMany_=function(ss,streams){queued.push(Array.from(streams));return {queued:true};};',c);return c;
}
function legacy(){return {version:1,pages:['holiday-gifts','black-friday','cyber-monday'].map(page=>({page,url:'https://www.matrixmassage.net/'+page,mode:'MANUAL',manualVersion:'evergreen',fallbackVersion:'evergreen',overrideVersion:'',overrideUntil:'',seoTitle:page,seoDescription:'Existing description'})),schedules:[],content:['holiday-gifts','black-friday','cyber-monday'].map(page=>({page,version:'evergreen',field:'theme',kind:'TEXT',value:'evergreen',alt:''})),offers:[],links:[],pickups:[]};}
function edit(name,row=5,col=5){return {source:workbook(),range:{getSheet:()=>({getName:()=>name}),getLastRow:()=>row,getColumn:()=>col}};}
function changed(field,value,type){const rows=plain(contentRows),r=rows.find(x=>x[2]===field);assert.ok(r,field);r[4]=value;if(type)r[3]=type;return rows;}
function invalid(name,rows,pattern,links=[disabledLink]){check(name,()=>{const c=context(true),s=legacy(),before=JSON.stringify(s);assert.throws(()=>c.matrixMyWellnessAppendV1_(workbook(rows,links),s),pattern);assert.equal(JSON.stringify(s),before);});}
function viewFor(rows=contentRows,links=[disabledLink]){const c=context(true),s=legacy();c.matrixMyWellnessAppendV1_(workbook(rows,links),s);return plain(c.MATRIX_LANDING_CORE_V1.publicView(s,'mywellness'));}
function configChange(values){const c=plain(defaults);Object.assign(c.fields,values);c.revision+='-test';return c;}
function currentMenu(){const s=read('baseline/wix/masterPage.js');return JSON.parse(s.slice(s.indexOf('const MATRIX_MENU = ')+20,s.indexOf('];',s.indexOf('const MATRIX_MENU = '))+1));}

check('Archived shared-pipeline hashes and current release1688 master baseline are exact',()=>{
 for(const [name,entry] of Object.entries(JSON.parse(read('ARCHIVED_BASELINE_MANIFEST.json')).files))assert.equal(digest(read('baseline/'+name)),entry.sha256,name);
 assert.equal(digest(read('baseline/wix/masterPage.js')),'538e05928ecdf78b2d6bb00c8e837f0dc0cbbccefce66bf1fa5c37c4652b7d72');
});
check('Every accepted existing-file state produces only the constrained reviewed patch',()=>{
 const m=JSON.parse(read('PATCH_MANIFEST.json'));assert.equal(m.existingFileChanges.length,3);
 for(const f of m.existingFileChanges){for(const state of f.acceptedCurrentStates){const folder=state.label.startsWith('archived')?'baseline':'known-previous-candidates';let s=read(folder+'/'+f.path);assert.equal(digest(s),state.sha256);for(const r of state.replacements){assert.equal(s.split(r.before).length-1,1);s=s.replace(r.before,r.after);}assert.equal(s,read('candidate/'+f.path));assert.equal(digest(s),f.candidateSha256);}}
});
check('542 source rows exactly match the independently verified saved Sheet data',()=>{
 const r=JSON.parse(file('integration/SAVED-SHEET-READBACK-AUDIT.json'));assert.equal(r.exactCandidateMatch,true);assert.equal(r.savedDataRows,542);assert.equal(r.remainingContentWrites,0);assert.equal(contentRows.length,542);assert.equal(r.currentLinkEnabled,false);
});
check('Inactive helper leaves even corrupt draft data and legacy snapshot unchanged',()=>{
 const c=context(),s=legacy(),before=JSON.stringify(s);c.matrixMyWellnessAppendV1_(workbook([['bad']]),s);assert.equal(JSON.stringify(s),before);assert.equal(c.matrixLandingEdit_(edit('MyWellness Content')),true);assert.equal(c.queued.length,0);
});
check('Read-only preview accepts actual 542 fields, reports link0, and writes nothing',()=>{
 const c=context();c.SpreadsheetApp={getActiveSpreadsheet:()=>workbook()};const r=c.matrixMyWellnessReadOnlyPreviewV1();assert.equal(r.valid,true);assert.equal(r.contentFields,542);assert.equal(r.inlineLinks,0);assert.equal(r.sourceEnabled,false);assert.equal(r.externalWrites,0);assert.equal(c.queued.length,0);
});
check('Enabled candidate appends only one page and 542 fields, preserving all legacy records',()=>{
 const c=context(true),s=legacy(),before=plain(s);c.matrixMyWellnessAppendV1_(workbook(),s);
 for(const key of Object.keys(before).filter(k=>Array.isArray(before[k])))assert.deepEqual(plain(s[key].slice(0,before[key].length)),before[key],key);
 for(const key of ['schedules','offers','pickups','links'])assert.deepEqual(plain(s[key]),before[key],key);
 assert.equal(s.pages.at(-1).url,'https://www.matrixmassage.net/health-wellness');assert.equal(s.content.length,before.content.length+542);
 const config=compiler.compilePublicView(plain(c.MATRIX_LANDING_CORE_V1.publicView(s,'mywellness')));assert.equal(config.schemaVersion,2);assert.equal(Object.keys(config.fields).length,564);assert.equal(config.checkoutEnabled,false);assert.equal(config.inlineLinks.length,0);
});
check('Missing or empty dedicated inputs do not modify any old page snapshot',()=>{
 const c=context(true);for(const w of [workbook([],[]),workbook([],[],{absentContent:true,absentLinks:true})]){const s=legacy(),before=JSON.stringify(s);c.matrixMyWellnessAppendV1_(w,s);assert.equal(JSON.stringify(s),before);}
});
check('Only the two exact new tab names queue the same landingPages stream',()=>{
 const c=context(true);for(const name of ['MyWellness Content','MyWellness Links'])assert.equal(c.matrixLandingEdit_(edit(name)),true);assert.deepEqual(plain(c.queued),[['landingPages'],['landingPages']]);
 assert.equal(c.matrixLandingEdit_(edit('Unrelated Tab')),false);c.matrixLandingEdit_(edit('MyWellness Content',2));c.matrixLandingEdit_(edit('MyWellness Links',5,9));assert.equal(c.queued.length,2);
 assert.equal(c.matrixLandingEdit_(edit('Landing Page Content')),true);assert.deepEqual(plain(c.queued.at(-1)),['landingPages']);
});
invalid('Missing an active required field fails atomically',contentRows.filter(r=>r[2]!=='theme.black'),/missing required field/);
check('Reserved fields may be absent without restoring their stale visible content',()=>{
 const defs=JSON.parse(file('integration/field-manifest.json'));const manifest=Array.isArray(defs)?defs:defs.fields;const reserved=new Set(manifest.filter(x=>x.required===false).map(x=>x.field));const rows=contentRows.filter(r=>!reserved.has(r[2]));const c=compiler.compilePublicView(viewFor(rows));assert.equal(c.schemaVersion,2);assert.equal(c.checkoutEnabled,false);
});
invalid('Duplicate fields reject before modifying the shared snapshot',[...contentRows,contentRows[0]],/Duplicate field/);
invalid('Protected checkout activation cannot be added as a public field',[...contentRows,['mywellness','mywellness-r1','checkoutEnabled','BOOLEAN',true,'','']],/Unknown or protected/);
invalid('Private vendor hosts and brand leakage are rejected',changed('copy.heroMemberHref','https://health.matrixmassage.net'),/MATRIX branded/);
invalid('Arbitrary external CTA hosts are rejected',changed('copy.heroMemberHref','https://example.org/login'),/approved Matrix/);
invalid('Checkbox visibility requires an actual boolean',changed('services.primary-care.visible','true'),/checkbox/);
invalid('Theme text cannot inject CSS declarations',changed('theme.black','#000000;display:none'),/six-digit hex/);
invalid('Active service groups are limited to the two actual rails',changed('services.primary-care.group','more'),/supported value/);
invalid('Navigation labels obey the reviewed 160-character bound',changed('navigation.primary-care.label','a'.repeat(161)),/supported length/);
invalid('Unapproved service SVG identifiers cannot enter source',changed('services.primary-care.icon','raw-svg'),/supported value/);
invalid('Member display prices cannot diverge from approved specification',changed('memberships.skin.price','150'),/approved membership/);
invalid('Service photos require descriptive alt text',changed('services.primary-care.imageUrl',defaults.fields['assets.water']),/descriptive alt/);
invalid('The gold-logo exception does not allow arbitrary CDN paths',changed('assets.logo',defaults.fields['assets.logo'].replace('matrix-wellness-gold-original.png','other.png')),/explicitly approved/);
invalid('Wrong source versions fail atomically',contentRows.map((r,i)=>i===0?['mywellness','future',...r.slice(2)]:r),/Page and Version/);
check('Existing old-tab MyWellness rows are never silently merged',()=>{const c=context(true),s=legacy();s.pages.push({page:'mywellness'});const before=JSON.stringify(s);assert.throws(()=>c.matrixMyWellnessAppendV1_(workbook(),s),/dedicated source/);assert.equal(JSON.stringify(s),before);});
check('Existing disabled link remains absent; guarded activation produces exactly one FAQ link',()=>{
 const off=compiler.compilePublicView(viewFor());assert.equal(off.inlineLinks.length,0);assert.ok(!templates.render(off).includes('<a href="https://www.matrixmassage.net/about-5#ma-visit"'));
 const on=compiler.compilePublicView(viewFor(contentRows,[[true,...disabledLink.slice(1)]]));assert.equal(on.inlineLinks.length,1);assert.equal(on.inlineLinks[0].field,'faqs.faq-5.answer');assert.ok(templates.render(on).includes('<a href="https://www.matrixmassage.net/about-5#ma-visit"'));
});
invalid('Inline links cannot escape the MATRIX domain',contentRows,/approved Matrix/,[[true,...disabledLink.slice(1,6),'https://example.org','']]);
invalid('Duplicated enabled link rows fail instead of rendering overlapping links',contentRows,/overlap/,[[true,...disabledLink.slice(1)],[true,...disabledLink.slice(1)]]);
check('Backend registry preserves the existing three routes and only adds health-wellness',()=>{
 const c=context(true),core=c.MATRIX_LANDING_CORE_V1,p=vm.createContext({cleanSnapshot:core.cleanSnapshot,commercialIdentity:core.commercialIdentity,timestamp:core.timestamp,URL});
 vm.runInContext(read('candidate/wix/backend/matrixLandingProtocol.js').replace(/^import .*;\n/m,'').replace(/^export \{[^\n]+\};?\s*$/m,''),p);
 assert.deepEqual(plain(vm.runInContext('Object.keys(REGISTRY)',p)),['holiday-gifts','black-friday','cyber-monday','mywellness']);assert.equal(p.knownPage('mywellness'),'mywellness');assert.throws(()=>p.knownPage('other'),/Unregistered/);
 const s={version:1,pages:[],schedules:[],content:[],offers:[],links:[],pickups:[]};c.matrixMyWellnessAppendV1_(workbook(),s);assert.equal(p.cleanLandingSnapshot(s).pages[0].url,'https://www.matrixmassage.net/health-wellness');s.pages[0].url='https://www.matrixmassage.net/mywellness';assert.throws(()=>p.cleanLandingSnapshot(s),/registered route/);
});
check('Menu defaults preserve all 15 existing IDs, aliases, labels, order and destinations',()=>assert.deepEqual(menus.buildMyWellnessMenuItems(defaults),currentMenu().find(x=>x.id==='health').menuItems));
check('One alias label is independently editable while IDs and fixed destinations remain unchanged',()=>{
 const c=configChange({'navigation.hormones.label':'Hormone Care'}),items=menus.buildMyWellnessMenuItems(c);assert.equal(items.find(x=>x.id==='hormones').label,'Hormone Care');assert.equal(items.find(x=>x.id==='mens-health').label,'Men’s Health');assert.equal(items.find(x=>x.id==='hormones').link,items.find(x=>x.id==='mens-health').link);
});
check('Hidden services remove every corresponding alias and retain the hub option',()=>{
 const items=menus.buildMyWellnessMenuItems(configChange({'services.mens-hormones.visible':false,'services.womens-health.visible':false}));for(const id of ['hormones','mens-health','womens-health','womens-hormones'])assert.ok(!items.some(x=>x.id===id));assert.ok(items.some(x=>x.id==='all-medications'));
});
check('Hidden rails remove card destinations; regrouping follows the current visible rail',()=>{
 const items=menus.buildMyWellnessMenuItems(configChange({'sections.everyday-care.visible':false,'services.primary-care.group':'wellness'}));assert.ok(items.some(x=>x.id==='primary-care'));assert.ok(!items.some(x=>x.id==='urgent-care'));
 const all=menus.buildMyWellnessMenuItems(configChange({'sections.everyday-care.visible':false,'sections.wellness-care.visible':false}));assert.deepEqual(all.map(x=>x.id),['all-medications']);
});
check('Navigation order and visibility affect only Health & Wellness children',()=>{
 const base=currentMenu(),children=menus.buildMyWellnessMenuItems(configChange({'navigation.all-medications.order':0,'navigation.primary-care.visible':false}));const result=menus.replaceMyWellnessMenuChildren(base,children);
 for(let i=0;i<base.length;i++){if(base[i].id==='health'){assert.equal(result[i].menuItems[0].id,'all-medications');assert.equal(result[i].link,base[i].link);}else assert.equal(result[i],base[i]);}assert.equal(base.find(x=>x.id==='health').menuItems.length,15);
});
check('Unknown menu IDs, foreign/private URLs and duplicate IDs cannot be installed',()=>{
 const base=currentMenu(),items=menus.buildMyWellnessMenuItems(defaults);for(const link of ['https://example.org','https://health.matrixmassage.net','https://www.matrixmassage.net/my-wellness'])assert.throws(()=>menus.replaceMyWellnessMenuChildren(base,[{...items[0],link}]),/fixed public MATRIX/);assert.throws(()=>menus.replaceMyWellnessMenuChildren(base,[items[0],items[0]]),/Duplicate/);assert.throws(()=>menus.buildMyWellnessMenuItems(configChange({'navigation.unknown.label':'X'})),/Unknown/);
});
check('Native masterPage patch is exact and preserves original footer and MATRIX_MENU bytes',()=>{
 const m=JSON.parse(read('NAVIGATION_PATCH_MANIFEST.json'));let s=read('baseline/wix/masterPage.js');for(const r of m.replacements){assert.equal(s.split(r.before).length-1,1);s=s.replace(r.before,r.after);}assert.equal(s,read('candidate/wix/masterPage.js'));assert.equal(digest(s),m.candidateSha256);
 const original=read('baseline/wix/masterPage.js');const start=original.indexOf('  try {'),end=original.indexOf('  // Reviewed navigation;');assert.ok(s.includes(original.slice(start,end)));
 const a=original.indexOf('  const MATRIX_MENU = '),b=original.indexOf('  const copyMenu',a);assert.ok(s.includes(original.slice(a,b)));
});
check('FAQ schema tracks the exact visible FAQ order and current canonical',()=>{
 const c=configChange({'faqs.faq-1.visible':false,'faqs.faq-5.order':0}),nodes=templates.renderFaqSchema(c);assert.equal(nodes[0]['@id'],'https://www.matrixmassage.net/health-wellness#faq');assert.equal(nodes[0].mainEntity.length,4);assert.equal(nodes[0].mainEntity[0].name,c.fields['faqs.faq-5.question']);assert.deepEqual(templates.renderFaqSchema(configChange({'sections.faq.visible':false})),[]);
});
check('Native installation manifest targets the existing released page and correct component',()=>{
 const m=JSON.parse(read('PUBLIC_MODULES_MANIFEST.json'));assert.equal(m.nativePageIdentity,'apwgk');assert.equal(m.componentId,'comp-mxg7j9ie');assert.equal(m.containingSectionId,'comp-mxg7i8b3');assert.equal(m.route,'/health-wellness');assert.equal(m.createPage,false);assert.equal(m.publishedBaseline,1688);
 for(const [name,d] of Object.entries(m.modules))assert.equal(digest(read('candidate/wix/public/'+name)),d.sha256);
 assert.equal(read('candidate/wix/public/matrixMyWellnessContentCompiler.js'),file('integration/row-compiler.mjs'));assert.equal(read('candidate/wix/public/matrixMyWellnessTemplates.js'),file('matrixMyWellnessTemplates.js'));
});

(async()=>{
 await checkAsync('Public and preview methods enforce fixed modes, Admin preview and no commercial payload',async()=>{
  let response={page:'holiday-gifts',version:'evergreen',fields:{}};const calls=[];const c=vm.createContext({Permissions:{Anyone:'Anyone',Admin:'Admin'},webMethod:(permission,fn)=>({permission,fn}),readLandingPage:async(page,mode)=>{calls.push({page,mode});return response;}});
  vm.runInContext(read('candidate/wix/backend/matrixLandingPages.web.js').replace(/^import .*;\n/gm,'').replace(/export const /g,'const '),c);const active=vm.runInContext('activeMyWellness',c),preview=vm.runInContext('previewMyWellness',c);assert.equal(active.permission,'Anyone');assert.equal(preview.permission,'Admin');assert.equal(await active.fn('preview'),null);assert.deepEqual(calls[0],{page:'mywellness',mode:'live'});
  response={page:'mywellness',version:'mywellness-r1',fields:{x:'y'},links:[],offers:[]};assert.equal((await preview.fn()).page,'mywellness');assert.deepEqual(calls.at(-1),{page:'mywellness',mode:'preview'});response.offers=[{id:'bad'}];assert.equal(await active.fn(),null);
 });
 await checkAsync('Shared loader deduplicates concurrent hub/header reads and isolates Admin server preview',async()=>{
  const calls={live:0,preview:0};let release;const gate=new Promise(resolve=>{release=resolve;});let now=1000;const timers=new Map();let id=0;
  const c=vm.createContext({Date:{now:()=>now},Promise,Error,activeMyWellness:async()=>{calls.live++;await gate;return {mode:'live'};},previewMyWellness:async()=>{calls.preview++;return {mode:'preview'};},compilePublicView:v=>({schemaVersion:2,mode:v.mode}),setTimeout:fn=>{timers.set(++id,fn);return id;},clearTimeout:i=>timers.delete(i)});
  vm.runInContext(read('matrixMyWellnessData.js').replace(/^import .*;\n/gm,'').replace('export function ','function '),c);
  const a=c.loadMyWellnessConfig({browser:true}),b=c.loadMyWellnessConfig({browser:true});assert.equal(a,b);release();await Promise.all([a,b]);assert.equal(calls.live,1);await c.loadMyWellnessConfig({browser:true});assert.equal(calls.live,1);assert.equal(timers.size,0);
  const p1=c.loadMyWellnessConfig({preview:true,browser:false}),p2=c.loadMyWellnessConfig({preview:true,browser:false});assert.notEqual(p1,p2);await Promise.all([p1,p2]);assert.equal(calls.preview,2);
  await c.loadMyWellnessConfig({preview:true,browser:true});await c.loadMyWellnessConfig({preview:true,browser:true});assert.equal(calls.preview,3);now+=30000;await c.loadMyWellnessConfig({browser:true});assert.equal(calls.live,2);
 });
 await checkAsync('Unchanged page content does not remount; failed SEO retries without losing unrelated tags',async()=>{
  let ready,config=plain(defaults),titleAttempts=0,contentWrites=0,failTitle=true;const timers=[];const element={setAttribute(n,v){if(n==='content')contentWrites++;this[n]=v;}};const seo={};const w=()=>element;w.onReady=fn=>{ready=fn;};
  const c=vm.createContext({$w:w,loadMyWellnessConfig:async()=>config,validateContent:templates.validateContent,render:templates.render,renderFaqSchema:templates.renderFaqSchema,myWellnessFallback:defaults,wixWindowFrontend:{rendering:{env:'browser'},viewMode:'Site'},wixSeoFrontend:{metaTags:[{name:'robots',content:'index'}],structuredData:[{'@type':'Organization',name:'MATRIX'},{'@id':'https://www.matrixmassage.net/mywellness#faq'},{'@graph':[{'@id':'https://www.matrixmassage.net/health-wellness#faq'},{'@type':'WebSite'}]}],setTitle:async()=>{titleAttempts++;if(failTitle)throw Error('Temporary');},setMetaTags:async v=>{seo.meta=plain(v);},setStructuredData:async v=>{seo.schema=plain(v);}},setTimeout:fn=>{timers.push(fn);return timers.length;},clearTimeout:()=>{},Promise,Set,JSON,Array,String});
  vm.runInContext(read('WIX_PAGE_CODE.js').replace(/^import .*;\n/gm,''),c);await ready();assert.equal(contentWrites,1);assert.equal(titleAttempts,1);failTitle=false;await timers.at(-1)();assert.equal(contentWrites,1);assert.equal(titleAttempts,2);await timers.at(-1)();assert.equal(contentWrites,1);assert.equal(titleAttempts,2);
  assert.ok(seo.meta.some(x=>x.name==='robots'));assert.equal(seo.schema.filter(x=>x['@type']==='FAQPage').length,1);assert.equal(seo.schema[0].name,'MATRIX');assert.deepEqual(seo.schema[1]['@graph'],[{'@type':'WebSite'}]);
  config=configChange({'copy.heroTitle':'Updated Sheet heading'});await timers.at(-1)();assert.equal(contentWrites,2);assert.ok(element.seoMarkup.includes('Updated Sheet heading'));
 });
 await checkAsync('Native navigation updates desktop/mobile Health children and leaves footer and other roots exact',async()=>{
  for(const formFactor of ['Desktop','Mobile']){
   async function run(source,config){let ready;const elements={};const w=id=>elements[id]||(elements[id]={});w.onReady=fn=>{ready=fn;};const c=vm.createContext({$w:w,console,wixWindowFrontend:{formFactor,rendering:{env:'server'},viewMode:'Site'},loadMyWellnessConfig:async()=>config,...menus});vm.runInContext(source.replace(/^import .*;\n/gm,''),c);await ready();return plain(elements);}
   const before=await run(read('baseline/wix/masterPage.js'),defaults),same=await run(read('candidate/wix/masterPage.js'),defaults);assert.deepEqual(same,before);
   const after=await run(read('candidate/wix/masterPage.js'),configChange({'navigation.hormones.label':'Hormone Care','sections.everyday-care.visible':false}));assert.deepEqual(after['#text33'],before['#text33']);assert.deepEqual(after['#text44'],before['#text44']);const id=formFactor==='Mobile'?'#expandableMenu1':'#horizontalMenu3';const b=before[id].menuItems,a=after[id].menuItems;assert.deepEqual(a.filter(x=>x.id!=='health'),b.filter(x=>x.id!=='health'));assert.equal(a.find(x=>x.id==='health').menuItems.find(x=>x.id==='hormones').label,'Hormone Care');assert.ok(!a.find(x=>x.id==='health').menuItems.some(x=>x.id==='urgent-care'));
  }
 });
 const receipt={status:'PASS_LOCAL_CONTRACTS',passed,tests:names,liveCalls:0,liveWrites:0,browserTests:false,sourceEnabled:false,fieldCount:542,sourceRelease:1688,route:'/health-wellness'};
 fs.writeFileSync(path.join(HERE,'TEST-RECEIPT.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify({status:receipt.status,passed}));
})().catch(error=>{console.error(error);process.exitCode=1;});
