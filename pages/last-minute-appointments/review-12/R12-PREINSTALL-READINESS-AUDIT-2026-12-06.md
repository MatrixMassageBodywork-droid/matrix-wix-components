# MATRIX Last-Minute R12 — Pre-installation Readiness Audit
**Date:** 2026-12-06 America/Chicago  
**Project:** FACIAL WEB SEO PW  
**Decision:** **NOT READY TO INSTALL OR PUBLISH.** R11 is superseded and must not be passed to Work. R12 technical corrections are **SAVED, READ BACK AND FIXTURE-TESTED**, not installed or tested live. The data-source/authorization prerequisites below remain incomplete. Preventing another failed install is the purpose of this checkpoint.

## Goal and current live system
Keep the **existing** Wix Classic Editor site `cdec8df6-d518-4859-9f1e-f06bf5346d41`, page `p8iyg`, custom element `#matrixLastMinutePage`, route `https://www.matrixmassage.net/last-minute-appointments-salem-wi`. No new website/page/service booking. Show **genuine** provider/service starts in the rolling next 24 elapsed hours, America/Chicago, with request-only buttons that prefill the exact service, local date, Central time and business SMS number. Never reserve/charge/send automatically. Exactly up to **3 regular** offers per bookable practitioner per *local calendar day* across massage/facial/head spa/lashes (3 current staff → max 9 per date; a rolling 24h window may cover two dates). Up to 3 sauna and 3 red-light requests per local day with full recovery-room occupation and verified turnover, owner handoff, and prepaid-only after manual approval. Suppress staff/customer identifiers and private calendar details. Keep Square's existing 24h online cutoff, cancellation rules, service prices/staff, existing appointments, permissions, promotions, site content and clinical systems.

## Authoritative sources reviewed
- Current Google Drive checkpoint: https://docs.google.com/document/d/1UMJ1VnfGs1OhQDq4P2yBmi3fUgsX0z-MPtYijydZbv8/edit
- Older R10 protected architecture/implementation: https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/blob/de3f3cba626b9c4ce08ce18c5154e25249f4164c/pages/last-minute-appointments/docs/R10-EXACT-LIVE-INSTALL-HANDOFF.md
- Older R11 Work package **SUPERSEDED, DO NOT EXECUTE**: https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/blob/87879e3dc76b4e2eaafbf31c64d15a925f8dcfe9/pages/last-minute-appointments/review-11/R11-EXACT-WORK-INSTALL-AND-QA.md
- Current R12 pinned corrected source tree **code snapshot**: https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/tree/ab464d1250f41c494a7739ea5987745425695fab/pages/last-minute-appointments/review-12
- Official Wix Velo web methods: https://dev.wix.com/docs/velo/apis/wix-web-module/introduction
- Official Wix Velo secret interface: https://dev.wix.com/docs/velo/apis/wix-secrets-backend-v2/secrets/get-secret-value
- Official Square API reference version 2026-11-18: https://developer.squareup.com/reference/square
- Official Square public Personal Events API gap: https://developer.squareup.com/forums/t/feature-request-api-access-for-personal-events-in-square-appointments/28087
- Google Apps Script Calendar API: https://developers.google.com/apps-script/reference/calendar/calendar-app
- Official Google Apps Script web-app deployment: https://developers.google.com/apps-script/guides/web

