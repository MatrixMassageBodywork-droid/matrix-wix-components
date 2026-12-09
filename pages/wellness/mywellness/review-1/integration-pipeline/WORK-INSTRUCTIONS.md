# Deterministic native continuation — MyWellness integration

**Scope now:** read-only current-source capture, reviewed draft source/page setup and private QA as authorized by the parent execution packet. Do not publish or enable the source feed in this draft-build scope. This file is an exact continuation guide, not an instruction to repeat completed work.

## Immediate static draft path — no backend installation needed

Root has created the new blank native MyWellness draft page and observed custom component `comp-mxg7i8b3` with initial ID `customElement1`. On that new page only, rename the element's Velo ID to `matrixMyWellnessPage`, set its tag to `matrix-mywellness-page`, and attach the root-provided immutable build5 renderer URL. The renderer's expected SHA-256 is in `STATIC_DRAFT_MANIFEST.json`; do not invent a URL before the actual repository commit is available.

Install the complete `WIX_PAGE_CODE_STATIC_DRAFT.js` on that newly created blank page. This file has no uninstalled backend/public-module imports; its only import is Wix's built-in SEO module. Save and fully read back the page source, comparing `STATIC_DRAFT_MANIFEST.json`. It sets the entire matching build5 body as `seoMarkup`, hub page-key, title/description/social tags, and the five matching FAQs while preserving unrelated tags/schema. The visible renderer uses the same embedded reviewed content. No external fetch or feed connection occurs.

Preview and record the page. Label this checkpoint **STATIC DRAFT SAVED / SHEET INPUTS STAGED / FEED NOT CONNECTED**. Do not install `WIX_PAGE_CODE.js` until its backend and public-module dependencies are installed; do not publish. The later sections describe that future coordinated integration, and are not required to review the static draft today.

## 1. Verify the current checkpoint and identities

