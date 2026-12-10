# Virtual Care fit diagnosis and bounded mobile spacing candidate

## Outcome

The 4,916 px native Preview allocation is not evidence that the new page needs a parent-height observer. The latest verified project checkpoint records the same 4,916 px desktop Preview frame on `/health-wellness`, while the corresponding published custom element grew and shrank naturally with zero footer gap. Wix documents that Editor and Preview place custom elements inside an iframe and can display different layout from the live page.

Keep the current Virtual Care renderer and the guarded page controller. The renderer already applies `display:block`, `width:100%`, `min-width:0`, `height:auto`, and `min-height:0!important` to the new custom-element host. Its content height is already responding naturally. Do not replace this with a measured desktop height, negative margin, iframe-parent DOM access, or the superseded explicit-height observer.

The only additional source prepared here is the exact current production mobile-spacing rule translated to the new page, section, and element IDs. It prevents the inherited mobile bottom margin from adding space after the new element. It is **not installed**, and it does **not claim to eliminate the Editor/Preview iframe allocation**.

## Exact candidate

`virtual-care-mobile-footer-spacing.html` contains one style rule:

```html
<style id="matrix-virtual-care-mobile-footer-spacing">body.device-mobile-optimized #oxim2 #comp-mxgt4nj4 #comp-mxgt4njm{margin-bottom:0!important}</style>
```

The selector has four conditions: mobile-optimized body, new page `oxim2`, its section `comp-mxgt4nj4`, and its custom element `comp-mxgt4njm`. It cannot match the existing hub IDs. No renderer, shared CSS, font, color, layout template, hub embed, or parent dimension is changed.

Use a separate embed if installation is approved: name `Virtual Care mobile footer spacing`, HEAD, ESSENTIAL, load once. The reviewable default is disabled. The existing embed is not an update target. These are proposed settings, not an API request body; create/update request schemas must be verified before any connector mutation. Saving custom code enabled may affect a live surface separately from the editor's Publish button, so the source package itself performs no installation.

## Sources and current evidence

- Existing production embed: `d393a473-9eb3-4677-9ba5-796b06621cd7`, revision `1`, enabled, HEAD, ESSENTIAL, load once. Fresh API GET returned the complete source in `FIT_DIAGNOSIS.json`. No `pageFilter` was returned; scope is enforced by its CSS selector.
- Latest canonical checkpoint: [Matrix MyWellness — Draft Connection QA Receipt](https://docs.google.com/document/d/1L42Zn_4oUUiaPtz0MfcVF1X0Th8jZZBudGGIhhdGUBc/edit), modified December 9, 2026 at 20:26:09 UTC, final published revision 1708. Its final entry supersedes the earlier explicit-height investigation.
- Approved package architecture: [README at 8e2e600](https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/blob/8e2e600240d419c576a2ae2b116055657855ebe0/pages/wellness/mywellness/sheet-adapter-r1-2026-12-09/README.md).
- [Wix custom-element layout guidance](https://support.wix.com/en/article/wix-editor-adding-a-custom-element-to-your-site) distinguishes Editor/Preview iframe rendering and recommends published/test-site inspection for actual live appearance.
- [Wix mobile custom-element guidance](https://support.wix.com/en/article/wix-editor-adding-embeds-and-custom-elements-to-your-mobile-site) makes the same distinction for mobile.

The root operator's new-page Preview measurement is 4,916 px allocated versus 3,505.76245 px content, at inner width 1,521.6 px. The footer begins at the allocation's bottom. The inference is that this reproduces the documented Preview behavior. The new page's published/test-site fit has **not been verified**.

## Deterministic native QA

Only native browser inspection remains; there is no source change needed to repeat these measurements. Use the already opened Virtual Care page and Preview. Preserve the native element source pin and tag, both checkout release gates, the hub source and embed, and all unrelated pages.

1. In the current Preview, verify tag `MATRIX-VIRTUAL-CARE-PAGE`, `data-content-status="loaded"`, the four care cards and four membership cards, and disabled Get Started controls. Record a full-height screenshot before opening a FAQ.
2. At desktop width 1536, then mobile widths 390 and 320, capture the outer Wix document and custom-element document separately. `measure-current-document.js` is an optional read-only probe for each current document; it does not traverse iframe boundaries. Record the actual viewport width returned by the page.
3. At each width, start with all three FAQ entries closed. Open the longest FAQ, then close it. Capture content height and overflow in all three states. Expected: the content grows and returns to its original height within 1 px; no horizontal clipping or overlap; all three FAQ entries remain operable. A retained outer Preview iframe allocation is recorded as an environment limitation, not a published-layout failure.
4. If an already-authorized test site or live-rendered release candidate is available, run the same closed → open → closed sequence at 1536, 390, and 320. Do not create or publish a test release merely to run this check without the required release authorization. Confirm whether the custom element is inline in the page document rather than the Preview iframe.
5. On that live-rendered surface, measure host bottom, content bottom, containing section bottom, and footer top in the same document. Expected: no clipping; content returns within 1 px after close; host/content and section/host excess are at most 1 px; footer separation matches the verified hub baseline (approximately zero). Mobile `margin-bottom` for the new element should be 0 px when the separate scoped rule is active.
6. Capture the existing hub read-only at the same widths as a regression reference. Its approved renderer, embed revision, visual appearance, and published fit must remain unchanged.

### Stop conditions and exact evidence to return

If the live-rendered page still has a gap, do not add or guess a height. Return the page URL/surface type, viewport, screenshot, the helper's boxes and computed styles for the new element/section/page, FAQ state, and whether the footer gap is inside or outside the host. That evidence identifies the precise native constraint for the next bounded correction. A hidden or missing element, wrong tag, changed release gate, or changed hub source is also a stop condition.

## Status

**SAVED:** source-only candidate and read-only QA helper. **VERIFIED:** exact approved embed, current renderer host sizing, source scope, latest checkpoint, and Wix Preview/live distinction. **TESTED:** no native tests by this source-only agent; root's prior Preview observations are identified as such. **PUBLISHED/RELEASED:** nothing in this package. **NOT TESTED:** new-page live/test-site footer fit and candidate mobile rule on that surface.