## Connected-system findings, independently reproduced Dec 6
| Component | Verified current facts | Readiness consequence |
|---|---|---|
| Square roster | Three bookable provider profiles: owner `TM9QAb_o_MEVYMVP`, Lexy `TMPI8PcGwojPrWrm`, April `TMDgAKDYaCU7oYvG`; Salem `LGNQ4P8GPMSEQ` | Correct 3 × N policy can be applied; adding future staff requires new provider coverage |
| Square services | 27 unambiguous active public variation mappings from live catalog, exact durations, assignment, transition; $119 seasonal facial variation `LZRHIANYNYJ2WHKVSDMCKICA` is April-only with Dec31 expiry | Source map staged, but re-read current assignments before private seed; never change Square catalog |
| Square bookings | Five ordinary accepted bookings for bounded Dec6–8 read, no cursor, with segment duration/transition; buyer availability under 24h still filtered by existing `86400` second online lead | Ordinary bookings alone are NOT full calendar; recurring appointments and Personal Events absent |
| Square private coverage | Public Bookings API excludes recurring and Personal Events, and doesn't supply complete real-day working schedules/exceptions; prior Labor scheduled-shifts API read got permission 403 | Native Square calendar read-only evidence required; no scraping or guessed hours |
| Google Lexy/April | Existing private, owner-controlled personal Busy calendars linked Import Only to correct Square staff; user's Dec17 block tests passed with manual Refresh; temporary events removed | Don't recreate; **unattended import timing NOT TESTED** |
| Google current data | Read-only Dec6–21 event search of Lexy block, April block and Room 2 calendars: ZERO events, ZERO `MATRIX WORK HOURS`, ZERO `MATRIX CLOSED` | Required canonical work/closed interval source is NOT installed; empty calendars do not prove hours/openings |
| Google owner | `MATRIX – DaNelle Personal Blocks` absent from connected calendar list; existing owner Square appointment export is unrelated and must not be replaced | Separate owner private Busy calendar + Import Only mapping needed; preserve current export |
| Google recovery | Existing `Facility - Room 2 - RLT` and `Resource - RLT Panel` exist, but room calendar has no current events or marked hours; room occupancy/turnover not validated | Cannot mark complete recovery coverage or advertise actual sauna/red-light slots |
| Wix | Site published, existing page fallback works from last verified published 1511; current connected CMS 21 collections, absent `MatrixLastMinutePrivateCoverage`; secret-name metadata has only seasonal/promo secrets; no Square PAT/Google broker secrets | No backend installation, no private coverage rows, no safe live release |
| Current code | Original R10 nine fixtures passed. R12 corrected code saved separately and tested with isolated stubs and composed pipeline. | Local tests do not replace native Wix Velo compilation, Apps Script deployed execution or real calendar controls |

## R11 defects proactively corrected in R12 (none live)
1. **Wix Velo module import mismatch**: R11 used SDK-only `@wix/web-methods`, `@wix/secrets`, `@wix/essentials` in a Classic Editor Velo module. R12 Velo source uses `wix-web-module`, `wix-secrets-backend.v2`, `wix-auth`, and documented `elevate()`.
2. **Secrets response-shape ambiguity**: Wix docs distinguish SDK `GetSecretValueResponse{value}` and Velo examples; R11 expected `secret.value` only, early R12 assumed a bare string only. Latest R12 `readSecretText` accepts **only** a nonempty string or an own-property string `value`; rejects unrecognized objects. Both shapes and negative cases fixture-tested. No keys included.
3. **Required private recovery flag missing**: R11 Work seed instructions omitted `covered`; `decodePrivateSchedule` requires `covered=true` AND room/handoff verification AND actual turnover numbers. Exact R12 31-row private template includes `covered:false`, room/handoff false, turnover null, so no accidental activation; after real verification and owner approval, explicitly set all required coverage fields true and actual nonnegative turnovers.
4. **Apps Script multiday closures**: R11 handled only first day of an all-day `MATRIX CLOSED` occurrence. R12 enumerates all covered dates, with safety bounds. Read-only Google broker tests validate two-day closures and fail-safe outputs.
5. **Seasonal expiration**: R11 could throw for a candidate after Jan1 expiry and hide all other services. R12 removes expired seasonal options from the scheduling source before selection while leaving current Square offer/seasonal gates unchanged.
6. **Slow-source freshness**: R12 core rejects any read exceeding 15 seconds from beginning, not merely stamping the end of a slow multi-page Square read as fresh. Public envelope still expires within 90s.
7. **Private Wix CMS freshness**: R12 uses documented `consistentRead:true` and an admin-only status-step diagnostic with no private data or secrets exposed. Regular public method remains disabled by default.
8. **Google Apps Script manifest and scope**: R12 pins `appsscript.json` with V8, Central time and `calendar.readonly`, with authenticated HTTPS shared-key POST; owner must explicitly approve exposing redacted Busy intervals via externally reachable broker.
9. **Exact preapproved CMS data**: R12 private JSON has 3 disabled-until-approved staff policies, 27 service rows and 1 disabled-until-approved recovery record; all current Square variation IDs documented. Do not bulk-install until current roster, source truth and owner sign-off.

