# MATRIX Last-Minute Appointments — Request-only Review 6 and controlled Wix continuation

**Project:** FACIAL WEB SEO PW  
**Decision date:** December 6, 2026 (America/Chicago)  
**Decision:** Customer-facing suggestions only; owner manually accepts or declines, and handles recovery prepayment. Native page and main-menu entry remain from Wix saved draft 1502; latest verified public release at the prior checkpoint was 1485. Nothing in this package authorizes publish, booking or payment mutations.

## 1. Owner decisions superseding older proposed constraints

The following changes are approved for this implementation scope, while preserving all other website and booking operations:

- Group appointment offers by **Massage Openings, Facial Openings, Head Spa Openings and Lash Openings**, never specific treatments or public provider names. An internal variation can be used for duration/assignment analysis; customer-facing category and SMS are generic.
- Display **at most three distinct regular start times per local calendar day across those four categories combined**. The same time under multiple categories counts as one clock start, not two. Switching filters cannot reveal hidden extra start times.
- Add **Sauna Openings** and **Red Light Openings**. Each may display **up to three additional start times per local day**; these are separate from the regular three-time cap. If fewer viable suggestions exist, show fewer; never invent three merely to reach a target.
- Recovery service offered here is the **30-minute infrared sauna** and **30-minute full-body red-light session**. The actual Square services remain unchanged: sauna variation `W5EIMCHNBZZW7SL3ELWTGIJB`, 30 minutes, listed $35, transition **not specified**; full-body red light variation `7C3LQKGBYVHE5VX45PPS6JZM`, 30 minutes, listed $35, **15-minute transition**. Do not create new Square catalog objects, change those prices, or invent a sauna cleaning buffer from an unspecified Square value.
- The owner explicitly accepts a **request-only** first version: actual Square personal blocks and certain recurring bookings may be missing; Matrix may decline an unavailable suggestion. Never call a suggested time booked or guaranteed.
- A **15-minute post-massage transition can be used as the customer handoff/check-in opportunity for a full 30-minute recovery session**. The recovery treatment continues after that 15-minute handoff, potentially while the owner begins the next massage, in the independent recovery area. The recovery area and equipment must remain free for the **full treatment plus its configured turnover**, even when the massage provider is already occupied.
- **Advance payment is required before recovery confirmation.** The initial Text to request opens the customer's SMS composer only. The owner communicates exact arrival, equipment instructions, screening and payment details and explicitly confirms or declines. No charges, invoices, outgoing messages or bookings are automatically sent or placed by this feature.
- Confirm that any required setup, monitoring, client support, safe operation and room access are feasible before accepting. Prepayment does not substitute for appropriate supervision or full room occupancy.

## 2. Complete designed outputs and source pins

**Isolated GitHub branch:** `prepare/last-minute-appointments-2026-12-05`  
**Source repository:** `MatrixMassageBodywork-droid/matrix-wix-components`  
**Latest stage commit containing all Review-6 sources and recovery generator:** `5bdfbc41d702f43745654724823d8e114c5f75e9`.

Review-6 source files, staged and read back:
- `pages/last-minute-appointments/review-6/renderer.js`: Git blob **cd104db9f2bcc53b2a64d027b79881357635b3c1**, 44,100 JavaScript characters. This is the **compiled** current candidate, not installed in Wix.
- `pages/last-minute-appointments/review-6/runtime.js`: Git blob **b5809d549e82398bd16e2f066d7e51ceeebcfcd2**.
- `pages/last-minute-appointments/review-6/body.html`: Git blob **54165cac68332c8c09e90691928bdfbad45122ea**.
- `pages/last-minute-appointments/review-6/WIX_SEO_SNIPPET_CANDIDATE.js`: Git blob **bb2231fdef06d8b4f6e16b9a85e7b722ae0aedb4**.
- `pages/last-minute-appointments/review-6/faq-schema.json`: unchanged questions from review 5.
- `pages/last-minute-appointments/backend/recovery-requests.cjs`: Git blob **27aefcb53f366e9c88b6c533718f1477729ba41c**. Pure request-candidate function, NOT a live Square adapter or a Wix backend module; no deployment and no Square writes.

