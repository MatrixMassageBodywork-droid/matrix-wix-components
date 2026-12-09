# MyWellness — current release-4 Sheet integration candidate

**PREPARED / LOCALLY TESTED / NOT INSTALLED / NOT PUBLISHED.** This package continues the existing **live release 1688** page at `https://www.matrixmassage.net/health-wellness`. It does not create a page, replace its design, activate enrollment or publish a release.

The master Sheet work is already **SAVED AND READ-BACK VERIFIED**: 542 content records, including 109 appended fields and 31 conditional stale-seed corrections. The 147 concurrent edits, photo alt text and Notes were preserved. No import, seed or content update remains for Work. `MyWellness Links!A5` and `Control!B2/B3` remain FALSE.

## Current authority

The [release 1688 final receipt](https://docs.google.com/document/d/1rVf3qD4GMxLQms2ShNF4F9bMr0Myb8XQgbwc_Ren6Kw/edit) verifies publication on December 9, 2026 and final live QA at 9:16:27 AM Central. The native page is **apwgk**, element **comp-mxg7j9ie**, containing section **comp-mxg7i8b3**, Velo ID **matrixMyWellnessPage**, custom tag **matrix-mywellness-page**. The current public renderer is pinned to commit `338325d5497821203e93beb319b51d73081c4e09`, SHA256 `10a266de6fd87a6dd781db53413390f576cdda175fe3d3071c5ece92d088908c`.

The final live height correction is scoped `min-height:0!important` on the custom element with natural automatic height. Do not reapply the historical fixed 5404-pixel editor height, older observer or review-1/review-2 renderer. Review-2 is on HOLD and is not an installation source.

## What changes

The new helper reads the two existing dedicated tabs in the same master workbook. It adds one `mywellness / mywellness-r1` public page record to the same authenticated landing snapshot. There are no MyWellness offers, Square writes, schedules, pickups, entitlement calls or private provider destinations. Existing legacy page records and order remain unchanged.

`MyWellnessPages.gs` ships with **sourceEnabled:false**. While disabled, the two MyWellness tabs neither queue a sync nor affect the old snapshot. The existing owner-installed coordinator, POST endpoint, collection, shared modes, secrets, triggers and permissions remain unchanged. No `doGet`, new web app, new backend endpoint or new data collection is introduced.

The Wix public reader uses the existing `readLandingPage` function with hardcoded page and mode. `activeMyWellness` is public; `previewMyWellness` requires Admin. The wrapper refuses the historical Holiday fallback, unexpected versions and commercial offers. The shared frontend loader bounds reads at ten seconds and shares current public results for 25 seconds so the hub and header do not duplicate a fetch. Admin server preview calls do not share pending or completed responses across requests.

The page adapter gives the visible custom element and its complete native SEO markup the same validated content. Current title, description, Open Graph/Twitter text and the visible FAQ schema update together. Unrelated native metadata and structured data are preserved. The page polls every 30 seconds in a browser; unchanged content does not remount. A later outage retains the last valid session value; an initial outage uses the approved current release-4 fallback.

The bounded `masterPage.js` patch preserves the original release-4 navigation and footer as the initial/outage fallback. It changes only Health & Wellness children after a valid read. All 15 existing labels, IDs, order and fixed MATRIX destinations match by default. Distinct hormone aliases remain independently editable. Hidden services and hidden current rails remove affected card links; moving a card between care and wellness follows its current group. The all-options entry keeps the hub destination. Other navigation roots and footer HTML remain untouched.

## Exact source files

- `PATCH_MANIFEST.json`: source hashes, accepted existing-file states and constrained patches for the three shared files; disabled helper hash and fresh-read rule.
- `PUBLIC_MODULES_MANIFEST.json`: all five public modules, page code and exact native identity.
- `NAVIGATION_PATCH_MANIFEST.json`: exact released masterPage baseline and the three bounded replacements.
- `candidate/`: complete reviewable source for native installation.
- `WORK-INSTRUCTIONS.md`: continuation only; includes small save checkpoints and separate future connection sequence.
- `TEST-RECEIPT.json`: 41 local contract checks, including actual saved rows, preservation, source validation, disabled link behavior, menu scope, request sharing and SEO parity.
- `SYNTAX-RECEIPT.json`: local syntax checks of generated source.

The archived shared pipeline files are evidence, not proof of current editor state. Before editing any existing source, read its native current value and compare to a recognized hash. Apply only the recorded replacements. Stop on any unrecognized source; never replace a newer file with an archive. If a candidate is already saved, verify it and skip that edit.

## Existing FAQ link and remaining limits

The current live FAQ includes “Studio details and directions.” Its existing MyWellness Links row 5 is disabled. Static fallback retains the approved current link. A real feed response respects that disabled state and removes the link. Connection therefore includes a later, exact conditional activation of **A5 only** after its identity and installed dependencies are verified; no duplicate link row is created. That activation has not occurred.

The 542-row manifest distinguishes active fields from reserved historical fields. Reserved service slugs and SEO fields do not create native routes. Any future native leaf page or slug migration needs a separate concrete native-page change. This candidate renders the current 13 program cards and hub only.

Public feed installation, native preview QA of this candidate, publication and end-to-end Sheet-to-live verification remain pending. Existing live page QA is evidence for the baseline, not for this new integration. Checkout and private enrollment remain unconfigured; the public page retains opening-soon copy and SMS contact behavior. This package does not change a separately reachable vendor storefront.

## Rebuild locally

From this directory, run `python build-candidates.py`, then `node verify-candidates.cjs`. The builder rejects changed baseline hashes and copies the exact sibling compiler and template modules. It performs no network calls or application writes. The immutable renderer is recorded in `PUBLIC_MODULES_MANIFEST.json` at commit `eafdb345401e8ef705fc6a3d1ae968b2d3ddfe0b`, SHA256 `1b764b71cc5e18ce76493c46e3d434ce9eb2b8c17e8dce304ac16ad65c00347a`. The served renderer is HTTP200 with JavaScript content type, exact byte length189735 and matching SHA256; Git readback also matches. The separately saved pipeline package supplies the remaining native source files and manifest hashes. Publishing this candidate is not authorized by the preparation task.
