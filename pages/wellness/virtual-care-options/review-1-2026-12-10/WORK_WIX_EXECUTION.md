# MATRIX Virtual Care Options — deterministic Wix installation and QA handoff

**Status:** CHAT SOURCE SAVED / LOCAL QA TESTED / WIX INSTALLATION NOT STARTED / NOT PUBLISHED
**Date:** 2026-12-10 (America/Chicago)
**Site:** Matrix Massage & Bodywork — `cdec8df6-d518-4859-9f1e-f06bf5346d41`.
**Latest verified live checkpoint for this scope:** clean Wix Production **1822, 100% exposure**, from R4 native-copy release. Do not restore or repeat.
**Existing pages:** public Wellness & Health `apwgk` `/health-wellness`, public Virtual Care `oxim2` `/virtual-care`, private MyWellness `p1p8f` `/my-wellness`.
**New requested page:** `/virtual-care-options`. Current 2026-12-10 Wix `list_static_pages` returned 46 pages and **confirmed route absent**; repeat a single exact absence check before creating.

## Authoritative sources and approved design

1. Canonical R4 source: https://docs.google.com/document/d/1zUzenFn9zZTmaNakwHvBIeiHFYA3twS8o2D9MKwUeY8/edit
2. Latest R4 release/checkpoint: https://docs.google.com/document/d/16s_UrPizn9WfYLHcVLTSbflf5f5zzryLcKvZbXZbTzE/edit
3. Existing MyWellness public look/Sheet controls: https://docs.google.com/document/d/1GjLKz6io_sPkg9iL7r3EHGTsEJvZaba_swjyMns04QA/edit
4. Verified source: GitHub branch `draft/virtual-care-options-2026-12-10`. Read fixed commits, not a moving branch, for installation. The **new guide** candidate exists at `pages/wellness/virtual-care-options/review-1-2026-12-10/renderer.js`, `WIX_PAGE_CODE_CANDIDATE.js`, `body.html`, `style.css`, `seo-schema-candidate.json`, and `page-config.json`. The **existing Virtual Care page** four-card candidate exists in `pages/wellness/virtual-care/guide-navigation-r1-2026-12-10/renderer.js` and `wix/public/matrixVirtualCareTemplates.js`.
5. Approved wellness appearance ONLY: original MATRIX Wellness & Health gold molecule logo, deep-blue/turquoise water/gradient hero, black/deep teal sections, gold/cream contrast, Cormorant Garamond/Arial, one-to-one with `/health-wellness`—never adapt from spa homepage.
6. Source package, HTML proof, local QA, desktop/mobile screenshots, full copy and code are in the `NEW - Matrix Web Design/Redesign` canonical Google Drive folder. Source ZIP: https://drive.google.com/file/d/14K22PmgU1gIjYtXSOiR0JJ3zgBSMt4pC/view

## Immutable no-touch boundaries

No changes to private page `p1p8f`, member eligibility, agreement, Wix Pricing Plans (all 13), checkout, redirects, masterPage, Wix coupons, existing customer orders, financial terms, secret configs, provider accounts/intake/links, shared site footer/header, `/health-wellness` existing design/renderer, global CSS, or any other pages. In particular, do NOT re-enable CHRISTMAS26, re-create or edit either canceled unpaid Skin order, include medical provider name/coupon/partner URL in public code, duplicate site or add a payment. No legacy changes restored. Do not publish Production without specific additional owner authorization after full staging QA and Sheet decision.

## Phase A — exact-source preflight (read-only)

1. Open the existing Wix Editor for the site: `https://danelleborglin-mysite.editor.wix.com/html/editor/web/renderer/edit/a276c9bf-bc17-4680-959b-a24ebe7370f6?metaSiteId=cdec8df6-d518-4859-9f1e-f06bf5346d41`.
2. Verify the site ID and Live Site version 1822/100% or, if newer, record the newer published version and stop before writes until reconciled with current checkpoint.
3. Search Pages & Menu for exact slug `/virtual-care-options`. If present, do **not** create duplicate: read page ID, SEO and element IDs, save evidence, return to Chat.
4. Read live draft `/virtual-care` page ID oxim2, Wix custom element tag, source URL, current Velo controller, Public `matrixVirtualCareTemplates.js`, live `Virtual Care Content` Sheet A4:G546 and its source status. Compare with the verified guide-navigation candidate. Any unexpected mismatch: STOP, evidence only; do not wholesale overwrite the newer source or discard it.
5. Check the new guide candidate renderer availability over HTTPS at an immutable GitHub commit URL from this package. Verify HTTP 200, JavaScript MIME, full bytes/hash against reviewed `renderer.js` SHA-256 `d79c81d26dd23bdd8b5bd40594f3ad7a955345ff18853a4f88aac1253cf538c6` (38,468 UTF-8 bytes). Do not pin to a branch. If CDN source missing, stop with exact URL/error; do not substitute unapproved renderer.

