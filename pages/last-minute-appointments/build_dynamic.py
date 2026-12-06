"""Compose a new dynamic review from the validated Matrix static build. No network or live writes."""
from pathlib import Path
import base64, hashlib, json, shutil

ROOT=Path(__file__).resolve().parent
OUT=ROOT/'review-4'
if OUT.exists():
    raise SystemExit('Review directory exists; use a fresh revision or patch the current uninstalled review deliberately.')
OUT.mkdir()
cfg=json.loads((ROOT/'page-config.json').read_text())
body=(ROOT/'body.html').read_text()
css=(ROOT/'style.css').read_text()
runtime=(ROOT/'runtime.js').read_text()
logo=base64.b64decode((ROOT/'logo-reference.base64').read_text())
(ROOT/'assets').mkdir(exist_ok=True)
(ROOT/'assets'/'matrix-bodywork-approved.jpg').write_bytes(logo)
renderer='''/* MATRIX Last-Minute Appointments — review 4. Backend evidence gate remains unresolved. */
__RUNTIME__
(() => {
  const body=__BODY__, css=__CSS__;
  class MatrixLastMinutePage extends HTMLElement {
    static get observedAttributes(){return ['availability-data'];}
    connectedCallback(){
      if(this._controller)return;
      this.innerHTML='<style>'+css+'</style>'+body;
      this.style.display='block';this.style.height='auto';
      this._controller=MatrixLastMinuteRuntime.mount(this);
      this._readAvailability();
      this.dispatchEvent(new CustomEvent('matrix-ready',{detail:{version:'last-minute-review-4'}}));
    }
    attributeChangedCallback(){if(this._controller)this._readAvailability();}
    disconnectedCallback(){if(this._controller){this._controller.dispose();this._controller=null;}}
    _readAvailability(){try{const raw=this.getAttribute('availability-data');if(raw && raw.length>524288)throw new Error('Availability response too large');this._controller.accept(JSON.parse(raw));}catch(_){this._controller.accept(null);}}
    set feedUrl(value){if(!this._controller)throw new Error('Mount the page before setting feedUrl.');this._controller.setFeedUrl(value);this._controller.refresh();}
  }
  if(!customElements.get('matrix-last-minute-page'))customElements.define('matrix-last-minute-page',MatrixLastMinutePage);
})();
'''.replace('__RUNTIME__',runtime).replace('__BODY__',json.dumps(body)).replace('__CSS__',json.dumps(css))
(OUT/'renderer.js').write_text(renderer)
for name in ['body.html','style.css','WIX_SEO_SNIPPET_CANDIDATE.js','faq-schema.json']:
    shutil.copy2(ROOT/'build-static-review-4'/name,OUT/name)
