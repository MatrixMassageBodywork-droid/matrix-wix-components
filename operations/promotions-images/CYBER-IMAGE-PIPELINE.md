# Cyber image pipeline — source delta and installation order

Continue published 1416 and repository ab349. The controlling specification is `operations/promotions-images/IMAGE-CONTROLS-SPEC.md`. No workbook, trigger, scope, secret, CMS collection or record identity is recreated.

## Data and compatibility

Keep offer A:K; G is a friendly Photo Library key or public HTTPS image URL. Optional L is Photo alt text. The shared Matrix script supplies `matrixWebsiteImages_(ss).resolve(reference, altOverride, required)` and `.settings`. Each included offer keeps its original `photo` value and adds `image:{src,alt}`. Page settings are `images:{hero:{src,alt:''},logo:{src,alt}}`. The authenticated readback must match both arrays and settings.

The backend reads old array records and new version 2 object records. New additive active/preview/testCyberContent methods return offers plus page images; public/private permissions remain unchanged. Legacy array methods remain callable. Their outgoing Facial presentation choice is safe water because old cached renderers compile the rejected URL. This does not edit Sheet cells or stored data. New page code keeps the existing offer-data array attribute, adds page-images, and supplies resolved image fields; its safe presentation copy protects a cached legacy element too.

The new renderer immediately uses the approved female Facial default before any new sheet payload. Approved water and logo remain defaults. No first-run data migration or manual snapshot rewrite is required. Image load failures fall back to approved water/logo and then hide a failed fallback without collapsing its reserved layout. Syntax validation is not a remote image-availability check. No arbitrary server-side image fetch is added.

## Exact source installation sequence

1. Root reviews the manifest/diff, commits the combined source with an expected ab349 head guard, and reads back exact changed files. Retrieve the immutable new Cyber renderer URL from that committed source; never use an invented commit or mutable @main URL.
2. In the existing Wix draft, verify original source hashes and install backend cyberOfferCore.js, cyberOffers.js, cyberOffers.web.js, public matrixCyberOfferView.js, Cyber ktmcr page code, and the new existing-element renderer pin in that dependency order. Preserve IDs, tag, layout, SEO and all unrelated files. Save/read back target hashes. body.html and style.css are authoring inputs, not independent Wix paste targets.
3. Read the existing preview record through the additive content methods. Old array records must show approved female Facial, original water/logo, unchanged prices/dates/SMS and the existing empty state when inactive. No manual migration is necessary.
4. Install the reviewed additive Sheet schema and two existing Apps Script files per root's spec: shared MatrixPromotions.gs first, then CyberMondayOffers.gs. No new trigger or scopes. If Apps Script is updated before production publication, use only the already-approved preview mode while the new backend exists only in the draft. Do not send new image-aware writes to the old live backend.
5. Complete private image/control/layout QA and the scoped publication. Confirm production code before restoring Cyber mode live. Prove ordinary Sheet UI photo, library and hero-setting edits on an already-open public Cyber page; restore the intended approved photo and water. Preserve the approved logo unless the owner changes it. Verify alt text, invalid-input preservation, dates/prices/booking links and final banner OFF state.

## Reproduction and local checks

From the repository root, run `node pages/campaigns/cyber-monday/build-renderer.cjs` to regenerate the bundle and empty-state body from the exact public view and CSS. The generator preserves the tested custom-element lifecycle, image fallback and expiry code.

Updated regression tests retain their existing `operations/promotions-automation/tests/cyber/` paths. New image tests are `operations/promotions-images/tests/cyber-images.test.cjs`, with the legacy empty-body fixture next to them. Tests accept MATRIX_CYBER_SOURCE_ROOT and MATRIX_PROMOTIONS_SOURCE overrides for the isolated local package.

57 Cyber checks passed: 26 worker, 12 backend, 7 polling, 12 image/renderer/security. They include all 50 rows at documented maximum field lengths under the 360000-character request cap, old-record/new-writer compatibility, exact cross-layer URL rules (including main/ab349 retired-photo aliases), dynamic image-only updates, fallback, private isolation, timeout recovery and Central dates. The shared-script owner additionally reports 20 image-library and 34 established banner/coordinator checks against the actual new Cyber worker, for 111 combined checks. Local tests do not replace root's live acceptance.

The prior genuine 390 mobile-device check remains unperformed unless root obtains that evidence. Do not reclassify private 320 Preview as a public device pass. Historical assets/evidence are retained; audit receipts identify retired references without deleting source history.
