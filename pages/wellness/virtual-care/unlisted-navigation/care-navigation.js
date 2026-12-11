(() => {
  'use strict';

  const tag = 'matrix-unlisted-care-nav';
  if (customElements.get(tag)) return;
  const pills = [
    ['Overview', '/health-wellness'],
    ['Care Pathways', '/virtual-care'],
    ['Care Options', '/virtual-care-options'],
    ['Compare Plans', '/compare-wellness-plans'],
    ['Member Portal', '/my-wellness']
  ];
  const pages = new Set([...pills.slice(0, 4).map(item => item[1]), '/pricing-plans/plans-pricing']);
  const marker = 'data-matrix-care-navigation';
  const barSelector = 'nav[' + marker + ']';

  const css = `
  ${barSelector} {
    position: sticky; top: var(--care-header-edge, 0px); z-index: 12;
    width: 100%; min-width: 0; max-width: 100%; box-sizing: border-box;
    background: #f8f6ef; border-block: 1px solid #c8bea7;
    color: #153b3c; font: 600 14px/1.2 Arial, sans-serif;
  }
  ${barSelector} .care-nav-inner {
    box-sizing: border-box; max-width: 1200px; min-width: 0; width: 100%; margin: 0 auto;
    display: flex; align-items: center; gap: 12px; padding: 4px clamp(10px, 3%, 36px);
  }
  ${barSelector} .care-nav-track {
    display: flex; flex: 1 1 0%; align-items: center; gap: 5px;
    min-width: 0; max-width: 100%; overflow-x: auto; overscroll-behavior-x: contain;
    -webkit-overflow-scrolling: touch; scrollbar-width: thin; scrollbar-color: #a49c89 transparent;
  }
  ${barSelector} a {
    display: inline-flex; flex: 0 0 auto; box-sizing: border-box; align-items: center;
    justify-content: center; min-height: 38px; margin: 2px 0; padding: 0 13px;
    border: 1px solid transparent; border-radius: 999px; text-decoration: none;
    color: #214b4c; font: inherit; white-space: nowrap;
  }
  ${barSelector} a:hover { background: #e4ebe5; }
  ${barSelector} a[aria-current="page"] { color: white; background: #17595c; border-color: #17595c; }
  ${barSelector} a:focus-visible { outline: 2px solid #906625; outline-offset: -3px; }
  ${barSelector} .care-nav-portal { margin-left: auto; border-color: #918a73; }
  #PAGES_CONTAINER:has(> ${barSelector}) .mvo-jump {
    top: calc(var(--care-header-edge, 0px) + var(--care-bar-height, 52px));
  }
  #PAGES_CONTAINER:has(> ${barSelector}) :is(.mvo-care,.mvo-combos,[id^="mw-"],#mvc-results) {
    scroll-margin-top: calc(var(--care-header-edge, 0px) + var(--care-bar-height, 52px) + var(--care-jump-height, 0px) + 10px);
  }
  [data-testid="custom-element"]:has(> matrix-unlisted-care-nav) {
    position: absolute !important; width: 1px !important; height: 1px !important;
    margin: 0 !important; pointer-events: none; visibility: hidden;
  }
  @media (max-width: 979px) {
    #main_MF:has(#PAGES_CONTAINER > ${barSelector}) > #BACKGROUND_GROUP > [id^="pageBackground_"],
    #site-root:has(#PAGES_CONTAINER > ${barSelector}) {
      --site-width: 100%; width: 100%; max-width: 100%; min-width: 0;
      box-sizing: border-box; overflow-x: clip;
    }
    #PAGES_CONTAINER:has(> ${barSelector}) section.wixui-section {
      min-width: 0 !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box;
    }
    #PAGES_CONTAINER:has(> ${barSelector}) :is(
      [data-testid="custom-element"]:has(> matrix-mywellness-page),
      matrix-mywellness-page, #TPASection_mxgsmzz6, [data-hook="PackagePicker-wrapper"]
    ) {
      min-width: 0 !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box;
    }
    #PAGES_CONTAINER:has(> ${barSelector}) [data-hook="PackagePicker-wrapper"] ul:has(> [data-hook="plan"]) {
      width: 100% !important; max-width: 100%; min-width: 0; box-sizing: border-box;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)) !important;
    }
    #PAGES_CONTAINER:has(> ${barSelector}) [data-hook="plan"] { min-width: 0; max-width: 100%; box-sizing: border-box; }
    ${barSelector} .care-nav-inner { gap: 6px; }
    ${barSelector} a { min-height: 42px; padding-inline: 11px; }
    ${barSelector} .care-nav-track { scrollbar-width: none; }
    ${barSelector} .care-nav-track::-webkit-scrollbar { display: none; }
  }`;

  function funnelHref(path) {
    const target = new URL(path, location.href);
    if (new URLSearchParams(location.search).has('rc')) target.searchParams.set('rc', 'test-site');
    else target.searchParams.delete('rc');
    return target.pathname + target.search + target.hash;
  }

  function prepareLink(anchor) {
    const raw = anchor.getAttribute('href');
    if (!raw || raw.startsWith('#') || !/^(?:\/[^/]|https?:\/\/)/i.test(raw)) return;
    const url = new URL(raw, location.href);
    if (url.origin !== location.origin || (!new URLSearchParams(location.search).has('rc') && !url.searchParams.has('rc'))) return;
    const next = funnelHref(raw);
    if (anchor.getAttribute('href') !== next) anchor.setAttribute('href', next);
  }

  class CareNavigation extends HTMLElement {
    connectedCallback() {
      const page = this.closest('main#PAGES_CONTAINER');
      const path = location.pathname.replace(/\/$/, '');
      if (!page || !pages.has(path) || this.bar) return;
      this.page = page;
      const nav = document.createElement('nav');
      nav.setAttribute(marker, '');
      nav.setAttribute('aria-label', 'Care and membership navigation');
      const style = document.createElement('style');
      style.textContent = css;
      const inner = document.createElement('div');
      inner.className = 'care-nav-inner';
      const track = document.createElement('div');
      track.className = 'care-nav-track';
      inner.append(track);
      for (const [label, href] of pills) {
        const link = document.createElement('a');
        link.textContent = label;
        link.setAttribute('href', funnelHref(href));
        if (href === path) link.setAttribute('aria-current', 'page');
        if (href === '/my-wellness') {
          link.className = 'care-nav-portal';
          inner.append(link);
        } else track.append(link);
      }
      nav.append(style, inner);
      this.bar = nav;
      page.prepend(nav);
      const selected = track.querySelector('[aria-current="page"]');
      if (selected) track.scrollLeft = Math.max(0, selected.offsetLeft - track.offsetLeft - 8);

      const header = document.querySelector('header#SITE_HEADER') || document.querySelector('header');
      let jump = null;
      const syncSizes = () => {
        if (!this.isConnected) return;
        const top = header && ['sticky', 'fixed'].includes(getComputedStyle(header).position)
          ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
        for (const [key, size] of [['--care-header-edge',top],['--care-bar-height',nav.offsetHeight],['--care-jump-height',jump?.offsetHeight || 0]]) {
          const px = Math.ceil(size) + 'px';
          if (page.style.getPropertyValue(key) !== px) page.style.setProperty(key, px);
        }
      };
      const resize = new ResizeObserver(syncSizes);
      resize.observe(nav);
      if (header) resize.observe(header);
      const observeJump = () => {
        const current = page.querySelector('.mvo-jump');
        if (current === jump) return;
        if (jump) resize.unobserve(jump);
        jump = current;
        if (jump) resize.observe(jump);
        syncSizes();
      };
      const scan = node => {
        if (!(node instanceof Element)) return;
        if (node.matches('a[href]')) prepareLink(node);
        node.querySelectorAll('a[href]').forEach(prepareLink);
      };
      const updates = new MutationObserver(changes => {
        for (const change of changes) {
          if (change.type === 'attributes') prepareLink(change.target);
          else change.addedNodes.forEach(scan);
        }
        observeJump();
      });
      // The site header, footer, shopping cart overlay and member portal are outside this page observer.
      updates.observe(page, {childList:true, subtree:true, attributes:true, attributeFilter:['href']});
      scan(page);
      observeJump();
      syncSizes();
      const beforeClick = event => {
        const link = event.target.closest?.('a[href]');
        if (link) prepareLink(link);
      };
      page.addEventListener('click', beforeClick, true);
      let frame = 0;
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(() => { frame = 0; syncSizes(); });
      };
      window.addEventListener('scroll', onScroll, {passive:true});
      this.dispose = () => {
        updates.disconnect();
        resize.disconnect();
        window.removeEventListener('scroll', onScroll);
        page.removeEventListener('click', beforeClick, true);
        cancelAnimationFrame(frame);
        nav.remove();
        if (!page.querySelector(barSelector)) {
          ['--care-header-edge','--care-bar-height','--care-jump-height'].forEach(key => page.style.removeProperty(key));
        }
      };
    }
    disconnectedCallback() {
      this.dispose?.();
      this.dispose = null;
      this.bar = null;
      this.page = null;
    }
  }
  customElements.define(tag, CareNavigation);
})();
