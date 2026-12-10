/* Read-only QA helper. Run only against the current, already-observed page DOM.
 * It never crosses an iframe boundary, changes a style, opens a FAQ, or writes state.
 * Capture the result in each relevant document separately.
 */
function measureVirtualCareDocument(document, window) {
  const element = document.querySelector('matrix-virtual-care-page');
  const content = element && element.querySelector('.matrix-mywellness');
  const wrapper = document.getElementById('comp-mxgt4njm');
  const section = document.getElementById('comp-mxgt4nj4');
  const page = document.getElementById('oxim2');
  const footer = document.querySelector('footer, [role="contentinfo"]');
  function box(node) {
    if (!node) return null;
    const rect = node.getBoundingClientRect();
    const css = window.getComputedStyle(node);
    return {
      tag: node.tagName, id: node.id || '',
      top: rect.top, bottom: rect.bottom, width: rect.width, height: rect.height,
      display: css.display, cssHeight: css.height, minHeight: css.minHeight,
      maxHeight: css.maxHeight, marginBottom: css.marginBottom,
      position: css.position, overflowY: css.overflowY,
      inlineStyle: node.getAttribute('style') || ''
    };
  }
  const hostBox = box(element), contentBox = box(content), wrapperBox = box(wrapper);
  const sectionBox = box(section), footerBox = box(footer);
  return {
    surface: element ? 'custom-element-document' : wrapper ? 'outer-wix-document' : 'target-not-found',
    insideFrame: window.self !== window.top,
    viewportWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    contentStatus: element ? element.getAttribute('data-content-status') : null,
    host: hostBox, content: contentBox, wrapper: wrapperBox,
    section: sectionBox, page: box(page), footer: footerBox,
    hostMinusContentBottom: hostBox && contentBox ? hostBox.bottom - contentBox.bottom : null,
    footerMinusWrapperBottom: footerBox && wrapperBox ? footerBox.top - wrapperBox.bottom : null,
    sectionMinusWrapperBottom: sectionBox && wrapperBox ? sectionBox.bottom - wrapperBox.bottom : null,
    openFaqs: content ? Array.from(content.querySelectorAll('.mw-faq details[open]')).length : null,
    faqCount: content ? content.querySelectorAll('.mw-faq details').length : null
  };
}
