# MyWellness — Sheet adapter for the current published design

This is an **inactive integration candidate** for the existing MyWellness page at `/health-wellness`. The page itself is already published. This package makes that current design configurable from the master Sheet; it does not introduce another design, page, checkout, or member gate.

## Current source and target

The authoritative visual source is `pages/wellness/mywellness-public/release-4-black-teal-2026-12-09` at commit `338325d5497821203e93beb319b51d73081c4e09`. The page body is unchanged from `a4a165837b4cda20bbf901f02e5acb9564b1c89e`; the final published correction adds only `min-height:0!important` to the custom-element host CSS. The latest manifest corrects an earlier identifier error:

- Native page: `apwgk`.
- Public route: `/health-wellness`.
- Custom element component: `comp-mxg7j9ie`.
- Containing section: `comp-mxg7i8b3`.
- Velo ID: `matrixMyWellnessPage`.
- Tag: `matrix-mywellness-page`.

The adapter retains the published natural auto-height behavior and exact scoped minimum-height correction. It does not change a native parent dimension or add an explicit-height observer. The shared spa header/footer, other menus, private `/my-wellness` route, checkout and permissions remain outside this renderer.

## What is configurable

The compiler accepts **542 master Sheet rows**, producing 564 typed fields including Photo alt values. The package preserves all 147 concurrent Value edits, adds 109 rows, and conditionally reconciles 31 unchanged old seed values with the current published copy. The exact guarded import and field-usage documentation are under `integration/`.

The public template covers all 13 current service cards, their text and approved art, both rails, Family Care, all four ecosystem cards, membership copy and contact links, prices and first-payment calculations, enrollment text, FAQ text and links, section/card order and visibility, care/wellness rail assignment, approved assets, and nine bounded brand colors. Separate navigation fields control the existing 15 Health & Wellness submenu entries through the bounded helper in `integration-pipeline/`; the body renderer ignores those fields. Reserved older fields are retained and identified so they cannot silently recreate superseded layouts.

All four plan links remain SMS contact links. Checkout URLs and private access are not activated by this package.

## Shared rendering contract

The custom element accepts JSON through `content`, using this normalized shape:

```js
{
  schemaVersion: 2,
  revision: "content-revision",
  fields: { "copy.heroTitle": "The Matrix MyWellness", /* typed Sheet values */ },
  inlineLinks: [{ field, exactWords, href }],
  checkoutEnabled: false
}
```

`page-key="hub"` is the only native page binding in this package. Thirteen service view proofs use the same records and rendering function; they do not imply that native leaf pages exist.

`matrixMyWellnessTemplates.js` exports `render`, `validateContent`, `renderFaqSchema`, `styleFor`, and `safeUrl`. The visible custom element and Velo SEO consume the same `render` function and normalized configuration. FAQ visibility, order, questions, and answers use the same fields for visible content and structured data.

No Sheet value becomes raw HTML or SVG. Text is escaped, links and asset hosts are checked, icons come from the approved source SVG set, and theme values are limited to hex colors. Exact-word links use the existing Links-table contract. Disabling a link removes the anchor even when the text equals the original source.

## Preservation and tests

The generated initial body matches the published source byte-for-byte after removing the stable disclosure keys used to preserve open state, with one retained content difference: the current Sheet FAQ5 answer contains a space before its final period. That concurrent edit is preserved. The default CSS is byte-identical to the published CSS, including the final height fix.

`TEMPLATE-QA.json` records 28 passing static checks: body/CSS parity, live-field mutations, assets and alt text, links, card/section ordering and visibility, two-rail regrouping, independent color swaps, hidden/empty controller teardown, FAQ/SEO parity, all service proofs, text escaping, approved URLs/icons/colors, hidden-service protection, and R4 payment-preview arithmetic. ESM and browser templates produce identical results.

**No browser, responsive screenshot, native Sheet-feed, or real enrollment test was performed for this adapter.** The available Chromium launcher has no Chromium binary. Native checks remain required after a future controlled installation. This limitation does not replace or invalidate the separate canonical receipt for the already published static page.

## Source and build

`prepare-template.py` extracts a lossless trusted tree and field bindings from the exact pinned release-4 files bundled under `reference/release4/`. The build and QA paths are relative so the package can be rebuilt from a fresh checkout. `build-adapter.py` combines that tree, the validated compiler snapshot, the shared rendering core, and the published stylesheet. Run the two scripts in that order, then `node verify-adapter.cjs`.

Current deliverables include `renderer.js`, `preview.html`, `body.html`, `content.json`, `matrixMyWellnessTemplates.js`, the 13 `service-bodies/` proofs, and `faq-schema.json`. The outside preview controls are review UI and are not part of the production body.

The currently disabled FAQ Links row remains disabled in the live Sheet. The static candidate includes the published anchor for initial source parity. The integration package owns the separate guarded enable step after the connection and native verification are ready; the renderer itself never enables a Sheet row.

Follow the current continuation instructions in `integration-pipeline/` and the latest canonical checkpoint. Do not apply the earlier review-1/review-2 installation instructions or recreate the existing page.