## R12 pinned exact files
- `pages/last-minute-appointments/review-12/wix/backend/lastMinuteAvailability.web.js` — Git blob `e5fb19970368c73b61a43e80a487f0315aaa3022`
- `pages/last-minute-appointments/review-12/backend/lastMinuteCore.js` — `3d512f3d63395366f845f1cad225e3af3a9454a4`
- `pages/last-minute-appointments/review-12/google-broker/Code.gs` — `985686632ee6858fd5f98916c3068101b802cbc9`
- `pages/last-minute-appointments/review-12/google-broker/appsscript.json` — `933c4c4e281d75613b83730c4cd82f2d1eae2ff2`
- `pages/last-minute-appointments/review-12/PRIVATE-CMS-INITIAL-ROWS.json` — `3acf7a4af7cbddc3f116a2bcfcdfc50eb71da2ee`
- Unchanged from R11: `review-11/backend/googleCalendarReader.js` — `938023e842151cc40eee69f383f029a6c37efbd8`
- Unchanged R10 pure service/booking/roster/generator modules in `backend/`; existing renderer `review-9/renderer.js` blob `cf3c1afed9b31850d1b4d660cfd9cbfcdeaa73e6`, existing page-code additive merge candidate blob `7cb3bc061cf03ca992509e2cbd76692582e588ab`. Never rebind old Review-2 archive.

## Objective Chat tests (NOT live integration)
- Google Apps Script `doPost` mock: 9/9 PASS (valid key, provider/resource coverage, busy output, multiday closures, privacy, wrong key, missing policy, inaccessible calendar).
- Wix web-method fake transport: 8/8 original corrected-module PASS (private admin, disabled public fallback, secret loading, Google source, missing PAT, failed Google broker, incomplete private coverage).
- Two Wix secret-shape positive responses plus negative and disabled-public fallback: 4/4 PASS.
- Private CMS template: 31 rows = 3 staff policies + 27 active exact service mappings + 1 recovery, ALL coverage gates false.
- Composed actual R10/R11/R12 pure functions (mock Square roster + bookings, owner policy rows + Google hours/resources): missing approvals -> `unavailable`, completed fixture -> `ok` with nonempty real-format service/start cards, private staff IDs absent. The 24-hour fixture crosses two dates; per-date quota must be checked on UI; up to 9 per date, NOT a global 9 per rolling horizon.
- R12 seasonal expired fixture: a stale enabled seasonal row is ignored without blanking regular services; R12 slow-source simulated 20-second reads -> `unavailable`.
- These are inspectable local tests with injected data. Do not label them live Google/Native Square/Wix proof. Exact installed Wix import/compiler, Apps Script redirect handling, Square PAT permission and native 24h positive/negative controls are NOT TESTED.

## Hard pre-installation gaps (do not mask with boolean flags)
**A. Permanent source-of-truth policy:** Google must become the *enforced* source for all three practitioners' current/future Personal Events, recurring blocks, dated effective working hours, closures and exceptions. Square-only edits are invisible to supported public API and cannot automatically appear in Wix. Obtain owner acceptance of a rule requiring Google to be updated first, and procedure for staff, including owner. Reconcile existing Square-only blocks and recurring bookings into correct private Google calendars with no client data or duplicates. This is an operations decision, not simply a technical credential.

**B. Native live Square calendar evidence:** Only an authenticated Square owner UI shows effective current and next-day working hours, one-time schedule changes, Square-only Personal Events, recurring appointment instances and their exceptions. Connected tools cannot verify this (Labor scope 403; Bookings excludes critical records). Before any install, capture exact dated staff work intervals and occupied categories, positive known-open and known-blocked controls, and current recovery-room occupancy. Work must not invent or interpret hours; it only captures visible values and returns evidence to Chat.

**C. Google actual data and automatic sync:** Existing staff block calendars currently EMPTY; create/reconcile owner private block source + Import Only and add exact owner-verified Free work windows and explicit closed-day markers for every provider/date. Work may test whether Free events affect Square and use separate work-window calendars if needed. Test newly added and removed Busy blocks without Square Refresh; record elapsed time and no cross-staff effects. This is not presently verified.

