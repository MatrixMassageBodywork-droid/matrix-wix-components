const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(__dirname + '/home-interactions.js', 'utf8');
const GOOGLE = 'https://maps.google.com/maps?cid=13922054554836148682';

class Events {
  constructor() { this.listeners = new Map(); }
  addEventListener(type, fn) { if (!this.listeners.has(type)) this.listeners.set(type, new Set()); this.listeners.get(type).add(fn); }
  removeEventListener(type, fn) { this.listeners.get(type)?.delete(fn); }
  emit(type, values = {}) {
    const event = { type, target: this, detail: 0, preventDefault() { this.defaultPrevented = true; }, ...values };
    for (let at = this; at; at = ['click', 'focusin', 'pointerdown', 'keydown', 'wheel'].includes(type) ? at.parentElement : null)
      [...(at.listeners.get(type) || [])].forEach(fn => fn(event));
    return event;
  }
  listenerCount() { return [...this.listeners.values()].reduce((n, set) => n + set.size, 0); }
}
class Clock {
  constructor() { this.now = 0; this.serial = 0; this.timers = new Map(); this.frames = new Map(); }
  timeout(fn, ms) { const id = ++this.serial; this.timers.set(id, { fn, due: this.now + ms }); return id; }
  tick(ms) {
    const end = this.now + ms; let count = 0;
    while (true) {
      const entry = [...this.timers.entries()].filter(([, t]) => t.due <= end).sort((a, b) => a[1].due - b[1].due || a[0] - b[0])[0];
      if (!entry) break;
      assert.ok(++count < 5000, 'no zero-delay timer loop');
      this.now = entry[1].due; this.timers.delete(entry[0]); entry[1].fn();
    }
    this.now = end;
  }
  raf(time) { this.now = time; const pending = [...this.frames.values()]; this.frames.clear(); pending.forEach(fn => fn(time)); }
}
class Node extends Events {
  constructor(tag = 'div', attrs = {}, rect = {}) {
    super(); this.tagName = tag.toUpperCase(); this.attrs = { ...attrs }; this.children = []; this.parentElement = null;
    this.style = { transition: '', scrollBehavior: '' }; this.hidden = false; this.disabled = false; this._text = '';
    this.rect = { left: 0, top: 0, width: 1200, height: 200, ...rect }; this.scrollLeft = 0; this.clientLeft = 0; this.scrollLog = [];
    this.classes = new Set((attrs.class || '').split(' ').filter(Boolean));
    this.classList = { add: (...v) => v.forEach(x => this.classes.add(x)), remove: (...v) => v.forEach(x => this.classes.delete(x)), contains: v => this.classes.has(v), toggle: (v, force) => { const on = force === undefined ? !this.classes.has(v) : force; if (on) this.classes.add(v); else this.classes.delete(v); return on; } };
    if (this.tagName === 'IMG') { this.complete = true; this.naturalWidth = 1000; }
  }
  set className(v) { this.classes = new Set(v.split(' ').filter(Boolean)); }
  get className() { return [...this.classes].join(' '); }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text + this.children.map(x => x.textContent).join(''); }
  set innerHTML(_) { throw new Error('Review runtime must not write innerHTML'); }
  appendChild(node) { node.parentElement = this; node.ownerDocument = this.ownerDocument; this.children.push(node); return node; }
  removeChild(node) { const i = this.children.indexOf(node); this.children.splice(i, 1); node.parentElement = null; return node; }
  get firstChild() { return this.children[0] || null; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return this.attrs[k] ?? null; }
  removeAttribute(k) { delete this.attrs[k]; }
  matches(selector) { if (selector.startsWith('[')) return Object.hasOwn(this.attrs, selector.slice(1, -1)); if (selector.startsWith('.')) return this.classes.has(selector.slice(1)); return this.tagName.toLowerCase() === selector; }
  querySelectorAll(selector) { return this.children.flatMap(child => [...(child.matches(selector) ? [child] : []), ...child.querySelectorAll(selector)]); }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  closest(selector) { for (let n = this; n; n = n.parentElement) if (n.matches(selector)) return n; return null; }
  getBoundingClientRect() {
    let r = { ...this.rect };
    if (Object.hasOwn(this.attrs, 'data-service-card')) { const index = this.parentElement.children.indexOf(this); r.width = Number.parseFloat(this.style.flexBasis) || 300; r.left = this.parentElement.rect.left + index * (r.width + 24) - this.parentElement.scrollLeft; }
    return { ...r, right: r.left + r.width, bottom: r.top + r.height };
  }
  get clientWidth() { return this.rect.width; }
  get scrollWidth() { return Object.hasOwn(this.attrs, 'data-service-rail') ? this.children.reduce((n, child) => n + (Number.parseFloat(child.style.flexBasis) || 300) + 24, -24) : this.rect.width; }
  scrollTo(options) { this.scrollLeft = options.left; this.scrollLog.push(options); }
}
function fakeGL() {
  const gl = { draws: 0, deletes: [], lost: false };
  ['COMPILE_STATUS','LINK_STATUS','ARRAY_BUFFER','STATIC_DRAW','FLOAT','TEXTURE0','TEXTURE_2D','TEXTURE_WRAP_S','TEXTURE_WRAP_T','CLAMP_TO_EDGE','TEXTURE_MIN_FILTER','TEXTURE_MAG_FILTER','LINEAR','VERTEX_SHADER','FRAGMENT_SHADER','RGBA','UNSIGNED_BYTE','UNPACK_FLIP_Y_WEBGL','TRIANGLES'].forEach((k, i) => gl[k] = i + 1);
  ['shaderSource','compileShader','attachShader','linkProgram','useProgram','bindBuffer','bufferData','enableVertexAttribArray','vertexAttribPointer','activeTexture','bindTexture','texParameteri','uniform1i','uniform2f','uniform1f','pixelStorei','texImage2D','viewport'].forEach(k => gl[k] = () => {});
  ['Shader','Program','Buffer','Texture'].forEach(k => { gl['create' + k] = () => ({}); gl['delete' + k] = () => gl.deletes.push(k); });
  gl.getShaderParameter = gl.getProgramParameter = () => true;
  gl.getUniformLocation = () => ({}); gl.getAttribLocation = () => 0;
  gl.drawArrays = () => gl.draws++; gl.getExtension = () => ({ loseContext() { gl.lost = true; } });
  return gl;
}
function fixture({ width = 1200, reduced = false, webgl = false, waterFailure = null } = {}) {
  const clock = new Clock(); const doc = new Events(); doc.hidden = false;
  const win = new Events(); doc.defaultView = win;
  const preference = new Events(); preference.matches = reduced;
  win.matchMedia = () => preference; win.innerHeight = 1400; win.innerWidth = 1440; win.devicePixelRatio = 3;
  win.setTimeout = (fn, ms) => clock.timeout(fn, ms); win.clearTimeout = id => clock.timers.delete(id);
  win.requestAnimationFrame = fn => { const id = ++clock.serial; clock.frames.set(id, fn); return id; };
  win.cancelAnimationFrame = id => clock.frames.delete(id);
  const intersections = [], resizes = [], images = [], nodes = [];
  win.IntersectionObserver = class { constructor(cb) { this.cb = cb; this.disconnected = false; intersections.push(this); } observe() {} disconnect() { this.disconnected = true; } send(node, shown) { this.cb([{ target: node, isIntersecting: shown, intersectionRatio: shown ? 1 : 0 }]); } };
  win.ResizeObserver = class { constructor(cb) { this.cb = cb; this.disconnected = false; resizes.push(this); } observe() {} disconnect() { this.disconnected = true; } };
  win.Image = class { constructor() { images.push(this); } set src(v) { this.url = v; clock.timeout(() => waterFailure === 'texture-load' ? this.onerror?.() : this.onload?.(), 0); } removeAttribute() {} };
  doc.createElement = tag => { const node = new Node(tag); node.ownerDocument = doc; nodes.push(node); return node; };
  function add(parent, tag, attrs, rect) { const node = new Node(tag, attrs, rect); node.ownerDocument = doc; nodes.push(node); if (parent) parent.appendChild(node); return node; }
  const root = add(null, 'div', { class: 'matrix-home' }, { width, height: 1300 });
  const hero = add(root, 'section', { class: 'hm-hero' }, { width, height: 600 });
  const photos = [0,1,2].map(() => add(hero, 'img', { 'data-hero-slide': '' }));
  const baseWater = add(hero, 'img', { class: 'hm-hero-water' });
  const canvas = add(hero, 'canvas', { 'data-water-canvas': '' }); const gl = webgl ? fakeGL() : null;
  if (gl && waterFailure === 'compile') gl.getShaderParameter = () => false;
  let contextCalls = 0; canvas.getContext = () => { contextCalls++; return gl; };
  const heroToggle = add(hero, 'button', { 'data-hero-toggle': '' });
  const services = add(root, 'section', {}, { top: 620, width, height: 300 });
  const serviceToggle = add(services, 'button', { 'data-service-toggle': '' });
  const servicePrev = add(services, 'button', { 'data-service-prev': '' });
  const serviceNext = add(services, 'button', { 'data-service-next': '' });
  const rail = add(services, 'div', { 'data-service-rail': '' }, { top: 660, width: width - 60, height: 250 });
  for (let i = 0; i < 6; i++) add(rail, 'article', { 'data-service-card': '' });
  const reviews = add(root, 'section', {}, { top: 960, width, height: 300 });
  const reviewToggle = add(reviews, 'button', { 'data-review-toggle': '' });
  const reviewPrev = add(reviews, 'button', { 'data-review-prev': '' });
  const reviewNext = add(reviews, 'button', { 'data-review-next': '' });
  const stage = add(reviews, 'div', { 'data-review-stage': '' });
  const status = add(reviews, 'p', { 'data-review-status': '' });
  const empty = add(reviews, 'div', { 'data-review-empty': '' });
  const context = vm.createContext({}); vm.runInContext(source, context);
  const api = context.initMatrixHome(root);
  return { api, root, hero, photos, baseWater, canvas, heroToggle, rail, services, serviceToggle, servicePrev, serviceNext, reviews, reviewToggle, reviewPrev, reviewNext, stage, status, empty, win, doc, preference, clock, intersections, resizes, nodes, images, gl, contextCalls: () => contextCalls };
}
function records(n = 43) { return Array.from({ length: n }, (_, i) => ({ name: 'Guest ' + (i + 1), stars: 5, excerpt: i < 38 ? 'Helpful care and a calm appointment.' : '', hasComment: i < 38, sourceUrl: GOOGLE })); }
const shown = f => f.stage.children.filter(c => !c.hidden);

