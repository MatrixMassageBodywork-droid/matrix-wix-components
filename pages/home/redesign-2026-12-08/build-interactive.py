from pathlib import Path
import json,re,hashlib
p=Path(__file__).resolve().parent
body=(p/'body.html').read_text(); css=(p/'style.css').read_text(); runtime=(p/'home-interactions.js').read_text()
wrapper=r'''
class MatrixHomePage extends HTMLElement {
  static get observedAttributes() { return ['reviews-data']; }
  connectedCallback() {
    if (this._matrixRuntime) return;
    if (this.dataset.matrixMounted !== 'true') {
      this.innerHTML = '<style>' + css + '</style>' + body;
      this.style.display = 'block';
      this.style.height = 'auto';
      this.dataset.matrixMounted = 'true';
    }
    this._matrixRuntime = initMatrixHome(this.querySelector('.matrix-home'));
    this._matrixExpiryCheck = () => this.applyReviewAttribute();
    this.ownerDocument.addEventListener('visibilitychange', this._matrixExpiryCheck);
    this.applyReviewAttribute();
    this.dispatchEvent(new CustomEvent('matrix-ready', { detail: { version: 'home-redesign-2026-12-08-r1' } }));
  }
  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'reviews-data' && oldValue !== newValue) this.applyReviewAttribute();
  }
  applyReviewAttribute() {
    if (!this._matrixRuntime) return;
    const raw = this.getAttribute('reviews-data');
    let payload = null;
    try { payload = raw ? JSON.parse(raw) : null; } catch (_) { /* Neutral Google link remains. */ }
    const expiresAt = Date.parse(payload?.expiresAt);
    const valid = Number.isFinite(expiresAt) && expiresAt > Date.now()
      && expiresAt <= Date.now() + 24 * 60 * 60 * 1000 + 60000 && Array.isArray(payload?.records);
    if (this._matrixReviewExpiry) clearTimeout(this._matrixReviewExpiry);
    if (!valid) {
      this._matrixReviewRaw = null;
      this._matrixRuntime.setReviews([]);
      return;
    }
    // Visibility changes check expiry without resetting the visitor's current group.
    if (this._matrixReviewRaw !== raw) {
      this._matrixReviewRaw = raw;
      this._matrixRuntime.setReviews(payload.records);
    }
    this._matrixReviewExpiry = setTimeout(() => {
      this._matrixReviewRaw = null;
      if (this._matrixRuntime) this._matrixRuntime.setReviews([]);
    }, Math.max(1, expiresAt - Date.now()));
  }
  disconnectedCallback() {
    if (this._matrixReviewExpiry) clearTimeout(this._matrixReviewExpiry);
    if (this._matrixExpiryCheck) this.ownerDocument.removeEventListener('visibilitychange', this._matrixExpiryCheck);
    if (this._matrixRuntime) this._matrixRuntime.destroy();
    this._matrixRuntime = null;
    this._matrixReviewRaw = null;
  }
}
if (!customElements.get('matrix-home-page')) customElements.define('matrix-home-page', MatrixHomePage);
})();
'''
js='/* Matrix Home redesign R1. Saved candidate; native Preview and release verification required. */\n(() => {\nconst body = '+json.dumps(body,ensure_ascii=False)+';\nconst css = '+json.dumps(css,ensure_ascii=False)+';\n'+runtime+'\n'+wrapper
(p/'renderer.js').write_text(js)
preview='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Matrix Home — draft design proof</title><style>body{margin:0;background:#f8f4ec}</style></head><body><matrix-home-page></matrix-home-page><script src="./renderer.js"></script></body></html>'''
(p/'preview.html').write_text(preview)
# The build skill validates body/CSS/FAQ before this interaction extension.
manifest=json.loads((p/'static-build-manifest.json').read_text())
manifest.update({'status':'BUILT / STATIC CHECKED; NATIVE DRAFT AND VISUAL QA PENDING; NOT PUBLISHED','runtimeExtension':'Self-contained motion controls, water shader, native rail, expiring Google review attribute bridge','reviewContent':'No review data persisted in source. Native24-hour feed required.','files':{f.name:hashlib.sha256(f.read_bytes()).hexdigest() for f in p.iterdir() if f.is_file() and f.name!='build-manifest.json'},'rendererBytes':len(js.encode())})
(p/'build-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(json.dumps({'rendererBytes':len(js.encode()),'rendererSHA256':hashlib.sha256(js.encode()).hexdigest(),'bodySHA256':hashlib.sha256(body.encode()).hexdigest()}))
