# MyWellness Matrix draft branding revision

This isolated revision changes visible portal copy to **MyWellness Matrix** and keeps `/my-wellness`, technical IDs, native plan mappings, checkout gates and approved CSS unchanged. Previous packages and pins are preserved. See PORTAL_COPY_CHANGES.json and BRANDING_QA_RECEIPT.json. No live Sheet write or publication is part of this source package. The current controller includes the native Thank You option and the guarded checkout-state bridge.

# Matrix Virtual Care — R4 isolated native page package

**Prepared source, verified static contracts, checkout release disabled.** This package continues the existing native Wix site and shared landing-page content pipeline. It does not rebuild the site, replace the public hub, add an authentication bridge, or alter any existing customer record.

## Authoritative basis and current scope

- Native site: `cdec8df6-d518-4859-9f1e-f06bf5346d41`.
- Existing public hub: `/health-wellness`, page `apwgk`, custom element `matrix-mywellness-page`.
- Protected hub renderer pin: `eafdb345401e8ef705fc6a3d1ae968b2d3ddfe0b`.
- Shared integration package basis: `8e2e600240d419c576a2ae2b116055657855ebe0` in `MatrixMassageBodywork-droid/matrix-wix-components`, under `pages/wellness/mywellness/sheet-adapter-r1-2026-12-09`.
- Approved copy/outline: [Matrix R4 memberships and setup](https://docs.google.com/document/d/1zUzenFn9zZTmaNakwHvBIeiHFYA3twS8o2D9MKwUeY8/edit).
- Latest verified hub checkpoint: [December 9 QA receipt](https://docs.google.com/document/d/1L42Zn_4oUUiaPtz0MfcVF1X0Th8jZZBudGGIhhdGUBc/edit), latest entry: live Sheet feed verified, site revision 1708, hub renderer preserved, desktop/mobile footer QA passed, enrollment/private activation inactive at that checkpoint.
- Thirteen native plan IDs were supplied by the owning implementation agent after saved native-plan GET readback. They are bound in `wix/public/matrixVirtualCarePlans.js`; `enabled:false` remains unchanged.

This source package creates a separate native `/virtual-care` page. It includes no provider identity, member redemption code, direct medical activation link, clinical record or customer identity.

## Page composition and unchanged visual source

The page uses the approved hub's exact `ORIGINAL_STYLE` bytes, logo/font/water assets, scoped classes, responsive rules, Care rail, membership grid, commitment selects, motion controls and listener cleanup. The stored and rendered stylesheet is exactly 17,733 UTF-8 bytes, SHA-256:

`5afec90f0d03c1a8edcfaa48f648330d2eb8148aa658457db9da3e1d46a3a9bf`

The original host-selector name remains inside that unchanged stylesheet. The new custom element sets identical host sizing through its lifecycle (`display:block`, `width:100%`, `min-width:0`, `height:auto`, `min-height:0!important`). No style rule is changed to retarget the existing hub.

Visible sections are the approved hero, three-step flow line, four Care cards, membership value/grid, closing action and three short FAQs. Primary Care, Urgent Care, Dermatology and Mental Health & Counseling remain one cohesive horizontal Care presentation. The separately labeled Annual Pass retains the existing fourth-card position in the four-card membership grid, with the exact standalone heading and approved access copy. The new page's dense membership terms are omitted; the actual purchase terms remain a native-checkout/private-agreement dependency.

All nine Get Started controls are native buttons using the existing `.mw-button` rules. They cannot navigate without the verified mapping and explicit page release. The public price fields remain $99/$149/$179 per month and $99 per year. No split-billing figures appear in the public markup. The three monthly commitment selectors retain the existing $0/$49/$74/$99 setup options. The Annual Pass has no misleading monthly-total preview.

## Runtime contract

| Item | Exact value |
| --- | --- |
| Native page path | `/virtual-care` |
| Page title | Virtual Care |
| Custom element tag | `matrix-virtual-care-page` |
| Velo element ID | `matrixVirtualCarePage` |
| Source content page/version | `virtual-care` / `virtual-care-r1` |
| Canonical URL | `https://www.matrixmassage.net/virtual-care` |
| SEO title | Virtual Care & Wellness Memberships \| Matrix |
| Content tabs | `Virtual Care Content`, `Virtual Care Links` |
| Content header/data | A4:G4 / A5:G546, 542 stable-key rows |
| Links header/data | A4:H4 / initially no enabled link rows |
| Page source enablement | `sourceEnabled:false` |
| Native checkout release | `enabled:false` |
| Session preference key | `matrix.virtualCareSelection.v1` |

`renderer.js` is the standalone immutable custom-element asset. All public Velo modules are in `wix/public`. The controller in `wix/page/WIX_PAGE_CODE.js` imports the existing landing snapshot backend through the added public reader methods; it does not fetch a new endpoint or carry an authorization secret. It uses the same validated record for visible content, native `seoMarkup`, metadata and FAQ structured data.

The content adapter retains the existing 25-second shared read cache and 30-second page refresh. Admin preview reads are checked independently on server requests. A first fetch failure uses the reviewed local fallback; subsequent failures retain the last valid session record. Refresh preserves selected commitments and open details. Existing header/footer, global navigation, unrelated metadata and unrelated structured data are retained.

The shared backend additions are exact and bounded:

1. Add one `virtual-care` route to `backend/matrixLandingProtocol.js`.
2. Append `readVirtualCareV1`, `activeVirtualCare` and `previewVirtualCare` to `backend/matrixLandingPages.web.js`, using existing `readLandingPage('virtual-care', mode)` and version validation.
3. Add two coordinator hooks in `LandingPages.gs`, beside the existing hub hooks. Add `VirtualCarePages.gs` as a separate disabled source helper. Do not overwrite or disable the existing hub helper.

`PATCH_MANIFEST.json` contains the exact shared-file replacements/appended text. The full `.candidate.js`/`.candidate.gs` files are review references. **Apply only the bounded manifest to freshly read live source; do not replace a shared live file wholesale from the old package basis.** If an exact old segment is absent or appears more than once, stop with the actual diff.

### Checkout binding and selection

The plan map contains 12 monthly variants and one Annual Pass. The release state requires all 13 nonempty UUIDs, uniqueness without regard to case, a verified mapping revision, `enabled:true`, and a non-Preview native view. Invalid, missing or mismatched family/tier input resolves to no checkout. No unknown selector silently becomes a 12-month commitment.

The controller uses the supported native API:

```js
import {customPurchaseFlow} from 'wix-pricing-plans-frontend';
await customPurchaseFlow.navigateToCheckout({planId:target.planId});
```

The native plan ID carries the chosen membership and commitment into Wix checkout/sign-in. A separate session hint retains the Care preference for up to 24 hours within that browser session. Skin/Scalp normalize to Dermatology; Care cards select the Annual Pass with the exact clicked pathway. The closing action uses the visible selected offer, or the clearly displayed Annual Pass default. Restored Annual Care preference is preserved by the closing action. A duplicate-click lock is set before native navigation is awaited.

The session hint grants no entitlement. Private onboarding must confirm the member's completed eligible native plan/order independently. If the hint is absent, expired or mismatched, the private experience must offer a choice instead of guessing. No private values may be added to this public preference or public Sheet source.

The false frontend gate prevents this page's checkout action. It is **not** a claim that a private native plan cannot be purchased through some other valid native link. Preview checkout remains disabled; local resolver/handler tests cover plan mapping without opening checkout. Do not add a Preview bypass merely to work around an unfinished private handoff.

## Shared snapshot capacity: measured before staging

At December 9, 2026, 6:00 PM Central, read-only connector data was obtained from the current master Sheet (`1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg`). The existing pinned core and source adapter were executed in an isolated read-only sandbox, including their explicit validation path.

| Snapshot | Pages | Content records | Offers | Links | UTF-8 bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Current Sheet reconstruction | 4 | 761 | 5 | 2 | 121,358 |
| With this complete Virtual Care profile | 5 | 1,303 | 5 | 2 | 204,831 |

The new page adds 83,473 bytes. The existing 340,000-byte limit retains **135,169 bytes** of headroom. No cap change or sparse inheritance redesign is needed. This is a current Sheet reconstruction, **not a CMS snapshot readback**. The read time, source modified time, live-status revision and counts are recorded in `SNAPSHOT_SIZE_RECEIPT.json`. Revalidate the combined snapshot at activation; an intervening edit can change its size.

## Save/install sequence and small checkpoints

This is a deterministic source-install contract. The owning agent must first reconcile the latest R4 specification/checkpoint and any intervening native/source changes. It must supply the final immutable asset URL after the source commit is saved.

1. **Preserve and identify.** Confirm native site ID and existing hub page/tag/pin above. Check whether `/virtual-care`, `matrixVirtualCarePage`, the new modules or either new Sheet tab already exists. Reuse a matching partial installation only after reading it back; do not duplicate it. Record a backup/hash of each shared file before its bounded edit.
2. **Save isolated source.** Save the new public modules and the three bounded shared-source additions. Keep the new Google helper `sourceEnabled:false` and the checkout release `enabled:false`. Do not change existing Script Properties, triggers, secrets, mode, coordinator ownership or hub code. Read back every file and exact patch count before continuing.
3. **Save the native page.** Create only the missing `/virtual-care` native page in the normal Matrix site shell. Use the existing full-width custom-element page pattern, inherited header/footer and natural height. Add a custom element with the exact new tag and Velo ID, and point its source to the new immutable commit URL. Assign `WIX_PAGE_CODE.js` only to this new page. Do not replace a hub custom element, create a headless site or alter any global typography/design setting. Save, then read back page ID/path, tag, Velo ID, source URL and controller.
4. **Save native SEO.** Set the title/description/canonical from this contract on the new native page. Retain the controller's FAQ structured data and public `seoMarkup`; do not copy private content into SEO. Save/read back. Existing hub SEO is out of scope.
5. **Stage separate Sheet rows.** After verifying the two tabs are absent, create only `Virtual Care Content` and `Virtual Care Links` in the existing master workbook. Use `sheet/headers.json`, and write the exact 542 rows from `sheet/content-rows.json` to A5:G546. Leave links empty. Preserve all other tabs and rows; do not reimport the hub. Read back keys/types/values and confirm zero duplicates. The two previously reserved keys `copy.annualBadge` and `memberships.annual.summary` are explicitly active only in this page's field manifest.
6. **Validate before activation.** Validate the new source and complete shared snapshot, ensuring the existing four-page records/offer/link counts are unchanged and the resulting size is below 340,000 bytes. Keep the source disabled until the matching page/backend are saved and reviewed. An enabled helper uses the existing live coordinator; do not casually turn the master integration into staging mode or change its live status.
7. **Native preview QA.** Check desktop 1536px and mobile 390/320px, all assets/fonts, no page overflow, Care rail and motion controls, natural footer behavior, 4 Care cards/4 membership offers/3 FAQs, visible and SEO text agreement, and disabled checkout. Compare the existing hub against its verified baseline. Record screenshots and source/page receipts. Native checkout and private entitlement QA remain separate release gates.
8. **Source activation and route changes.** Enable only this new source when the final native-page and shared-content checks are complete. Read back the resulting snapshot revision before any retry if a save times out. Do not redirect the live hub to a missing or unpublished destination. The future hub href patch is provided separately with its explicit limitation below.
9. **Checkout release.** After the scoped confirmation/private activation, native account gate, material checkout disclosures and order/cancellation tests are approved and verified, change only the page release flag through a reviewed source revision. Do not infer payment success from button clicks, a coupon preview, a session preference or a private-plan label. Publishing or performing a real charge requires the authorization established by the owning task; this source package does not perform either.

## Existing hub Explore care limitation

The protected renderer currently implements visible “Explore care” controls as `<summary>` disclosure toggles. Its `services.<id>.ctaHref` fields control the anchor **inside** the expanded disclosure. Updating those destinations does not change the initial summary click into navigation.

`HUB_CARE_DESTINATIONS_PROPOSED.json` lists all 15 actual stable href keys found in the latest read-only master Sheet, their original value, row/cell and new Matrix destination. Thirteen service cards are currently rendered and two keys are reserved. This future patch is conditional on the destination existing and being usable; no values have been written.

There is no current Sheet field or supported attribute/event in the pinned renderer that makes its summary navigate. Immediate first-click navigation therefore needs a separately reviewed bounded renderer/template behavior change. Such a change can retain the exact stylesheet and layout, but it would require a new immutable renderer source version. This package does not make or claim that change, and it does not repin the existing hub.

## QA, evidence and limits

- `SOURCE_QA_RECEIPT.json`: passed CSS parity, public-brand boundary, rendered content/FAQ, 542-row compilation, invalid-content rejection, 13-plan mapping, default/Preview gate, exact family/tier resolution, session expiration/preference, and actual element event-handler checks using a controlled fixture.
- `SNAPSHOT_SIZE_RECEIPT.json`: current master Sheet reconstruction and combined-size measurement, with source age/revision.
- `RENDER_QA_RECEIPT.json`: local screenshot attempt blocked because this runtime has no Chromium binary. Playwright is installed, but its bundled browser is missing; the system Chromium wrapper also points to an absent binary. No screenshot or responsive-layout success is claimed.
- `preview/virtual-care.html`, `preview/seo-body.html`, `preview/faq-schema.json`: complete local preview and generated SEO evidence.

Run the portable static checks with `node qa/source-qa.mjs`. The separate `qa/render-qa.cjs` runs local screenshots and interaction assertions at 1536/390/320 when Playwright and an actual Chromium executable are available; set `MATRIX_CHROMIUM_PATH` to that executable if needed. It does not use a signed-in browser or call Wix checkout.

**Not tested by this package:** live native rendering, actual Wix sign-in/checkout, completed $0 or paid orders, native plan-based private access, provider activation, combined live CMS snapshot readback, or publication. All source/page enablement flags remain false by default. No Wix, Google Sheet, provider account, Git ref or browser session was mutated by the source-preparation agent.

Official API references: [Native checkout](https://dev.wix.com/docs/velo/apis/wix-pricing-plans-frontend/custom-purchase-flow/navigate-to-checkout), [session storage](https://dev.wix.com/docs/velo/apis/wix-storage-frontend/session), [custom element events](https://dev.wix.com/docs/velo/velo-only-apis/%24w/custom-element/type).
