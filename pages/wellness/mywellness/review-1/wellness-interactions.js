/* MATRIX MyWellness public-page interactions. No network, checkout or account state. */
function initMatrixWellness(root) {
  'use strict';
  if (!root || typeof root.querySelector !== 'function' || !root.ownerDocument) {
    throw new TypeError('A MyWellness page root is required.');
  }
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  if (!win) throw new TypeError('The MyWellness page must belong to a browser document.');
  if (typeof root.__matrixWellnessCleanup === 'function') root.__matrixWellnessCleanup();

  const q = (selector) => root.querySelector(selector);
  const all = (selector) => Array.from(root.querySelectorAll(selector));
  const layoutRoot = typeof root.getBoundingClientRect === 'function' ? root : root.host;
  const cleanups = [];
  const timers = new Set();
  const motions = [];
  const carousels = [];
  const watchers = new Map();
  const reduced = win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  let destroyed = false;

  function listen(node, type, handler, options) {
    if (!node || !node.addEventListener) return;
    node.addEventListener(type, handler, options);
    cleanups.push(() => node.removeEventListener(type, handler, options));
  }
  function later(handler, delay) {
    const timer = win.setTimeout(() => {
      timers.delete(timer);
      if (!destroyed) handler();
    }, delay);
    timers.add(timer);
    return timer;
  }
  function cancel(timer) {
    if (timer == null) return;
    win.clearTimeout(timer);
    timers.delete(timer);
  }
  function visible(node) {
    if (!node || !node.getBoundingClientRect) return false;
    const box = node.getBoundingClientRect();
    return box.width > 0 && box.height > 0 && box.bottom > 0 && box.right > 0 &&
      box.top < win.innerHeight && box.left < win.innerWidth;
  }
  const intersection = win.IntersectionObserver ? new win.IntersectionObserver((entries) => {
    if (destroyed) return;
    entries.forEach((entry) => {
      const update = watchers.get(entry.target);
      if (update) update(entry.isIntersecting && entry.intersectionRatio > 0);
    });
  }, { threshold: [0, 0.01] }) : null;
  if (intersection) cleanups.push(() => intersection.disconnect());

  function motion(region, toggle, label, available, start, stop, pauseOnHover) {
    const state = {
      paused: Boolean(reduced.matches) || !toggle,
      visible: visible(region),
      hovered: false,
      running: false
    };
    let pointerIntent = null;
    function sync() {
      const canAnimate = Boolean(available());
      const running = !destroyed && canAnimate && !state.paused && state.visible &&
        !state.hovered && !doc.hidden;
      if (running !== state.running) {
        state.running = running;
        if (running) start(); else stop();
      }
      if (toggle) {
        toggle.disabled = !canAnimate;
        toggle.textContent = state.paused ?
          'Play' + (label === 'background animation' ? ' animation' : '') :
          (toggle.getAttribute('data-pause-label') ||
            'Pause' + (label === 'background animation' ? ' animation' : ''));
        toggle.setAttribute('aria-label', (state.paused ? 'Play ' : 'Pause ') + label);
      }
      if (region) region.setAttribute('data-motion-state',
        state.paused ? 'paused' : state.running ? 'playing' : 'suspended');
    }
    const control = {
      state,
      sync,
      pause() {
        state.paused = true;
        stop();
        sync();
      }
    };
    motions.push(control);
    watchers.set(region, (isVisible) => { state.visible = isVisible; sync(); });
    if (intersection) intersection.observe(region);

    // Focus/manual pauses persist until an explicit Play action.
    listen(region, 'focusin', () => control.pause());
    if (pauseOnHover) {
      listen(region, 'pointerenter', (event) => {
        if (!event.pointerType || event.pointerType === 'mouse') {
          state.hovered = true;
          sync();
        }
      });
      listen(region, 'pointerleave', () => { state.hovered = false; sync(); });
    }
    // Remember intent before focusin pauses the region. A pointer Pause must not
    // turn into Play merely because the button received focus first.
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

  // The authored CSS owns the decorative water keyframes. This controller only
  // starts or pauses them; the reduced-motion CSS remains authoritative.
  const hero = q('.mw-hero');
  const water = hero && hero.querySelector('.mw-water');
  if (hero && water) {
    water.style.animationPlayState = 'paused';
    motion(hero, hero.querySelector('[data-hero-toggle]'), 'background animation',
      () => true,
      () => { water.style.animationPlayState = reduced.matches ? 'paused' : 'running'; },
      () => { water.style.animationPlayState = 'paused'; }, false);
  }

  // Every rail owns its timer, controls, scroll coordinates and pause state.
  all('[data-carousel]').forEach((region) => {
    const rail = region.querySelector('[data-rail]');
    if (!rail) return;
    const prev = region.querySelector('[data-prev]');
    const next = region.querySelector('[data-next]');
    const toggle = region.querySelector('[data-motion-toggle]');
    const label = rail.getAttribute('aria-label') || 'care options carousel';
    let timer = null;
    let control;

    function maximum() { return Math.max(0, rail.scrollWidth - rail.clientWidth); }
    function positions() {
      const box = rail.getBoundingClientRect();
      const max = maximum();
      const cards = Array.from(rail.querySelectorAll('[data-card]'));
      const points = cards.map((card) => Math.max(0, Math.min(max,
        card.getBoundingClientRect().left - box.left + rail.scrollLeft - (rail.clientLeft || 0))));
      return [...new Set([0, ...points, max])].sort((a, b) => a - b);
    }
    function scrollTo(left, animate) {
      const prior = rail.style.scrollBehavior;
      if (!animate) rail.style.scrollBehavior = 'auto';
      if (rail.scrollTo) rail.scrollTo({ left, behavior: animate ? 'smooth' : 'auto' });
      else rail.scrollLeft = left;
      rail.style.scrollBehavior = prior;
    }
    function advance(direction, manual) {
      if (manual) control.pause();
      if (maximum() < 2) return;
      const points = positions();
      const current = rail.scrollLeft;
      let target = direction > 0 ? points.find((point) => point > current + 3) :
        points.filter((point) => point < current - 3).pop();
      const wraps = target === undefined;
      if (wraps) target = direction > 0 ? 0 : maximum();
      scrollTo(target, !reduced.matches && !wraps);
    }
    function schedule() {
      cancel(timer);
      timer = null;
      if (!control.state.running) return;
      timer = later(() => {
        if (control.state.running) {
          advance(1, false);
          schedule();
        }
      }, 7000);
    }
    control = motion(region, toggle, label, () => maximum() > 2, schedule, () => {
      cancel(timer);
      timer = null;
      scrollTo(rail.scrollLeft, false);
    }, true);

    listen(prev, 'click', () => advance(-1, true));
    listen(next, 'click', () => advance(1, true));
    listen(rail, 'pointerdown', () => control.pause(), { passive: true });
    listen(rail, 'wheel', () => control.pause(), { passive: true });
    listen(rail, 'keydown', (event) => {
      if (event.target !== rail || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      control.pause();
      if (event.key === 'Home' || event.key === 'End') {
        scrollTo(event.key === 'Home' ? 0 : maximum(), false);
      } else advance(event.key === 'ArrowRight' ? 1 : -1, true);
    });
    carousels.push({
      rail,
      refresh() {
        const disabled = maximum() < 2;
        if (prev) prev.disabled = disabled;
        if (next) next.disabled = disabled;
        control.sync();
      }
    });
  });

  // Each service remains a normal details element without JavaScript. Fragment
  // links progressively enhance that native content with opening and focus.
  const serviceDetails = new Map(all('details[data-service-detail]')
    .filter((detail) => detail.id).map((detail) => [detail.id, detail]));
  function detailForHash(hash) {
    if (!hash || hash.charAt(0) !== '#') return null;
    try { return serviceDetails.get(decodeURIComponent(hash.slice(1))) || null; }
    catch (_) { return null; }
  }
  function revealDetail(hash, shouldScroll) {
    const detail = detailForHash(hash);
    if (!detail || destroyed) return false;
    detail.open = true;
    let parent = detail.parentElement;
    while (parent && parent !== root) {
      if (parent.tagName === 'DETAILS') parent.open = true;
      parent = parent.parentElement;
    }
    const summary = Array.from(detail.children).find((child) => child.tagName === 'SUMMARY');
    if (summary && summary.focus) summary.focus({ preventScroll: true });
    if (shouldScroll && detail.scrollIntoView) {
      detail.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'auto' : 'smooth' });
    }
    return true;
  }
  listen(root, 'click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const origin = event.target && event.target.nodeType === 1 ? event.target : event.target && event.target.parentElement;
    const anchor = origin && origin.closest ? origin.closest('a[href]') : null;
    if (!anchor || !root.contains(anchor) || anchor.hasAttribute('download') || anchor.target === '_blank') return;
    const hash = anchor.getAttribute('href');
    if (!detailForHash(hash)) return;
    event.preventDefault();
    if (win.location.hash !== hash) {
      try {
        // Preserve any native router state while adding a same-document history
        // entry. A hashchange listener also handles ordinary browser navigation.
        win.history.pushState(win.history.state, '', hash);
      } catch (_) { win.location.hash = hash; }
    }
    revealDetail(hash, true);
  });
  const revealCurrentHash = () => revealDetail(win.location.hash, true);
  listen(win, 'hashchange', revealCurrentHash);
  listen(win, 'popstate', revealCurrentHash);

  function refresh() {
    if (destroyed) return;
    carousels.forEach((carousel) => carousel.refresh());
    motions.forEach((control) => control.sync());
  }
  listen(doc, 'visibilitychange', () => motions.forEach((control) => control.sync()));
  const preferenceChanged = () => {
    if (reduced.matches) motions.forEach((control) => control.pause());
    else motions.forEach((control) => control.sync());
  };
  if (reduced.addEventListener) listen(reduced, 'change', preferenceChanged);
  else if (reduced.addListener) {
    reduced.addListener(preferenceChanged);
    cleanups.push(() => reduced.removeListener(preferenceChanged));
  }
  if (win.ResizeObserver) {
    const observer = new win.ResizeObserver(refresh);
    [layoutRoot, hero, ...carousels.map((carousel) => carousel.rail)]
      .filter(Boolean).forEach((node) => observer.observe(node));
    cleanups.push(() => observer.disconnect());
  } else listen(win, 'resize', refresh, { passive: true });
  if (!intersection) {
    const checkVisibility = () => {
      watchers.forEach((update, node) => update(visible(node)));
    };
    listen(win, 'scroll', checkVisibility, { passive: true });
    listen(win, 'resize', checkVisibility, { passive: true });
  }

  refresh();
  if (detailForHash(win.location.hash)) later(revealCurrentHash, 0);

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    motions.forEach((control) => control.pause());
    cleanups.splice(0).reverse().forEach((cleanup) => cleanup());
    timers.forEach((timer) => win.clearTimeout(timer));
    timers.clear();
    watchers.clear();
    serviceDetails.clear();
    if (root.__matrixWellnessCleanup === destroy) delete root.__matrixWellnessCleanup;
  }
  root.__matrixWellnessCleanup = destroy;
  return destroy;
}
