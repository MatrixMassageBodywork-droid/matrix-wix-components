# Christmas and holiday gifts in Salem, Wisconsin

The current source and installed draft are **review-9** for `/christmas-holiday-gifts-salem-wi`.

The existing Matrix template now has white perimeter string lights on a fine muted-green cord, one evergreen sprig and one ivory bow. Gentle opacity-only twinkling uses staggered periods. Five main call-to-action buttons each carry a small Santa hat and Christmas tree. Customer copy, links, editable fields, offer data and commercial behavior are unchanged.

## Integration

- Custom-element tag: `matrix-christmas-holiday-page`
- Wix element selector: `#matrixChristmasHoliday`
- Input attribute: `landing-data`, containing the selected public view as JSON
- Current renderer: `review-9/renderer.js`
- Shared source: `body.html`, `style.css`, `data-runtime.js`, `dom-runtime.js`
- Editable defaults: `fields.json`, `default-offers.json`
- Pure exports: `renderSeoMarkup(view)` and `renderFaqSchema(view)` from `seo-markup.js`

The renderer retains 101 editable default fields and expandable offer cards. The server-selected view controls the theme, visibility, offer eligibility and pickup state. Prices and service durations are displayed only from authorized public offer data.

## Decoration behavior

All decorations are hidden by default and enabled only by the existing `holiday` theme. A winter theme removes the lights, bow, sprig, hats and trees. The top strand sits inside the hero below the optional urgency bar; the side and bottom strands follow the component as content grows. The ivory bow sits above the illustration caption. A hero photo override hides the small illustration accents.

Decorative wrappers are hidden from assistive technology and do not receive pointer events. Button labels and destinations remain editable. Reduced-motion CSS disables twinkling and retains steady lights. The decorations use CSS gradients and borders without new assets, external requests or JavaScript timers. Existing page spacing and content flow are preserved.

## Saved draft and verification

**SAVED / INSTALLED / EXACT SOURCE READBACK VERIFIED / NATIVE WIX PREVIEW VERIFIED / NOT PUBLISHED.**

The current saved Wix draft is **revision 1467**, saved December 4, 2026 at 11:25 p.m. Central Time. The latest published Wix revision remains **1452**, published December 4 at 8:15 p.m. Central Time. The published Site History entry was separately verified. This source commit does not publish or merge the draft.

Review-9 passed the Matrix builder, 12 pure rendering checks, three additional phase/edit checks and 13 focused static decoration checks. The native renderer and SEO source readbacks exactly match these saved sources.

Native Wix preview passed at 1,348 px desktop and 320 px mobile: one H1, four public offer cards and no horizontal overflow. The mobile primary CTA remains between 376.8125 and 426.8125 px within the component. All five main buttons show their ten decorative hats and trees. The closing buttons retain a 12 px gap, and the following tree has 3 px clearance from the prior button.

An ordinary manual winter selection hid all 16 decorative wrappers. Scheduled peak mode was restored and read back; the holiday theme, all ten button decorations and pickup content returned. Earlier review-8 native evidence verified that the unchanged perimeter decoration follows FAQ expansion, preserves the 55 px footer gap and visibly twinkles. These inherited observations are explicitly scoped in the native receipt.

**Not tested:** toggling the native reduced-motion preference, the native hover-state transition, and the unpublished public route. Reduced-motion CSS passed static checks; the attempted hover check was inconclusive.

Earlier public review-3, review-4, review-5 and review-7 artifacts remain unchanged. Intermediate local review-6 and review-8 builds were superseded. See the review-9 build manifest and scoped QA receipts for evidence and limitations.
