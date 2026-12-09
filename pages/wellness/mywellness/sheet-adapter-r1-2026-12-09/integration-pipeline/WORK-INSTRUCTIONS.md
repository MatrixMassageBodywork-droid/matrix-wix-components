# Work continuation — connect the existing released MyWellness page

**Status: PREPARED, NOT EXECUTED. Current scope: native draft save and QA only. Publication and source activation remain pending authorization.** The immutable candidate URL, served bytes and current source checkpoint are verified below. Do not repeat completed page creation, release 1688 publication or Sheet work.

## 1. Chat completes these items before handing off

These actions use connected tools or local code and do not belong in Work:

1. Consult the [current published receipt](https://docs.google.com/document/d/1rVf3qD4GMxLQms2ShNF4F9bMr0Myb8XQgbwc_Ren6Kw/edit) and any newer project checkpoint. If a newer release changes the scoped source, reconcile it in Chat before handing off.
2. The runtime source is already saved and Git-readback verified at commit `eafdb345401e8ef705fc6a3d1ae968b2d3ddfe0b` on `draft/mywellness-2026-12-09-r1`. Exact candidate renderer URL: `https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@eafdb345401e8ef705fc6a3d1ae968b2d3ddfe0b/pages/wellness/mywellness/sheet-adapter-r1-2026-12-09/renderer.js`; SHA256 `1b764b71cc5e18ce76493c46e3d434ce9eb2b8c17e8dce304ac16ad65c00347a`; 189735 bytes. Chat has verified HTTP200, JavaScript content type, all 189735 served bytes and the exact SHA256; Git readback also matches blob `f6da0c77addf25ce3ce14165c0c04734e66327a8`. The separately saved integration package supplies exact source and manifest hashes. Work uses this URL exactly and does not choose a branch or source. A later documentation-only commit must not change this renderer pin.
3. Read the master Sheet through the connector. The 542 records were already saved and exactly verified; compare current identity and any subsequent edits without overwriting them. Preserve all Notes and photo alt values. Confirm `MyWellness Links!A5=FALSE` and `Control!B2=FALSE`, `B3=FALSE`. Do not replay `sheet-import-delta.json` or any earlier import.
4. Use the existing Wix editor: `https://danelleborglin-mysite.editor.wix.com/html/editor/web/renderer/edit/a276c9bf-bc17-4680-959b-a24ebe7370f6?metaSiteId=cdec8df6-d518-4859-9f1e-f06bf5346d41`. Use the existing bound Apps Script editor: `https://script.google.com/home/projects/15Q4ZusOJBFB8RPxNBe8qHwQa5t2pfx32limKDfXyOOycb7kn5jNgwuqb/edit`. The public route is `https://www.matrixmassage.net/health-wellness`.
5. Execute only the native draft save/QA stage. End before publish, A5 activation or `sourceEnabled:true`. Section 6 is a prepared future sequence and remains outside this handoff.

## 2. Exact current native targets and boundaries

| Item | Required existing state |
|---|---|
| Wix published baseline | Release 1688; final live check December 9, 2026, 9:16:27 AM Central |
| Native page | `apwgk`, route `/health-wellness` |
| Custom element | `comp-mxg7j9ie`, Velo ID `matrixMyWellnessPage`, tag `matrix-mywellness-page` |
| Containing section | `comp-mxg7i8b3` |
| Existing renderer commit | `338325d5497821203e93beb319b51d73081c4e09` |
| Existing renderer SHA256 | `10a266de6fd87a6dd781db53413390f576cdda175fe3d3071c5ece92d088908c` |
| Existing page-code SHA256 | `648930acaffe560467821744738b552b0fa6b39bc94deeb2349dc70966b63268` |
| Existing masterPage SHA256 | `538e05928ecdf78b2d6bb00c8e837f0dc0cbbccefce66bf1fa5c37c4652b7d72` |
| Master workbook | `1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg` |
| Bound Apps Script project | `15Q4ZusOJBFB8RPxNBe8qHwQa5t2pfx32limKDfXyOOycb7kn5jNgwuqb` |

Do not create another page or component. Do not rename the route, element or section. Do not edit the homepage body, shared footer, non-Health menu roots, Square products/prices, appointments, customer records, checkout, private access or external provider storefront. Keep the published natural-height layout: scoped host `min-height:0!important`, no forced 5404-pixel height and no historical ResizeObserver. Keep all existing triggers, scopes, secrets, collection permissions, Control values and shared preview/live properties unchanged.

## 3. Read-before-edit checkpoint — native state only

1. Open the existing Wix editor and select page `apwgk` at `/health-wellness`. Read page route, current custom element source URL, tag, Velo ID and component/section identity. Capture a screenshot and current source text. If the page is absent, its identity differs or another release is present, stop and return evidence. Do not create or restore anything.
2. In Velo code, read `masterPage.js` and this page's code. Compare exact UTF-8 hashes with the table above or the exact already-saved candidate hashes. If an already-saved candidate matches, skip its write. If another value is present, stop for a targeted Chat patch.
3. Open the bound Apps Script project. Read existing `MatrixPromotions.gs`, `LandingPages.gs`, `LandingPageCore.gs` and `MyWellnessPages.gs` if present. Read only the non-secret `MATRIX_LANDING_PAGES_MODE` property. Never display or copy the secret value.
4. In Wix Backend, read `matrixLandingProtocol.js`, `matrixLandingPages.js` and `matrixLandingPages.web.js`. Verify `matrixLandingCore.js` only if the recorded core parity has changed or is not proven. Compare the exact hashes in `ARCHIVED_BASELINE_MANIFEST.json` and the recognized alternatives in `PATCH_MANIFEST.json`.
5. `MyWellnessPages.gs` may be the known disabled previous source, the current candidate, or observed absent. Replace only a recognized previous source; create only if actually absent. Never leave two helper definitions. Existing `LandingPages.gs` may already contain the two reviewed hooks; do not add duplicates.

**Checkpoint A:** Record exact current file hashes and native target identities in the evidence receipt. If every required state matches, continue directly to the prepared edits without a new confirmation. Stop and return evidence only for unexpected hashes, duplicate helper files, mode changes or permissions prompts. Work does not reconcile source differences or grant scopes.

## 4. Save the prepared native draft in small checkpoints

Proceed only after the source readback matches the recorded accepted states. The candidate files below are complete; existing-file changes must match their manifest's exact replacements.

### A. Backend and public modules

1. In Velo Backend, apply only the registry change to `matrixLandingProtocol.js`. Existing holiday-gifts, black-friday and cyber-monday entries stay exact; MyWellness maps to `https://www.matrixmassage.net/health-wellness`.
2. Save the recorded `matrixLandingPages.web.js` extension. Keep existing Holiday methods exact. New methods are `activeMyWellness` with `Permissions.Anyone` and `previewMyWellness` with `Permissions.Admin`.
3. Do not edit `matrixLandingPages.js`, `matrixLandingCore.js`, HTTP functions, collection permissions, credential setup or any existing Square gate.
4. Create or update exactly these Public files from `candidate/wix/public/`: `matrixMyWellnessContentCompiler.js`, `matrixMyWellnessTemplates.js`, `matrixMyWellnessFallback.js`, `matrixMyWellnessData.js`, `matrixMyWellnessMenu.js`.
5. Save. Wait for the normal save indicator and re-read all seven edited/new files. Verify exact candidate hashes from `PATCH_MANIFEST.json` and `PUBLIC_MODULES_MANIFEST.json`.

**Checkpoint B:** Files saved/read-back verified, no compile error. Source remains disabled. No publish.

### B. Existing hub and bounded global navigation

1. On the existing custom element `comp-mxg7j9ie`, open its source setting. Select the entire current source URL, replace it with the verified immutable candidate URL above, and click the native Update button. Close and reopen the setting to confirm the exact URL persisted; typing into the field alone is not sufficient. Keep tag `matrix-mywellness-page`, Velo ID `matrixMyWellnessPage`, page `apwgk`, section `comp-mxg7i8b3` and current natural layout.
2. Replace this page's Velo code with `candidate/wix/page/WIX_PAGE_CODE.js`. This code imports the saved modules and uses `page-key='hub'`; it does not create routes or leaves.
3. Apply the exact three changes in `NAVIGATION_PATCH_MANIFEST.json` to the recognized current `masterPage.js`: two imports, async onReady marker, and the bounded refresh block. Use `candidate/wix/masterPage.js` for exact readback. Original footer HTML, original `MATRIX_MENU` and original desktop/mobile fallback assignment remain byte-for-byte unchanged.
4. Save, re-read the page code, masterPage code, source URL, tag and IDs. Verify hashes against the manifests and the supplied renderer URL. Do not use a historical CF8/review-1/review-2 page or masterPage file.

**Checkpoint C:** Existing-page draft and bounded navigation saved/read-back verified. No source activation or publish.

### C. Disabled Apps Script adapter

1. In the bound Apps Script project, save `candidate/google/MyWellnessPages.gs` with literal `sourceEnabled:false`.
2. Apply only the two recorded `LandingPages.gs` hooks if absent: exact MyWellness edit dispatch and append call before cleanSnapshot. Already-present exact hooks are a no-op.
3. Do not edit `MatrixPromotions.gs`, `LandingPageCore.gs`, script properties, OAuth scopes or triggers. Do not run a sync function.
4. Save and re-read both files. Check candidate hashes and the literal disabled flag.
5. Select and run only `matrixMyWellnessReadOnlyPreviewV1` once. It validates in memory without external writes. Expected result at this checkpoint: `valid:true`, `page:'mywellness'`, `contentFields:542`, `inlineLinks:0`, `sourceEnabled:false`, `externalWrites:0`. A newly required authorization prompt is a stop condition; do not grant scopes.

**Checkpoint D:** Disabled adapter saved/read-back verified; pure native validation passed. Existing landing stream is unchanged.

## 5. Native draft QA — expected results

Use the existing Wix Preview for the hub and homepage. These checks exercise the candidate and native shell; local compiler mutation tests are already complete.

- Desktop and mobile: logo loads, approved black/teal/gold design and current 13 cards remain, both horizontal service rails work, details open/close, water and motion controls work. No console exception, page overflow or duplicate cards.
- Widths: mobile320 and a normal desktop width. The document must not horizontally overflow. Native header and footer remain in their current locations; after load and after opening/closing FAQ, custom-element height follows content and footer gap stays within one pixel. Do not force a height to make the test pass.
- Membership preview: monthly program values remain99,149,179; annual99. Selecting metabolic6months shows148 first payment. SMS contact remains `sms:+12629399325`. No real charge, enrollment or entitlement operation occurs.
- Navigation: on desktop and mobile, current default 15 Health & Wellness children and the Health root remain MATRIX links. Hormones/Men's Health and Women's Health/Women's Hormones preserve distinct labels. All other menu roots and both footer text blocks match the current published source.
- SEO: page title/description/canonical remain for `/health-wellness`; full current hub markup is in `seoMarkup`, not an abbreviated description. One owned FAQ schema matches visible questions/order; no duplicate old `/mywellness#faq` schema. Unrelated organization/site schema and meta tags remain.
- Since the public feed is still unconnected, Preview may use the current validated fallback. Record whether a response or fallback was observed; do not claim an end-to-end Sheet connection from this draft check.

Capture desktop/mobile screenshots, console result, measured widths/heights/footer gap, source URL/hash, file hashes, validation output and save indicators. If the editor redirects, target IDs change, files do not persist or a runtime error appears, stop at the last verified save checkpoint and return precise evidence. Do not create a replacement, change strategy or publish to test.

**End of currently prepared draft scope.** Report SAVED / VERIFIED / TESTED / NOT PUBLISHED. Public feed connection is still pending.

## 6. Future connection sequence — only after explicit release/connection authorization

This section makes the remaining action concrete; it is not permission to execute it now. The existing public page is already live. Do not republish release1688 merely to resume.

1. Chat refreshes the relevant project checkpoint and confirms no newer native/source change. Repeat only the affected exact identity checks. Confirm all candidate dependencies and native QA above are verified. Preserve the shared `MATRIX_LANDING_PAGES_MODE`; if it is not the expected existing `live` mode, stop instead of switching it.
2. When publication of this prepared candidate is explicitly authorized, publish the exact saved backend/public/page/masterPage/renderer draft once while the helper is still disabled. Record the new release and verify current hub behavior and the preserved existing promo pages. Do not claim Sheet linkage yet.
3. Chat uses the Sheet connector for the one remaining conditional flag change. Fresh-read `MyWellness Links!A5:H5`; required identity is FALSE, mywellness, mywellness-r1, faqs.faq-5.answer, blank Offer ID, exact words “Studio details and directions”, `https://www.matrixmassage.net/about-5#ma-visit`, with current Notes preserved. If it is already TRUE with the same identity, verify and skip. If any identity differs, stop. Change **only A5 to TRUE**; never append a link row. Re-read A5:H5 and ControlB2/B3. Helper is still false, so this does not enqueue MyWellness.
4. Work rechecks native helper hash, then changes only `sourceEnabled:false` to `sourceEnabled:true` in `MyWellnessPages.gs`. Save and re-read; its hash must equal `helper.enabledOnlySha256` in `PATCH_MANIFEST.json`. Do not change any shared mode, Control gate, trigger or property.
5. Run `matrixMyWellnessReadOnlyPreviewV1` once: expected542 fields,1 link, sourceEnabledtrue, externalWrites0. If it fails, stop before sync; return error and source evidence.
6. Run the existing `matrixLandingSyncNow()` **once**. This queues the existing landingPages coordinator and its authenticated apply/readback. Do not add a trigger, invoke another stream or issue a parallel manual POST. If it times out, first inspect the existing status/readback receipt with Chat; do not retry blindly.
7. Chat reads the existing Landing Page Status and saved snapshot evidence through connected tools. Require the new revision's verified live status, one MyWellness page at the correct route,542 fields,1 enabled inline link,0 MyWellness offers and exact preservation of all prior legacy arrays. Retain the receipt; do not expose secrets.
8. Work reloads the public hub and one other page with the global header. Within the next30-second browser refresh, require the valid feed revision, complete visible/SEO parity, the enabled FAQ directions link, and current navigation. Two simultaneous header/hub consumers share one read. A subsequent unchanged refresh must not reset an opened detail or changed membership commitment.
9. No production content mutation is required for this acceptance. The local mutation suite already proves editable copy/assets/visibility/group/order/colors and header filtering. Record the received revision matching the saved snapshot and the current saved fields. Native leaves, checkout and provider access are outside this connection.
10. Record actual published release, served source URL/hash, snapshot revision, Controlvalues, A5true identity, live screenshots, console/SEO/height results and any limitation. Distinguish baseline verification from candidate verification.

If the enabled source causes an unexpected shared validation failure, stop immediately and report evidence. Do not restore an old snapshot, rerun a checkout action or improvise a backend change. Chat will provide an exact targeted correction. Turning the helper off later can remove MyWellness from a future shared snapshot; it is not a blind rollback procedure.

## 7. Receipt requirements

The final Work receipt must state each completed checkpoint and its evidence, all exact saved file hashes, actual native target IDs, source URL/hash, whether the candidate was published, whether the helper is enabled, whether A5 is enabled, the verified snapshot revision if any, and which browser checks passed. Record current ControlB2/B3 and unchanged native menu/footer boundaries. Do not label feed connection complete from a saved Sheet, local test or fallback preview alone.