test('all43 records remain reachable, including five rating-only entries, with no invented quotation', () => {
  const f = fixture({ reduced: true }); f.api.setReviews(records());
  assert.equal(f.stage.children.length, 43); assert.equal(shown(f).length, 3);
  const names = new Set();
  for (let p = 0; p < 15; p++) { shown(f).forEach(c => names.add(c.querySelector('.hm-review-author').textContent)); f.reviewNext.emit('click'); }
  assert.equal(names.size, 43);
  assert.equal(f.stage.children.filter(c => c.querySelector('.hm-review-rating-only')).length, 5);
  assert.equal(f.stage.children.slice(38).some(c => c.querySelector('blockquote')), false);
  assert.ok(f.stage.children.slice(38).every(c => c.querySelector('.hm-review-rating-only').textContent === '5-star Google rating'));
  assert.ok(f.stage.children.filter(c => c.hidden).every(c => c.style.display === 'none' && c.getAttribute('aria-hidden') === 'true'));
  f.api.destroy();
});
test('review width follows the component at899/900 rather than wide host window', () => {
  const f = fixture({ width: 320, reduced: true }); f.api.setReviews(records());
  assert.equal(shown(f).length, 1); assert.equal(f.win.innerWidth, 1440);
  f.root.rect.width = 900; f.resizes[0].cb(); assert.equal(shown(f).length, 3);
  f.root.rect.width = 899; f.resizes[0].cb(); assert.equal(shown(f).length, 1);
  assert.equal(f.stage.style.gridTemplateColumns, 'repeat(1, minmax(0, 1fr))'); f.api.destroy();
});
test('review text is inert, fields are whitelisted, profile URLs exact and excerpts bounded', () => {
  const f = fixture({ reduced: true }); const a = records(2);
  a[0].name = '<img src=x onerror=alert(1)>'; a[0].excerpt = Array.from({ length: 40 }, (_, i) => 'word' + i).join(' ');
  a[0].html = '<script>bad()</script>'; a[1].sourceUrl = 'https://maps.google.com/url?q=https://evil.test';
  f.api.setReviews(a); assert.equal(f.stage.children.length, 1);
  const card = f.stage.children[0]; assert.equal(card.querySelector('.hm-review-author').textContent, a[0].name);
  assert.equal(card.querySelector('img'), null); assert.equal(card.querySelector('script'), null);
  assert.equal(card.querySelector('blockquote').textContent.split(' ').length, 25);
  assert.equal(card.querySelector('.hm-review-label').textContent, 'Google review excerpt');
  assert.equal(card.querySelector('a').href, GOOGLE); f.api.destroy();
});
test('empty invalid data has no fake ratings/cards and disables rotation', () => {
  const f = fixture(); f.api.setReviews([{ name: 'Bad', stars: 0, hasComment: false, sourceUrl: GOOGLE }]);
  assert.equal(f.stage.children.length, 0); assert.equal(f.empty.hidden, false); assert.equal(f.stage.hidden, true);
  assert.equal(f.status.textContent, ''); assert.equal(f.reviewToggle.disabled, true);
  f.api.setReviews(records()); f.api.setReviews([]); assert.equal(f.stage.children.length, 0); f.api.destroy();
});
test('reviews fade on10-second cadence; automatic announcements off, manual polite', () => {
  const f = fixture(); f.api.setReviews(records()); f.clock.tick(10000);
  assert.equal(f.stage.classList.contains('is-fading'), true); f.clock.tick(450);
  assert.equal(shown(f)[0].querySelector('.hm-review-author').textContent, 'Guest 4'); assert.equal(f.status.getAttribute('aria-live'), 'off');
  f.clock.tick(9550); assert.equal(f.stage.classList.contains('is-fading'), true);
  f.reviewNext.emit('click'); f.clock.tick(450); assert.equal(f.status.getAttribute('aria-live'), 'polite');
  assert.equal(f.reviewToggle.textContent, 'Play'); f.api.destroy();
});
test('focus permanently stops reviews until explicit Play; hover alone resumes', () => {
  const f = fixture(); f.api.setReviews(records());
  f.reviews.emit('pointerenter', { pointerType: 'mouse' }); f.clock.tick(15000); assert.equal(shown(f)[0].textContent.includes('Guest 1'), true);
  f.reviews.emit('pointerleave'); f.clock.tick(10450); assert.equal(shown(f)[0].textContent.includes('Guest 4'), true);
  f.reviews.emit('focusin', { target: shown(f)[0] }); f.reviews.emit('pointerleave'); f.clock.tick(20000);
  assert.equal(shown(f)[0].textContent.includes('Guest 4'), true); assert.equal(f.reviewToggle.textContent, 'Play');
  f.reviewToggle.emit('click'); f.clock.tick(10450); assert.equal(shown(f)[0].textContent.includes('Guest 7'), true); f.api.destroy();
});
test('pointer Pause remains Pause despite focusin ordering', () => {
  const f = fixture();
  f.heroToggle.emit('pointerdown', { detail: 1 }); f.heroToggle.emit('focusin'); f.heroToggle.emit('click', { detail: 1 });
  assert.equal(f.hero.getAttribute('data-motion-state'), 'paused'); assert.equal(f.heroToggle.textContent, 'Play animation'); f.api.destroy();
});
test('services advance, stop on focus and support keyboard/manual native scrolling', () => {
  const f = fixture(); f.clock.tick(7000); assert.ok(f.rail.scrollLeft > 0);
  f.rail.emit('focusin'); const position = f.rail.scrollLeft; f.clock.tick(20000); assert.equal(f.rail.scrollLeft, position);
  f.rail.emit('keydown', { key: 'End' }); assert.equal(f.rail.scrollLeft, f.rail.scrollWidth - f.rail.clientWidth);
  f.rail.emit('keydown', { key: 'Home' }); assert.equal(f.rail.scrollLeft, 0);
  f.serviceToggle.emit('click'); f.clock.tick(7000); assert.ok(f.rail.scrollLeft > 0);
  f.rail.emit('pointerdown'); assert.equal(f.serviceToggle.textContent, 'Play'); f.api.destroy();
});
test('reduced motion starts all systems paused and avoids GPU; preference changes do not auto-restart', () => {
  const f = fixture({ reduced: true, webgl: true }); f.api.setReviews(records());
  assert.equal(f.contextCalls(), 0); f.clock.tick(30000); assert.equal(f.rail.scrollLeft, 0);
  assert.equal(f.reviewToggle.textContent, 'Play'); f.preference.matches = false; f.preference.emit('change'); f.clock.tick(15000);
  assert.equal(f.rail.scrollLeft, 0); assert.equal(f.contextCalls(), 0); f.api.destroy();
});
test('offscreen and hidden-document states suspend without restarting a persistent pause', () => {
  const f = fixture(); f.api.setReviews(records());
  f.intersections[0].send(f.reviews, false); f.clock.tick(20000); assert.equal(shown(f)[0].textContent.includes('Guest 1'), true);
  f.intersections[0].send(f.reviews, true); f.doc.hidden = true; f.doc.emit('visibilitychange'); f.clock.tick(20000);
  assert.equal(shown(f)[0].textContent.includes('Guest 1'), true);
  f.doc.hidden = false; f.doc.emit('visibilitychange'); f.clock.tick(10450); assert.equal(shown(f)[0].textContent.includes('Guest 4'), true); f.api.destroy();
});
test('WebGL failure keeps the base-water/photo fallback and reports a safe reason', () => {
  const f = fixture(); assert.equal(f.hero.getAttribute('data-water-state'), 'fallback'); assert.equal(f.canvas.hidden, true);
  assert.equal(f.hero.getAttribute('data-water-fallback-reason'), 'no-context');
  assert.equal(f.photos.filter(p => !p.hidden).length, 1); f.api.destroy();
});
test('water fallback runs only with hero motion and stops for pause, visibility, reduced motion and destroy', () => {
  const f = fixture();
  assert.equal(f.baseWater.style.animationPlayState, 'running');
  f.heroToggle.emit('click'); assert.equal(f.baseWater.style.animationPlayState, 'paused');
  f.heroToggle.emit('click'); assert.equal(f.baseWater.style.animationPlayState, 'running');
  f.intersections[0].send(f.hero, false); assert.equal(f.baseWater.style.animationPlayState, 'paused');
  f.intersections[0].send(f.hero, true); assert.equal(f.baseWater.style.animationPlayState, 'running');
  f.doc.hidden = true; f.doc.emit('visibilitychange'); assert.equal(f.baseWater.style.animationPlayState, 'paused');
  f.doc.hidden = false; f.doc.emit('visibilitychange'); assert.equal(f.baseWater.style.animationPlayState, 'running');
  f.preference.matches = true; f.preference.emit('change'); assert.equal(f.baseWater.style.animationPlayState, 'paused');
  f.preference.matches = false; f.preference.emit('change'); assert.equal(f.baseWater.style.animationPlayState, 'paused');
  f.heroToggle.emit('click'); assert.equal(f.baseWater.style.animationPlayState, 'running');
  f.api.destroy(); assert.equal(f.baseWater.style.animationPlayState, 'paused');
  assert.equal(f.clock.frames.size, 0); assert.equal(f.clock.timers.size, 0);
});
test('water fallback diagnoses compile and texture failures; successful WebGL keeps CSS fallback paused', () => {
  for (const reason of ['compile', 'texture-load']) {
    const f = fixture({ webgl: true, waterFailure: reason }); f.clock.tick(0);
    assert.equal(f.hero.getAttribute('data-water-fallback-reason'), reason);
    assert.equal(f.canvas.hidden, true); assert.equal(f.baseWater.style.animationPlayState, 'running'); f.api.destroy();
  }
  const f = fixture({ webgl: true }); f.clock.tick(0);
  assert.equal(f.hero.getAttribute('data-water-state'), 'ready');
  assert.equal(f.baseWater.style.animationPlayState, 'paused'); f.api.destroy();
});
test('GPU draws are capped, dimensions bounded, offscreen paused, resources cleaned', () => {
  const f = fixture({ webgl: true }); f.clock.tick(0); assert.equal(f.canvas.hidden, false);
  assert.ok(f.canvas.width * f.canvas.height <= 900000); assert.ok(f.canvas.width <= 1600 && f.canvas.height <= 1000);
  const initial = f.gl.draws; for (let i = 0; i < 60; i++) f.clock.raf(i * 1000 / 60);
  assert.ok(f.gl.draws - initial <= 30); assert.ok(f.gl.draws - initial >= 20);
  f.intersections[0].send(f.hero, false); assert.equal(f.clock.frames.size, 0);
  const before = f.gl.draws; f.clock.raf(2000); assert.equal(f.gl.draws, before);
  f.api.destroy(); assert.equal(f.gl.lost, true); assert.equal(f.gl.deletes.length, 5);
});
test('destroy is idempotent; no listeners/timers/observers/late data remain active', () => {
  const f = fixture({ webgl: true }); f.clock.tick(0); f.api.setReviews(records()); f.clock.tick(10000);
  f.api.destroy(); f.api.destroy(); const childCount = f.stage.children.length; f.api.setReviews([]);
  assert.equal(f.stage.children.length, childCount); assert.equal(f.clock.timers.size, 0); assert.equal(f.clock.frames.size, 0);
  assert.ok(f.intersections.every(x => x.disconnected)); assert.ok(f.resizes.every(x => x.disconnected));
  assert.equal(f.nodes.reduce((n, node) => n + node.listenerCount(), 0), 0);
  assert.equal(f.doc.listenerCount() + f.win.listenerCount() + f.preference.listenerCount(), 0);
});
