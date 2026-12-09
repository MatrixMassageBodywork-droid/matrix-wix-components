
  // Additive current-source adapter. The original release1688 menu above is the
  // initial/outage fallback. Only the Health & Wellness children can change.
  const mwBrowser = wixWindowFrontend.rendering.env === 'browser';
  const mwPreview = wixWindowFrontend.viewMode === 'Preview';
  let mwMenuSignature = JSON.stringify(MATRIX_MENU.find(item => item.id === 'health').menuItems);
  let mwMenuTimer;
  async function refreshMyWellnessMenu() {
    try {
      const config = await loadMyWellnessConfig({preview:mwPreview,browser:mwBrowser});
      const children = buildMyWellnessMenuItems(config);
      const signature = JSON.stringify(children);
      if (signature !== mwMenuSignature) {
        const menu = $w(wixWindowFrontend.formFactor === 'Mobile' ? '#expandableMenu1' : '#horizontalMenu3');
        menu.menuItems = replaceMyWellnessMenuChildren(menu.menuItems, children);
        mwMenuSignature = signature;
      }
    } catch (_) {
      // Keep the reviewed initial menu or the last validated session menu.
    } finally {
      if (mwBrowser) {
        clearTimeout(mwMenuTimer);
        mwMenuTimer = setTimeout(refreshMyWellnessMenu, 30000);
      }
    }
  }
  await refreshMyWellnessMenu();