## Phase B — build new native page (save/draft only)

1. In Pages & Menu → Add Page, create **one** blank main page, name `Virtual Care Options`, exact slug `/virtual-care-options`. Hidden from menu initially, do not index yet. Record assigned native page ID.
2. On this new page only, create one dedicated full-width section and one *Custom Element*. Set its Velo ID exactly `matrixVirtualCareOptionsPage`, tag exactly `matrix-virtual-care-options`, JS source to verified immutable R1 `renderer.js` URL. Do not add an HTML iframe; do not touch existing custom elements or global theme.
3. Attach the element to this new section and give it sufficient natural room for content. Save and reopen. Verify tag, URL, element ID, page route and parent section. Do not hardcode a huge permanent height based on Editor Preview alone; check actual Test Site layout.
4. In the new page’s **Page Code only**, install reviewed `WIX_PAGE_CODE_CANDIDATE.js`. It sets complete `seoMarkup` to all visible HTML, title/meta and owned FAQ/ItemList/WebPage structured data, while preserving unrelated structured data. It MUST NOT be installed in `masterPage.js`, `/virtual-care` or private MyWellness.
5. Enter native Wix Page SEO title exactly: `Virtual Care Options | Primary, Urgent, Skin & Mental Health | MATRIX`; meta description exactly: `Compare virtual primary care, urgent care, dermatology and mental health options through MATRIX in Salem, WI. See verified plan prices, memberships and next steps.` Set canonical to `https://www.matrixmassage.net/virtual-care-options`. Leave indexing off while draft/test-only; planned publication enables index/follow after completed release gate.
6. Save. Reopen Editor and read back exact source/tag/ID/SEO. If Wix compiler reports new import errors, stop and return error/source; don't install guessed packages.
7. Build button links as reviewed: within the guide, each service links back to `/virtual-care#mw-memberships`, NOT clinical checkout or external provider. All five direct anchors must work: `#primary-care`, `#urgent-care`, `#dermatology`, `#mental-health`, `#combos`.

## Phase C — preserve master Sheet controls (never silently break live pipeline)

Master workbook: `https://docs.google.com/spreadsheets/d/1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg/edit`.
Current verified tabs: `Virtual Care Content` sheet ID `731260611`, `Virtual Care Links` sheet ID `731260612`, existing `MyWellness Content` `731260609`. `Virtual Care Content` headers row 4: `Page|Version|Field|Type|Value|Photo alt|Notes`, live fields rows 5:546. Do not alter any old field IDs, alt or Notes; do not replay 542 rows.

**Required existing Virtual Care field patch** (32 exact fields (29 changed values, 3 unchanged sentinels)) is defined in `main-page-content-patch.json` inside the package and in the pinned GitHub candidate. Prepare exact row/cell `E[row]` map by matching C field names AND confirming A=`virtual-care`, B=`virtual-care-r1`; inspect existing userEnteredValue and DataValidation before writing. **Do not write the live Sheet now**: the landing destination must be available first, and this source may feed public page instantly. When all staged destinations pass and an authorized cutover is planned, change only these 29 `Value` cells in a single controlled batch, preserving columns A–D, F–G, all other rows, and master control gates. After write, re-read all 32 listed cells and confirm their exact values and the active feed response; if it fails, stop and restore only those cells using the exact captured pre-write values.

**New guide editability:** Previous project decision requires Wellness pages editable from the master Sheet. This R1 delivered new guide is a **static-first staged renderer**, not yet a functioning Sheet-connected guide. Do not claim complete Sheet editability or Production-ready release until Chat designs and approves a versioned additive `Virtual Care Options Content` feed with new isolated page/version keys, read-only validation, sourceEnabled gate, owner-editable field mappings, SEO mirror and unchanged shared limits; this is a distinct work package. Do not invent live-sync behavior or reuse/overwrite existing `Virtual Care Content` 542 records. New page can be reviewed in draft/Test Site while the feed is built.

## Phase D — main `/virtual-care` four-care-card navigation (draft only, after the new page is staged)