Re-read the current project checkpoint and the [shared landing checkpoint](https://docs.google.com/document/d/1fvwEjXtE0TG03TVvnaMOmu7k09X5GRI6K0kMmmaLXR8/edit). Confirm any later authoritative update before proceeding.

Use the existing Wix editor for site `cdec8df6-d518-4859-9f1e-f06bf5346d41`, editor document `a276c9bf-bc17-4680-959b-a24ebe7370f6`. Inspect the actual current UI and saved/published history. If identity differs or unrelated unsaved work is visible, stop and return evidence. Do not infer that the next historical revision is current.

Open the existing master [Google Sheet](https://docs.google.com/spreadsheets/d/1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg/edit). Use **Extensions → Apps Script** and verify the bound project URL contains `15Q4ZusOJBFB8RPxNBe8qHwQa5t2pfx32limKDfXyOOycb7kn5jNgwuqb`. Reuse an existing matching editor tab. Do not open properties, secrets or credentials.

## 2. Read six current files before editing

Through each editor's normal file tree, select the existing file, Select All, Copy, and save the explicitly copied text to the current-source evidence folder. Do not paste, edit, execute or publish during capture.

| Application | Exact file | Expected archived SHA-256 |
|---|---|---|
| Bound Apps Script | `MatrixPromotions.gs` | `99d6357b22d6be0757a693e79bce7c1e865d8048ea2fadb43c0b1e771971cd95` |
| Bound Apps Script | `LandingPages.gs` | `fd0659139667be93657cd6a6dc5a6ff4d8f6f1208f61fe782ee455e0dc014818` |
| Bound Apps Script | `LandingPageCore.gs` | `a1583da7096f847dd3f535fe523ecef4290a61a80a13a4bc1caf2d46d6cdfb75` |
| Wix Backend | `matrixLandingProtocol.js` | `8feecc11ab455abc96eb23dc22283477d60bc8bf9536080bf96a6bf404363a36` |
| Wix Backend | `matrixLandingPages.js` | `5994a1d0f050d2c58190fc6b8920909e5997330ec89db0674c8c0134d892efc9` |
| Wix Backend | `matrixLandingPages.web.js` | `f920b7990075d9be5978a0260d278b92b3d0b621c40757250765aeb5842226fe` |

The web-method baseline has weaker freshness than the other files; do not waive its comparison. If the current Google/Wix core parity is not otherwise established, also capture `backend/matrixLandingCore.js` and compare `898ddf1b268ee78b5d9d17f614a4a11b21e1334c3322ef7b061e8870af9787d9`.

**Stop on any mismatch.** Return exact copied sources and hashes to Chat for a narrow rebase. Do not restore an archived complete source over newer native code. Observe whether `MyWellnessPages.gs` or the new public module names already exist; if they do, read and reconcile them instead of duplicating them.

## 3. Draft source checkpoints

Only after the current-source comparison passes, apply the exact prepared changes below. Save and fully read back each individual file before advancing. Use `PATCH_MANIFEST.json` for exact values and candidate hashes.

1. In the bound Apps Script project, create **one** source file named `MyWellnessPages.gs` from `candidate/google/MyWellnessPages.gs`. Verify `sourceEnabled:false` occurs once. Save, copy the complete saved source and compare its candidate hash. Do not run any synchronization function.
2. Apply the two exact `LandingPages.gs` replacements from the manifest. Save and read back the complete file. Confirm the existing mode/property/transport lines and all old source headers remain exact. The new helper remains inert, so ordinary edits cannot activate the new feed.
3. Run only `matrixMyWellnessReadOnlyPreviewV1` if native validation is included in the parent-authorized draft scope. Expected log: `valid:true`, `page:"mywellness"`, `contentFields:433`, `inlineLinks:0` for the initial seeded rows, `sourceEnabled:false`, `externalWrites:0`. It validates source rows without queueing or transport. Capture the actual log and execution time; “Execution completed” alone is insufficient. Stop if counts differ unexpectedly or an error names a row.
4. In Wix Backend, apply only the one `REGISTRY` replacement in `matrixLandingProtocol.js`. Preserve the original three routes and all receipt, digest, size, mode and expiry logic. Save and read back.
5. In Wix Backend, append the reviewed MyWellness wrapper and two web-method exports in `matrixLandingPages.web.js`. Existing imports and Holiday exports remain exact. Save and read back.
6. Add the three new public files from `candidate/wix/public/`: `matrixMyWellnessContentCompiler.js`, `matrixMyWellnessTemplates.js`, `matrixMyWellnessDefaults.js`. Save/read back each. Do not modify the Holiday modules or any existing page code.

These are draft saves. Do not publish the site, change `MATRIX_LANDING_PAGES_MODE`, alter Control B2/B3 or create a trigger. Do not inspect/copy a secret value. Preserve current Square gates, targets, receipts and the future LUXe booking-expiry behavior.

## 4. Native page binding checkpoint

Use `ROUTE_BINDINGS.json` and the parent visual-page installation packet. First inspect whether each proposed route already exists. If it does, return its current page identity/content for the parent-specified continuation; do not create a duplicate or replace unrelated code.

For the hub, the exact native element is ID `matrixMyWellnessPage`, tag `matrix-mywellness-page`. Use the separately reviewed immutable renderer source URL supplied by the parent build. Do not invent a deployment URL. Install `candidate/wix/page/WIX_PAGE_CODE.js` with `const PAGE_KEY='hub';` on the hub page only. The element receives `page-key` and `content` attributes. Save, fully read back page code, and verify the element attributes in native Preview.

For each of the fourteen service pages, the same page code has exactly one substitution: replace the literal `hub` in `const PAGE_KEY='hub';` with that row's reviewed `pageKey`. The custom-element ID and tag remain the same within each separate page. Native route/canonical setup must match that row's actual approved URL. Do not install all service pages by guessing current page existence or reusing a page with unrelated content.

The page code's `verifiedNativeEnrollment:false` is intentional. It renders public marketing and disables checkout. It cannot create a user account, charge a customer or grant medical access. Do not change it to make a button appear functional.

## 5. Draft QA and evidence

On native Preview, record desktop and 320px mobile views. Verify two independent horizontal service rails, manual pause/navigation, keyboard access, reduced-motion behavior, crawlable native details, all fourteen service links and fixed view keys, member-link routing to the MATRIX private route, and no public backend vendor/intake URL. Compare the exact config sent in the `content` attribute with the visible HTML and `seoMarkup` source. Confirm a service intentionally marked hidden renders neutral public content rather than default service copy. Verify metadata for both hub and one service page; preserve unrelated native tags.

With `sourceEnabled:false`, seeing the reviewed fallback in Preview is expected and **does not prove a working Sheet feed**. Label the checkpoint `DRAFT SAVED / SOURCE ROWS VERIFIED / FEED NOT CONNECTED`. Do not describe it as a live Sheet update or successful portal authorization.

Return a receipt containing current-source hashes, candidate saved-source hashes, actual Wix saved/published revision observed, the native validation log, element ID/tag/source URL, page keys/routes actually installed, screenshots, browser QA outcomes, remaining failures, and confirmation that no publication/feed activation/customer/checkout/clinical action occurred.

## 6. Later coordinated connection, outside this draft scope

The existing live landing endpoint must know the new registry entry before any live snapshot includes MyWellness. The native public/private page and enrollment/access dependencies must be ready. The parent release packet must define the actual publication and QA sequence; no Work design decisions are delegated here.

The prepared activation delta is exactly one change in `MyWellnessPages.gs`: `sourceEnabled:false,` → `sourceEnabled:true,`. Save and fully read back before a single explicitly authorized `matrixLandingSyncNow()` call. That existing function affects the shared landing stream, so do not run it casually as a preview. It performs apply/read verification; if it times out, inspect the recorded status/revision before any retry.

Expected source counts then increase by one page and 433 content rows, plus any enabled MyWellness inline links. All preexisting pages, content, schedules, offers, pickup windows and links must compare byte-for-byte to the before snapshot. Expected status is the existing `LIVE CONTENT VERIFIED` only after matching readback. Verify the current public web method returns `page=mywellness`, `version=mywellness-r1`, 14 service identities and no offers/private fields. Test one reversible nonclinical copy edit and its restoration through native Sheet onEdit, matching visible content and SEO after the next 30-second refresh. Keep the same row value and history evidence for the restoration.

If a private preview-feed test is needed first, Chat must supply a separate exact preview-only apply/read command. Do not switch the existing global live mode to preview or invent a new public endpoint.

## Do-not-touch and stop conditions

Preserve all homepage/header/footer source and custom-code order, all legacy source tabs and IDs, existing permissions/scopes/triggers, current Control and seasonal gates, Square data and receipt workflows, customer/member data, enrollment contracts, checkout and clinical portal access. No marketing-source edit establishes paid entitlement.

Stop on source hash drift, a preexisting conflicting page/module, unexpected unsaved work, unknown field/header/version, failed complete readback, compilation/runtime failure, mismatched source/SEO/visible content, a new access/credential prompt, or unexpected public/vendor routing. Capture evidence and return to Chat; do not improvise or broaden the change.
