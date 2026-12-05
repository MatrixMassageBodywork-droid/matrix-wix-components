# Christmas and holiday gifts in Salem, Wisconsin

The current public renderer candidate is **review-5** for `/christmas-holiday-gifts-salem-wi`.

This revision replaces font-dependent decorative arrow glyphs with empty aria-hidden spans and CSS-drawn arrows. Customer copy, links, editable fields, offers and commercial behavior are unchanged. The matching decorative markup is updated in the pure SEO module. Earlier review files are retained as provenance.

## Integration

- Custom-element tag: `matrix-christmas-holiday-page`
- Wix element selector: `#matrixChristmasHoliday`
- Input attribute: `landing-data`, containing the selected public view as JSON
- Current renderer: `review-5/renderer.js`
- Shared source: `body.html`, `style.css`, `data-runtime.js`, `dom-runtime.js`
- Editable defaults: `fields.json`, `default-offers.json`
- Pure exports: `renderSeoMarkup(view)` and `renderFaqSchema(view)` from `seo-markup.js`

The renderer uses 101 editable default fields and expandable offer cards. The server-selected view controls the theme, visibility, offer eligibility and pickup state. Prices and service durations are displayed only from authorized public offer data. No private automation implementation is included in this public source directory.

## Validation status

Review-4 passed the Matrix static builder, 12 focused rendering checks, six current scheduling-core compatibility cases and JavaScript syntax checks. A source comparison confirms that changes from review-4 are limited to decorative-arrow markup/CSS and the build revision identifier.

Review-3 native Wix Preview passed at 1,348 px desktop and 320 px mobile: one H1, four loaded images, no horizontal overflow, a primary CTA within the 568 px phone viewport, and automatic component/footer growth when a FAQ expands. The remaining visual issue was the external-link arrow glyph. Review-4 is installed in the Wix draft with exact source readback; its targeted arrow retest remains pending. Publication is not asserted by this source commit.

See `review-5/qa-receipt.json`, `review-5/current-core-pickups-check.json` and `review-5/build-manifest.json` for the scoped verification record.
