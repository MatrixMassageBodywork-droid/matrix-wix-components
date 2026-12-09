"""Build the release-4-preserving public Sheet adapter. Local files only."""
import hashlib, html, json, pathlib, subprocess
P=pathlib.Path(__file__).resolve().parent
content=json.loads((P/'integration/compiled-content.json').read_text())
template=json.loads((P/'release4-template.json').read_text())
css=(P/'style.css').read_text()
core=(P/'template-core.js').read_text().replace("if(typeof module!=='undefined'&&module.exports)module.exports=createMatrixWellnessTemplates;",'')
interaction=(P/'interactions.js').read_text()
# Published release-4 uses natural height with its scoped min-height override.
(P/'content.json').write_text(json.dumps(content,ensure_ascii=False,indent=2)+'\n')
constants='const DEFAULT_CONTENT='+json.dumps(content,ensure_ascii=False)+';\nconst PUBLIC_TEMPLATE='+json.dumps(template,ensure_ascii=False)+';\nconst ORIGINAL_STYLE='+json.dumps(css,ensure_ascii=False)+';\n'
instance=constants+core+'\nconst MatrixWellnessTemplates=createMatrixWellnessTemplates(PUBLIC_TEMPLATE,DEFAULT_CONTENT,ORIGINAL_STYLE);\n'
(P/'wellness-template.js').write_text(instance+'module.exports=MatrixWellnessTemplates;\n')
(P/'matrixMyWellnessTemplates.js').write_text(instance+'export const render=MatrixWellnessTemplates.render;\nexport const validateContent=MatrixWellnessTemplates.validateContent;\nexport const renderFaqSchema=MatrixWellnessTemplates.renderFaqSchema;\nexport const styleFor=MatrixWellnessTemplates.styleFor;\nexport const safeUrl=MatrixWellnessTemplates.safeUrl;\n')
node="const fs=require('fs'),p=process.argv[1],t=require(p+'/wellness-template.js'),c=JSON.parse(fs.readFileSync(p+'/content.json','utf8'));process.stdout.write(JSON.stringify({body:t.render(c),faq:t.renderFaqSchema(c),css:t.styleFor(c),services:Object.fromEntries(t.serviceIds.map(id=>[id,t.render(c,id)]))}));"
rendered=json.loads(subprocess.check_output(['node','-e',node,str(P)],text=True))
(P/'body.html').write_text(rendered['body'])
(P/'faq-schema.json').write_text(json.dumps(rendered['faq'],ensure_ascii=False,indent=2)+'\n')
services=P/'service-bodies';services.mkdir(exist_ok=True)
for name,body in rendered['services'].items():(services/(name+'.html')).write_text(body)
assert rendered['css']==css,'Default CSS must match release-4 exactly'
runtime=r'''
class MatrixMyWellnessPage extends HTMLElement {
  static get observedAttributes(){return ['content','page-key'];}
  connectedCallback(){this.renderPage();}
  attributeChangedCallback(name,before,after){if(before!==after&&this.isConnected)this.renderPage();}
  disconnectedCallback(){this.stop();this._renderKey=null;}
  stop(){if(this._dispose)this._dispose();this._dispose=null;}
  renderPage(){
    const content=this.getAttribute('content'),pageKey=this.getAttribute('page-key')||'hub',renderKey=pageKey+'|'+(content||'snapshot');
    if(renderKey===this._renderKey)return;
    let config,body,style;
    try{config=MatrixWellnessTemplates.validateContent(content||DEFAULT_CONTENT);body=MatrixWellnessTemplates.render(config,pageKey);style=MatrixWellnessTemplates.styleFor(config,pageKey);}
    catch(error){this.dataset.contentStatus='rejected';this.dispatchEvent(new CustomEvent('matrix-content-error',{detail:{code:'INVALID_PUBLIC_CONTENT'}}));return;}
    const openKeys=Array.from(this.querySelectorAll('details[open][data-content-key]')).map(el=>el.dataset.contentKey);
    const choices=Array.from(this.querySelectorAll('select[data-monthly]')).map(el=>[el.id,el.value]);
    const oldHero=this.querySelector('.mw-hero');
    const motion={hero:oldHero?oldHero.classList.contains('is-paused'):undefined,rails:Object.fromEntries(Array.from(this.querySelectorAll('.mw-care,.mw-advanced')).map(el=>[el.id,el.querySelector('[data-toggle]')?.getAttribute('aria-pressed')==='true']))};
    this.stop();this.innerHTML='<style>'+style+'</style>'+body;this.style.display='block';this.style.height='auto';
    for(const detail of this.querySelectorAll('details[data-content-key]'))if(openKeys.includes(detail.dataset.contentKey))detail.open=true;
    choices.forEach(([id,value])=>{const el=this.querySelector('[id="'+id+'"]');if(el&&Array.from(el.options).some(option=>option.value===value))el.value=value;});
    const root=this.querySelector('.matrix-mywellness');this._dispose=mountMyWellness(root,config,motion);
    this._renderKey=renderKey;this.dataset.contentStatus=content?'loaded':'snapshot';this.dataset.contentRevision=config.revision;
    this.dispatchEvent(new CustomEvent('matrix-ready',{detail:{version:config.revision,pageKey}}));
  }
}
if(!customElements.get('matrix-mywellness-page'))customElements.define('matrix-mywellness-page',MatrixMyWellnessPage);
'''
renderer='/* Inactive Sheet adapter candidate. Preserves release-4 design and SMS-only enrollment. */\n(()=>{\n'+instance+interaction+'\n'+runtime+'\n})();\n'
(P/'renderer.js').write_text(renderer)
options='<option value="hub">MyWellness home</option>'+''.join('<option value="'+id+'">'+html.escape(content['fields']['services.'+id+'.title'])+'</option>' for id in template['services'])
preview='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>MyWellness — Sheet adapter review</title><style>html,body{margin:0;background:#F5F2EB}.proof-bar{padding:10px 20px;display:flex;justify-content:space-between;align-items:center;gap:15px;background:#080B0D;color:#F5F2EB;font:12px Arial,sans-serif}.proof-bar select{max-width:45%;padding:8px;background:#F5F2EB;color:#1D2424;border:1px solid #C5A574}</style></head><body><aside class="proof-bar"><span>Design preview — Sheet adapter is not connected</span><select id="page-proof" aria-label="Preview a Matrix service page">'+options+'</select></aside><matrix-mywellness-page>'+rendered['body']+'</matrix-mywellness-page><script>'+renderer.replace('</script','<\\/script')+'</script><script>document.getElementById("page-proof").addEventListener("change",event=>{document.querySelector("matrix-mywellness-page").setAttribute("page-key",event.target.value);window.scrollTo(0,0);});</script></body></html>'
(P/'preview.html').write_text(preview)
files=['content.json','release4-template.json','release4-source-values.json','style.css','template-core.js','wellness-template.js','matrixMyWellnessTemplates.js','interactions.js','renderer.js','body.html','preview.html','faq-schema.json']
manifest={'status':'LOCAL CANDIDATE / STATIC QA PENDING / NOT INSTALLED / NOT PUBLISHED','sourceCommit':template['sourceCommit'],'sourceRevision':template['sourceRevision'],'contentRevision':content['revision'],'nativeTarget':{'pageId':'apwgk','componentId':'comp-mxg7j9ie','sectionId':'comp-mxg7i8b3','elementId':'matrixMyWellnessPage','tagName':'matrix-mywellness-page','publicRoute':'/health-wellness'},'rowCount':len(json.loads((P/'integration/field-manifest.json').read_text())),'compiledFieldCount':len(content['fields']),'serviceViews':list(template['services']),'checkoutEnabled':False,'files':{name:{'sha256':hashlib.sha256((P/name).read_bytes()).hexdigest(),'bytes':(P/name).stat().st_size} for name in files}}
(P/'build-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(json.dumps({'status':manifest['status'],'rows':manifest['rowCount'],'fields':manifest['compiledFieldCount'],'rendererBytes':manifest['files']['renderer.js']['bytes'],'services':len(template['services'])}))
