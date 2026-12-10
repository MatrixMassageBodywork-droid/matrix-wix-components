import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import assert from 'node:assert/strict';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const vc=process.env.MATRIX_VIRTUAL_CARE_SOURCE||[path.resolve(root,'../r4-2026-12-09'),path.resolve(root,'../virtual_care_candidate/candidate')].find(p=>fs.existsSync(path.join(p,'renderer.js')));
const read=p=>fs.readFileSync(p,'utf8'),url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const plansUrl=url(read(path.join(vc,'wix/public/matrixVirtualCarePlans.js'))),plans=await import(plansUrl);
const selection=await import(url(read(path.join(vc,'wix/public/matrixVirtualCareSelection.js')).replace("'public/matrixVirtualCarePlans'",JSON.stringify(plansUrl))));
const templates=await import(url(read(path.join(vc,'wix/public/matrixVirtualCareTemplates.js')))),config=JSON.parse(read(path.join(vc,'content.json')));
class E{constructor(type,opts={}){this.type=type;this.detail=opts.detail;this.defaultPrevented=false;}preventDefault(){this.defaultPrevented=true;}stopPropagation(){}stopImmediatePropagation(){}}
class Node{constructor(){this.listeners={};this.attrs={};this.dataset={};this.value='0';this.id='';this.options=[0,49,74,99].map(value=>({value:String(value)}));this.textContent='';this.style={setProperty(){}};this.classList={contains:()=>false,toggle(){},add(){}};}addEventListener(type,fn){(this.listeners[type]||=[]).push(fn);}removeEventListener(type,fn){this.listeners[type]=(this.listeners[type]||[]).filter(x=>x!==fn);}dispatchEvent(e){for(const fn of [...(this.listeners[e.type]||[])])fn(e);return !e.defaultPrevented;}setAttribute(k,v){const old=this.attrs[k]??null;this.attrs[k]=String(v);if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]=String(v);if(this.constructor.observedAttributes?.includes(k))this.attributeChangedCallback(k,old,String(v));}getAttribute(k){return this.attrs[k]??null;}}
async function run(controllerPath,echo){
 const registry={},writes={},metrics={readyEvents:0,renders:0,bridgeEcho:echo},reduced=new Node();reduced.matches=true;
 const win=new Node();win.matchMedia=()=>reduced;win.location={hash:''};win.setInterval=()=>1;win.clearInterval=()=>{};win.requestAnimationFrame=()=>1;win.cancelAnimationFrame=()=>{};
 const document={defaultView:win,hidden:false};
 const selects=Object.fromEntries(['metabolic','skin','scalp'].map(f=>{const n=new Node();n.id='fixture-'+f;n.dataset={vcFamily:f,monthly:String({metabolic:99,skin:149,scalp:179}[f])};n.closest=()=>({querySelector:()=>new Node()});return[f,n];}));
 const buttons=['metabolic','skin','scalp','annual','selected'].map(f=>{const n=new Node();n.dataset={vcFamily:f};return n;});for(const p of ['primary-care','urgent-care','dermatology','mental-health']){const n=new Node();n.dataset={vcFamily:'annual',vcPathway:p};buttons.push(n);}
 const summary=new Node(),status=new Node();
 const tree={ownerDocument:document,querySelector:q=>{const m=q.match(/^select\[data-vc-family="([^"]+)"\]$/);return m?selects[m[1]]||null:q==='[data-vc-selection]'?summary:q==='[data-vc-status]'?status:null;},querySelectorAll:q=>q==='[data-vc-checkout]'?buttons:q==='select[data-vc-family]'||q==='select[data-monthly]'?Object.values(selects):[]};
 class Host extends Node{constructor(){super();this.isConnected=true;this.mounted=false;}set innerHTML(value){this.html=value;this.mounted=true;metrics.renders++;}get innerHTML(){return this.html||'';}querySelector(q){if(q==='.matrix-mywellness')return tree;if(q==='[data-vc-status]')return status;const m=q.match(/^\[id="([^"]+)"\]$/);return m?Object.values(selects).find(x=>x.id===m[1])||null:null;}querySelectorAll(q){if(!this.mounted)return [];return q==='select[data-monthly]'?Object.values(selects):[];}dispatchEvent(e){if(e.type==='matrix-ready')metrics.readyEvents++;return super.dispatchEvent(e);}}
 const rendererContext=vm.createContext({URL,HTMLElement:Host,CustomEvent:E,Event:E,customElements:{get:k=>registry[k],define:(k,c)=>registry[k]=c},console});
 vm.runInContext(read(path.join(vc,'renderer.js')),rendererContext);
 const host=new registry['matrix-virtual-care-page']();host.connectedCallback();let ready;
 const element={on:(n,f)=>host.addEventListener(n,f),setAttribute:(k,v)=>{writes[k]=(writes[k]||0)+1;if(writes[k]>40)throw Error('BRIDGE_WRITE_LOOP');host.setAttribute(k,v);if(echo&&k==='checkout-state')host.dispatchEvent(new E('matrix-ready',{detail:{pageKey:'virtual-care',version:config.revision}}));}};
 const $w=()=>element;$w.onReady=fn=>ready=fn;
 const ctx=vm.createContext({$w,setTimeout:()=>1,clearTimeout:()=>{},loadVirtualCareConfig:async()=>config,render:templates.render,validateContent:templates.validateContent,renderFaqSchema:templates.renderFaqSchema,virtualCareFallback:config,...plans,...selection,customPurchaseFlow:{navigateToCheckout:async()=>{}},session:{getItem:()=>null,setItem:()=>{}},wixWindowFrontend:{rendering:{env:'browser'},viewMode:'Preview'},wixSeoFrontend:{metaTags:[],structuredData:[],setTitle:async()=>{},setMetaTags:async()=>{},setStructuredData:async()=>{}}});
 vm.runInContext(read(controllerPath).replace(/^import .*;\n/gm,''),ctx);
 let error=null;try{await ready();}catch(e){error=e.message;}
 return {...metrics,writes,error,contentStatus:host.dataset.contentStatus};
}
const original=process.env.MATRIX_CHECKOUT_BASIS||[path.resolve(root,'../checkout-followup-r1-2026-12-09/wix/page/WIX_PAGE_CODE.js'),path.resolve(root,'../virtual_care_checkout_followup/wix/page/WIX_PAGE_CODE.js')].find(p=>fs.existsSync(p)),patched=path.join(root,'wix/page/WIX_PAGE_CODE.js');
const normalBefore=await run(original,false),echoBefore=await run(original,true),normalAfter=await run(patched,false),echoAfter=await run(patched,true);
assert.equal(normalBefore.error,null);assert.equal(normalBefore.renders,2);
assert.equal(echoBefore.error,'BRIDGE_WRITE_LOOP');
assert.equal(normalAfter.error,null);assert.equal(echoAfter.error,null);assert.equal(echoAfter.writes['checkout-state'],1);assert.equal(echoAfter.renders,2);assert.equal(echoAfter.contentStatus,'loaded');
const receipt={status:'PASS',runAt:new Date().toISOString(),test:'Actual pinned custom-element class and approved page controller joined through a controlled $w bridge',normalBefore,echoBefore,normalAfter,echoAfter,conclusion:'The renderer has no direct ready/attribute render loop. The original controller has an unbounded write/ready-echo cycle if the native bridge echoes ready on an attribute write; caching before the write makes that boundary idempotent.',nativePreviewRootCauseConfirmed:false,nativeOrBrowserStateChanged:false};
fs.writeFileSync(path.join(root,'INTEGRATION_QA_RECEIPT.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt,null,2));
