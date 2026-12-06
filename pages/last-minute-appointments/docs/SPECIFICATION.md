# MATRIX Last-Minute Appointments — implementation specification

**Project:** FACIAL WEB SEO PW  
**Prepared:** December 5, 2026, America/Chicago  
**Scope:** New everyday website page and its own main-menu item; read-only availability; customer-initiated text requests.  
**Current delivery state:** Review 4 page and menu are **SAVED / VERIFIED in native Wix Preview**, final observed saved revision **1502, December 5 at 11:12 p.m. Central**. Actual within-24-hour availability source remains **BLOCKED / NOT VERIFIED**. Production publication was **NOT PERFORMED**. See `docs/FINAL-RECEIPT.md` for the controlling evidence and exact source pin. Build manifests preserve their build-time status; the final receipt supersedes their pre-installation status.

## 1. Outcome and publication boundary

Create `/last-minute-appointments-salem-wi` on the existing Matrix Massage & Bodywork Wix site. Its menu label is **Last-Minute Appointments**, immediately after **BOOK NOW**. Preserve the order, destination, style and hierarchy of every other item. The page has one H1, **Last-Minute Appointments**, and service filters **All services / Massage / Facials / Head Spa / Lashes**.

Only actual, currently requestable starts in the rolling next 24 hours may appear. Each has a **Text to request** action addressed to **+1 262-939-9325**, with exact service, treatment duration, local date/year and Central time. Opening the text app does not send a message, hold a slot or create an appointment. The customer sends the message; Matrix confirms and completes booking separately.

Use the existing approved Matrix clinical-luxury style and genuine logo. No provider names, provider IDs, customer information, booking IDs or private verification metadata may appear in visible content, public JSON, URLs, accessibility labels, SEO markup or analytics events. Internal staff identities remain intact.

The user authorized creating this page and menu entry. The Matrix Page Builder workflow requires the reviewed revision and unrelated pending site changes to be covered before a site-wide Publish. **Draft installation is permitted; production publication remains pending explicit review/authorization.** A fallback page alone does not fulfill the requested automatic availability feature and must not be reported complete.

## 2. Authoritative continuation and protected dependencies

The project source list attached to this ChatGPT project is empty. Connected canonical documents were consulted instead.

