# Matrix automatic website promotions

Current source continuation prepared November 30, 2026 for FACIAL WEB SEO PW. This commit stores source, deterministic native placement instructions, historical baselines and local QA. A source commit does not establish installation, publication or successful live automation; the latest verified release receipt in the canonical project folder establishes those states.

## Latest installation and release evidence

See [qa/RELEASE-CHECKPOINT.md](qa/RELEASE-CHECKPOINT.md) for the current verified phase and outstanding public checks. The canonical [Release 1416 checkpoint](https://docs.google.com/document/d/1vs-FDZH6aLiqIuvitJohONfwFzTqZ7vG7GF3YcVIxNo) records live automation and the remaining genuine 390 mobile-device check. The historical [private QA receipt](qa/PRIVATE-INSTALL-QA.md) records private tests only. The [native source-preservation manifest](native-page-code/2026-11-30/PATCH-MANIFEST.json) records the exact installed page-code delta and its baseline guards. Do not repeat completed native installation from the earlier execution instructions.

## Owner workflow

The existing **Matrix Website Promotions Manager** workbook has two editable tabs: **Promotions** for website banners and **Cyber Monday Offers** for the reusable deals page. Ordinary edits and Include/Enabled checkboxes synchronize through the existing single owner-installed edit trigger. New rows can remain disabled while being completed. No routine edit requires a Wix login, a new website publish, an Apply checkbox or a macro.

Banner Control!B3 remains the master visibility switch. Control!B4:B6 record banner synchronization outcome, last verified time and saved revision. Cyber Monday Offers!B3 records its own verified outcome. Control!B2 and existing script commands remain optional recovery/initialization tools.

Included valid schedules are stored in full; public reads select offers by America/Chicago dates. Last day is inclusive, ending at the next Central midnight. Public pages poll every thirty seconds; that interval is not a guarantee of instantaneous Google/network delivery. Open cards/banners expire locally at their end boundary. Cyber headings and permanent URL contain no fixed year.

Sheet prices are website display text; this integration does not edit Square catalog prices or create appointments.

## Architecture and preservation

- Workbook: https://docs.google.com/spreadsheets/d/1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg/edit
- Existing owner-installed trigger: `matrixPromoApplyEdit`, one instance. Its shared requested/processed-generation coordinator drains banner and Cyber changes while holding one script lock. A timed-out waiter cannot silently discard an edit already queued behind an active worker.
- Existing credential: `MATRIX_PROMOTION_SYNC_V1`, retained in the established secret/property locations. No credential value is in this repository.
- Existing private Wix collection: `MatrixWebsitePromotionsV1`. Banner live/test and Cyber live/test/preview fixed record identities remain separate.
- Site `cdec8df6-d518-4859-9f1e-f06bf5346d41`; editor document `a276c9bf-bc17-4680-959b-a24ebe7370f6`.
- Seven native banner locations: Home, Massage, Head Spa, Facials, Spa & Beauty, Lashes, Gift Cards. Exact page/element map is in NATIVE-PLACEMENTS.md and banner/wix/PAGE-CALLS.txt.
- Cyber page: `ktmcr`, element `#matrixCyberMonday`, route `/cyber-monday-spa-deals-salem-wi`.
- Google scopes remain `spreadsheets.currentonly`, `script.scriptapp`, and `script.external_request`. No new trigger, public spreadsheet sharing or broader Google permission is needed.

Keep existing SEO, renderers, headers/footers, startup embeds, booking destinations and the shared HTTP exports intact. `http-functions-APPEND.js` fragments are scoped merge instructions, not replacements for the shared file.

## Private QA and release

Prepublication QA uses the existing saved draft's `_functions-dev` routes and fixed private test/preview records. It does not replace stale Test Site1322 or change visitor exposure. Ordinary Cyber edits with mode `preview` respect Include; the explicit optional preview command alone includes unchecked named rows. Restore banner QA_MODE=false before publication and enable live script modes only after the expected public revision is verified.

Actual Google Sheets UI edits are required to prove automatic trigger delivery. API/connector writes do not fire installable onEdit triggers. Public verification must demonstrate changes in both streams without another Wix publish, and record observed update delay, scheduling, expiry, OFF layout and protected-site regressions.

## Documentation order

1. Current controlling project document: https://docs.google.com/document/d/1khWf1gV0ifX5yTUDV_B-Lbi33U9IoyiKsw-h--kehxs
2. Latest verified release/QA receipt in the canonical project folder: https://drive.google.com/drive/folders/1jthRMAHOoockNm8hAVBK6mz4iaHbhNK8
3. NATIVE-PLACEMENTS.md, banner/INTEGRATION.md and CYBER-AUTOMATION.md for the reviewed source/execution delta.
4. SOURCE-MANIFEST.json for exact current source hashes; QA-LOCAL.md for local checks and their limits.
5. archive/ only for original package provenance and superseded instructions.
