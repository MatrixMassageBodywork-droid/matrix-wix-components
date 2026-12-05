# Christmas and holiday gifts in Salem, Wisconsin

The current source candidate is **review-7** for `/christmas-holiday-gifts-salem-wi`.

This revision keeps the existing Matrix template and adds small white perimeter string lights, a fine muted-green cord, one evergreen sprig and one ivory bow. Gentle opacity-only twinkling uses staggered animation periods. The bow sits above the existing illustration caption. Customer copy, links, editable fields, offer data and commercial behavior are unchanged.

## Integration

- Custom-element tag: `matrix-christmas-holiday-page`
- Wix element selector: `#matrixChristmasHoliday`
- Input attribute: `landing-data`, containing the selected public view as JSON
- Current source candidate: `review-7/renderer.js`
- Shared source: `body.html`, `style.css`, `data-runtime.js`, `dom-runtime.js`
- Editable defaults: `fields.json`, `default-offers.json`
- Pure exports: `renderSeoMarkup(view)` and `renderFaqSchema(view)` from `seo-markup.js`

The renderer retains 101 editable default fields and expandable offer cards. The server-selected view controls the theme, visibility, offer eligibility and pickup state. Prices and service durations are displayed only from authorized public offer data.

## Decoration behavior

The decorations are hidden by default and enabled only when the existing page theme is `holiday`. The normal scheduled change to a winter theme therefore removes them. The top strand sits inside the hero below the optional urgency bar; the remaining thin strips follow the component edges as its content grows. Decorative wrappers are hidden from assistive technology and do not receive pointer events. A hero photo override hides the small illustration accents.

Reduced-motion preferences disable twinkling and retain steady lights. The decorations use CSS gradients and borders without new assets, external requests or JavaScript timers. Existing page spacing and content flow are preserved.

## Verification and deployment status

**SOURCE CANDIDATE / STATIC CHECKED / NOT INSTALLED / NOT VISUALLY VERIFIED / NOT PUBLISHED.**

Review-7 passed the Matrix builder, 12 pure rendering checks and 13 focused static decoration checks. Source comparison confirms that the original non-decorative markup and template CSS are preserved, and that the runtime logic, all 101 editable fields and four default public offers are unchanged. These checks do not establish the appearance of the lights or caption clearance in the native Wix preview.

The latest verified installed draft remains **review-5, Wix draft revision 1462**. Its desktop and 320 px mobile preview passed, including clear CSS-drawn arrow icons and exact renderer/SEO source readback. The latest published Wix revision remains **1452**. This source save does not install, publish or merge the candidate.

Native desktop/mobile review of the perimeter lights, bow, animation, reduced-motion appearance, content clearance, CTA placement and clicks is pending. Earlier public review-3, review-4 and review-5 artifacts remain unchanged. Review-6 was a superseded local decorative candidate; review-7 adds the caption-clearance position adjustment.

See `review-7/qa-receipt.json`, `review-7/decor-qa-receipt.json` and `review-7/build-manifest.json` for the scoped verification record.
