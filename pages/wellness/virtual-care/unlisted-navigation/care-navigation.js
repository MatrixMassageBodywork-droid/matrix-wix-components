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
  }  ${barSelector} { background: #101719; border-color: #997f5a; color: #f5f2eb; }
  ${barSelector} .care-nav-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0 16px; padding: 0 12px; }
  ${barSelector} .care-nav-track { display: contents; }
  ${barSelector} a { min-height: 44px; color: #f5f2eb; margin: 0; border: 0; border-radius: 0; padding: 0 8px; white-space: normal; text-align: center; }
  ${barSelector} .care-nav-portal { margin: 0; color: #e6d1af; }
  ${barSelector} a[aria-current="page"], ${barSelector} a:hover { background: transparent; color: #e6d1af; text-decoration: underline; text-decoration-color: #c5a574; text-underline-offset: 6px; }
  ${barSelector} a:focus-visible { outline: 2px solid #e6d1af; }
  @media (max-width: 600px) {
    ${barSelector} .care-nav-inner { display: grid; grid-template-columns: repeat(6,minmax(0,1fr)); gap: 0; padding: 0 4px; }
    ${barSelector} a { grid-column: span 2; padding: 4px 2px; font-size: 13px; overflow-wrap: anywhere; }
    ${barSelector} a:nth-child(4), ${barSelector} .care-nav-portal { grid-column: span 3; }
  }

/* The scope exists only while a page-local wellness element is mounted. */
main[data-matrix-wellness-theme] {
  & .matrix-native-hero { padding: clamp(22px,5vw,64px) 24px; background: var(--well-hero); }
  & .matrix-native-hero .mvo-logo { margin-bottom: 0; }
  & #p1p8f section.wixui-section { background: var(--well-surface); }
  & #p1p8f section [data-testid="colorUnderlay"] { background: transparent; }
  & #p1p8f .wixui-box { background: var(--well-card); border: 1px solid var(--well-gold); }
  & #p1p8f [data-testid="richTextElement"] :is(h1,h2,h3,p,span) { color: var(--well-text) !important; }
  & #p1p8f [data-testid="richTextElement"] :is(h1,h2,h3) { font: 400 clamp(26px,4vw,56px)/1.15 Georgia,serif; }
  & #p1p8f button[data-testid="buttonContent"] { background: var(--well-gold); color: var(--well-ink); }

  --well-ink: #080b0d;
  --well-card: #101719;
  --well-ivory: #f5f2eb;
  --well-text: #e2ebee;
  --well-gold: #c5a574;
  --well-light-gold: #e6d1af;
  --well-surface: radial-gradient(ellipse at 84% 0%, #064a5c 0%, #080b0d 48%, #080b0d 100%);
  --well-hero: radial-gradient(ellipse at 42% 36%, #005d73 0%, #073b4b 36%, #080b0d 82%);
  & .mvo-hero { background: var(--well-hero); }
  & .mvo-hero-water {
    inset: -15%; opacity: .76; mix-blend-mode: screen;
    background: radial-gradient(ellipse at 33% 24%, #00b4ca40, transparent 48%), repeating-radial-gradient(ellipse at 74% 65%, #40d0e228 0, transparent 16px, #008aa738 25px, transparent 62px);
  }
  & .mvo-hero-water::before { content: ""; position: absolute; inset: 0; background: url("https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg/v1/fit/w_1280,h_1280,q_60/brand-water.webp") center/cover; filter: grayscale(1); opacity: .16; mix-blend-mode: soft-light; }
  & .mvo-hero::before { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: -1; opacity: .18; filter: grayscale(1); background: linear-gradient(100deg,#131919c0,#172322b0,#131919c0),url("https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/room-1200.webp") center 52%/cover; }
  & .mvo-logo { position: relative; width: min(610px, 100%); height: auto; aspect-ratio: 1350/445; overflow: hidden; margin: 0 auto 24px; padding: 0; background: transparent; border: 0; box-shadow: none; }
  & .mvo-logo img { position: absolute; inset: -56.1798% auto auto -4.4444%; width: 107.2593%; max-width: none; height: auto; object-fit: initial; }
  & :is(.mvo,.matrix-mywellness) { background: var(--well-ink); color: var(--well-text); }
  & :is(.mvo-cream,.mvo-white,.mvo-combos,.mvc-picker-wrap,.mvc-results,.mvo-intro,.mw-section) { background: var(--well-surface); color: var(--well-text); }
  & :is(.mvo,.matrix-mywellness) :is(h1,h2,h3,h4,summary,.mvc-plan-name,.mvc-card-price b,.mvo-plan-price strong,.mw-price) { color: var(--well-ivory); }
  & :is(.mvo,.matrix-mywellness) :is(p,li,dd,dt,td,.mvc-card-desc,.mvc-card-price,.mvc-search-label,.mvc-live,.mvc-understanding,.mvo-faq details > div,.mw-total,.mw-membership-terms) { color: var(--well-text); }
  & :is(.mvo,.matrix-mywellness) :is(.mw-kicker,.mw-lead,.mvo-eyebrow,.mvo-hero-lead,.mvo-lead,.mvc-label,.mvo-plan-tag,.mvo-price-label,.mvo-fast-facts strong,.mvc-conditional) { color: var(--well-light-gold); }
  & :is(.mw-card,.mw-plan,.mw-steps > *, .mw-pillar-grid > *, .mvc-plan,.mvo-plan,.mvo-faq details,.mvo-care-support,.mvo-fast-facts p,.mvo-fees,.mvo-price-box,.mvo-alert,.mvc-selection-bar,.mvo-steps,.mw-strip) { background: var(--well-card); border: 1px solid var(--well-gold); color: var(--well-text); }
  & .mw-card-body { background: var(--well-card); }
  & .mw-care .mw-art { background: radial-gradient(ellipse at 50% 52%,#08687e,#183c49 48%,#17272e); color: var(--well-light-gold); }
  & :is(.mvc-plan:has(input:checked),.mvc-filter.is-active) { background: #1d282a; border: 2px solid var(--well-gold); color: var(--well-light-gold); }
  & :is(.mvc-card-hint,.mvc-yes,.mvo-detail a,.mw-card-body a,.mvo-text-link) { color: #81dce4 !important; }
  & :is(.mvo,.matrix-mywellness) :is(.mvo-btn,.mw-button,.mvc-filter,.mvc-clear,.mw-controls button,.mvo-jump a) { background: transparent; color: var(--well-light-gold) !important; border: 1px solid var(--well-gold); border-radius: 2px; min-height: 44px; }
  & :is(.mvo,.matrix-mywellness) :is(.mvo-btn-gold,.mvo-btn-plan,.mw-light,.mw-plan .mw-button,.mvc-filter.is-active) { background: var(--well-gold); color: var(--well-ink) !important; }
  & :is(.mvo,.matrix-mywellness) :is(.mw-button,.mvo-btn,.mvc-clear,.mvc-filter):hover { border-color: var(--well-light-gold); box-shadow: inset 0 0 0 1px var(--well-gold); }
  & :is(.mvo,.matrix-mywellness) :is(input:not([type=checkbox]),select,.mvc-table th,.mvc-table td) { background: var(--well-card); color: var(--well-text); border-color: #99805e; }
  & .mvc-table th:first-child { background: #192125; color: var(--well-ivory); }
  & .mvo-jump { background: #101719; }
  & .mvo-jump-inner { display: flex; flex-wrap: wrap; justify-content: center; }
  & .mvo-jump a { padding: 9px 10px; }
  & :is(.mvo,.matrix-mywellness) :focus-visible { outline: 2px solid var(--well-light-gold); outline-offset: -2px; }
}
/* Wix's native Pricing Plans repeater keeps its Velo controls and checkout bindings. */
main[data-matrix-wellness-theme] #comp-mxih9op3 {
  background: var(--well-surface);
  & > [data-testid="colorUnderlay"], & > [data-testid="bgLayers"] [data-testid="colorUnderlay"] { background: var(--well-surface); }
  & [data-testid="richTextElement"] :is(h1,h2,h3,p,span) { color: var(--well-text) !important; }
  & [data-testid="richTextElement"] :is(h1,h2,h1 span,h2 span) { font-family: Georgia,serif !important; font-weight: 400; color: var(--well-ivory) !important; }
  & .wixui-repeater__item { --bg: 16,23,25; background: var(--well-card); border: 1px solid var(--well-gold); box-sizing: border-box; min-width: 0; }
  & .wixui-repeater__item > [data-testid="inline-content"] > [data-testid="mesh-container-content"] { display: flex !important; flex-direction: column; align-items: stretch; gap: 12px; min-height: 0; height: auto; padding: clamp(16px,3vw,28px); box-sizing: border-box; }
  & .wixui-repeater__item [data-testid="mesh-container-content"] > [id] { position: relative; inset: auto; align-self: stretch; margin: 0 !important; width: auto !important; max-width: 100%; min-width: 0; }
  & .wixui-repeater__item [id^="comp-mxihzuxs__"] { order: -5; }
  & .wixui-repeater__item [id^="comp-mxiho6l3__"] { order: -4; }
  & .wixui-repeater__item [id^="comp-mxii0bv4__"] { order: -3; }
  & .wixui-repeater__item [id^="comp-mxii0qs9__"] { order: -2; }
  & .wixui-dropdown { color: var(--well-text); }
  & .wixui-dropdown :is(label,select) { color: var(--well-text); }
  & .wixui-dropdown select { background: #101719; border: 1px solid var(--well-gold); min-height: 44px; }
  & [data-testid="buttonContent"] { background: var(--well-gold) !important; color: var(--well-ink) !important; min-height: 48px; }
  & [data-testid="buttonContent"] * { color: var(--well-ink) !important; }
}
`;

  const portalPath = '/my-wellness';
  const pricingPath = '/pricing-plans/plans-pricing';
  const logoURL = 'https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@081916e87081c01eb5a6a90764a70fa856d14eae/pages/wellness/mywellness-public/review-3-turquoise-2026-12-09/assets/matrix-wellness-gold-original.png';

  function nativeHero(page) {
    const hero = document.createElement('div');
    hero.className = 'matrix-native-hero';
    const crop = document.createElement('div');
    crop.className = 'mvo-logo';
    const img = document.createElement('img');
    img.alt = 'MATRIX Wellness & Health';
    img.src = logoURL;
    crop.append(img);
    hero.append(crop);
    page.prepend(hero);
    return hero;
  }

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
      if (!page || (!pages.has(path) && path !== portalPath) || this.page) return;
      this.page = page;
      page.setAttribute('data-matrix-wellness-theme', '');
      const hero = path === portalPath || path === pricingPath ? nativeHero(page) : null;
      if (path === portalPath) {
        const style = document.createElement('style');
        style.textContent = css;
        this.append(style);
        this.dispose = () => {
          style.remove();
          hero.remove();
          page.removeAttribute('data-matrix-wellness-theme');
        };
        return;
      }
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
        hero?.remove();
        if (!page.querySelector(barSelector)) {
          page.removeAttribute('data-matrix-wellness-theme');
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
