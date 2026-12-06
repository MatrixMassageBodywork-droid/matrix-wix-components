# MATRIX R10 — Exact Square-to-Wix Availability Bridge Installation and QA
**Date:** 2026-12-06 (America/Chicago)
**Status:** CHAT SOURCE BUILT / 9 INTEGRATION FIXTURES PASS / PRODUCTION BLOCKED ON FULL SCHEDULE + PERSISTENT AUTH / NO WIX INSTALL
**Project:** FACIAL WEB SEO PW
**Current checkpoint:** https://docs.google.com/document/d/1UMJ1VnfGs1OhQDq4P2yBmi3fUgsX0z-MPtYijydZbv8/edit
**Latest verified public baseline:** Wix published revision 1511, December 6, 2026; existing Last-Minute page /last-minute-appointments-salem-wi, page p8iyg, custom element #matrixLastMinutePage with tag matrix-last-minute-page. RECHECK current site history, do not roll back to 1511 if more recent changes exist.
**Code repository:** MatrixMassageBodywork-droid/matrix-wix-components, branch `prepare/last-minute-appointments-2026-12-05`; source paths listed below. No public credentials in repository. All files are staged **not installed**. This handoff contains only deterministic live-access work and verification. If new design is necessary, STOP and return evidence to Chat.

## 1. What has ALREADY been done in Chat

- Implemented additive, backend-only read-only Square GET transport with fixed Square-Version 2026-11-18 and allowlisted endpoints; Bookings reader with cursor handling, provider occupancy, transitions, intermission, segment handoff and cancellation; live bookable team-member roster reader; private dated staff/service/room coverage parser; service/buffer+adjacency candidate generator; per-provider daily quota selector (3 per bookable provider; 3 current→9 max); recovery room full session+turnover helper; 33-entry approved service registry matched to existing frontend; complete privacy-safe pipeline.
- Implemented proposed Wix Velo backend `lastMinuteAvailability.web.js` with explicit **FEED_ENABLED=false** default, in-flight coalescing and tiny cache; front-end page code additive candidate preserving the existing SEO markup, event wire and 60-second custom element refresh.
- Existing Review-9 frontend candidate removes obsolete three-total daily cap. Preserve all six category cards, provider anonymity, daily up-to-3 sauna and red-light requests, no booking/payment/SMS automation.
- Re-ran nine isolated integration tests after the 33-service registry change; 9/9 PASS with mocked authenticated Square roster/bookings and owner-only schedule, including unknown provider, block/cancellation, recovery conflicts, pagination, no private leakage and dynamic provider counts. These are fixture tests, NOT live Square-to-Wix end-to-end proof.
- No Wix production changes, Square changes, OAuth grants, CMS collections, secrets, webhooks, payment links, client edits, permission changes or public time cards. Public page still generic request fallback.

## 2. Source manifest (all within pages/last-minute-appointments)

**Backend pure modules (new, staged)**:
- `backend/squareReadTransport.js`
- `backend/squareRosterReader.js`
- `backend/squareBookingsReader.js`
- `backend/privateScheduleReader.js`
- `backend/regularCandidateGenerator.js`
- `backend/regularPerPractitioner.js`
- `backend/recoveryRequests.js`
- `backend/publicServiceRegistry.js`
- `backend/lastMinuteCore.js`

**Wix-only candidate**:
- `wix/backend/lastMinuteAvailability.web.js` (install as backend/lastMinuteAvailability.web.js, preserving all original imports; the pure modules above sit at the same backend folder level as that .web.js)
- `wix/page-code/REVIEW-10-AVAILABILITY-BINDING-CANDIDATE.js` (a candidate for MERGING into *existing* page p8iyg, not a new page)
- `review-9/renderer.js` (new same tag matrix-last-minute-page; no install until source integrity check)
- `review-9/runtime.js`, `review-9/body.html` and `review-9/WIX_SEO_SNIPPET_CANDIDATE.js` (reference/candidate files; review-9 renderer already bundles runtime/body)
- `backend/tests/adapter.test.mjs`; `backend/package.json` (local isolated tests)
- `docs/R10-CMS-PRIVATE-COVERAGE-CONTRACT.md` (proposed private collection fields; **NOT ALREADY CREATED**)
- `docs/PROPOSED-R10-SQUARE-WIX-AVAILABILITY-BRIDGE.md` (design/functional contract)
- `docs/REGULAR-PER-PRACTITIONER-R9-RECEIPT.md` (previous staging/test evidence).

All GitHub paths must be read from a single verified, immutable commit pinned at execution time, with exact file bytes and per-file hashes recorded before copying into Wix. Do not use mutable GitHub HTML as JavaScript source. If renderer uses CDN, fetch its immutable GitHub-commit-pinned JS file twice via HTTPS, compare bytes/Git blob SHA-1 and SHA-256, check 200 and JavaScript content type; stop on mismatch. Do not install or rebind inactive archived `public/custom-elements/matrixLastMinutePage.js`.

