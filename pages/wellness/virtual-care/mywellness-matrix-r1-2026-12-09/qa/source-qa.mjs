import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const url=source=>'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
const plansUrl=url(read('wix/public/matrixVirtualCarePlans.js'));
const plans=await import(plansUrl);
const selection=await import(url(read('wix/public/matrixVirtualCareSelection.js').replace("'public/matrixVirtualCarePlans'",JSON.stringify(plansUrl))));
const templates=await import(url(read('wix/public/matrixVirtualCareTemplates.js')));
const compiler=await import(url(read('wix/public/matrixVirtualCareContentCompiler.js')));
const c=JSON.parse(read('content.json'));
const rows=JSON.parse(read('sheet/content-rows.json'));
const checks=[];
function check(name,fn){fn();checks.push(name);}
const base=read('renderer.js');
const style=JSON.parse(base.match(/^const ORIGINAL_STYLE=(.*);$/m)[1]);
const approvedHash='5afec90f0d03c1a8edcfaa48f648330d2eb8148aa658457db9da3e1d46a3a9bf';
check('Stored and rendered CSS are byte-identical to the approved pin',()=>{
  assert.equal(crypto.createHash('sha256').update(style).digest('hex'),approvedHash);
  assert.equal(read('style.css'),style);assert.equal(templates.styleFor(c,'hub'),style);
});
const html=templates.render(c,'hub');
check('Four care pathways and nine native checkout buttons',()=>{
  assert.equal((html.match(/class="mw-card"/g)||[]).length,4);
  assert.equal((html.match(/data-vc-checkout=""/g)||[]).length,9);
  assert.equal((html.match(/<button[^>]*data-vc-checkout=/g)||[]).length,9);
});
check('Public brand boundary and single annual headline',()=>{
  assert(!/leg\s*up\s*rx|health\.matrixmassage\.net/i.test(html));
  assert(!/122\.42|152\.42|26\.58/.test(html));
  assert(html.includes('Just want virtual Care and wellness access?'));
  const annual=html.match(/<article class="mw-plan" id="mw-plan-annual">([\s\S]*?)<\/article>/)[1];
  assert(!annual.includes('First month total'));assert(annual.includes('$99'));
  assert(!html.includes('{{'));assert(!html.includes('mw-text-link'));
});
check('FAQ SEO equals the three visible approved FAQs',()=>{
  const faq=templates.renderFaqSchema(c);assert.equal(faq.length,1);assert.equal(faq[0]['@id'],'https://www.matrixmassage.net/virtual-care#faq');
  assert.equal(faq[0].mainEntity.length,3);
  for(const item of faq[0].mainEntity){assert(html.includes(item.name));assert(html.includes(item.acceptedAnswer.text));}
});
const compiled=compiler.compileRows(rows);
check('All 542 rows validate with the expected public prices and false checkout',()=>{
  assert.equal(rows.length,542);assert.equal(Object.keys(compiled.fields).length,564);assert.equal(compiled.checkoutEnabled,false);
  for(const [f,p] of Object.entries({metabolic:99,skin:149,scalp:179,annual:99}))assert.equal(compiled.fields['memberships.'+f+'.price'],p);
  for(const [t,p] of Object.entries({'12':0,'6':49,'3':74,monthly:99}))assert.equal(compiled.fields['commitments.'+t+'.fee'],p);
});
check('Compiler rejects missing required fields, injected markup and provider text',()=>{
  assert.throws(()=>compiler.compileRows(rows.filter(r=>r[2]!=='copy.heroTitle')));
  for(const bad of ['<script>bad()</script>',['Leg','Up','Rx'].join('')]){
    const altered=structuredClone(rows);altered.find(r=>r[2]==='copy.heroTitle')[4]=bad;assert.throws(()=>compiler.compileRows(altered));
  }
});
check('All 13 verified native IDs are unique; default and preview gates stay closed',()=>{
  assert(plans.nativeMappingComplete());assert.equal(plans.VIRTUAL_CARE_TARGET_KEYS.length,13);
  assert.equal(plans.virtualCareCheckoutState().enabled,false);
  assert.equal(plans.resolveVirtualCarePlan({family:'skin',tier:'6'}),null);
  assert.equal(plans.virtualCareCheckoutState({preview:true,release:{enabled:true,verifiedMappingRevision:'qa'}}).enabled,false);
});
const open={release:{enabled:true,verifiedMappingRevision:'qa-only'}};
check('Every explicit family/tier resolves only its exact native plan',()=>{
  for(const key of plans.VIRTUAL_CARE_TARGET_KEYS){const [family,tier]=key.split('.'),v=plans.resolveVirtualCarePlan({family,tier},open);assert(v);assert.equal(v.planId,plans.VIRTUAL_CARE_PLAN_IDS[family][tier]);}
  for(const bad of [{family:'skin',tier:'annual'},{family:'skin',tier:'unknown'},{family:'annual',tier:'12'},{family:'annual',tier:'annual',pathway:'weight-loss'},{family:'metabolic',tier:'6',pathway:'dermatology'},null,[]])assert.equal(plans.resolveVirtualCarePlan(bad,open),null);
  const duplicate=structuredClone(plans.VIRTUAL_CARE_PLAN_IDS);duplicate.skin['12']=duplicate.metabolic['12'].toUpperCase();assert(!plans.nativeMappingComplete(duplicate));
  const missing=structuredClone(plans.VIRTUAL_CARE_PLAN_IDS);missing.skin['12']='';assert(!plans.nativeMappingComplete(missing));
});
check('Session selection preserves explicit care preference, expires and never grants entitlement',()=>{
  const now=1796860800000;
  const v={family:'annual',tier:'annual',pathway:'urgent-care'};
  assert.deepEqual(selection.decodeVirtualCareSelection(selection.encodeVirtualCareSelection(v,now),now),v);
  assert.equal(selection.decodeVirtualCareSelection(selection.encodeVirtualCareSelection(v,now),now+86400001),null);
  assert.equal(selection.decodeVirtualCareSelection('{"version":1,"family":"annual","tier":"annual","savedAt":9999999999999}',now),null);
  assert.equal(plans.validateVirtualCareIntent({family:'skin',tier:'3'}).pathway,'dermatology');
});
check('Existing shared backend patches are bounded and source remains disabled',()=>{
  const manifest=JSON.parse(read('PATCH_MANIFEST.json'));
  assert.equal(manifest.changes.length,3);assert.equal(manifest.preserveExistingHub,true);assert.equal(manifest.sourceEnabled,false);
  assert(read('google/VirtualCarePages.gs').includes('sourceEnabled:false'));
  assert(read('wix/page/WIX_PAGE_CODE.js').includes('customPurchaseFlow.navigateToCheckout({'));
  assert(read('wix/page/WIX_PAGE_CODE.js').includes('thankYouPage:'));
  assert(read('wix/page/WIX_PAGE_CODE.js').includes('lastCheckoutState')); 
  assert(read('wix/page/WIX_PAGE_CODE.js').includes('checkoutPending=true;setCheckoutState()'));
});
check('Actual element event handlers preserve all tiers and restored Annual pathway; invalid selector stays closed',()=>{
  class FixtureNode extends EventTarget{
    constructor(dataset={}){super();this.dataset=dataset;this.attrs={};this.value='0';this.textContent='';}
    setAttribute(k,v){this.attrs[k]=String(v);}getAttribute(k){return this.attrs[k]??null;}
  }
  const host=new FixtureNode(),summary=new FixtureNode(),status=new FixtureNode();
  const selects=Object.fromEntries(['metabolic','skin','scalp'].map(f=>[f,new FixtureNode({vcFamily:f})]));
  const buttons=['metabolic','skin','scalp','annual','selected'].map(f=>new FixtureNode({vcFamily:f}));
  buttons.push(...['primary-care','urgent-care','dermatology','mental-health'].map(p=>new FixtureNode({vcFamily:'annual',vcPathway:p})));
  const fakeRoot={querySelector(q){if(q==='[data-vc-selection]')return summary;if(q==='[data-vc-status]')return status;const m=q.match(/^select\[data-vc-family="([^"]+)"\]$/);return m?selects[m[1]]||null:null;},querySelectorAll(q){return q==='[data-vc-checkout]'?buttons:q==='select[data-vc-family]'?Object.values(selects):[];}};
  host.setAttribute('checkout-state',JSON.stringify({enabled:true,targets:plans.VIRTUAL_CARE_TARGET_KEYS}));
  host.setAttribute('checkout-selection',JSON.stringify({family:'annual',tier:'annual',pathway:'urgent-care'}));
  const events=[];host.addEventListener('matrix-checkout',e=>events.push(e.detail));
  const ctx=vm.createContext({Event,CustomEvent,console});
  vm.runInContext('// Page-specific checkout events;'+read('renderer.js').split('// Page-specific checkout events;')[1].split('class MatrixVirtualCarePage')[0],ctx);
  const bound=ctx.mountVirtualCareCheckout(host,fakeRoot,c);
  const click=b=>b.dispatchEvent(new Event('click',{cancelable:true}));
  click(buttons[4]);assert.equal(events.at(-1).pathway,'urgent-care');assert(summary.textContent.includes('Urgent Care selected'));
  const fees={'12':'0','6':'49','3':'74',monthly:'99'};
  for(const family of ['metabolic','skin','scalp'])for(const [tier,fee] of Object.entries(fees)){
    selects[family].value=fee;selects[family].dispatchEvent(new Event('change'));click(buttons.find(b=>b.dataset.vcFamily===family));assert.equal(events.at(-1).family,family);assert.equal(events.at(-1).tier,tier);
  }
  for(const button of buttons.filter(b=>b.dataset.vcPathway)){click(button);assert.equal(events.at(-1).pathway,button.dataset.vcPathway);assert.equal(events.at(-1).family,'annual');}
  bound.selectIntent({family:'annual',tier:'annual',pathway:'urgent-care'});click(buttons[4]);assert.equal(events.at(-1).pathway,'urgent-care');
  selects.skin.value='unexpected';selects.skin.dispatchEvent(new Event('change'));const before=events.length;click(buttons[1]);assert.equal(events.length,before);assert.equal(buttons[1].disabled,true);
  bound.dispose();click(buttons[3]);assert.equal(events.length,before);
});
const receipt={runAt:new Date().toISOString(),status:'PASS',checks,styleBytes:Buffer.byteLength(style),styleSha256:approvedHash,nativePlanCount:13,sourceEnabled:false,checkoutReleased:false,notTested:['Native published Wix checkout','Native login and plan-gated private access','Real customer enrollment','Provider activation','Live shared CMS snapshot readback']};
fs.writeFileSync(path.join(root,'SOURCE_QA_RECEIPT.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify(receipt,null,2));
