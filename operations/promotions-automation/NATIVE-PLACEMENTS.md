# MATRIX-PROMO-04 native execution

This native execution specification was prepared from the verified 1404 draft, original implementation package, and existing Home section. The installation described below is complete and was included in published revision 1416. Do not repeat installation or publication. Final public acceptance remains in progress and is recorded in the release QA checkpoint.

## Verified private installation checkpoint — November 30, 2026

All six additional native placements and their four mapped IDs were read back in the editor. Each new section is at desktop Y134, Collapsed on load=true and Hidden=false. Home was retained. All six native page-code readbacks match the guarded baseline-plus-import/initialization changes in `native-page-code/2026-11-30/PATCH-MANIFEST.json`.

All seven placements passed maximum headline/message/button text of 60/120/24 characters at an actual 320 CSS-pixel mobile viewport. The verified mobile section height is **343px**, superseding the provisional H280 target below. The headline is 22px at 288px width, Y14; message is 16px at 288px width, Y173; button is 230×48px at Y273. See `qa/PRIVATE-INSTALL-QA.md` for measured text heights and ordinary-edit observations.

After private QA, root restored and read back the release `matrixPromoUi.js` with `QA_MODE=false`, SHA-256 `e27fa908ebc14f27459ffa67239ed1e433607028aa006bddef596a0a5919c073`. Script modes were still private at that installation checkpoint. Subsequent publication and live automation evidence are recorded below; the final acceptance section remains controlling for outstanding verification.

## Controlled publication checkpoint — November 30, 2026

The QA_MODE=false release was saved as revision 1415 at 11:38 a.m. Central and published as revision 1416 at 11:45 a.m. Central. Root verified the deployment and initially empty new public Cyber page, then read back both script modes as live. Ordinary UI edits updated the already-open public Cyber page in 8.839/34.629 seconds and the Home banner in 19.347 seconds without a macro, reload or second publication. All seven public banners were verified at actual CSS1363 with H190 and CTA230×48.

**PUBLISHED / PUBLIC QA IN PROGRESS; functional automation LIVE VERIFIED.** All seven banners passed exact 1280/1440 ON/OFF checks (14 ON and 14 OFF), and both Cyber desktop checks passed. Banners are now OFF, row 4 disabled with dates restored, and two approved Cyber offers remain live. Genuine 390 mobile-device/viewing-surface rendering remains untested; native private 320 layout passed. The 390px desktop iframe retained the desktop minimum 980 branch and is not mobile proof. See `qa/RELEASE-CHECKPOINT.md`; do not repeat completed installation or publication.

## Existing state and boundaries

- Existing editor document `a276c9bf-bc17-4680-959b-a24ebe7370f6`, site `cdec8df6-d518-4859-9f1e-f06bf5346d41`.
- Home native section `mpHomeSection` already exists at Y134, desktop H190, collapsed on load; children `mpHomeHeadline`, `mpHomeMessage`, `mpHomeButton`.
- Retain Home source and all original native elements, SEO code, renderers, page IDs, header/footer, startup embeds and booking destinations.
- Source changes are installed from the final reviewed source manifest. Do not install interim files.

## Six installed sections — original execution reference

| Page | Wix page ID | Prefix | page key |
|---|---|---|---|
| Massage | anvbe | mpMassage | massage |
| Head Spa | l21lg | mpHeadSpa | headspa |
| Facials | rrxx1 | mpFacials | facials |
| Spa & Beauty | ualp6 | mpBeauty | beauty |
| Lashes | xkw6l | mpLashes | lashes |
| Gift Cards | t538a | mpGiftCards | giftcards |

The following steps are retained as the execution record and for scoped recovery only. All six installations are already complete; inspect their existing readbacks before any corrective edit. Original sequence:

1. Open the exact page in the native page selector; verify identity from current preview/page-code context. Copy original page code through its editor into the evidence baseline. Check no existing mapped banner IDs or initialization call are present.
2. Copy the existing Home native banner section, including its three children. Paste into the target page as a native section. Place it immediately below shared header and above the original hero/full-body section using native section ordering controls. Do not copy Home page code or any other section.
3. In Properties & Events assign `<Prefix>Section`, `<Prefix>Headline`, `<Prefix>Message`, `<Prefix>Button` to the four copied elements. Verify all four readbacks. Section must be Collapsed on load, not Hidden, and not Show on All Pages. Preserve copied charcoal/cream/teal styling and child attachment.
4. Append exactly one import `import { initMatrixPromotion } from 'public/matrixPromoUi';` and the mapped `void initMatrixPromotion($w, 'key');` as the first independent statement in the existing onReady. Preserve every other source byte. If no onReady exists, append the exact independent onReady from original PAGE-CALLS.txt. Capture unexpected callback structure for a precise source patch before writing.
5. Save. Reopen/read source and IDs; removing just the import/call must reproduce the original baseline. Preview OFF state: banner height0, no placeholder, header-to-hero gap0, no overflow, all original hero/footer/content links intact. Save one page before continuing to the next.
6. Verify native mobile child positions, side padding>=16px, text capacity and CTA>=44px. The original provisional mobile target was H280; completed maximum-text QA established H343 as the safe installed height. Desktop H190 target.

Stop only the affected edit for a genuine mismatch, unexplained concurrent change, failure to save/read back, broken content/SEO, gap or overflow. Preserve completed sections. Do not restore history or create another website.

## Final acceptance

Private draft testing, the single controlled publication and exact desktop public checks are complete. Native mobile Preview passed all seven placements at its actual 320 CSS-pixel layout width. All seven public banners passed ON/OFF at actual 1280 and 1440, both Cyber desktop checks passed, and ordinary Sheets UI edits proved live updates without a macro, reload or another publication. Final guide text and intended content state were read back at 12:00:20 p.m. Central: banners OFF, row4 disabled and two approved Cyber offers live.

The outstanding public item is published rendering on a genuine 390 CSS-pixel mobile device/viewing surface. Record the device/surface width and actual document layout viewport separately, and preserve Wix's native viewport configuration. Check visible content, headline/message fit, CTA size and destination, unintended horizontal scrolling, and banner ON/OFF behavior on that mobile branch. A narrow desktop iframe or authenticated editor placeholder is not mobile evidence. The native View Site on Mobile route presented a QR code.

Keep overall status **PUBLISHED / PUBLIC QA IN PROGRESS** until that public mobile evidence is recorded. Functional spreadsheet automation is **LIVE VERIFIED**. Preserve existing layout, SEO, renderer and booking behavior; do not repeat completed installation or publication merely to collect evidence. The current source, public observations, final Sheet statuses and remaining limitation are recorded in `qa/RELEASE-CHECKPOINT.md` and its JSON companion.