**Immutable candidate renderer URL** (HTTP/bytes not yet confirmed in a browser in this continuation):

`https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@5bdfbc41d702f43745654724823d8e114c5f75e9/pages/last-minute-appointments/review-6/renderer.js`

The old **installed** renderer is still review 4 pinned to `447874d5de9ddf30ce82aa0fcc51be62545b7b5d`. Do not change it until exact candidate CDN verification passes. The unbound legacy Velo custom-element file remains archival and must not be reused.

## 3. Candidate generation, timing and guardrails

The pure backend helper takes a fresh owner-MASSAGE booking snapshot with each treatment start, treatment end and the actual post-massage transition, plus explicitly configured recovery working intervals and known recovery area/equipment usage. It proposes one 30-minute recovery start **at the end of the massage** when there is at least a 15-minute transition before another massage. It does not require the 30-minute recovery appointment to end before the next massage; instead it requires the independent recovery area's open interval to encompass **start + 30 treatment minutes + configured resource turnover**, without known conflicts.

The helper produces at most three candidate starts **per category and America/Chicago local day**, with a minimum 15-minute interval between distinct starts, and only in the rolling next 24 elapsed hours. It projects only approved public fields: id, serviceKey, serviceName, family, durationMinutes, startAt, requestDeadlineAt. It omits provider IDs, customer data, raw bookings, payment identifiers and notes.

A trustworthy adapter must explicitly provide each recovery area's turnover; **the source does not assume the sauna has zero transition time**. For red light, the currently verified Square 30-minute variation has a 15-minute transition; confirm recovery room occupancy separately. Existing booking conflicts in the same recovery area take priority over suggestions. Shared-room events should apply to both recovery services. A given suggested time under sauna and red light is an *alternative* until Matrix confirms room feasibility, not authorization for two overlapping room bookings.

The recovery helper was executed in isolation with **13 targeted passing checks**, including a 30-minute recovery session beginning in a 15-minute owner transition and continuing across the next massage, service-specific and shared-room conflict suppression, maximum three per recovery category, full session/turnover fit, a minimum 15-minute handoff, no public private-field leakage, missing sauna turnover rejection, stale feed rejection and the requirement for a following massage.

Review-6 UI source passed isolated checks for service-category grouping, three regular start times and independent recovery caps, non-subtype SMS for regular services, prepaid SMS for recovery, client payload validation, no duplicate H1, and matching renderer body/SEO text. No live backend and no actual recovery calendar control were tested.

**Source still missing:** an always-on seller booking feed and reviewed same-origin Wix adapter, actual recovery resource hours and usage inputs, and a positive near-term control. The Chat plugin is not a public website feed. The older Clinical OS mirror is reported to refresh every five minutes and **cannot be silently stamped as new within the frontend's two-minute freshness limit**. The existing site should therefore continue to show the truthful general text request fallback, not mock 30-minute recovery times.

## 4. Deterministic Work-only Wix execution — after Chat source review

Work is needed ONLY for native Wix editor UI operations and live source QA, not for API/design research or writing new algorithms.

