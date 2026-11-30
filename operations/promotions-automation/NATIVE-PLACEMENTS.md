# MATRIX-PROMO-04 native execution

This is the remaining native Wix work, prepared from the verified 1404 draft, original implementation package, and current Home section. It does not reinstall completed infrastructure.

## Existing state and boundaries

- Existing editor document `a276c9bf-bc17-4680-959b-a24ebe7370f6`, site `cdec8df6-d518-4859-9f1e-f06bf5346d41`.
- Home native section `mpHomeSection` already exists at Y134, desktop H190, collapsed on load; children `mpHomeHeadline`, `mpHomeMessage`, `mpHomeButton`.
- Retain Home source and all original native elements, SEO code, renderers, page IDs, header/footer, startup embeds and booking destinations.
- Source changes are installed from the final reviewed source manifest. Do not install interim files.

## Remaining six sections

| Page | Wix page ID | Prefix | page key |
|---|---|---|---|
| Massage | anvbe | mpMassage | massage |
| Head Spa | l21lg | mpHeadSpa | headspa |
| Facials | rrxx1 | mpFacials | facials |
| Spa & Beauty | ualp6 | mpBeauty | beauty |
| Lashes | xkw6l | mpLashes | lashes |
| Gift Cards | t538a | mpGiftCards | giftcards |

For each target, one at a time:

1. Open the exact page in the native page selector; verify identity from current preview/page-code context. Copy original page code through its editor into the evidence baseline. Check no existing mapped banner IDs or initialization call are present.
2. Copy the existing Home native banner section, including its three children. Paste into the target page as a native section. Place it immediately below shared header and above the original hero/full-body section using native section ordering controls. Do not copy Home page code or any other section.
3. In Properties & Events assign `<Prefix>Section`, `<Prefix>Headline`, `<Prefix>Message`, `<Prefix>Button` to the four copied elements. Verify all four readbacks. Section must be Collapsed on load, not Hidden, and not Show on All Pages. Preserve copied charcoal/cream/teal styling and child attachment.
4. Append exactly one import `import { initMatrixPromotion } from 'public/matrixPromoUi';` and the mapped `void initMatrixPromotion($w, 'key');` as the first independent statement in the existing onReady. Preserve every other source byte. If no onReady exists, append the exact independent onReady from original PAGE-CALLS.txt. Capture unexpected callback structure for a precise source patch before writing.
5. Save. Reopen/read source and IDs; removing just the import/call must reproduce the original baseline. Preview OFF state: banner height0, no placeholder, header-to-hero gap0, no overflow, all original hero/footer/content links intact. Save one page before continuing to the next.
6. Verify native mobile child positions, side padding>=16px, text capacity and CTA>=44px. Use original H280 target unless the maximum-length test establishes smaller safe height. Desktop H190 target.

Stop only the affected edit for a genuine mismatch, unexplained concurrent change, failure to save/read back, broken content/SEO, gap or overflow. Preserve completed sections. Do not restore history or create another website.

## Final acceptance

Run existing private-draft test records with the corrected source. Verify each section ON/OFF/expiry at actual CSS320/390/1280/1440 widths, current viewport measurements and mobile branch. Preserve original protected regression requirements. Restore production source QA_MODE=false before the single approved release. Perform ordinary Sheets UI edit proof for both streams after publication and record exact resulting public state.