proofbody=body.replace('https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg','data:image/jpeg;base64,'+base64.b64encode(logo).decode())
proof='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>MATRIX Last-Minute Appointments — Interactive Design Proof</title>
<style>html,body{margin:0;background:#f7f1e8}body{font-family:Arial,sans-serif}.proof-banner{background:#243f40;color:#fff;text-align:center;padding:10px 20px;font-size:12px;line-height:1.5}.proof-banner strong{color:#f1dec0}.proof-controls{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;background:#fff;padding:12px 18px;border-bottom:1px solid #d5ded6}.proof-controls button{font:600 11px Arial,sans-serif;padding:9px 13px;border:1px solid #b5c4bc;border-radius:3px;background:#fff;color:#123d40;cursor:pointer;min-height:36px}.proof-controls button[aria-pressed=true]{background:#eaf5f1;border-color:#123d40}.proof-modal{width:min(560px,calc(100% - 32px));padding:28px;border:1px solid #123d40;border-radius:8px;background:#fdfcf9;color:#123d40}.proof-modal::backdrop{background:#102e3099}.proof-modal h2{font:400 32px Georgia,serif;margin:0 0 12px}.proof-modal p{font:14px/1.7 Arial,sans-serif}.proof-modal pre{white-space:pre-wrap;font:14px/1.7 Arial,sans-serif;background:#eaf5f1;padding:18px;border-radius:4px}.proof-modal button{background:#123d40;color:#fff;border:0;border-radius:4px;padding:12px 18px;font:600 12px Arial,sans-serif;cursor:pointer}.proof-footer{background:#f7f1e8;text-align:center;font:11px/1.6 Arial,sans-serif;padding:16px;color:#587273}__CSS__</style></head>
<body><div class="proof-banner"><strong>DESIGN PROOF</strong> · Example appointments only. This is not live availability.</div><div class="proof-controls" role="group" aria-label="Preview different availability states"><button type="button" data-proof="examples" aria-pressed="true">Example openings</button><button type="button" data-proof="empty" aria-pressed="false">No openings</button><button type="button" data-proof="offline" aria-pressed="false">Connection unavailable</button></div><main id="proof-host">__BODY__</main><div class="proof-footer">Proposed main-menu label: Last-Minute Appointments · Existing website header and footer remain in place.</div><dialog class="proof-modal" id="proof-message"><h2>Your text request</h2><p>This is a preview. On the website, the button opens your text app so you can send the request to 262-939-9325.</p><pre id="proof-message-body"></pre><p>Your appointment is confirmed only when Matrix replies.</p><button type="button" id="proof-close">Close preview</button></dialog>
<script>__RUNTIME__</script>
<script>
const anchor=Date.parse('2026-12-07T15:00:00Z');
const host=document.getElementById('proof-host');
const modal=document.getElementById('proof-message');
window.proofController=MatrixLastMinuteRuntime.mount(host,{now:()=>anchor,onRequest:(message)=>{document.getElementById('proof-message-body').textContent=message;modal.showModal();}});
const envelope={status:'ok',generatedAt:new Date(anchor).toISOString(),expiresAt:new Date(anchor+120000).toISOString(),timezone:'America/Chicago',slots:[
 {id:'example-massage-1',serviceKey:'massage-custom-therapeutic-massage-60',serviceName:'Custom Therapeutic Massage',family:'massage',durationMinutes:60,startAt:'2026-12-07T16:00:00Z'},
 {id:'example-massage-2',serviceKey:'massage-custom-therapeutic-massage-60',serviceName:'Custom Therapeutic Massage',family:'massage',durationMinutes:60,startAt:'2026-12-07T19:30:00Z'},
 {id:'example-facial-1',serviceKey:'facials-custom-facial-60',serviceName:'Custom Facial',family:'facials',durationMinutes:60,startAt:'2026-12-07T17:15:00Z'},
 {id:'example-facial-2',serviceKey:'facials-custom-facial-60',serviceName:'Custom Facial',family:'facials',durationMinutes:60,startAt:'2026-12-07T20:00:00Z'},
 {id:'example-headspa-1',serviceKey:'head-spa-matrix-signature-head-spa-60',serviceName:'Matrix Signature Head Spa',family:'head-spa',durationMinutes:60,startAt:'2026-12-07T17:45:00Z'},
 {id:'example-headspa-2',serviceKey:'head-spa-matrix-signature-head-spa-60',serviceName:'Matrix Signature Head Spa',family:'head-spa',durationMinutes:60,startAt:'2026-12-07T21:15:00Z'},
 {id:'example-lashes-1',serviceKey:'lashes-classic-lash-extensions-full-set-60',serviceName:'Classic Lash Extensions | Full Set',family:'lashes',durationMinutes:60,startAt:'2026-12-07T18:30:00Z'},
 {id:'example-lashes-2',serviceKey:'lashes-classic-lash-extensions-full-set-60',serviceName:'Classic Lash Extensions | Full Set',family:'lashes',durationMinutes:60,startAt:'2026-12-07T22:00:00Z'}
]};
window.proofEnvelope=envelope;
proofController.accept(envelope);
document.getElementById('proof-close').addEventListener('click',()=>modal.close());
document.querySelectorAll('[data-proof]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-proof]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const mode=button.dataset.proof;proofController.accept(mode==='examples'?envelope:mode==='empty'?{...envelope,slots:[]}:null);}));
</script></body></html>
'''.replace('__CSS__',css).replace('__BODY__',proofbody).replace('__RUNTIME__',runtime)
(OUT/'preview.html').write_text(proof)
manifest=json.loads((ROOT/'build-static-review-4'/'build-manifest.json').read_text())
manifest['status']='DESIGNED / STATIC CHECKED; live source unresolved; NOT INSTALLED / NOT PUBLISHED'
manifest['files']={p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in OUT.iterdir() if p.is_file()}
manifest['rendererBytes']=len(renderer.encode())
manifest['proof']='Illustrative fixtures only; separate preview never belongs in production renderer.'
(OUT/'build-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(json.dumps({'output':str(OUT),'rendererBytes':manifest['rendererBytes'],'proofBytes':len(proof.encode())}))