1. **Entry / read-only:** Open existing Wix Classic editor for site `cdec8df6-d518-4859-9f1e-f06bf5346d41`, document `a276c9bf-bc17-4680-959b-a24ebe7370f6`. Confirm selected page `p8iyg`, slug `last-minute-appointments-salem-wi`, existing top-level main-menu item immediately after BOOK NOW, section `comp-mxbcvwc1`, custom element `comp-mxbcznea / #matrixLastMinutePage`, tag `matrix-last-minute-page`. **Stop** if identities differ; do not recreate anything.
2. **Dependency audit:** Reopen site history and record latest saved and published revisions, and inspect unrelated pending draft changes; preserve them. Read canonical project checkpoint `https://docs.google.com/document/d/1UMJ1VnfGs1OhQDq4P2yBmi3fUgsX0z-MPtYijydZbv8/edit`, the Christmas checkpoint `https://docs.google.com/document/d/1fvwEjXtE0TG03TVvnaMOmu7k09X5GRI6K0kMmmaLXR8/edit` and promotion checkpoint `https://docs.google.com/document/d/1khWf1gV0ifX5yTUDV_B-Lbi33U9IoyiKsw-h--kehxs/edit`. Never reinstall service workers or promotions.
3. **Immutable source verification before edit:** Download the exact Review-6 candidate URL shown above **twice**, verify HTTP 200 and JavaScript MIME, nonempty equal downloads, and compare the downloaded Git blob SHA with the committed blob `cd104db9f2bcc53b2a64d027b79881357635b3c1` (e.g. compute `git hash-object` on the downloaded bytes). Record both download byte counts and SHA-256. The local tool here could not reach jsDelivr; its HTTP status is **NOT VERIFIED**. **Stop without changing Wix** on error or mismatch. Do not substitute a mutable branch URL or GitHub HTML page.
4. **Source-only small save:** In the existing page, select the existing custom element → Choose Source → Server URL. Verify that the current readback is the old pinned Review-4 URL. Change **only** its source URL to the exact immutable Review-6 URL and keep tag `matrix-last-minute-page`. Preserve native stretch/height/position/section and existing IDs. Save one small draft checkpoint. Reopen the source dialog and read back URL and tag. If Save times out, re-read before attempting any retry.
5. **SEO-only small save:** Open existing `p8iyg` page code and read it. If its current `$w("#matrixLastMinutePage").seoMarkup` still matches the saved Review-4 content (and no unrelated code has changed), replace **only** the markup assignment with the full string from `review-6/WIX_SEO_SNIPPET_CANDIDATE.js`. Preserve any other page code. Save; re-open and read back exact markup. The four native FAQ entries remain unchanged; do not create duplicates. Keep current title. If Wix native description can be updated independently without affecting other pages, set only this page's description to: `Last-minute massage, facial, head spa, lashes, sauna and red light requests at Matrix in Salem, WI. Text to request a time within 24 hours; confirmation required.`. Save and read back. If old page code has unrecognized edits, stop SEO mutation for Chat correction.
6. **Private preview QA:** At actual 320px Wix native mobile and at a measured desktop width, verify approved logo, single H1, categories All services / Massage / Facials / Head Spa / Lashes / Sauna / Red Light, correctly grouped headings, recovery prepayment note and fallback SMS to `+12629399325`, no provider/subtype names, no horizontal overflow and no excess bottom whitespace. Test filters and FAQ expansion. Do NOT fabricate availability in public data to force a card. Real time cards and session fit remain **NOT TESTED / BLOCKED** until a trusted adapter supplies genuine requests.
7. **QA/evidence receipt:** Record exact saved/published revisions, source URL/tag readback, CDN/byte/hash receipt, desktop/mobile screenshots, SEO/FAQ state, no submitted customer messages, no Square/catalog/payment/permission/trigger changes. Return a receipt distinguishing SAVED/VERIFIED/TESTED/BLOCKED/NOT PUBLISHED. **Stop before sitewide Publish**. Unrelated Wix drafts must be reconciled and the later public release approved as a separate explicit step.

### Work stop conditions

Wrong site, route, page or custom-element identity; missing CDN proof; unavailable native editor access; conflict with unrelated draft changes; unsupported CSS/height issue; failed source readback; page-code divergence; attempt to expose Square keys/IDs/private calendar data; requirement for a new backend design or broader access. Stop with evidence, do not improvise, rerun previous installation, restore site history or publish.

## 5. Next backend dependency, not assigned to Work

Chat must first verify or design a supported ongoing source and normalized adapter for Square bookings + approved staff/recovery hours and known resource use. The currently prepared `recovery-requests.cjs` accepts a snapshot but does not fetch one; there is **no verified deployed feed endpoint**. Any later adapter package must include auth, stable read source, freshness, rate limiting, failure fallback, privacy audit, exact code and tests. Do not change Square's 24-hour lead time, appointment cancellation fees, seasonal special, catalog assignments, public payment settings or existing scripts just to implement these request times.

Completion is **SOURCE SAVED / ISOLATED LOGIC TESTED / NATIVE REVIEW-6 INSTALL NOT TESTED / AUTOMATIC FEED NOT DEPLOYED / NOT PUBLISHED**.
