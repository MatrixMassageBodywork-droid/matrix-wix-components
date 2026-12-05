# Christmas and holiday gifts in Salem, Wisconsin

The current source and installed draft are **review-11** for `/christmas-holiday-gifts-salem-wi`.

The existing Matrix template keeps its white perimeter lights, fine muted-green cord, evergreen sprig, ivory bow, and Santa hats and Christmas trees on five main call-to-action buttons. This revision makes the lights visibly twinkle and adds seven small, static six-arm snowflakes: three in the hero artwork and four in the page gutters. Customer copy, links, editable fields, offer data and commercial behavior are unchanged.

## Integration

- Custom-element tag: `matrix-christmas-holiday-page`
- Wix element selector: `#matrixChristmasHoliday`
- Input attribute: `landing-data`, containing the selected public view as JSON
- Current renderer: `review-11/renderer.js`
- Shared source: `body.html`, `style.css`, `data-runtime.js`, `dom-runtime.js`
- Editable defaults: `fields.json`, `default-offers.json`
- Pure exports: `renderSeoMarkup(view)` and `renderFaqSchema(view)` from `seo-markup.js`

The renderer retains 101 editable default fields and expandable offer cards. The server-selected view controls the theme, visibility, offer eligibility and pickup state. Prices and service durations are displayed only from authorized public offer data.

## Decoration behavior

All decorations are hidden by default and enabled only by the existing `holiday` theme. The winter theme removes all 23 decorative wrappers: lights, bow, sprig, hats, trees and snowflakes. The top strand sits inside the hero below the optional urgency bar; the side and bottom strands follow the component as content grows. A hero photo override hides the illustration accents and three artwork snowflakes.

The lights use smooth, staggered opacity pulses from 0.28 to 1 over 2.8, 3.6 and 4.4 seconds. They never fully disappear. Reduced-motion CSS disables twinkling and leaves steady lights at 0.9 opacity. The snowflakes are static. Decorative wrappers are hidden from assistive technology and do not receive pointer events; labels and destinations remain editable. CSS gradients, borders and lines provide all decoration without new assets, external requests or JavaScript timers. Existing page spacing and content flow are preserved.

## Saved draft and verification

**SAVED / INSTALLED / EXACT SOURCE READBACK VERIFIED / NATIVE WIX PREVIEW VERIFIED / NOT PUBLISHED.**

The current saved Wix draft is **revision 1469**, saved December 4, 2026 at 11:49 p.m. Central Time. The latest published Wix revision remains **1452**, published December 4 at 8:15 p.m. Central Time. The saved and published Site History entries were verified separately. This source commit does not publish or merge the draft.

Review-11 passed the Matrix builder, 12 pure rendering checks, three additional phase/edit checks and 13 focused static decoration checks. The native renderer and SEO source readbacks exactly match these saved sources.

Native Wix preview passed at 1,348 px desktop and 320 px mobile: one H1, four public offer cards and no horizontal overflow. The mobile primary CTA remains between 376.8125 and 426.8125 px within the component. All ten button hats and trees and all seven snowflakes remain visible. Mobile hero-art snowflakes are 18 px; the narrow gutter snowflakes are 9 px.

Actual native preview motion was captured in 90 frames over 3.668 seconds. The observed opacity range was 0.280023 to 1, confirming the stronger twinkle was running in the installed draft. An ordinary manual winter selection hid all 23 decorative wrappers. Scheduled peak mode was then restored and verified, including the holiday theme, seven snowflakes, ten button decorations and pickup content.

**Not tested:** toggling the native reduced-motion preference, a separate native hover-transition retest, and the unpublished public route. Reduced-motion behavior passed static source checks; the user device preference was not changed.

Earlier public review-3, review-4, review-5, review-7 and review-9 artifacts remain unchanged. Intermediate local review-10 stays local. See the review-11 build manifest and scoped QA receipts for evidence and limitations.
