# Cyber Monday automatic updates — source delta

Prepared from GitHub main commit `265542047b533b2db62fc79ab1ca2ee39e71d260`, freshly read on November 30, 2026. No live applications, credentials, triggers, records, workbook cells, or GitHub refs were changed by this source task.

## Changed application files

- `pages/campaigns/cyber-monday/google/CyberMondayOffers.gs`: route ordinary offer-table edits through `matrixCyberOfferEdit_(e)` and the shared website queue; use the event workbook; reread current cells while the coordinator holds the existing script lock; validate included rows before writing; preserve independent readback after ambiguous writes; show clear LIVE VERIFIED / NOT UPDATED / SYNC UNCONFIRMED in `Cyber Monday Offers!B3`.
- `pages/campaigns/cyber-monday/wix/cyberOffers.js`: change only the public write gate from `disabled` to `live`, plus its comment. Authentication, private preview separation, immutable record identities, field/link validation, revision guards, and readback remain intact.
- `pages/campaigns/cyber-monday/wix/WIX_PAGE_CODE.js`: bound browser reads to ten seconds, clear stale offers on timeout/error, and keep the next 30-second refresh running. Late timed-out results cannot replace newer content. Server rendering still performs one read without timers.

No changes are needed in the renderer, template, styles, SEO view, or public web methods. They already use a permanent yearless path/title, current-date filtering, exact local card expiry, and an evergreen empty state. Existing 30-second polling receives the bounded-read correction above.

## Integration contract

The existing installed trigger is `matrixPromoApplyEdit`. Keep exactly one owner-installed instance. Its dispatcher calls `matrixCyberOfferEdit_(e)`. The helper returns false for irrelevant events and routes relevant edits through `matrixWebsiteQueueSync_(ss,'cyber')`. It targets columns A–K from header row 4 onward, so header edits and over-capacity content surface validation errors. All unrelated tabs are ignored.

The banner source owns one shared coordinator: requested/completed tokens for `banners`, `cyberPreview`, and `cyber`, plus a single script-lock holder that drains pending changes. Cyber's `matrixCyberOfferUpdateLocked_(preview,ss)` performs no locking; only the coordinator calls it while holding the lock. Its success return is `{mode,revision,count}`; failures set B3 and throw for the coordinator to record without blindly repeating an uncertain write. Public `matrixApplyCyberMondayOffers()` remains a one-time launch/recovery command through the same queue. Private preview remains available through `matrixPreviewCyberMondayOffers()` and stream `cyberPreview`. Neither command is required for ordinary user cell edits.

Keep the existing workbook `1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg`, current-workbook scopes, `MATRIX_PROMOTION_SYNC_V1` credential, shared `http-functions.js` export, collection `MatrixWebsitePromotionsV1`, page `ktmcr`, and custom element `#matrixCyberMonday` unchanged.

## Installation and launch delta

1. Read back the current three target source files and compare against the original copies. Preserve any actual intervening authorized changes before applying a scoped merge.
2. Install the updated bound `CyberMondayOffers.gs` together with the banner agent's shared dispatcher changes. Do not reinstall the existing trigger or request wider Google permission.
3. Save and read back both source files exactly. For private automatic-edit QA set the existing script property `MATRIX_CYBER_OFFERS_MODE=preview`. A normal edit now calls the existing `_functions-dev/matrixCyberOffers` route with `mode=preview`; it includes only checked rows and writes only the existing private preview record. The explicit preview macro alone retains its earlier ability to preview all named rows regardless of Include.
4. Prove real UI edits, Include toggling, and readback in the current Wix draft's private Preview. This route does not require changing or replacing the stale test release. If a separately authorized isolated test release is used, the earlier test-mode path remains available, but is not required for this private-preview sequence. Root's current execution amendment controls the updated sequence.
5. Install the `live` backend source in the final reviewed Wix draft. Public publishing must include the existing Cyber page and completed banner code/placements; preserve the append-only Cyber export in shared `http-functions.js`.
6. After the correct public revision is verified, set the existing script property `MATRIX_CYBER_OFFERS_MODE` to `live`. Use existing approved offer data and inclusion states; enabling real offers remains the root task's controlled launch decision.
7. A single initial `matrixApplyCyberMondayOffers()` run can seed/verify the current approved snapshot after publishing. Then prove ordinary edits update automatically using an actual Google Sheets UI edit. Connector/API edits do not fire installed `onEdit` triggers.

## Acceptance checks still requiring live execution

- A normal edit in one included row produces LIVE VERIFIED in B3 and the exact changed text/price/link on the public page without running a macro or publishing Wix again. Record actual observed delay; existing public page polls every 30 seconds in an active browser tab, subject to browser/network scheduling.
- Turning Include off removes the row; restoring approved state restores it. Disabled/incomplete rows do not block valid enabled content. Invalid checked rows do not alter the previous verified live snapshot and show NOT UPDATED with row details.
- Future rows are stored but remain hidden until the Central-time start; last day is inclusive and expires at next Central midnight. Page refresh is not needed for an already-open card to expire.
- Confirm no 2026-specific heading, path, or code limit prevents editing the same tab for 2027. Offer dates and freeform terms are sheet values.
- Independent Cyber and banner edits update their own records and statuses without cross-writes. Preserve correct booking URLs and no automatic booking submission.
- On transport failure or mismatched readback, the sheet must show SYNC UNCONFIRMED, never LIVE VERIFIED; no immediate duplicate write is attempted.

## Local verification

`node tests/cyber-automation.test.cjs` — 19 behavioral checks passed, including ordinary edit-to-private-preview with checked-row filtering and subsequent mode change to live.

`node tests/cyber-backend.test.cjs` — 8 authentication/isolation/storage checks passed.

`node tests/cyber-polling.test.cjs` — 5 browser polling/timeout recovery/late-result/SSR checks passed.

Tests are local mocks, not evidence of live Wix or Google runtime success. The script tests exercise the Cyber worker with a coordinator adapter; the banner agent's integrated tests cover the real shared queue/drain and cross-tab concurrency. Original unmodified files are retained byte-for-byte under `original/`. The date-helper test fixture is the unchanged shared date function, included for reproducibility.

Google source for real edit-trigger behavior: https://developers.google.com/apps-script/guides/triggers/installable

Google range API source: https://developers.google.com/apps-script/reference/spreadsheet/range
