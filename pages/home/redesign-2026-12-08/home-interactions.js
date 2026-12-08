/* Matrix Home interactions. No network reviews, framework or persistent storage. */
function initMatrixHome(root) {
  'use strict';
  if (!root || typeof root.querySelector !== 'function') throw new TypeError('A Home root is required.');
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  const layoutRoot = typeof root.getBoundingClientRect === 'function' ? root : root.host;
  const q = (selector) => root.querySelector(selector);
  const all = (selector) => Array.from(root.querySelectorAll(selector));
  const cleanups = [];
  const timers = new Set();
  const motions = [];
  let destroyed = false;
  const reduced = win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const GOOGLE_SOURCE = 'https://maps.google.com/maps?cid=13922054554836148682';
  const WATER_TEXTURE = 'https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg/v1/fit/w_1280,h_1280,q_60/brand-water.webp';

  function listen(node, type, fn, options) {
    if (!node || !node.addEventListener) return;
    node.addEventListener(type, fn, options);
    cleanups.push(() => node.removeEventListener(type, fn, options));
  }
  function later(fn, ms) {
    const id = win.setTimeout(() => { timers.delete(id); if (!destroyed) fn(); }, ms);
    timers.add(id);
    return id;
  }
  function cancel(id) { if (id != null) { win.clearTimeout(id); timers.delete(id); } }
  function visible(node) {
    if (!node || !node.getBoundingClientRect) return false;
    const r = node.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 &&
      r.top < win.innerHeight && r.left < win.innerWidth;
  }
  const watchers = new Map();
  const intersection = win.IntersectionObserver ? new win.IntersectionObserver((entries) => {
    if (destroyed) return;
    entries.forEach((entry) => { const update = watchers.get(entry.target); if (update) update(entry.isIntersecting && entry.intersectionRatio > 0); });
  }, { threshold: [0, 0.01] }) : null;
  if (intersection) cleanups.push(() => intersection.disconnect());

  // A focus stop is persistent. Leaving focus/hover cannot silently re-enable it.
  function motion(region, toggle, label, available, start, stop, hover) {
    const state = { paused: Boolean(reduced.matches) || !toggle, visible: visible(region), hovered: false, running: false };
    let pointerIntent = null;
    function sync() {
      const canAnimate = Boolean(available());
      const running = !destroyed && canAnimate && !state.paused && state.visible && !state.hovered && !doc.hidden;
      if (running !== state.running) { state.running = running; if (running) start(); else stop(); }
      if (toggle) {
        toggle.disabled = !canAnimate;
        toggle.textContent = (state.paused ? 'Play' : 'Pause') + (label === 'background animation' ? ' animation' : '');
        toggle.setAttribute('aria-label', (state.paused ? 'Play ' : 'Pause ') + label);
      }
      if (region) region.setAttribute('data-motion-state', state.paused ? 'paused' : state.running ? 'playing' : 'suspended');
    }
    const control = { state, sync, pause() { state.paused = true; stop(); sync(); } };
    motions.push(control);
    if (region) {
      watchers.set(region, (value) => { state.visible = value; sync(); });
      if (intersection) intersection.observe(region);
      listen(region, 'focusin', () => control.pause());
      if (hover) {
        listen(region, 'pointerenter', (event) => { if (!event.pointerType || event.pointerType === 'mouse') { state.hovered = true; sync(); } });
        listen(region, 'pointerleave', () => { state.hovered = false; sync(); });
      }
    }
    // Capture pointer intent before focusin pauses the region. Keyboard focus then
    // Enter/Space remains an explicit Play action; a pointer Pause never flips to Play.
    listen(toggle, 'pointerdown', () => { pointerIntent = !state.paused; });
    listen(toggle, 'pointerup', () => later(() => { pointerIntent = null; }, 0));
    listen(toggle, 'pointercancel', () => { pointerIntent = null; });
    listen(toggle, 'click', (event) => {
      state.paused = event.detail > 0 && pointerIntent !== null ? pointerIntent : !state.paused;
      pointerIntent = null;
      sync();
    });
    return control;
  }

  /* HERO: independently moving water texture, decorative photo fades. */
  const hero = q('.hm-hero');
  const canvas = q('[data-water-canvas]');
  const baseWater = q('.hm-hero-water');
  const photos = all('[data-hero-slide]');
  let heroMotion;
  let photoIndex = 0;
  let photoTimer = null;
  let photoFadeTimer = null;
  let photoEnterTimer = null;
  let waterFrame = null;
  let waterFailed = false;
  let waterStarted = false;
  let waterReady = false;
  let gl = null;
  let program = null;
  let buffer = null;
  let texture = null;
  let image = null;
  let shaderList = [];
  let uniforms = null;
  let elapsed = 0;
  let previousTime = null;
  let lastPaint = -Infinity;
  const originalPhotoTransitions = photos.map((photo) => photo.style.transition || '');
  if (canvas) { canvas.hidden = true; canvas.setAttribute('aria-hidden', 'true'); }
  if (baseWater) baseWater.style.animationPlayState = 'paused';
  photos.forEach((photo) => photo.setAttribute('aria-hidden', 'true'));

  function settlePhotos() {
    cancel(photoFadeTimer); cancel(photoEnterTimer); photoFadeTimer = photoEnterTimer = null;
    photos.forEach((photo, i) => {
      photo.style.transition = 'none';
      photo.classList.toggle('is-active', i === photoIndex);
      photo.hidden = i !== photoIndex;
      photo.style.display = i === photoIndex ? '' : 'none';
    });
  }
  function schedulePhoto() {
    cancel(photoTimer);
    if (!heroMotion.state.running || photos.length < 2) return;
    const upcoming = photos[(photoIndex + 1) % photos.length];
    const upcomingImage = upcoming.tagName === 'IMG' ? upcoming : upcoming.querySelector('img');
    if (upcomingImage) upcomingImage.loading = 'eager';
    photoTimer = later(() => {
      if (!heroMotion.state.running) return;
      if (upcomingImage && (upcomingImage.complete === false || upcomingImage.naturalWidth === 0)) { schedulePhoto(); return; }
      const old = photoIndex;
      photoIndex = (photoIndex + 1) % photos.length;
      photos[photoIndex].hidden = false;
      photos[photoIndex].style.display = '';
      photos.forEach((photo, i) => { photo.style.transition = originalPhotoTransitions[i]; });
      photoEnterTimer = later(() => {
        photos[old].classList.remove('is-active');
        photos[photoIndex].classList.add('is-active');
        photoFadeTimer = later(() => {
          photos.forEach((photo, i) => { photo.hidden = i !== photoIndex; photo.style.display = i === photoIndex ? '' : 'none'; });
          schedulePhoto();
        }, reduced.matches ? 0 : 1850);
      }, reduced.matches ? 0 : 20);
    }, 9000);
  }
  function stopWaterFrame() {
    if (waterFrame !== null) win.cancelAnimationFrame(waterFrame);
    waterFrame = null; previousTime = null;
  }
  function playFallbackWater(run) {
    if (baseWater) baseWater.style.animationPlayState =
      run && waterFailed && !destroyed && !reduced.matches ? 'running' : 'paused';
  }
  function failWater(reason = 'initialization') {
    waterFailed = true; waterReady = false; stopWaterFrame();
    if (canvas) canvas.hidden = true;
    if (hero) {
      hero.setAttribute('data-water-state', 'fallback');
      hero.setAttribute('data-water-fallback-reason',
        ['no-context', 'compile', 'texture-load', 'context-lost', 'draw', 'resize'].includes(reason)
          ? reason : 'initialization');
    }
    playFallbackWater(Boolean(heroMotion && heroMotion.state.running && !heroMotion.state.paused && !doc.hidden));
    if (heroMotion) heroMotion.sync();
  }
  function resizeWater() {
    if (!canvas || !hero || !gl) return;
    const r = hero.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    const scale = Math.min(Number(win.devicePixelRatio) || 1, 1.5, 1600 / r.width, 1000 / r.height, Math.sqrt(900000 / (r.width * r.height)));
    const width = Math.max(1, Math.floor(r.width * scale));
    const height = Math.max(1, Math.floor(r.height * scale));
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    gl.viewport(0, 0, width, height);
  }
  function drawWater() {
    if (!waterReady || !gl || !uniforms || destroyed) return;
    gl.useProgram(program);
    gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
  function frame(time) {
    waterFrame = null;
    if (destroyed || !heroMotion.state.running || !waterReady) return;
    if (previousTime !== null) elapsed += Math.min(100, Math.max(0, time - previousTime)) / 1000;
    previousTime = time;
    if (time - lastPaint >= 1000 / 30) {
      try { drawWater(); lastPaint = time; } catch (_) { failWater('draw'); return; }
    }
    waterFrame = win.requestAnimationFrame(frame);
  }
  function resumeWater() {
    if (!destroyed && waterReady && heroMotion.state.running && waterFrame === null) {
      previousTime = null; lastPaint = -Infinity;
      waterFrame = win.requestAnimationFrame(frame);
    }
  }
  function startWater() {
    if (waterStarted || waterFailed || destroyed) return;
    waterStarted = true;
    if (!canvas) { failWater('no-context'); return; }
    if (hero) hero.setAttribute('data-water-state', 'loading');
    let failureReason = 'no-context';
    try {
      gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'low-power' });
      if (!gl) { failWater('no-context'); return; }
      failureReason = 'compile';
      const vertexSource = 'attribute vec2 a_position; varying vec2 v_uv; void main(){v_uv=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}';
      const fragmentSource = [
        'precision mediump float; varying vec2 v_uv; uniform sampler2D u_water; uniform vec2 u_resolution; uniform float u_time;',
        'float h(vec2 p,float t){return sin(p.x*9.0+p.y*4.0-t*.72)*.43+sin(p.y*14.0-p.x*3.0+t*.51)*.25+sin(length(p-vec2(.24,-.16))*22.0-t*1.1)*.19;}',
        'void main(){vec2 p=(v_uv-.5)*vec2(u_resolution.x/u_resolution.y,1.); float t=u_time;float z=h(p,t);',
        'vec2 grad=vec2(h(p+vec2(.018,0.),t)-z,h(p+vec2(0.,.018),t)-z);',
        'vec2 uv=clamp(v_uv+grad*.115,vec2(.001),vec2(.999));vec3 water=texture2D(u_water,uv).rgb;',
        'vec3 normal=normalize(vec3(-grad*3.,.85));float glint=pow(max(dot(normal,normalize(vec3(-.3,.5,1.))),0.),10.);',
        'vec3 color=mix(water,vec3(.70,.90,.90),.16)+glint*.07;float alpha=.58+z*.025;gl_FragColor=vec4(color*alpha,alpha);}'
      ].join('\n');
      function shader(type, source) {
        const item = gl.createShader(type); if (!item) throw new Error('Shader unavailable');
        shaderList.push(item); gl.shaderSource(item, source); gl.compileShader(item);
        if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) throw new Error('Shader compilation failed');
        return item;
      }
      program = gl.createProgram();
      gl.attachShader(program, shader(gl.VERTEX_SHADER, vertexSource));
      gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragmentSource));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Water program unavailable');
      failureReason = 'initialization';
      gl.useProgram(program);
      buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      uniforms = { resolution: gl.getUniformLocation(program, 'u_resolution'), time: gl.getUniformLocation(program, 'u_time') };
      texture = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(program, 'u_water'), 0);
      resizeWater();
      image = new win.Image(); image.crossOrigin = 'anonymous';
      image.onload = () => {
        if (destroyed || waterFailed) return;
        try {
          gl.bindTexture(gl.TEXTURE_2D, texture); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
          waterReady = true; canvas.hidden = false;
          hero.setAttribute('data-water-state', 'ready');
          drawWater(); resumeWater();
        } catch (_) { failWater('texture-load'); }
      };
      image.onerror = () => failWater('texture-load');
      image.src = WATER_TEXTURE;
    } catch (_) { failWater(failureReason); }
  }
  heroMotion = motion(hero, q('[data-hero-toggle]'), 'background animation',
    () => photos.length > 1 || Boolean(canvas && !waterFailed) || Boolean(baseWater),
    () => { startWater(); resumeWater(); playFallbackWater(true); schedulePhoto(); },
    () => { cancel(photoTimer); photoTimer = null; stopWaterFrame(); playFallbackWater(false); settlePhotos(); }, false);
  listen(canvas, 'webglcontextlost', (event) => { event.preventDefault(); failWater('context-lost'); });
  settlePhotos();

  /* SERVICES: native touch/trackpad scrolling, one-card automatic advancement. */
  const rail = q('[data-service-rail]');
  const servicePrev = q('[data-service-prev]');
  const serviceNext = q('[data-service-next]');
  const serviceRegion = rail && (rail.closest('section') || rail.parentElement);
  let serviceTimer = null;
  let serviceMotion;
  function railMaximum() { return rail ? Math.max(0, rail.scrollWidth - rail.clientWidth) : 0; }
  function railPositions() {
    if (!rail) return [0];
    const box = rail.getBoundingClientRect();
    const maximum = railMaximum();
    const cards = Array.from(rail.querySelectorAll('[data-service-card]'));
    const points = cards.map((card) => Math.max(0, Math.min(maximum, card.getBoundingClientRect().left - box.left + rail.scrollLeft - (rail.clientLeft || 0))));
    return [...new Set([0, ...points, maximum])].sort((a, b) => a - b);
  }
  function scrollRail(left, animate) {
    if (!rail) return;
    const prior = rail.style.scrollBehavior;
    if (!animate) rail.style.scrollBehavior = 'auto';
    if (rail.scrollTo) rail.scrollTo({ left, behavior: animate ? 'smooth' : 'auto' });
    else rail.scrollLeft = left;
    rail.style.scrollBehavior = prior;
  }
  function advanceService(direction, manual) {
    if (!rail || railMaximum() < 2) return;
    if (manual) serviceMotion.pause();
    const points = railPositions();
    const current = rail.scrollLeft;
    let target = direction > 0 ? points.find((x) => x > current + 3) : points.filter((x) => x < current - 3).pop();
    const wraps = target === undefined;
    if (wraps) target = direction > 0 ? 0 : railMaximum();
    scrollRail(target, !reduced.matches && !wraps);
  }
  function scheduleService() {
    cancel(serviceTimer);
    if (!serviceMotion.state.running) return;
    serviceTimer = later(() => { if (serviceMotion.state.running) { advanceService(1, false); scheduleService(); } }, 7000);
  }
  serviceMotion = motion(serviceRegion, q('[data-service-toggle]'), 'service carousel',
    () => railMaximum() > 2, scheduleService,
    () => { cancel(serviceTimer); serviceTimer = null; if (rail) scrollRail(rail.scrollLeft, false); }, true);
  listen(servicePrev, 'click', () => advanceService(-1, true));
  listen(serviceNext, 'click', () => advanceService(1, true));
  listen(rail, 'pointerdown', () => serviceMotion.pause(), { passive: true });
  listen(rail, 'wheel', () => serviceMotion.pause(), { passive: true });
  listen(rail, 'keydown', (event) => {
    if (event.target !== rail || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault(); serviceMotion.pause();
    if (event.key === 'Home' || event.key === 'End') scrollRail(event.key === 'Home' ? 0 : railMaximum(), false);
    else advanceService(event.key === 'ArrowRight' ? 1 : -1, true);
  });

  /* REVIEWS: only vetted fields become text nodes. No fabricated fallback. */
  const stage = q('[data-review-stage]');
  const reviewStatus = q('[data-review-status]');
  const reviewEmpty = q('[data-review-empty]');
  const reviewPrev = q('[data-review-prev]');
  const reviewNext = q('[data-review-next]');
  const reviewRegion = stage && (stage.closest('section') || stage.parentElement);
  let reviewCards = [];
  let reviewPage = 0;
  let reviewSize = 1;
  let reviewTimer = null;
  let reviewFadeTimer = null;
  let reviewPending = null;
  let reviewMotion;
  function pageCount() { return Math.ceil(reviewCards.length / reviewSize); }
  function stopReviewFade() {
    cancel(reviewFadeTimer); reviewFadeTimer = null; reviewPending = null;
    if (stage) { stage.classList.remove('is-fading'); stage.setAttribute('aria-busy', 'false'); }
  }
  function renderReviewPage(manual) {
    if (!stage) return;
    const count = reviewCards.length;
    const start = reviewPage * reviewSize;
    reviewCards.forEach((card, index) => {
      const show = index >= start && index < start + reviewSize;
      card.hidden = !show;
      // Author CSS sets display:flex; an explicit display:none preserves hidden
      // semantics even if the browser's default [hidden] rule is overridden.
      card.style.display = show ? '' : 'none';
      card.setAttribute('aria-hidden', show ? 'false' : 'true');
    });
    stage.hidden = !count; stage.style.display = count ? '' : 'none';
    stage.style.gridTemplateColumns = 'repeat(' + reviewSize + ', minmax(0, 1fr))';
    stage.setAttribute('aria-live', 'off');
    if (reviewEmpty) reviewEmpty.hidden = Boolean(count);
    if (reviewStatus) {
      reviewStatus.setAttribute('aria-live', manual ? 'polite' : 'off');
      reviewStatus.setAttribute('aria-atomic', 'true');
      reviewStatus.textContent = count ? 'Reviews ' + (start + 1) + '–' + Math.min(start + reviewSize, count) + ' of ' + count : '';
    }
    if (reviewPrev) reviewPrev.disabled = pageCount() < 2;
    if (reviewNext) reviewNext.disabled = pageCount() < 2;
  }
  function scheduleReviews() {
    cancel(reviewTimer);
    if (!reviewMotion.state.running) return;
    reviewTimer = later(() => { if (reviewMotion.state.running) advanceReview(1, false); }, 10000);
  }
  function advanceReview(direction, manual) {
    if (pageCount() < 2) return;
    const target = ((reviewPending === null ? reviewPage : reviewPending) + direction + pageCount()) % pageCount();
    if (manual) reviewMotion.pause();
    stopReviewFade();
    if (reduced.matches) { reviewPage = target; renderReviewPage(manual); scheduleReviews(); return; }
    // Ten seconds between automatic transition starts, including the fade.
    if (!manual) scheduleReviews();
    reviewPending = target;
    stage.classList.add('is-fading'); stage.setAttribute('aria-busy', 'true');
    reviewFadeTimer = later(() => {
      reviewPage = target; reviewPending = null; renderReviewPage(manual);
      stage.classList.remove('is-fading'); stage.setAttribute('aria-busy', 'false');
      reviewFadeTimer = later(() => { reviewFadeTimer = null; }, 450);
    }, 450);
  }
  reviewMotion = motion(reviewRegion, q('[data-review-toggle]'), 'review rotation',
    () => Boolean(stage && pageCount() > 1), scheduleReviews,
    () => { cancel(reviewTimer); reviewTimer = null; stopReviewFade(); }, true);
  listen(reviewPrev, 'click', () => advanceReview(-1, true));
  listen(reviewNext, 'click', () => advanceReview(1, true));

  function element(tag, className, text) {
    const node = doc.createElement(tag); node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function setReviews(records) {
    if (destroyed || !stage) return;
    stopReviewFade(); cancel(reviewTimer); reviewTimer = null;
    const cards = [];
    if (Array.isArray(records)) records.forEach((record) => {
      if (!record || typeof record !== 'object' || typeof record.name !== 'string' || !record.name.trim() ||
          !Number.isInteger(record.stars) || record.stars < 1 || record.stars > 5 ||
          typeof record.hasComment !== 'boolean' || record.sourceUrl !== GOOGLE_SOURCE) return;
      const name = record.name.trim().slice(0, 180);
      let excerpt = typeof record.excerpt === 'string' ? record.excerpt.trim().replace(/\s+/g, ' ') : '';
      const words = excerpt ? excerpt.split(' ') : [];
      if (words.length > 25) excerpt = words.slice(0, 25).join(' ') + '…';
      const hasComment = record.hasComment && Boolean(excerpt);
      const card = element('article', 'hm-review-card');
      const stars = element('p', 'hm-review-stars', '★'.repeat(record.stars) + '☆'.repeat(5 - record.stars));
      stars.setAttribute('role', 'img'); stars.setAttribute('aria-label', record.stars + ' out of 5 stars');
      card.appendChild(stars);
      if (hasComment) {
        card.appendChild(element('p', 'hm-review-label', 'Google review excerpt'));
        card.appendChild(element('blockquote', 'hm-review-quote', excerpt));
      } else card.appendChild(element('p', 'hm-review-rating-only', record.stars + '-star Google rating'));
      card.appendChild(element('p', 'hm-review-author', name));
      const link = element('a', 'hm-review-link', 'Read reviews on Google');
      link.href = record.sourceUrl; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.appendChild(link); cards.push(card);
    });
    reviewCards = cards; reviewPage = 0;
    while (stage.firstChild) stage.removeChild(stage.firstChild);
    cards.forEach((card) => stage.appendChild(card));
    reviewSize = layoutRoot && layoutRoot.getBoundingClientRect().width >= 900 ? 3 : 1;
    renderReviewPage(false); reviewMotion.sync();
    if (reviewMotion.state.running) scheduleReviews();
  }

  function resize() {
    if (destroyed) return;
    const rootWidth = layoutRoot ? layoutRoot.getBoundingClientRect().width : 0;
    const nextSize = rootWidth >= 900 ? 3 : 1;
    if (nextSize !== reviewSize) {
      const first = reviewPage * reviewSize;
      stopReviewFade(); reviewSize = nextSize;
      reviewPage = Math.floor(first / reviewSize);
      renderReviewPage(false);
    }
    if (servicePrev) servicePrev.disabled = railMaximum() < 2;
    if (serviceNext) serviceNext.disabled = railMaximum() < 2;
    try { resizeWater(); if (waterReady && !heroMotion.state.running) drawWater(); } catch (_) { failWater('resize'); }
    motions.forEach((item) => item.sync());
  }
  listen(doc, 'visibilitychange', () => motions.forEach((item) => item.sync()));
  const preferenceChanged = () => {
    if (reduced.matches) motions.forEach((item) => item.pause());
    else motions.forEach((item) => item.sync()); // Never silently undo a pause.
  };
  if (reduced.addEventListener) listen(reduced, 'change', preferenceChanged);
  else if (reduced.addListener) { reduced.addListener(preferenceChanged); cleanups.push(() => reduced.removeListener(preferenceChanged)); }
  if (win.ResizeObserver) {
    const observer = new win.ResizeObserver(resize);
    [layoutRoot, hero, rail].filter(Boolean).forEach((node) => observer.observe(node));
    cleanups.push(() => observer.disconnect());
  } else listen(win, 'resize', resize, { passive: true });
  if (!intersection) {
    const check = () => { watchers.forEach((update, node) => update(visible(node))); };
    listen(win, 'scroll', check, { passive: true }); listen(win, 'resize', check, { passive: true });
  }
  setReviews([]);
  resize();
  motions.forEach((item) => item.sync());

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    motions.forEach((item) => item.pause());
    cleanups.splice(0).reverse().forEach((cleanup) => cleanup());
    timers.forEach((id) => win.clearTimeout(id)); timers.clear();
    stopWaterFrame();
    if (image) { image.onload = image.onerror = null; if (image.removeAttribute) image.removeAttribute('src'); }
    if (gl) {
      try {
        if (texture) gl.deleteTexture(texture);
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
        shaderList.forEach((shader) => gl.deleteShader(shader));
        const release = gl.getExtension('WEBGL_lose_context'); if (release) release.loseContext();
      } catch (_) { /* A lost context has already released its resources. */ }
    }
    watchers.clear(); reviewCards = []; shaderList = []; gl = null;
  }
  return { setReviews, destroy };
}
