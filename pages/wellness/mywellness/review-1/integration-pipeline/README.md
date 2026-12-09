# MyWellness master Sheet integration candidate

**Prepared and locally tested. Not installed, not connected, and not published.** The saved candidate has `sourceEnabled:false`; this is a deployment-order switch so an ordinary edit cannot send an unknown page into the existing live landing endpoint before the matching backend is ready. It is not an access-control mechanism.

## Existing architecture verified from saved source

The master workbook is [Matrix Website Promotions Manager](https://docs.google.com/spreadsheets/d/1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg/edit). Its existing bound project is `15Q4ZusOJBFB8RPxNBe8qHwQa5t2pfx32limKDfXyOOycb7kn5jNgwuqb`.

The owner-installed `matrixPromoApplyEdit` trigger dispatches explicitly named source tabs through the existing coordinator. The landing writer sends authenticated POST snapshots to `https://www.matrixmassage.net/_functions/matrixLandingPages`, or the existing `_functions-dev` endpoint when explicitly using preview mode. It saves immutable records in the existing private `MatrixWebsitePromotionsV1` collection. Public Wix web methods select the allowed page from a validated saved snapshot; Velo page code sends that selected content to a native custom element.

There is **no Apps Script public `doGet` feed or new web-app deployment** in this architecture. No public workbook sharing is needed. Existing scopes, secret names, trigger, collection, endpoint and coordinator are retained. Control B2/B3 govern banner retry/visibility; they do not disable this landing stream.

The verified registry already contains `holiday-gifts`, `black-friday` and `cyber-monday`. The older holiday-only package is superseded for this integration. This candidate adds only `mywellness` with the exact registered URL `https://www.matrixmassage.net/mywellness`. One logical source page supplies the hub and fourteen service views; the renderer's fixed `page-key` selects a view. The existing preview/live snapshot namespaces are unchanged.

## Source authority and freshness

- [1476 installed-source package](https://drive.google.com/file/d/1bzY_GqsOjxTla6g9QpI2XHz3iHuCPDPd/view): native source-readback receipt, installed three-page protocol, reader, shared writer and dispatcher.
- [1485 verified release package](https://drive.google.com/file/d/1SK96Bj2uGEKvAwuz2pHUHS2nVrsCJnzk/view): Google/Wix core correction and subsequent verified release, including the existing `DISABLE_BOOKING` policy.
- [Current holiday/shared-pipeline checkpoint](https://docs.google.com/document/d/1fvwEjXtE0TG03TVvnaMOmu7k09X5GRI6K0kMmmaLXR8/edit): operational continuation and later release history. Preserve the current live seasonal target; do not restore old disabled-gate states found in historical receipts.

`BASELINE_MANIFEST.json` records exact archived hashes and authority. These are last-verified saved sources, **not a fresh December 9 native source capture**. The public web-method file comes from the older package because neither later package replaces it; its fresh read is mandatory. `WORK-INSTRUCTIONS.md` requires the six relevant current files to be captured and compared before a native source edit. A mismatch requires a new reviewed patch, not restoring archived code.

## Changes in this package

| Area | Prepared change |
|---|---|
| `google/MyWellnessPages.gs` | New read-only source parser and existing-stream adapter. Accepts exactly the reviewed 433 fields from two dedicated tabs. Remains inert until the matching backend/page deployment is ready. |
| `google/LandingPages.gs` | Two additive hooks: dispatch the two new tab names; append one validated MyWellness addition immediately before the existing shared validation. |
| `wix/backend/matrixLandingProtocol.js` | Add the one MyWellness URL to the current three-page registry. No receipt or commercial logic changes. |
| `wix/backend/matrixLandingPages.web.js` | Add `activeMyWellness` with `Permissions.Anyone` and `previewMyWellness` with `Permissions.Admin`. Caller cannot choose mode, time or private version. Rejects the old reader's Holiday fallback and any commercial offers. |
| New public modules | Exact copies of the reviewed row compiler and renderer, plus a reviewed initial-outage fallback record. |
| New page code | Fixed native page-key, same safe config for visible content and `seoMarkup`, current page titles/descriptions, browser refresh every 30 seconds with a 10-second request bound. |
| Static draft page code | `WIX_PAGE_CODE_STATIC_DRAFT.js` is a complete hub-only proof with full build5 SEO markup and five matching FAQs. It imports only built-in `wix-seo-frontend`; it can be installed before backend/public modules exist. No network or Sheet feed is used. |

The helper reads `MyWellness Content` with seven columns and `MyWellness Links` with eight columns, row 4 headers and row 5 first data. It never writes to those tabs. It adds `Page=mywellness`, `Version=mywellness-r1`, `Mode=MANUAL`, with no offers, schedules or pickup windows. Existing landing arrays are not changed in place; their old entries retain exact ordering and values. Existing Landing Page Content/Settings/Offers rows are not an alternative MyWellness source.

Field names and IDs are fixed schema. Text, image URLs, image alt text, CTA labels/destinations, section/service ordering and visibility are editable values. Native route identities and billed plan pricing still require their actual route/plan changes; editing a display string cannot perform those actions. Checkout is disabled in this package and cannot be enabled by a Sheet cell. The approved membership price/commitment display contract is validated against the current specification.

The public compiler handles primitive `.fields` values and the existing PHOTO `.alt` convention. Inline links remain exact-phrase links to absolute MATRIX HTTPS URLs. CTA destinations may use absolute MATRIX HTTPS, approved anchors, or `sms:+12629399325`. No medical intake domain, backend vendor branding, external checkout or arbitrary script/HTML is accepted.

## Saved candidates and verification

- `PATCH_MANIFEST.json` contains exact before/after replacements and hashes. Each existing-source replacement must match exactly once.
- `candidate/` contains complete additive candidates and new modules.
- `patches/` contains human-reviewable unified diffs.
- `ROUTE_BINDINGS.json` supplies the hub plus fourteen fixed service keys, custom-element ID/tag and attributes. Routes remain proposed until current native pages are checked.
- `TEST-RECEIPT.json` records 34 passing local contract checks: inert dispatch, legacy preservation, strict schema, safe destinations, no offers, correct modes/permissions, fallback rejection, photos, inline ranges, pricing consistency, dynamic FAQ parity and a complete static-draft execution with mocked built-in APIs.
- `generate-candidates.py` regenerates derived modules from the adjacent approved compiler/renderer/content files, with baseline hash checks. `verify-candidates.cjs` runs the local contract checks. Neither script calls any live application.

## Live-feed and SEO limits

The new Sheet controls are draft inputs until this adapter is installed and connected. With the helper disabled, a native Preview has no MyWellness snapshot to read; page code uses the reviewed fallback. Saving a draft page and seeing the fallback is not proof of a working Sheet feed. A preview-only snapshot test would require a separately specified preview apply/read action; this package performs no such write and does not change the existing live mode.

The adapter gives native `seoMarkup` and the visible custom element exactly the same validated config and renderer. Metadata derives from that same config. A valid hidden service produces the renderer's neutral state, rather than resurrecting old service copy. A refresh failure keeps the last successful session content; an initial failure uses the reviewed fallback, so it can be older than the Sheet. Both cases keep checkout disabled.

Native rendering, crawlability, route canonical tags, browser/server rendering parity, live network behavior and search indexing remain **not tested** until the page is actually installed. The adapter preserves unrelated native meta tags and structured data. Its hub FAQPage uses exactly the same visible, ordered FAQ questions and answers as the current config; hiding the FAQ section removes that node, and service pages never inherit it. Native structured data still needs live readback. This uses the documented [structuredData getter](https://dev.wix.com/docs/velo/apis/wix-seo-frontend/structured-data) outside `onReady` and [setStructuredData](https://dev.wix.com/docs/velo/apis/wix-seo-frontend/set-structured-data) inside it, checked December 9, 2026. No test here proves authenticated entitlement enforcement, enrollment completion or private portal access; those remain separate native dependencies.

Because the existing landing stream is a shared snapshot, a malformed MyWellness edit after activation will cause the existing writer to retain the prior snapshot and report `NOT UPDATED` or `SYNC UNCONFIRMED`. It can delay other landing changes until corrected. This is the existing shared-stream behavior, not an isolated per-page writer. The local read-only preview and exact source schema let the owner or operator find the specific row before retrying.