| Reference | Current meaning |
|---|---|
| [FACIAL WEB SEO PW folder](https://drive.google.com/drive/folders/1jthRMAHOoockNm8hAVBK6mz4iaHbhNK8) | Existing canonical project documentation; do not create another same-named folder. |
| [Current Christmas/seasonal checkpoint](https://docs.google.com/document/d/1fvwEjXtE0TG03TVvnaMOmu7k09X5GRI6K0kMmmaLXR8/edit) | Latest documented release is Wix **1485**, December 5, 8:38 p.m. Central; live seasonal receipt and exact December cutoff are active. Retained disabled/preview checkpoints are historical. |
| [Promotions checkpoint](https://docs.google.com/document/d/1khWf1gV0ifX5yTUDV_B-Lbi33U9IoyiKsw-h--kehxs/edit) | Original promo release **1452** was completed; campaign and banner writers are live. Black Friday remains disabled and historical Cyber offers expired. |
| [Existing landing workbook](https://docs.google.com/spreadsheets/d/1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg/edit) | Preserve workbook ID, bound project, permissions, sheets, formulas and original edit trigger. It already resides in Business Hub / 04 - Marketing & Brand / Landing pages. |
| [Square architecture](https://docs.google.com/document/d/1KuHzowXf73u1aKUH3BbWcLbt06p83B8dnjbMFn2GbCM/edit) | Existing service-manager architecture; newer December checkpoint supersedes old gate/status values. |
| [AV165 source diagnosis](https://docs.google.com/document/d/1l_hcYJ5XLW_e-214NYL7lURzuDpIqRtEbtv9rVhOqEg/edit) | Earlier same-day Direct-Claim logic used owner-declared windows minus observed bookings. Personal events/non-booking blocks were not asserted; this is not full availability coverage. |
| [MATRIX-neutral copy standard](https://drive.google.com/file/d/1PbMqtSxR7N7Y30PHJTndRWb3X38eAU3H/view) | New copy is service/Matrix-based. Later addendum preserves existing founder/About copy and genuine reviews; do not perform unrelated cleanup. |

**Starting baseline in this task:** Site History independently confirmed published **1485 at 8:38 p.m. Central** and later saved drafts, then **1490 at 10:21 p.m. Central**. The page was absent at that starting observation. It now exists as page **p8iyg**, with menu placement verified after BOOK NOW. Final history showed saved **1502 at 11:12 p.m. Central**; the Published filter still showed **8:38 p.m. Central** as its newest release. Never recreate the page or restore a revision merely to match an older checkpoint; preserve unrelated pending drafts.

Protected identities:

- Wix site `cdec8df6-d518-4859-9f1e-f06bf5346d41`; editor document `a276c9bf-bc17-4680-959b-a24ebe7370f6`.
- Square Salem location `LGNQ4P8GPMSEQ`; timezone `America/Chicago`.
- Existing private Wix collection `MatrixWebsitePromotionsV1` and all existing records/permissions.
- Existing Square worker project `1iJ2ekZXYSsdmU8hMZ65NKOoyfGhGUYEArs6md6iaLBZ8KgQdrW8EEe8U`, handler `matrixSquareServiceManagerTick166`, all three original project triggers, queue workbook `1KrdvY1ooc7Kat6CKZQwTRXqFek9dhHnruqOnlaAaA9M`.
- Existing promotions project `15Q4ZusOJBFB8RPxNBe8qHwQa5t2pfx32limKDfXyOOycb7kn5jNgwuqb`, original `matrixPromoApplyEdit` trigger, manifest/scopes, all live writer modes and paired credentials.
- Seasonal service item `GBU3ARG34UJ57QEGILXUMCS7`, variation `LZRHIANYNYJ2WHKVSDMCKICA`: $119 / 90 treatment minutes + 15 transition minutes; existing assignment; January 1, 2027 00:00 Central DISABLE_BOOKING cutoff. Preserve current live gates/receipt and regular facial.

## 3. Live dependency audit and unresolved source

Root's read-only Square inspection observed `min_booking_lead_time_seconds = 86400` and `appointment_interval = HALF_HOURLY`. Four 48-hour availability queries returned **zero starts within 24 hours**. Their December 7 future segments returned Massage **1**, Facial **17**, Head Spa **17**, Lash **6**. The private Matrix availability plugin returned zero December 6 head-spa starts.

These results prove the connection can return future availability. They do **not** prove that zero near-term starts means a fully booked/closed day, nor that all near-term openings can be retrieved despite the booking cutoff. The current data is insufficient to distinguish those cases. Do not change the 24-hour rule to produce a positive response.

The Square cloud-browser surface reached a sign-in wall. The connected browser extension is unavailable from the current iOS context. Wix cloud-browser access is authenticated. No actual Square calendar positive-control comparison was completed in this task.

**Chat plugins are inspection tools, not an installed public website data feed.** A production page needs a supported authenticated backend adapter with independently verified coverage. No such complete adapter is supplied or authorized for deployment by this package. Never place a Square credential in frontend code, page attributes, Sheets, URLs, screenshots or this specification; do not copy credentials between systems or inspect existing secret values.

The earlier AV165 owner-declared window is not a substitute for actual daily staff hours, blocks, recurring appointments or linked-calendar busy time. A bookings list alone is not a complete calendar. Do not synthesize hours from business location hours, earliest returned slot or remembered staff schedules.

### Required backend evidence before any live availability release

The trusted adapter must provide and prove all six coverage assertions for the full provider set and each local day touched by the next 24 elapsed hours:

1. Complete currently eligible provider set and service assignments.
2. Actual staff workday hours, including exceptions and days off.
3. All appointment occupancy, including relevant recurring appointments.
4. All blocking intervals that affect bookability, including breaks, personal blocks and connected-calendar busy time where applicable.
5. Exact service treatment durations, relevant before/after buffers and resource constraints.
6. Authoritative availability inside the 24-hour online cutoff.

Coverage booleans in a fixture are assertions, not evidence. Missing coverage, pagination, unknown blocks, stale/future timestamps, an inaccessible calendar or an unresolved mismatch must produce **unavailable**, never invented openings or an apparently verified empty schedule.

If supported live reads cannot prove these items, stop only feed implementation. Return the source limitation and the specific missing fields to Chat. A new API integration, additional scope, alternative calendar source or owner-maintained availability system requires its own exact reviewed adapter specification; Work must not design or improvise one.

## 4. Deterministic availability rules

### Window and service fit

- Compare instants using UTC; label dates/times using `America/Chicago`.
- Eligibility is `now < startAt <= now + 24 elapsed hours`. The lower boundary is exclusive; the upper boundary is inclusive.
- `requestDeadlineAt <= startAt`; default deadline equals start unless the owner later specifies an earlier operational cutoff. Do not invent a lead time.
- The complete occupied interval, including actual buffers, must fit inside a verified working interval and avoid every appointment, block and resource conflict.
- Catalog treatment duration must equal the advertised duration. Never display transition time as treatment time or replace a longer verified buffer with 15 minutes.
- Seasonal services disappear when their own eligibility ends, including the exact active seasonal cutoff. Listing a slot never changes that service's booking state.

### Schedule with existing appointments

For each provider and local day, choose only already-authoritative candidates whose **occupied** interval ends exactly at an existing appointment's occupied start, or begins exactly at its occupied end. Preserve all actual cleanup/transition in the occupied boundaries. Do not double-count a buffer already included in the appointment interval.

This strict interpretation of “surrounding only the appointments” advertises the nearest fitting before/after option, including either edge of a gap between appointments. It does not fill a distant blank part of an otherwise booked day. A personal block is not a booked-appointment anchor. If the exact adjacent candidate is not authoritatively available, omit it; do not round or shift to manufacture one.

### Day with no appointments

Use hourly starts anchored to the actual verified working interval start: for an interval beginning 10:15 a.m., candidate anchors are 10:15, 11:15, 12:15, and so on. Each must already be a verified available candidate and fit the entire service/buffer occupancy. A new verified work interval after a split shift has its own hourly anchor. Never use the first returned open slot as the workday start.

### Spacing, grouping and updates

- Deduplicate identical public service/duration/date/time options across providers. Staff count and identity remain private.
- Minimum advertised start spacing is **15 minutes per distinct public service option**, preserving simultaneous choices for different services. The current selector implements this interpretation; it does not impose a 15-minute gap between unrelated massage and facial choices.
- Sort by start instant, then service family/key. Group cards by public service, duration and local date.
- Recompute when a fresh authoritative snapshot changes. A newly booked or newly blocked slot disappears on the next successful refresh, and only newly valid adjacent/hourly choices can replace it.
- A text request alone does not remove or reserve a slot. An actual confirmed scheduling change is what updates the source.

## 5. Freshness and public contract

The page requests refresh on mount, every **60 seconds while visible**, and on return to the foreground. A local timer removes expired starts/deadlines without waiting for the network. A click rechecks the current payload before opening the text request.

Public data has a hard maximum life of **120 seconds**; no stale last-known slots persist after that. The current pure selector defaults to **90 seconds**, which is more conservative. An eventual reviewed adapter may pass `maxSnapshotAgeMs: 120000`; it must never re-stamp old upstream data to extend its age. Expiry is bounded by the oldest relevant verification. Network failure/invalid data clears slots immediately.

Public envelope, allowlisted fields only:

```json
{
  "status": "ok",
  "generatedAt": "<verified RFC3339 instant>",
  "expiresAt": "<RFC3339 instant within the freshness limit>",
  "timezone": "America/Chicago",
  "slots": [
    {
      "id": "<opaque non-authorizing public content ID>",
      "serviceKey": "<approved public service slug>",
      "serviceName": "<approved service name>",
      "family": "massage",
      "durationMinutes": 60,
      "startAt": "<verified RFC3339 instant>",
      "requestDeadlineAt": "<RFC3339 instant no later than start>"
    }
  ]
}
```

Allowed families are `massage`, `facials`, `head-spa`, `lashes`. No private identifiers or diagnostics are permitted. `status: ok, slots: []` means a complete, fresh source produced no eligible starts. `status: unavailable, slots: []`, invalid/expired data or missing data means availability cannot be verified. UI wording distinguishes these cases.

Runtime fail-closed copy: **“We can’t confirm specific openings here right now. Text us with the service you’d like and when you’re hoping to come in.”** Keep a general text button. Never label the source failure “fully booked.”

## 6. Page and request implementation

Current candidate identities are supplied by `page-config.json` and the selected review's `build-manifest.json`:

| Setting | Exact candidate value |
|---|---|
| Menu/page label | Last-Minute Appointments |
| Slug | `last-minute-appointments-salem-wi` |
| Custom tag | `matrix-last-minute-page` |
| Velo element ID | `matrixLastMinutePage` / `$w('#matrixLastMinutePage')` |
| Data attribute | `availability-data` |
| Installed renderer source | **Server URL** pinned to review 4 commit `447874d5de9ddf30ce82aa0fcc51be62545b7b5d`; exact URL below |
| SEO title | Last-Minute Appointments in Salem, WI \| Matrix Massage & Bodywork |
| SEO description | Looking for a massage, facial, head spa or lash appointment within 24 hours? Check last-minute openings at Matrix in Salem, WI and text to request your time. |
| Canonical after approved release | `https://www.matrixmassage.net/last-minute-appointments-salem-wi` |

Verified native identities: page **p8iyg**; section **comp-mxbcvwc1 / #section1**; custom element **comp-mxbcznea / #matrixLastMinutePage**. These already exist. Read them before any continuation and do not create duplicates.

Exact installed source: `https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@447874d5de9ddf30ce82aa0fcc51be62545b7b5d/pages/last-minute-appointments/review-4/renderer.js`. HTTP 200, JavaScript content type, 40,187 bytes and SHA-256 `8d513435fd256aa5e988438c14c429eacf63c7d953d243f1418ab4763f9068f8` matched the reviewed local bytes. Native source URL and tag were reopened and read back after Save.

The initial Velo-file binding produced `No getter registered for type customElementsPointer`; the supported Server URL source resolved it. `public/custom-elements/matrixLastMinutePage.js` remains a saved, unbound review-2 archival copy. Do not mistake it for the currently installed source or overwrite it as a continuation step.

The production renderer contains no demo openings. The separate noindex proof may contain clearly labeled deterministic fixtures. Never install `preview.html`, copy its noindex head into production, or load a fixture into a live public attribute/feed.

Text message format:

> Hi Matrix! I’d like to request {serviceName} ({durationMinutes} minutes) on {weekday, month, day, year} at {time} Central. My name is ____. Is this appointment still available?

The current runtime encodes the body into a `sms:+12629399325` URI; iOS uses the platform-specific separator. Desktop provides **Copy request** and the visible text number. Confirm address/body using an unsent composer only when authorized for that UI step; never press Send for QA. SMS is the initial supported contact route. Do not add Messenger until the exact destination and prefilled-request behavior are verified under a separate scoped change.

## 7. Delivery files and runtime limits

- `body.html`, `style.css`, `page-config.json`, `runtime.js`: authored frontend sources.
- `review-4/renderer.js`, `review-4/WIX_SEO_SNIPPET_CANDIDATE.js`, `review-4/faq-schema.json`, `review-4/build-manifest.json`: selected final build. Reviews 1–3 are preserved history. Review-4 body, SEO snippet and FAQ are byte-identical to reviews 2–3; the later changes repair browser bootstrap, native host sizing and decorative arrows.
- `backend/select-slots.mjs`: pure selector and private-snapshot normalization; **not** a Square adapter or a deployable Wix backend as-is. It currently imports `node:crypto` and needs a reviewed runtime-compatible integration before deployment.
- `backend/select-slots.test.mjs`, `runtime.test.cjs`: deterministic local verification.
- `docs/WORK.md`: bounded live execution and evidence steps.

No executable production adapter, authenticated Square transport, public endpoint or page bridge is asserted to exist. Work must not invent an endpoint, copy a Chat plugin credential, add a timer/trigger to existing scripts, or paste the Node module into Wix.

## 8. Acceptance and completion states

Required local checks: exact source manifest, syntax, one H1, four matching FAQs, valid links/anchors, genuine logo, neutral public content, allowlisted public output, malicious-field rejection, deduplication, strict adjacency, hourly anchoring, buffers, 24-hour boundaries, deadline/TTL expiry and blocked/booked snapshot changes.

Required live checks before an automatic-feed release: supported positive and blocked calendar controls; full coverage proof; real backend refresh and source age; no private payload leakage; autoheight/FAQ flow; exact SMS destination and unsent message; new main-menu route on desktop/mobile; no unrelated page/header/footer or existing integration changes.

Layout targets: actual CSS viewports **320, 390, 1280, 1440 and 1920 px**, with 100% zoom. Native Wix mobile must be inspected separately from a narrow desktop window. Record unavailable widths NOT TESTED. All observed widths must have one H1, no horizontal overflow, complete tappable controls, loaded logo, readable copy and no clipping/overlap/large artificial footer gap.

Publish only after live-feed acceptance or an explicit owner-approved narrower release, exact reviewed revision approval, and reconciliation of unrelated saved drafts. After approved publication, independently verify the permanent route, menu, public feed, title/description/canonical/indexing and current source. A source commit, saved draft or preview is not publication.

Receipts must separately state **DESIGNED / SAVED / VERIFIED / TESTED / PUBLISHED / BLOCKED / NOT TESTED**, actual source hashes, editor/public revisions, timestamps, data coverage and remaining dependency. Current result: the native page/menu draft and tested selector are saved and reviewable; automatic live availability is not established, and the page has not been published.