1. On existing native page `oxim2`, preserve its page ID, section ID, existing enrolled checkout handler, 13 membership plan mappings and fallback/loader. Do not rewire any membership checkout button.
2. Compare current active source with candidate **before overwriting**. Candidate `pages/wellness/virtual-care/guide-navigation-r1-2026-12-10/renderer.js` changes only the four service-card elements to crawlable `<a href>` and 29 person-first copy fields. Candidate `wix/public/matrixVirtualCareTemplates.js` mirrors those same changes for `seoMarkup` to avoid hidden-SEO divergence. The four cards map:
   - Primary Care → `/virtual-care-options#primary-care`.
   - Urgent Care → `/virtual-care-options#urgent-care`.
   - Dermatology → `/virtual-care-options#dermatology`.
   - Mental Health & Counseling → `/virtual-care-options#mental-health`.
3. Verify care cards are native `<a>` links and **not** `data-vc-checkout` buttons. Verify the 13 real membership checkout controls remain unchanged and still use the existing `matrix-checkout`/Wix native flow.
4. Preserve the current active Google Sheet pipeline. Update only the 32 listed source fields (29 actual replacements) once the new destination is ready and source status reconciled. A mismatch between Sheet and code is a stop condition; do not allow the old feed to undo the copy changes.
5. Save draft, reopen both renderer source setting and Velo Public template, verify full source/hash. Do not publish.

## Phase E — QA, SEO and AI-search checks (Test Site only, after owner approval to deploy staging)

- Test at widths **320, 390, 768, 1280, 1440, 1920**. Require zero page horizontal overflow, appropriate card stacking, crisp gold MATRIX Wellness logo, no blue generic site components, no footer gap, all text readable, no clipped CTAs, no overlays.
- Native test release only, zero public exposure. Open each five anchored routes from the main four cards; direct/deep links and refresh must land on the correct detail section; anchor navigation and browser history should behave with reduced-motion preference.
- Inspect each pathway detail and 4 studio membership cards. Verify real price displays: $69/mo primary, $40/mo urgent, $43.99/mo standard dermatology, $39/mo mental health (available plans subject to verification); MATRIX annual $99/year, reset $99/mo, Skin combined $149/mo, Scalp combined $179/mo. Correct entry fee table $0/$49/$74/$99 by 12/6/3/month-to-month. No $49/$119 family CoreCare prices. No invented counseling visit price or blanket HSA/FSA guarantee. Clinical payment separate; no direct public external checkout or provider identity.
- Confirm 911 emergency disclaimer on urgent care, 988 crisis resource on mental health; not a clinic/insurance claim, no promises of prescriptions, wait times, unlimited visits beyond verified plans, or reimbursable HSA/FSA.
- Native SEO: unique title/description/canonical; H1 exactly one, H2 service categories, one full crawlable SEO body, no mismatch between visible and `seoMarkup`; eight FAQ answers match JSON-LD exactly, no duplicate conflicting FAQ/schema/Organization IDs, canonical correct, `robots` unindexed until release then index/follow; sitemap inclusion after release, Search Console request inspection when available, monitor only after published. Crosslink from `/health-wellness`/relevant site links in later separately approved step; no broken links.
- Check `PageSpeed`/Lighthouse mobile load, clickability, CLS, broken assets, console errors, and no external tracker leak; capture evidence and test URL. GSC Wizard may be unavailable due to expired subscription—do not claim a current live GSC index baseline without data.
- Verify scoped member entitlement after any change to public source: Annual-only test user without `copyqa` flag still receives **no** coupon card. No public indexed code or provider link. Actual private code not to be copied into public QA.
- Acceptance result recorded separately: SAVED, VERIFIED, TESTED, TEST SITE DEPLOYED (if authorized), NOT PUBLISHED. Any failing case STOP and return screenshot/source/error to Chat—no unplanned workaround, no history restore, no public Publish.

## Required evidence / receipt

Save current site revision; native new-page ID; exact route/page permissions/SEO; current and candidate Git blob+SHA256 for new renderer; the 32-field Sheet row/value baseline and guarded migration record; exact 4 noncheckout anchor links and 13 checkout controls; full source readbacks after reopen; Test Site release number/0% exposure if deployed; desktop/390/320 screenshots; live-rendered logo and responsive evidence; SEO title/canonical/schema markup sample; any failures and precise stop reason. Archive in the existing canonical Drive project folder, not Downloads.

**Stop conditions:** unexpected site/revision, slug already exists, native source differs from reviewed scope, unresolved import/bundler error, missing logo/404 JS, overlapping elements, broken anchors, incorrect price, public clinical link/coupon leak, any change to private/checkout rules, mismatched Sheet state, unknown side-effect, any request to publish without fresh explicit owner authorization.
