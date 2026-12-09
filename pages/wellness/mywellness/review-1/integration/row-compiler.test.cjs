'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const api=require('./row-compiler.cjs');
const source=JSON.parse(fs.readFileSync(path.join(__dirname,'../content.json'),'utf8'));
const clone=x=>JSON.parse(JSON.stringify(x));
const rows=api.flattenContent(source);
let passed=0;const tests=[];
function test(name,fn){fn();passed++;tests.push(name);}
function edit(field,value,type){const out=clone(rows),r=out.find(r=>r[2]===field);assert.ok(r,field);r[4]=value;if(type)r[3]=type;return out;}
function compile(r=rows,opts={}){return api.compileRows(r,{defaults:source,...opts});}
function publicView(r=rows){const fields={};for(const x of r){fields[x[2]]=x[4];if(x[3]==='PHOTO')fields[x[2]+'.alt']=x[5];}return {page:'mywellness',version:'mywellness-r1',fields,offers:[],links:[],serverNow:'changing'};}

test('Complete canonical content round-trips without public preview labels',()=>{const expected=clone(source);for(const key of Object.keys(expected.copy))if(/^preview/i.test(key))delete expected.copy[key];assert.deepEqual(compile(),expected);});
test('Proof-only preview defaults are explicitly available',()=>assert.deepEqual(compile(rows,{includePreviewDefaults:true}),source));
test('Every source field fits legacy 80-character key limit',()=>assert.ok(rows.every(r=>r[2].length<=80)));
test('Visibility and numeric order edits reach shared service records',()=>{const r=edit('services.primary-care.visible',false);r.find(x=>x[2]==='services.primary-care.order')[4]='2';const c=compile(r).services.find(x=>x.id==='primary-care');assert.equal(c.visible,false);assert.equal(c.order,2);});
test('PHOTO alt column maps to service imageAlt',()=>{const r=edit('services.primary-care.imageUrl',source.assets.logo);r.find(x=>x[2]==='services.primary-care.imageUrl')[5]='Example approved image';assert.equal(compile(r).services[0].imageAlt,'Example approved image');});
test('A complete service with a new stable ID is supported',()=>{const r=clone(rows);for(const original of rows.filter(x=>x[2].startsWith('services.primary-care.'))){const x=clone(original);x[2]=x[2].replace('services.primary-care.','services.new-service.');if(x[2].endsWith('.slug'))x[4]='/new-service';r.push(x);}assert.equal(compile(r).services.length,source.services.length+1);});
test('Incomplete added services are rejected',()=>assert.throws(()=>compile(rows.concat([['mywellness','mywellness-r1','services.new-service.title','TEXT','New service','','']])),/incomplete/));
test('Duplicate and prototype paths are rejected',()=>{assert.throws(()=>compile(rows.concat([rows[0]])),/duplicate/);assert.throws(()=>compile(rows.concat([['mywellness','mywellness-r1','services.__proto__.title','TEXT','bad','','']])),/protected/);});
test('Arbitrary property and schema paths are rejected',()=>assert.throws(()=>compile(rows.concat([['mywellness','mywellness-r1','services.primary-care.code','TEXT','bad','','']])),/unknown field/));
test('HTML and wholesale provider names cannot become public copy',()=>{assert.throws(()=>compile(edit('copy.heroTitle','<img src=x>')),/plain text/);assert.throws(()=>compile(edit('copy.heroTitle','LegUp Rx options')),/prohibited/);});
test('URL validation blocks code, provider intake and external checkout',()=>{for(const url of ['javascript:alert(1)','https://health.matrixmassage.net/weight-loss','https://evil.example/checkout','//evil.example/x','https://www.matrixmassage.net.evil.example/x'])assert.throws(()=>compile(edit('copy.heroPrimaryHref',url)));});
test('Numeric coercion rejects Infinity, exponential strings and NaN',()=>{for(const value of ['Infinity','1e3','NaN','-2','1.234'])assert.throws(()=>compile(edit('services.primary-care.order',value)));});
test('All thirteen approved R4 first payments are exact',()=>{const values=api.validatePricing(compile()).map(x=>x.firstPayment);assert.deepEqual(values,[99,148,173,198,149,198,223,248,179,228,253,278,99]);});
test('Public price edits cannot silently diverge from approved R4',()=>assert.throws(()=>compile(edit('memberships.metabolic.price','100')),/R4 display price/));
test('Sheet cells cannot enable checkout',()=>{assert.equal(compile().checkoutEnabled,false);assert.throws(()=>compile(rows.concat([['mywellness','mywellness-r1','checkoutEnabled','BOOLEAN',true,'','']])),/unknown field/);});
test('Trusted native bindings require all thirteen targets',()=>{assert.throws(()=>compile(rows,{verifiedNativeEnrollment:true,checkoutBindings:{}}),/verified binding missing/);const bindings={};for(const m of source.memberships){bindings[m.id]={};for(const term of Object.keys(m.checkoutUrls))bindings[m.id][term]='https://www.matrixmassage.net/plans-pricing/'+m.id+'-'+term;}const c=compile(rows,{verifiedNativeEnrollment:true,checkoutBindings:bindings});assert.equal(c.checkoutEnabled,true);assert.equal(c.memberships[0].checkoutUrls['12'],bindings.metabolic['12']);});
test('Public selector output compiles with PHOTO.alt values and stable revision',()=>{const a=publicView(),b=clone(a);b.serverNow='later';const c=api.compilePublicView(a,{defaults:source});assert.equal(c.revision,api.compilePublicView(b,{defaults:source}).revision);assert.equal(c.services.length,source.services.length);assert.equal(c.checkoutEnabled,false);});
test('Wrong public page, fallback version and commercial offers are rejected',()=>{for(const patch of [{page:'holiday-gifts'},{version:'evergreen'},{offers:[{name:'bad'}]}])assert.throws(()=>api.compilePublicView({...publicView(),...patch},{defaults:source}));});
test('Inline links require a unique plain-text match and MATRIX destination',()=>{const c=compile(),r=[[true,'mywellness','mywellness-r1','services.primary-care.detailBody','','virtual primary care','https://www.matrixmassage.net/mywellness','']];assert.equal(api.compileLinks(r,c).length,1);assert.throws(()=>api.compileLinks([[...r[0].slice(0,5),'missing phrase',...r[0].slice(6)]],c),/found 0/);r[0][6]='https://evil.example';assert.throws(()=>api.compileLinks(r,c),/MATRIX/);});
test('Disabled staged inline links remain inert',()=>assert.deepEqual(api.compileLinks([[false,'mywellness','mywellness-r1','','','anything','https://evil.example','']],compile()),[]));

const receipt={status:'PASS',scope:'LOCAL COMPILER AND SYNTHETIC BINDING TESTS; NO NATIVE CHECKOUT OR LIVE SITE TEST',passed,tests,rows:rows.length,services:source.services.length,sections:source.sections.length,firstPayments:api.validatePricing(compile())};
fs.writeFileSync(path.join(__dirname,'compiler-qa.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({status:receipt.status,passed,rows:rows.length,services:source.services.length,sections:source.sections.length}));
