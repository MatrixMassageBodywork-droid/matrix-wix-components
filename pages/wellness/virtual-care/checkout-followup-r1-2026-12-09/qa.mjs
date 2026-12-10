import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import assert from 'node:assert/strict';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url)),base=path.resolve(root,'../virtual_care_candidate/candidate');
const read=p=>fs.readFileSync(p,'utf8'),url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const plansUrl=url(read(path.join(base,'wix/public/matrixVirtualCarePlans.js'))),plans=await import(plansUrl);
const selection=await import(url(read(path.join(base,'wix/public/matrixVirtualCareSelection.js')).replace("'public/matrixVirtualCarePlans'",JSON.stringify(plansUrl))));
const templates=await import(url(read(path.join(base,'wix/public/matrixVirtualCareTemplates.js'))));
const config=JSON.parse(read(path.join(base,'content.json'))),source=read(path.join(root,'wix/page/WIX_PAGE_CODE.js'));
const original=read(path.join(base,'wix/page/WIX_PAGE_CODE.js')),patch=JSON.parse(read(path.join(root,'PATCH_MANIFEST.json'))).changes[0];
assert.equal(source.replace(patch.new,patch.old),original);
async function make({preview=false,released=true}={}){
 const events={},calls=[],writes=[];let ready;
 const element={on:(name,fn)=>events[name]=fn,setAttribute:()=>{}};
 const $w=()=>element;$w.onReady=fn=>ready=fn;
 const options={preview,release:{enabled:released,verifiedMappingRevision:'qa'}};
 const ctx=vm.createContext({$w,setTimeout:()=>1,clearTimeout:()=>{},loadVirtualCareConfig:async()=>config,render:templates.render,validateContent:templates.validateContent,renderFaqSchema:templates.renderFaqSchema,virtualCareFallback:config,virtualCareCheckoutState:()=>plans.virtualCareCheckoutState(options),resolveVirtualCarePlan:intent=>plans.resolveVirtualCarePlan(intent,options),validateVirtualCareIntent:plans.validateVirtualCareIntent,...selection,customPurchaseFlow:{navigateToCheckout:async opts=>{calls.push(opts);}},session:{getItem:()=>null,setItem:(k,v)=>writes.push({k,v})},wixWindowFrontend:{rendering:{env:'browser'},viewMode:preview?'Preview':'Site'},wixSeoFrontend:{metaTags:[],structuredData:[],setTitle:async()=>{},setMetaTags:async()=>{},setStructuredData:async()=>{}}});
 vm.runInContext(source.replace(/^import .*;\n/gm,''),ctx);await ready();return {events,calls,writes};
}
const checked=[];
for(const family of ['metabolic','skin','scalp','annual']){
 const view=await make();const intent={family,tier:family==='annual'?'annual':'6',pathway:family==='annual'?'urgent-care':''};
 await view.events['matrix-checkout']({detail:intent});await view.events['matrix-checkout']({detail:intent});
 assert.equal(view.calls.length,1);const call=view.calls[0];assert.equal(call.planId,plans.VIRTUAL_CARE_PLAN_IDS[family][intent.tier]);
 assert.deepEqual(Object.keys(call).sort(),['planId','thankYouPage']);
 assert.equal(call.thankYouPage.content.title,'Welcome to Matrix. Step 1 is complete.');assert.equal(call.thankYouPage.content.cta,'Go to Step 2: Activate Your Care');
 assert.equal(call.thankYouPage.navigation.url,'/my-wellness');assert.equal(call.thankYouPage.navigation.type,'url');
 assert.equal(call.thankYouPage.content.message,family==='metabolic'?'Your Matrix membership is confirmed. Open My Wellness to access your local benefits and explore optional Care activation.':'Your Matrix enrollment is confirmed. Your next step is ready in My Wellness—open your private portal to activate your care and access your member benefits.');
 assert(!/waiv|care is active|leg\s*up\s*rx|26\.58|coupon/i.test(JSON.stringify(call.thankYouPage)));
 assert.equal(view.writes.length,1);assert.equal(view.writes[0].k,'matrix.virtualCareSelection.v1');assert.equal(selection.decodeVirtualCareSelection(view.writes[0].v).family,family);
 checked.push(family);
}
for(const options of [{preview:true},{released:false}]){const view=await make(options);await view.events['matrix-checkout']({detail:{family:'annual',tier:'annual'}});assert.equal(view.calls.length,0);}
const receipt={status:'PASS',runAt:new Date().toISOString(),controllerSha256:crypto.createHash('sha256').update(source).digest('hex'),checks:['Only the supported thankYouPage option changes in the existing native call','All four family branches use the correct title/message/CTA/private route','One existing session key and one existing duplicate lock are retained','Annual does not make an unverified promo claim','Metabolic describes optional Care','Preview and unreleased states never call checkout'],families:checked,liveWixTested:false,originalFrozenPackageChanged:false};
fs.writeFileSync(path.join(root,'SOURCE_QA_RECEIPT.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt,null,2));