**D. Recovery actual resource operation:** Current Room 2 and RLT Panel calendars have no recorded room-hours/occupancy. Document actual room hours, separate equipment occupancy, owner handoff, specific nonzero/zero-verified sauna turnover and red-light turnover, plus ongoing updates. R12's `covered` must remain false until verified. Otherwise backend fails closed for ALL six categories by design; do not claim otherwise.

**E. Credentials and privacy decisions:** R12 suggests owner-generated single-seller Square production PAT, which is **full account access despite read-only code** (unscoped, non-expiring). Obtain explicit informed authorization for its secure storage in Wix; otherwise develop scoped OAuth broker/refresh separately in Chat. The proposed Google Script deploys as the owner but is reachable publicly by URL and protected by body secret; obtain informed permission for that, no tokens in screenshots/code/Chat. Wix Secrets `MATRIX_SQUARE_LM_PRODUCTION_PAT`, `MATRIX_R11_GOOGLE_BRIDGE_URL` and `MATRIX_R11_GOOGLE_BRIDGE_KEY` absent; never borrow existing promo secrets.

**F. Wix/Apps Script runtime uncertainties:** Wix Velo Classic Editor's exact compiler behavior, script web app anonymous access/POST redirect and signed token authorization, body privacy and cache behavior, current Wix Site History/draft conflicts and native browser/iOS texting must be verified in live systems. They cannot be asserted from mock tests. Any runtime mismatch returns sanitized evidence to Chat for targeted correction; no improvisational rebuilding in Work.

**G. No confirmed live positive-control opening:** Square seller cutoff hides buyer-accessible starts under 24h; ordinary bookings are not an opening proof. Do not publish arbitrary 10 a.m./noon suggestions or mark a zero read as “fully booked.” Require native source-backed actually free and actually busy control under the live time horizon.

## Exact acceptance before creating a FINAL INSTALL work handoff
- [ ] Authenticated native Square source evidence for all three staff, actual dated work/exception/recurrences/blocks, one known genuine free interval and one known occupied interval; no unknowns.
- [ ] Explicit owner accepted Google canonical staff-block and work-hours practice; owner private block calendar and exact Square Import Only mapping verified.
- [ ] All staff days have explicit work-hours/closed markers, and existing Square-only recurring/personal events are reconciled into Google; independent unattended sync has passed.
- [ ] Recovery area/equipment source contains current hours/busy coverage and owner-approved turnaround; no shared conflict or missing resource.
- [ ] Security decision approved for full-permission PAT or separately designed scoped OAuth, and external Google broker access; no credentials in Chat/repo.
- [ ] R12 source hash checked and source importer/static tests passed. Permissions/admin-only CMS and backend private web method confirmed in Wix preview with real sanitized actual data.
- [ ] Public build stage enabled **only** after actual open and blocked controls and frontend 60s refresh; preserve all protected pages and seasonal gates; obtain exact-version release permission.

Until **all seven** acceptance sets are met: **NOT READY FOR LIVE INSTALL**, keep Wix existing published fallback, don't retry old Work prompt.

## Smallest legitimate Work access scope NEXT
Only Work can **read authenticated native Square Appointments calendar/config and Wix editor state** that connectors cannot reveal. Use separate, narrow, explicitly read-only evidence capture of staff actual work intervals, exceptions, recurring and personal busy blocks, resource occupancy and current Wix draft history, with screenshots/redacted private data. No installation, no accounts, no test events, no credential grants, no publishing. Chat will convert that evidence into exact dated setup values, credentials/permission consent request and then new deterministic installation instructions. If read-only UI is inaccessible, return exact sign-in or subscription state instead of speculative blockers.

## Do-not-touch / incident protocol
Do not change existing Square appointments, booking rules, staff, charges, messages, service catalog, Square seasonal $119, client data, Google calendar sharing/exports, owner login, existing 21 Wix CMS collections, existing promo and clinical scripts/triggers, pages, SEO/menu/footer or published revision. No new Square/Wix app or secret without reviewed approval. Never use a browser cookie or undocumented Square endpoint to work around missing APIs. On timeout, re-read state before retry. On any unauthorized mutation or public PII/credential exposure, stop and report.
