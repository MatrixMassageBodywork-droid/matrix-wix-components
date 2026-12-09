"""Build immutable Matrix review output, then expose current review artifacts.
Usage: python build-interactive.py --builder /absolute/path/to/skill/scripts/build_page.py
No network, account, site or checkout writes.
"""
import argparse, hashlib, html, importlib.util, json, pathlib, subprocess
P=pathlib.Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('--builder',default='/home/agent/.codex/plugins/cache/created-by-me-remote/matrix-page-builder/1.1.0/skills/matrix-page-workflow/scripts/build_page.py');args=ap.parse_args()
c=json.loads((P/'content.json').read_text());css=(P/'style.css').read_text();template=(P/'wellness-template.js').read_text();interaction=(P/'wellness-interactions.js').read_text();sizing=(P/'wellness-sizing.js').read_text()
(P/'matrixMyWellnessTemplates.js').write_text(template.replace("if(typeof module!=='undefined'&&module.exports)module.exports=MatrixWellnessTemplates;", "export const render = MatrixWellnessTemplates.render;\nexport const validateContent = MatrixWellnessTemplates.validateContent;\nexport const safeUrl = MatrixWellnessTemplates.safeUrl;"))
node_code="const fs=require('fs');const t=require(process.argv[1]);const c=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));process.stdout.write(t.render(c,process.argv[3]||'hub'));"
def render(key='hub'):
 return subprocess.check_output(['node','-e',node_code,str(P/'wellness-template.js'),str(P/'content.json'),key],text=True)
