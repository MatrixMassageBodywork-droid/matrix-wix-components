/* Match the custom-element host to its own content, independent of a stretching Wix flex parent. */
function initMatrixWellnessSizing(host, root) {
  'use strict';
  if (!host || !root || !host.ownerDocument) return () => {};
  const doc = host.ownerDocument;
  const win = doc.defaultView;
  if (!win) return () => {};
  const requestFrame = win.requestAnimationFrame ? win.requestAnimationFrame.bind(win) : (fn) => win.setTimeout(fn, 0);
  const cancelFrame = win.cancelAnimationFrame ? win.cancelAnimationFrame.bind(win) : win.clearTimeout.bind(win);
  let disposed = false;
  let frame = null;
  let observer = null;
  const cleanups = [];
  function listen(node, type, handler, options) {
    if (!node || !node.addEventListener) return;
    node.addEventListener(type, handler, options);
    cleanups.push(() => node.removeEventListener(type, handler, options));
  }
  function measure() {
    if (disposed || !host.isConnected || !root.isConnected) return;
    // Computed layout height is not multiplied by the Editor's visual zoom.
    // Never measure host/parent height: their flex stretching caused the gap.
    const style = win.getComputedStyle(root);
    let height = parseFloat(style.height);
    if (Number.isFinite(height) && style.boxSizing !== 'border-box') {
      height += ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth']
        .reduce((sum, key) => sum + (parseFloat(style[key]) || 0), 0);
    }
    if (!Number.isFinite(height) || height <= 0) height = root.offsetHeight;
    // A hidden or transitioning host can measure zero; retain the last useful height.
    if (!Number.isFinite(height) || height <= 0) return;
    const value = (Math.ceil(height * 64) / 64) + 'px';
    if (host.style.height !== value) host.style.height = value;
  }
  function schedule() {
    if (disposed || frame !== null) return;
    frame = requestFrame(() => { frame = null; measure(); });
  }
  if (win.ResizeObserver) {
    observer = new win.ResizeObserver(schedule);
    // The inner flow box responds to width, text, images, fonts and disclosures.
    // Observing only it avoids a host-height write/observer feedback loop.
    observer.observe(root);
  }
  listen(win, 'resize', schedule, { passive: true });
  listen(root, 'load', schedule, true);
  listen(root, 'error', schedule, true);
  listen(root, 'toggle', schedule, true);
  if (doc.fonts) {
    listen(doc.fonts, 'loadingdone', schedule);
    listen(doc.fonts, 'loadingerror', schedule);
    if (doc.fonts.ready && typeof doc.fonts.ready.then === 'function') {
      doc.fonts.ready.then(schedule, schedule);
    }
  }
  measure();
  schedule();
  return () => {
    if (disposed) return;
    disposed = true;
    if (frame !== null) cancelFrame(frame);
    frame = null;
    if (observer) observer.disconnect();
    cleanups.forEach(fn => fn());
  };
}
if (typeof module !== 'undefined' && module.exports) module.exports = initMatrixWellnessSizing;
