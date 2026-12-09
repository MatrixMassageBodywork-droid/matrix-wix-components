# MyWellness R4 public first page — exact native target

This package is a static public page snapshot. It does not enable membership checkout, unlock a medical portal, or connect the staged Sheet feed.

## Verified existing draft

- Native page ID: `apwgk`, currently MyWellness at `/mywellness`.
- Reuse this page and change its public slug to `health-wellness`.
- Custom element component: `comp-mxg7i8b3`.
- Velo ID: `matrixMyWellnessPage`.
- Tag: `matrix-mywellness-page`.
- Existing editor dimensions: element 980 × 5404; section1 height 5404.
- Preserve the existing shared site header and footer.
- Private member route remains `/my-wellness`.

## Draft changes and small checkpoints

1. Confirm page ID, element ID and tag above. Stop if they differ; do not add a duplicate component or page.
2. Change only the existing custom element source URL to the exact immutable R4 `renderer.js` URL recorded in the parent commit receipt. Keep the existing tag and Velo ID. Save; reopen/read back the URL, tag and ID.
3. Replace this page's verified static page code with `PAGE_CODE.js`. The original native code contains only static SEO/body/FAQ behavior. Save; read back the full text and compare its hash to the supplied file. It retains the original metadata/schema preservation pattern and removes the old own FAQ ID before adding the current one.
4. Change the existing page slug to `health-wellness`, retaining the native page ID. Save and read back the slug.
5. Apply the parent's separately verified native navigation mapping. Every program destination is on `/health-wellness` with a card fragment from `STATIC-QA.json`; the public page has no storefront or clinical-vendor URL.
6. Keep current editor element/section height initially. The renderer sets its host display to block and height to auto, matching the earlier verified renderer. No runtime resize handler is added.

## Native preview acceptance criteria before publishing

Preview at desktop width 1440 and phone width 390. Save a full-page screenshot and a hero screenshot for each width.

- Gold approved logo visible, correctly cropped, with no fallback text left visible once the image has loaded.
- Approved teal remains in the hero; the horizontal strip, advanced-wellness background and enrollment background contain the new near-black `#080B0D`; dark cards use `#111719`.
- Exactly one H1 and 13 program cards. Both horizontal rails fit the viewport without creating page-wide horizontal overflow.
- Both rails move independently; previous/next and pause/play work. No interaction console errors. Under reduced-motion preference, auto motion starts paused.
- Test `/health-wellness#mw-labs` and `/health-wellness#mw-counseling`: each must open its program disclosure and scroll the horizontal rail so the chosen card is visible.
- All 4 plan cards say “First payment preview” and link to `sms:+12629399325`, labelled “Contact Matrix about this plan”. No checkout or payment occurs in this release.
- Enrollment clearly says “Membership enrollment is opening soon. Contact Matrix to choose your plan.” The main enrollment Contact Matrix button has the same SMS destination.
- Membership price selectors show monthly base plus the selected $0 / $49 / $74 / $99 fee; the annual pass remains $99.
- Expand the longest program disclosure and an FAQ. The final contact line and native footer remain visible and separate. No content is clipped by the host element or section, and there is no large blank gap before the footer.
- Record the actual rendered content and host heights. There is no fabricated expected pixel height: final height depends on the native width, font delivery, mobile layout and open disclosures. Content must fit fully, and footer placement must follow the content.
- Verify the generated SEO body matches the visible page and only the current page's FAQ schema remains. Preserve unrelated Organization/Breadcrumb schema.
- Verify all repaired native menu links and search the published/public response for former storefront links after parent-authorized publication.

If the old 5404-pixel native section clips content or leaves an excessive gap, record its actual preview bounding boxes before changing dimensions. Do not invent a resize API or replace unrelated native code. Stop publication until the affected breakpoint is visibly correct.

## Source verification already completed

The bundled Matrix Page Builder was run. Its FAQ extractor required the documented narrow adapter because program disclosures share the `details` element. Renderer strings decode exactly to authored HTML/CSS. Syntax, anchor uniqueness, internal link targets, approved-copy-delta parity, immutable original logo bytes, and native metadata/schema preservation have passed static checks. All four real asset URLs returned 200 with appropriate content types.

Fresh browser layout, carousel and screenshot tests were not run locally: the Chromium executable is missing and the permitted Playwright download returned 403. Native preview evidence remains required.
