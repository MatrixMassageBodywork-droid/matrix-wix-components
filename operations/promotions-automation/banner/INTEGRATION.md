# Automatic banner synchronization patch

Prepared November 30, 2026, for the existing Matrix Website Promotions Manager workbook and Wix Classic site. This package contains source changes and local verification only. It makes no claim of Wix installation, live runtime testing, or publication.

## Source identity

The original package was obtained from Drive file `1t0eVwFDbYgxbEpsUypscoR1bGv75Z8sF`; its ZIP SHA-256 was verified as `6ca378b9ebd2c40fb8a0e4811cc4d9b298a2368ba6ac33cd68169fb611a254ee`. The original Google source SHA is `a04bbc16a16ead4afbff65a9f4dcb2b4ae62a82733d16751e4aa80a20a7fac56`. The original public UI SHA is `561848b669bddd1c0e8c2c9c3462139ac3caadb8d38e5626276a7ced271c1b22`.

Use `source-hashes.json` for the resulting exact file fingerprints. Diffs beside this file identify the allowed replacement changes.

## Changed behavior

- Preserve the one existing owner-installed `matrixPromoApplyEdit` trigger. Its function now handles ordinary edits and pasted ranges in the Promotions columns, and a change to the Control master checkbox B3.
- Route Cyber Monday edits to `matrixCyberOfferEdit_(e)` in the companion CyberMondayOffers.gs file, before taking the banner lock. The shared coordinator records a requested generation before waiting for the existing Apps Script lock. The lock holder drains requested-but-unprocessed banner and Cyber generations, rereading current sheet values. If an edit waiter times out during a slow request, the existing holder still processes its pending update. Captured processed-generation markers avoid deletion races. Validation failures are marked as attempted and retain their error status rather than being retried indefinitely. A 180-second worker-start budget leaves unprocessed generations explicitly pending, with no false verification.
- Continue to validate all active campaigns, reject overlapping campaigns on the same page/date, and preserve the last verified snapshot if validation fails. Turning master B3 off still clears banners even when other rows are incomplete.
- Keep Control B2 as an optional recovery action. No routine edit needs B2 or a menu command. `matrixPromoSyncNow()` is an optional one-time launch/recovery command, not the everyday path.
- Poll the active public banner every 30 seconds. Existing open pages receive revised text, destination, master OFF, and future scheduled activation. Expiration still happens at its exact end boundary on the client. A following non-overlapping scheduled campaign is checked immediately at expiry.
- Keep current private collection, fixed records, key, live endpoint, allowed domains, permissions and owner authorization unchanged. No timed trigger is added. Test-mode writes use the existing current-draft `_functions-dev/matrixPromotionApply` route with `mode:test`, retaining the separate fixed test record and authentication. Live mode continues to use `_functions/matrixPromotionApply`.

## Exact integration order

1. Read the live installed sources and compare them with the known baseline. Preserve any separately authorized changes; do not restore older files solely by fingerprint. Cyber Monday has already appended its endpoint to shared `backend/http-functions.js` and that append must remain.
2. In the existing bound Apps Script project, replace only `MatrixPromotions.gs` with `google/MatrixPromotions.gs`, and install the companion updated CyberMondayOffers.gs. Preserve Code.gs, existing manifest and all script properties. Read back both saved source files. The corrected manifest must remain current-workbook-only; do not add authorization scopes.
3. Verify exactly one owner-installed From spreadsheet / On edit trigger for `matrixPromoApplyEdit`; do not run the installer if it is already present.
4. In the existing Wix Public folder replace only `matrixPromoUi.js` with `wix/public/matrixPromoUi.js`. Keep `QA_MODE=false` for release; use existing isolated test mode only during the documented unpublished tests. Save and read back. Replace only backend `matrixPromoHttp.js` with the supplied exact patch. It adds a route/mode boundary: saved draft `_functions-dev` accepts only test, published `_functions` accepts only live. Authentication, fixed-record selection, synthetic QA title restrictions and validation remain unchanged; the original backend had no disabled write-mode constant.
5. Complete all six outstanding native banner placements using the original exact IDs, styles and page-local import/call instructions. Preserve Home placement and its original code plus approved import/call.
6. Update owner-facing spreadsheet instructions after verified installation: ordinary edits update automatically, B3 controls banner visibility, B2 is optional retry, B4 is connection status, B5 the last verified update time. Tell the owner to leave a new campaign disabled while filling its fields and enable it when ready.
7. For draft behavior, use the current saved draft `_functions-dev/matrixPromotionApply` route with `mode:test` and the existing admin-only `getMatrixPromotionTest` read in Wix Editor Preview (`QA_MODE=true` temporarily). This explicitly replaces the stale `?rc=test-site` release route and old isolated-test-release sequencing; it does not replace an unrelated test release, alter visitor exposure, create infrastructure or change record/permission boundaries. Restore `QA_MODE=false` and read back before the separately authorized one-time publication. Do not mistake an API cell write, a manual sync function call, or preview-only readback for an automatic edit-trigger pass.

## Focused acceptance tests

The supplied `tests/automation.test.cjs` ran 34 tests with 34 passes. It checks ordinary and bulk edits, dispatcher and draft/live endpoint separation, master OFF with invalid input, latest-value reads after locking, slow-request lock timeouts, cross-tab queue draining with the actual Cyber source, bounded-runtime pending status, backend route isolation, auth denial, synthetic-only test writes, verified readback after an ambiguous write, no duplicate writes, validation preservation, future-year reuse, polling, unchanged-data stability, future activation, exact expiry, timeout failure, recovery, and cancellation of a stale initialization. The unchanged original 38 validation tests were not rerun.

Run from the repository root with `MATRIX_CYBER_SOURCE=pages/campaigns/cyber-monday/google/CyberMondayOffers.gs node --test <banner-source-folder>/tests/automation.test.cjs`. If the package is not assembled with its unchanged core at `wix/backend/matrixPromoCore.js`, set `MATRIX_PROMO_CORE_SOURCE` to that original source file. The tests use local mocks and load the companion actual Cyber source and original banner validator. Required live evidence remains:

1. Perform one actual edit in the Google Sheets UI in each owner tab. Record its time, trigger execution result, verified status/revision and resulting public content. Google API writes and `Range.setValue()` do not fire edit triggers.
2. On an already-open public page, verify the new banner text and its exact same-tab destination appear without a reload or another Wix publish. Observe and record actual delay; 30 seconds is the polling interval, not a promise that Google delivery is instantaneous.
3. Change the master banner checkbox to OFF and verify an open page collapses the banner. Re-enable the intended final state.
4. Confirm future start and expiry without any subsequent spreadsheet edit. Confirm exact end-time collapse and no blank section.
5. Complete original ON/OFF/expiry, text stress and protected-site regression checks at the required widths. Local mocks do not replace native Wix visual QA.
6. Verify release has QA_MODE=false, correct live modes and only authorized offer rows enabled. Restore any QA fixtures and record the final user-facing state.

## Official API references

- Range geometry methods: https://developers.google.com/apps-script/reference/spreadsheet/range
- Installable edit triggers and the script/API mutation restriction: https://developers.google.com/apps-script/guides/triggers/installable
- Lock serialization: https://developers.google.com/apps-script/reference/lock/lock

No source here reads or prints the existing credential.