## 3. Prerequisite A — verify LIVE sources, READ-ONLY

1. Reopen the current Google Doc checkpoint above and Wix Site History for site `cdec8df6-d518-4859-9f1e-f06bf5346d41`, Editor document `a276c9bf-bc17-4680-959b-a24ebe7370f6`. Record ACTUAL latest SAVED and PUBLISHED revision, compare baseline, identify unrelated unsaved/unpublished changes and preservation boundaries. Confirm only page `p8iyg` with existing URL/menu/tag; do not recreate any components, collections or apps.
2. Open official Square Dashboard authenticated as the existing owner for Matrix Massage & Bodywork and Salem location `LGNQ4P8GPMSEQ`. In Appointments → Calendar, read-only inspect real staff scheduled hours, effective one-time changes, recurring appointments and Square Personal Events for actual days in the CURRENT rolling 24-hour window. Capture ONLY provider-key/date/occupied interval categories/time, service durations/buffers and room conflicts for internal validation, not customer details. Identify a genuine known-free and genuine booked/personal-blocked positive/negative control. Do not create any event, test customer, booking or appointment.
3. Verify private seller-level Square API token source and exact *existing granted* scopes. Official ListBookings seller-level read requires BOTH `APPOINTMENTS_READ` and `APPOINTMENTS_ALL_READ`; team booking profile read requires `APPOINTMENTS_BUSINESS_SETTINGS_READ`. The private Staff Availability ChatGPT integration historically had only `APPOINTMENTS_READ`, `APPOINTMENTS_BUSINESS_SETTINGS_READ`, `ITEMS_READ`, so it is **not** automatically a full seller OAuth token for Wix. Square Chat tool/ChatGPT plugin is not Wix persistent authentication. Verify token refresh plan (Square access tokens expire in 30 days) and approved server-side secret storage before writing.
4. Verify whether any *supported continuous* read-only source provides ALL provider effective hours, date exceptions, Square Personal Events, recurring appointment occupancy and recovery room use. Official public Square Bookings API has not exposed full nonbooking Personal Events. The observed native Dashboard UI is NOT an API and cannot be scraped, exported via cookies, or used as a token broker. An owner-maintained private coverage control is possible but is a **different** source-of-truth workflow that requires explicit owner approval of ongoing changes. If strict actual Square-only sync remains the requirement and no continuously supported source exists: STOP BEFORE SEED/INSTALL, return exact missing fields and coverage, and leave public fallback unchanged.
5. Determine actual Square service variation assignment and duration/buffers for every enabled option. The staged backend registry contains 33 static approved display options; the initial private contract suggests four generic 60m starter rows but those are **NOT** evidence of actual service eligibility or duration. Do NOT create generic rows with guessed values. For recovery, establish owner massage variation IDs, genuine post-massage handoff buffer, separate room hours/blocked intervals, verified sauna turnover, red-light turnover, and safe responder/exit arrangements.
6. Stop on wrong merchant/location, missing recurrence data, personal blocks without reliable update flow, an owner sign-in failure, OAuth scope grant required, unsupported permission expansion, or no real positive control. Provide read-only receipts.

## 4. Prerequisite B — scope/credential approval boundary

- **Do not expand OAuth scopes, create developer apps, move or duplicate existing OAuth tokens, edit Wix Secrets, create CMS collections, change permissions, or add webhooks without a concrete reviewed authorization.** Owner requested a functioning feature, not unconstrained integrations. If a new Square OAuth connection is necessary, report: seller read scopes requested, Square Developer application/ownership, secure OAuth callback, server token refresh protocol (30-day token rotation), storage location and least-privilege effect. No Square credentials/passwords in chat, GitHub, screenshots or public page code.
- Proposed new Velo secret name `MATRIX_SQUARE_LM_READ_ONLY_TOKEN`, only if authorized and actually linked to a trusted persistent seller read token. The sample public backend can READ the secret only. The deployment must NOT rely on a manually pasted expiring 30-day access token without a functioning supported refresh transport; replace with approved opaque token broker if needed, after Chat code review.
- Proposed CMS collection `MatrixLastMinutePrivateCoverage` requires owner-only access; actual schema and type/permission specs in `docs/R10-CMS-PRIVATE-COVERAGE-CONTRACT.md`. Do not create merely to unblock an empty page. Activate coverage booleans only after live source is *genuinely* complete. A manual confirmation checkbox cannot make Square-only personal event edits continuously observable.
- No public website use of raw Square IDs, provider names/IDs, booking IDs, customer data or private calendar notes. Public envelope only `status, generatedAt, expiresAt, timezone, slots[{id,serviceKey,serviceName,family,durationMinutes,startAt,requestDeadlineAt}]`; max 90 seconds backend data age. Unknown/incomplete source always `status:"unavailable",slots:[]`.

## 5. Deterministic INSTALL, only AFTER prerequisites A/B pass and approved auth+coverage is available