body=render();(P/'body.html').write_text(body+'\n')
config=dict(serviceName='MATRIX MyWellness',revision=c['revision'],tagName='matrix-mywellness-page',elementId='matrixMyWellnessPage',rootClass='matrix-mywellness',pageUrl='https://www.matrixmassage.net/mywellness',seoTitle=c['copy']['seoTitle'],seoDescription=c['copy']['seoDescription'],seoSource='Current R4 Matrix wellness specification and December 9 owner direction; new route proposed, native identity not yet assigned.',bodyFile='body.html',cssFile='style.css')
(P/'page-config.json').write_text(json.dumps(config,indent=2)+'\n')
spec=importlib.util.spec_from_file_location('matrix_builder',args.builder);mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
i=1
while (P/('build-'+str(i))).exists():i+=1
out=P/('build-'+str(i));receipt=mod.build(P/'page-config.json',out)
renderer='''/* MATRIX MyWellness review. Native enrollment and permission bindings are separate. */
(() => {
'use strict';
const DEFAULT_CONTENT = __CONTENT__;
const STYLE = __CSS__;
__TEMPLATE__
__INTERACTIONS__
__SIZING__
class MatrixMyWellnessPage extends HTMLElement {
 static get observedAttributes() { return ['content','page-key']; }
 connectedCallback() { this.renderPage(); }
 attributeChangedCallback() { if (this.isConnected) this.renderPage(); }
 disconnectedCallback() { this.stop(); }
 stop() { if(this._stopSizing)this._stopSizing();if(this._stopMotion)this._stopMotion();if(this._stopPlans)this._stopPlans();this._stopSizing=this._stopMotion=this._stopPlans=null; }
 renderPage() {
   let config,body,key=this.getAttribute('page-key')||'hub';
   try { config=MatrixWellnessTemplates.validateContent(this.getAttribute('content')||DEFAULT_CONTENT);body=MatrixWellnessTemplates.render(config,key); }
   catch(error) {this.dataset.contentStatus='rejected';this.dispatchEvent(new CustomEvent('matrix-content-error',{detail:{code:'INVALID_PUBLIC_CONTENT'}}));return;}
   const openIds=Array.from(this.querySelectorAll('details[open]')).map(el=>el.id);
   const choices=Array.from(this.querySelectorAll('[data-plan-card]')).map(el=>[el.dataset.planCard,el.querySelector('[data-commitment]')?.value]);
   this.stop();
   const css=STYLE.replace(DEFAULT_CONTENT.assets.font,config.assets.font);
   this.innerHTML='<style>'+css+'</style>'+body;
   this.style.display='block';
   openIds.forEach(id=>{const el=this.querySelector('#'+id);if(el&&el.tagName==='DETAILS')el.open=true;});
   choices.forEach(([id,value])=>{const el=this.querySelector('[data-plan-card="'+id+'"] [data-commitment]');if(el&&Array.from(el.options).some(o=>o.value===value))el.value=value;});
   this._stopMotion=initMatrixWellness(this);
   this._stopPlans=MatrixWellnessTemplates.bindPlans(this,config);
   this._stopSizing=initMatrixWellnessSizing(this,this.querySelector('.matrix-mywellness'));
   this.dataset.contentStatus=this.hasAttribute('content')?'loaded':'snapshot';
   this.dataset.contentRevision=config.revision;
   this.dispatchEvent(new CustomEvent('matrix-ready',{detail:{version:config.revision,pageKey:key}}));
 }
}
if(!customElements.get('matrix-mywellness-page'))customElements.define('matrix-mywellness-page',MatrixMyWellnessPage);
})();
'''.replace('__CONTENT__',json.dumps(c,ensure_ascii=False)).replace('__CSS__',json.dumps(css)).replace('__TEMPLATE__',template).replace('__INTERACTIONS__',interaction).replace('__SIZING__',sizing)
(P/'renderer.js').write_text(renderer);(out/'renderer.js').write_text(renderer)
faq={'@context':'https://schema.org','@type':'FAQPage','mainEntity':[{'@type':'Question','name':f['question'],'acceptedAnswer':{'@type':'Answer','text':f['answer']}} for f in c['faqs'] if f['visible']]}
for d in [P,out]:(d/'faq-schema.json').write_text(json.dumps(faq,ensure_ascii=False,indent=2)+'\n')
proofcss='''html,body{margin:0;background:#f8f4ec}body{font-family:Arial,Helvetica,sans-serif}.proof-status{background:#192d2c;color:#fff;font-size:11px;text-align:center;padding:9px 16px;letter-spacing:.3px}.proof-header{padding:11px 26px;display:flex;justify-content:space-between;gap:15px;align-items:center;background:#fff;border-bottom:1px solid #cfd9d3}.proof-header img{width:120px;height:50px;object-fit:contain}.proof-header label{font-size:11px;color:#192d2c}.proof-header select{font-size:11px;margin-left:8px;max-width:210px;padding:9px;background:#f8f4ec;border:1px solid #cfd9d3}.proof-footer{font-size:11px;background:#101a19;color:#fff;text-align:center;padding:26px}.proof-header a{color:#192d2c;font-size:12px;text-decoration:none}@media(max-width:600px){.proof-header{padding:8px 14px;align-items:center}.proof-header label span{display:none}.proof-header img{width:90px;height:40px}.proof-header select{max-width:175px}}'''
proofhead='<div class="proof-status">'+html.escape(c['copy']['previewLabel'])+'</div><header class="proof-header"><a href="#" data-preview-home><img src="'+html.escape(c['assets']['logo'])+'" alt="'+html.escape(c['copy']['logoAlt'])+'"></a><label><span>'+html.escape(c['copy']['previewServiceLabel'])+'</span><select id="proof-page"><option value="hub">'+html.escape(c['copy']['previewHomeLabel'])+'</option>'+''.join('<option value="'+s['id']+'">'+html.escape(s['title'])+'</option>' for s in c['services'])+'</select></label></header>'
proofscript='''const proofSelect=document.getElementById('proof-page');const proofElement=document.querySelector('matrix-mywellness-page');proofSelect.addEventListener('change',()=>{proofElement.setAttribute('page-key',proofSelect.value);window.scrollTo({top:0,behavior:'instant'});});document.querySelector('[data-preview-home]').addEventListener('click',event=>{event.preventDefault();proofSelect.value='hub';proofElement.setAttribute('page-key','hub');window.scrollTo({top:0,behavior:'instant'});});document.addEventListener('click',event=>{const a=event.target.closest('a[href]');if(!a)return;const u=new URL(a.href,location.href);if(u.hostname==='www.matrixmassage.net'&&u.pathname==='/mywellness'){event.preventDefault();proofSelect.value='hub';proofElement.setAttribute('page-key','hub');if(u.hash){history.replaceState(null,'',u.hash);window.dispatchEvent(new HashChangeEvent('hashchange'));}else window.scrollTo({top:0,behavior:'instant'});}});'''
preview='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>MATRIX MyWellness — Design Preview</title><style>'+proofcss+css+'</style></head><body>'+proofhead+'<main><matrix-mywellness-page>'+body+'</matrix-mywellness-page></main><footer class="proof-footer">'+html.escape(c['copy']['previewFooter'])+'</footer><script>'+renderer.replace('</script','<\\/script')+'</script><script>'+proofscript+'</script></body></html>'
(P/'preview.html').write_text(preview);(out/'preview.html').write_text(preview)
(P/'WIX_SEO_SNIPPET_CANDIDATE.js').write_text((out/'WIX_SEO_SNIPPET_CANDIDATE.js').read_text())
# Each page's exact visible-body SEO is reproducible from the shared content record.
service_dir=P/'service-bodies';service_dir.mkdir(exist_ok=True)
for s in c['services']:(service_dir/(s['id']+'.html')).write_text(render(s['id'])+'\n')
manifest=json.loads((out/'build-manifest.json').read_text());manifest.update(status='BUILT / STATIC CHECKED / NOT INSTALLED / NOT PUBLISHED / VISUAL QA PENDING',faqCount=len(faq['mainEntity']),nonFaqDisclosureCount=len(c['services']),servicePageCount=len(c['services']),rendererBytes=len(renderer.encode()),dynamicContentAttribute='content',pageKeyAttribute='page-key',checkoutEnabled=c['checkoutEnabled'])
manifest['files']={name:hashlib.sha256((P/name).read_bytes()).hexdigest() for name in ['body.html','style.css','renderer.js','preview.html','content.json','wellness-template.js','wellness-interactions.js','wellness-sizing.js','faq-schema.json','WIX_SEO_SNIPPET_CANDIDATE.js']}
for d in [P,out]:(d/'build-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(json.dumps({'output':str(out),'rendererBytes':len(renderer.encode()),'previewBytes':len(preview.encode()),'services':len(c['services']),'faqCount':len(faq['mainEntity']),'status':manifest['status']}))
