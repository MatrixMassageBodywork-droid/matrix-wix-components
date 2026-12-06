const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const original=fs.readFileSync(path.join(__dirname,'../review-2/renderer.js'),'utf8');
const before='  else scope.MatrixLastMinuteRuntime=api;';
const after='  scope.MatrixLastMinuteRuntime=api;';
assert.equal(original.split(before).length-1,1,'Patch must match exactly once.');
const prior=fs.readFileSync(path.join(__dirname,'../review-3/renderer.js'),'utf8');
const candidate=fs.readFileSync(path.join(__dirname,'../review-4/renderer.js'),'utf8');
function execute(source,withModule){
  let registration;
  const context={HTMLElement:class{},customElements:{get:()=>undefined,define:(tag,C)=>{registration={tag,C};}},CustomEvent:class {constructor(type,options){this.type=type;this.detail=options.detail;}}};
  if(withModule)context.module={exports:{}};
  context.globalThis=context;
  vm.runInNewContext(source,context);
  return {context,registration};
}
test('reproduces original CommonJS-wrapper runtime visibility failure while tag still registers',()=>{
  const {context,registration}=execute(original,true);
  assert.equal(registration.tag,'matrix-last-minute-page');
  assert.equal(typeof context.MatrixLastMinuteRuntime,'undefined');
  assert.equal(typeof context.module.exports.mount,'function');
  const host=new registration.C();host.style={};
  assert.throws(()=>host.connectedCallback(),/MatrixLastMinuteRuntime is not defined/);
  assert.ok(host.innerHTML.includes('Last-Minute Appointments'),'Static body is inserted before the runtime error.');
});
for(const withModule of [false,true])test('one-line candidate mounts under '+(withModule?'CommonJS wrapper':'plain browser script'),()=>{
  const {context,registration}=execute(candidate,withModule);
  assert.equal(registration.tag,'matrix-last-minute-page');
  assert.equal(typeof context.MatrixLastMinuteRuntime.mount,'function');
  let mounted=0,accepted=0,disposed=0;
  context.MatrixLastMinuteRuntime.mount=()=>{mounted++;return {accept:()=>accepted++,dispose:()=>disposed++};};
  const host=new registration.C();host.style={};host.getAttribute=()=>null;host.dispatchEvent=()=>{};
  host.connectedCallback();host.connectedCallback();
  assert.equal(mounted,1);assert.equal(accepted,1);assert.ok(host.innerHTML.includes('Last-Minute Appointments'));
  host.disconnectedCallback();assert.equal(disposed,1);
});
test('review4 runtime changes only decorative arrow markup; visible copy/SEO/FAQ are preserved',()=>{
  const runtimeBody=source=>source.slice(source.indexOf('/* MATRIX last-minute availability UI.'),source.indexOf('\n(() => {\n  const body='));
  const oldArrow="          link.append(make('span','mlm-time',localTime(slot.startAt)),make('span','mlm-time-action','Text to request ↗'));";
  const newArrow="          const action=make('span','mlm-time-action','Text to request');\n          const arrow=make('span','mlm-arrow');arrow.setAttribute('aria-hidden','true');action.append(arrow);\n          link.append(make('span','mlm-time',localTime(slot.startAt)),action);";
  assert.equal(runtimeBody(candidate).replace(newArrow,oldArrow),runtimeBody(prior));
  for(const name of ['body.html','WIX_SEO_SNIPPET_CANDIDATE.js','faq-schema.json']){
    assert.deepEqual(fs.readFileSync(path.join(__dirname,'../review-4',name)),fs.readFileSync(path.join(__dirname,'../review-3',name)),name+' must stay byte-identical');
  }
});