**Small checkpoint A — Backend save**:
- Re-read latest active Velo code and ensure no collision with `lastMinuteAvailability.web.js` or any of the nine pure module names in Wix backend. Do not overwrite, reinstall or delete unrelated code.
- Copy exactly nine pure modules from source manifest above into the site's existing Velo `backend` folder. Preserve import specifiers; Wix's Velo compiler may require extension or import adjustments after its VERIFIED build diagnostics, but do not design such changes in Work—return errors and source for Chat correction.
- Copy `wix/backend/lastMinuteAvailability.web.js` as `backend/lastMinuteAvailability.web.js`; preserve `FEED_ENABLED=false` until full QA. If new secure auth uses a different reviewed broker, install only an updated Chat-signed source package, not a Work-authored substitution. Save one small checkpoint. Reopen code and read back all module contents/sha. Capture build result.
- Create/reconcile proposed private collection and owner-only fields ONLY after approved by source decision and permission review; preserve 21 existing collections, operational CMS snapshots, triggers, apps, campaign records. Confirm private unauthenticated query is DENIED before loading any data. Insert only APPROVED, independently verified effective-dated schedule rows and service/recovery records. Never seed hours from historic screenshots as current truth. Recheck every current provider/date and next day.
- Run private authorized web method checks while FEED_ENABLED remains false; expected public response is **unavailable** (no slots). To test full core with real data, use an explicitly private owner-only diagnostic route/call not public; install only a separately reviewed diagnostic script if necessary. No synthetic public starts. Check fetch auth, full Square cursor, exact timestamps, guards, no customer/provider names in output. Do not enable before confirmed source coverage.

**Small checkpoint B — Existing page binding**:
- Reopen page `p8iyg`, custom `#matrixLastMinutePage`, tag `matrix-last-minute-page`, existing source URL and SEO/FAQ, menu position immediately after BOOK NOW. Compare exact live Review-8 page code, current saved code, and staged `wix/page-code/REVIEW-10-AVAILABILITY-BINDING-CANDIDATE.js`. Merge only the **new import+event listener+method call** into existing page code. Do NOT overwrite unrelated analytics/new code; do NOT duplicate $w.onReady or SEO markup or FAQ schema.
- Verify Review-9 renderer source integrity twice as above; switch existing custom element Server URL ONLY after hash/HTTP proof. Preserve existing tag/ID/section sizing and all SEO. Review-9 corrects the obsolete 3-total cap while preserving request-only copy. Save one small checkpoint and reopen/read back code/source/tag.
- In Wix native Preview use a fresh authorized private payload and test per-time SMS (no send), 3 per verified provider/day (9 max with 3), 3 sauna/day, 3 red-light/day, 60-second refresh, 90-second expiry, photo/logo, 7 filters, four FAQs, staff anonymity, mobile 320/390 and desktop 1280/1440/1920 where feasible, zero horizontal overflow, seasonal offer and other protected page routes. Do not use mock public clock times as a substitute for actual calendar proof.

**Small checkpoint C — activate only after objective QA**:
- A real under-24h known-free provider/service/time MUST appear, and known Square booked + Personal Event blocked controls MUST remain absent.
- Confirm time disappears promptly on a real Square booking change or authenticated private block update, without creating test/customer appointments. Confirm incomplete provider/room coverage fails closed, and new provider without actual dated hours yields unavailable rather than guesses. Recovery full 30m + turnover, prepayment text and safe operational conditions all pass.
- Confirm OAuth refresh persistence, complete page adapter refresh/TTL, no logged credentials, rate limits and polling under public traffic, private CMS denied publicly.
- After a verified source contract and owner-accepted accuracy semantics, supply the exact proposed Wix saved revision and prepublication scope. Do not publish or alter any other site contents without separate explicit approved release decision. An empty private feed does NOT complete the requested feature.

## 6. Mandatory STOP conditions and evidence receipt

Stop immediately on untrusted/stale Schedule/Block/Recurring/Room source; missing Square seller OAuth or expiring non-refreshing token; missing/guessed working time, transition, room turnover, unverified service mapping; 403 or new consent scope; source hash mismatch; Wix module import/build errors needing nontrivial design; current site identity mismatch; source code divergence; unrelated Wix draft conflict; unexpected existing infrastructure; public PII/key leak; unauthorized payment, SMS or booking; missing live positive/negative proof.

Required output: exact Chicago `checkedAt`, logged-in merchant/location, current saved and published Wix revisions, verified source commit/bytes/hashes, public source response (sanitized), private coverage matrix (provider/date/verified flags, no client details), Square OAuth existing scopes & token-refresh support (never actual token), exact missing fields and stop reason, current CMS state/counts, screenshot proof of each tested state, zero unauthorized changes receipt. Label **DESIGNED / SAVED / VERIFIED / TESTED / PUBLISHED / BLOCKED / NOT TESTED** accurately. Preserve current public Review-8 fallback if any gate fails; do not guess times or repeat completed work.
