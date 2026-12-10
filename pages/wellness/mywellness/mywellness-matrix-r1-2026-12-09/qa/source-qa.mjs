import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import assert from 'node:assert/strict';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),out=root;
const vc=process.env.MATRIX_VIRTUAL_CARE_SOURCE||[path.resolve(root,'../../virtual-care/r4-2026-12-09'),path.resolve(root,'../../virtual_care_candidate/candidate')].find(p=>fs.existsSync(path.join(p,'renderer.js')));
const nav=process.env.MATRIX_HUB_NAVIGATION_SOURCE||path.join(root,'qa/basis');
const read=p=>fs.readFileSync(p,'utf8'),url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const plansUrl=url(read(path.join(vc,'wix/public/matrixVirtualCarePlans.js'))),plans=await import(plansUrl);
const selection=await import(url(read(path.join(vc,'wix/public/matrixVirtualCareSelection.js')).replace("'public/matrixVirtualCarePlans'",JSON.stringify(plansUrl))));
const templates=await import(url(read(path.join(out,'wix/public/matrixMyWellnessTemplates.js'))));
const config=JSON.parse(read(path.join(out,'content.json'))),source=read(path.join(out,'wix/page/WIX_PAGE_CODE.js')),renderer=read(path.join(out,'renderer.js'));
const before=read(path.join(nav,'renderer.js')),constant=(s,k)=>s.match(new RegExp('^const '+k+'=(.*);$','m'))[1],originalConfig=JSON.parse(constant(before,'DEFAULT_CONTENT'));
const checks=[];function check(name,fn){fn();checks.push(name);}
check('Approved CSS/template structure and displayed headline/setup amounts are preserved',()=>{
 assert.equal(constant(renderer,'ORIGINAL_STYLE'),constant(before,'ORIGINAL_STYLE'));
 const structure=(v,key)=>Array.isArray(v)?v.map(x=>key==='children'&&typeof x==='string'?'':structure(x)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,k==='sourceText'?'':k==='sourceValues'?Object.fromEntries(Object.keys(x).map(name=>[name,null])):structure(x,k)])):v;
 assert.deepEqual(structure(JSON.parse(constant(renderer,'PUBLIC_TEMPLATE'))),structure(JSON.parse(constant(before,'PUBLIC_TEMPLATE'))));
 for(const [family,price] of Object.entries({metabolic:99,skin:149,scalp:179,annual:99})){
  assert.equal(config.fields['memberships.'+family+'.price'],price);
  assert.equal(config.fields['memberships.'+family+'.contactHref'],originalConfig.fields['memberships.'+family+'.contactHref']);
 }
 for(const [tier,fee] of Object.entries({'12':0,'6':49,'3':74,monthly:99}))assert.equal(config.fields['commitments.'+tier+'.fee'],fee);
 assert.equal(config.checkoutEnabled,false);assert(source.includes('const HUB_CHECKOUT_RELEASE=false;'));
});
const html=templates.render(config,'hub');
check('Visible/SEO labels distinguish three First month totals from the Annual total; SMS is never checkout',()=>{
 assert.equal((html.match(/First month total/g)||[]).length,3);assert.equal((html.match(/Annual total/g)||[]).length,1);
 const ctas=html.match(/<a[^>]*>Get Started<\/a>/g)||[];assert.equal(ctas.length,5);assert(ctas.every(x=>x.includes('role="button"')&&!/href=/.test(x)));
 assert(html.includes('sms:+12629399325'));assert(!/leg\s*up\s*rx|health\.matrixmassage\.net|122\.42|152\.42|26\.58/.test(html));
 assert.equal((html.match(/href="https:\/\/www\.matrixmassage\.net\/virtual-care"/g)||[]).length,13);
});
check('Actual hub bindings retain all selected tiers, keyboard activation, selected closing offer and cleanup',()=>{
 class N extends EventTarget{constructor(){super();this.attrs={};this.dataset={};this.value='0';this.textContent='';}setAttribute(k,v){this.attrs[k]=String(v);if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]=String(v);}getAttribute(k){return this.attrs[k]??null;}removeAttribute(k){delete this.attrs[k];}click(){this.dispatchEvent(new Event('click',{cancelable:true}));}}
 const host=new N(),summary=new N(),status=new N(),closingButton=new N();
 const selects=Object.fromEntries(['metabolic','skin','scalp'].map(f=>[f,new N()])),buttons=Object.fromEntries(['metabolic','skin','scalp','annual'].map(f=>[f,new N()]));
 const ids={metabolic:'mw-plan-metabolic',skin:'mw-plan-skin-plan',scalp:'mw-plan-scalp',annual:'mw-plan-annual'};
 const cards=Object.fromEntries(Object.entries(ids).map(([f,id])=>[id,{querySelector:q=>q==='select[data-monthly]'?selects[f]||null:q==='a.mw-button'?buttons[f]:null}]));
 const closing={querySelector:q=>q==='a.mw-button'?closingButton:q==='.mw-opening'?summary:q==='.mw-disclosure'?status:null};
 const tree={querySelector:q=>{const id=q.match(/^\[id="([^"]+)"\]$/),s=q.match(/^select\[data-vc-family="([^"]+)"\]$/);return id?cards[id[1]]:s?selects[s[1]]||null:q==='.mw-enrollment'?closing:q==='[data-vc-selection]'?summary:q==='[data-vc-status]'?status:null;},querySelectorAll:q=>q==='[data-vc-checkout]'?[...Object.values(buttons),closingButton]:q==='select[data-vc-family]'?Object.values(selects):[]};
 const ctx=vm.createContext({Event,CustomEvent});vm.runInContext(read(path.join(out,'checkout-behavior.js')),ctx);
 host.setAttribute('checkout-state',JSON.stringify({enabled:true,targets:plans.VIRTUAL_CARE_TARGET_KEYS}));
 const events=[];host.addEventListener('matrix-checkout',e=>events.push(e.detail));
 const bound=ctx.mountMatrixHubCheckout(host,tree,config);
 assert(summary.textContent.includes('Annual Wellness Portal Pass — $99/year'));assert(summary.textContent.startsWith(config.fields['copy.closeBody']));
 const fees={'12':'0','6':'49','3':'74',monthly:'99'};
 for(const family of ['metabolic','skin','scalp'])for(const [tier,fee] of Object.entries(fees)){
  selects[family].value=fee;selects[family].dispatchEvent(new Event('change'));buttons[family].click();assert.equal(events.at(-1).family,family);assert.equal(events.at(-1).tier,tier);
 }
 buttons.annual.click();assert.equal(events.at(-1).tier,'annual');assert(summary.textContent.includes('Annual Wellness Portal Pass'));
 function key(type,k,repeat=false){const e=new Event(type,{cancelable:true});Object.defineProperties(e,{key:{value:k},repeat:{value:repeat}});return e;}
 let n=events.length;buttons.skin.dispatchEvent(key('keydown','Enter'));assert.equal(events.length,n+1);assert.equal(events.at(-1).family,'skin');
 assert(summary.textContent.includes('Skin, Cellular'));closingButton.click();assert.equal(events.at(-1).family,'skin');assert.equal(events.at(-1).tier,'monthly');
 n=events.length;buttons.annual.dispatchEvent(key('keydown',' '));assert.equal(events.length,n);buttons.annual.dispatchEvent(key('keyup',' '));assert.equal(events.length,n+1);
 selects.skin.value='bad';selects.skin.dispatchEvent(new Event('change'));n=events.length;buttons.skin.click();assert.equal(events.length,n);
 bound.dispose();buttons.annual.click();assert.equal(events.length,n);
});
async function make({hub=false,common=false,preview=false}={}){
 const events={},calls=[],writes=[];let ready;
 const element={on:(n,f)=>{assert(!events[n]);events[n]=f;},setAttribute:()=>{}};
 const $w=()=>element;$w.onReady=f=>ready=f;const release={enabled:common,verifiedMappingRevision:'qa'};
 const ctx=vm.createContext({$w,setTimeout:()=>1,clearTimeout:()=>{},loadMyWellnessConfig:async()=>config,render:templates.render,validateContent:templates.validateContent,renderFaqSchema:templates.renderFaqSchema,myWellnessFallback:config,virtualCareCheckoutState:opts=>plans.virtualCareCheckoutState({...opts,release}),resolveVirtualCarePlan:(intent,opts)=>plans.resolveVirtualCarePlan(intent,{...opts,release}),validateVirtualCareIntent:plans.validateVirtualCareIntent,...selection,customPurchaseFlow:{navigateToCheckout:async opts=>calls.push(opts)},session:{getItem:()=>null,setItem:(k,v)=>writes.push({k,v})},wixWindowFrontend:{rendering:{env:'browser'},viewMode:preview?'Preview':'Site'},wixLocationFrontend:{to:()=>{}},wixSeoFrontend:{metaTags:[],structuredData:[],setTitle:async()=>{},setMetaTags:async()=>{},setStructuredData:async()=>{}}});
 vm.runInContext(source.replace(/^import .*;\n/gm,'').replace('const HUB_CHECKOUT_RELEASE=false;','const HUB_CHECKOUT_RELEASE='+hub+';'),ctx);await ready();return {events,calls,writes};
}
for(const key of plans.VIRTUAL_CARE_TARGET_KEYS){
 const [family,tier]=key.split('.'),view=await make({hub:true,common:true});const event={detail:{family,tier,pathway:''}};
 await view.events['matrix-checkout'](event);await view.events['matrix-checkout'](event);assert.equal(view.calls.length,1);const call=view.calls[0];assert.equal(call.planId,plans.VIRTUAL_CARE_PLAN_IDS[family][tier]);
 assert.equal(call.thankYouPage.navigation.url,'/my-wellness');assert.equal(call.thankYouPage.navigation.type,'url');assert.equal(call.thankYouPage.content.cta,'Go to Step 2: Activate Your Care');
 assert.equal(call.thankYouPage.content.message.includes('optional Care activation'),family==='metabolic');assert(!/waiv|care is active/i.test(JSON.stringify(call.thankYouPage)));
 assert.equal(view.writes.length,1);assert.equal(view.writes[0].k,'matrix.virtualCareSelection.v1');assert.equal(selection.decodeVirtualCareSelection(view.writes[0].v).tier,tier);
}
checks.push('All 13 controller targets use the exact shared native ID, single session hint, native confirmation and duplicate guard');
for(const opts of [{hub:false,common:true},{hub:true,common:false},{hub:true,common:true,preview:true}]){const view=await make(opts);await view.events['matrix-checkout']({detail:{family:'annual',tier:'annual'}});assert.equal(view.calls.length,0);}
checks.push('Independent hub/common gates and Preview all remain closed');
check('Public first-month totals reconcile to actual native charge plus separate Care without changing public prices',()=>{
 const expected=JSON.parse(read(path.join(out,'CHARGE_EXPECTATIONS_INTERNAL.json')));
 assert.equal(expected.monthlyVariants.length,12);
 for(const r of expected.monthlyVariants){assert.equal(Math.round(r.nativeWixFirstCharge*100)+Math.round(r.separateCareMonthlyAmount*100),Math.round(r.publicFirstMonthTotal*100));}
 const skin6=expected.monthlyVariants.find(r=>r.family==='skin'&&r.tier==='6');assert.equal(skin6.publicFirstMonthTotal,198);assert.equal(skin6.nativeWixFirstCharge,171.42);
});
const receipt={status:'PASS',runAt:new Date().toISOString(),checks,rendererSha256:crypto.createHash('sha256').update(renderer).digest('hex'),controllerSha256:crypto.createHash('sha256').update(source).digest('hex'),originalStyleUnchanged:true,templateStructureUnchanged:true,hubRelease:false,commonRelease:false,liveStateChanged:false,nativeWixTested:false};
fs.writeFileSync(path.join(out,'SOURCE_QA_RECEIPT.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt,null,2));
