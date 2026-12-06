# MATRIX Last-Minute Appointments — Three-per-practitioner correction, Review 9

**Date:** December 6, 2026, America/Chicago
**Decision:** OWNER CORRECTION. The existing prior rule of three total regular start clocks across the entire business is **SUPERSEDED**.
**Owner-approved allocation:** Up to **three public regular appointment offers PER eligible bookable practitioner PER Chicago calendar day**, across massage/facials/head spa/lashes combined. At current staffing (owner, Lexy, April), up to **nine** offers/day. Four providers→12, five→15, generally **3 × N active eligible providers**, with no hardcoded staff count or public names. Each offer is one service/category + start, not unlimited subtypes at one clock time. Deduplicate identical public service-category/time offers; actual coverage may yield fewer than the ceiling. Retain separate recovery category limits (up to 3 sauna requests and 3 red-light requests per day) and all 24-hour request-only/approval rules.

**Project authority:** https://docs.google.com/document/d/1UMJ1VnfGs1OhQDq4P2yBmi3fUgsX0z-MPtYijydZbv8/edit . Updated bridge specification: `pages/last-minute-appointments/docs/PROPOSED-R10-SQUARE-WIX-AVAILABILITY-BRIDGE.md` at initial corrected commit `8ce41a3bac669fbdf7bc12552f444560b2a2f672`.

## Staged-only source changes (not installed)

These ADDITIVE sources were created in the pre-existing `prepare/last-minute-appointments-2026-12-05` branch without modifying the published Review-8 files:

- `pages/last-minute-appointments/review-9/runtime.js`: Git blob `6ec8949106eb338d024875c55f176b0ecbc2272f`, 23,549 characters.
- `pages/last-minute-appointments/review-9/renderer.js`: Git blob `cf3c1afed9b31850d1b4d660cfd9cbfcdeaa73e6`, 46,677 characters.
- `pages/last-minute-appointments/review-9/body.html`: Git blob `504ebe295892dca5a97b5e7aa3cd07506dba4445`, 6,763 characters.
- `pages/last-minute-appointments/review-9/WIX_SEO_SNIPPET_CANDIDATE.js`: Git blob `774ca6c594efe3a37a5852d5e9c4f540dfcb56f2`, 7,217 characters.
- `pages/last-minute-appointments/backend/regular-per-practitioner.cjs`: Git blob `63dfbd5217b999334c65338a3c1016c2a6ef1514`, 5,251 characters. This is a PURE, private slot selector for prevalidated full-coverage candidates; it is NOT a Square fetcher, not a deployed backend web module and not proof of Square personal-block coverage.

The Review-9 frontend removes the obsolete GLOBAL THREE regular-start truncation, retaining the 15-minute public spacing and the independent three-per-recovery-category public caps; it changes the static explanation in the page and matching crawlable SEO markup. The private pure selector dynamically takes the full eligible practitioner list and selects up to three valid distinct regular category/time offers PER practitioner/local date before omitting staff identity from the public payload. The selection is request-only and preserves the Review-8 public envelope shape. Do NOT force the frontend to reintroduce a three-total cap.

## Actual verification in this Chat continuation

Source files were saved to GitHub and read back at their exact Git blobs. Executed the Review-8 vs Review-9 JavaScript `filterSlots` against valid fixture payloads: 3→3, 9→9, 12→12, 15→15; the old Review-8 filter displayed only 3 in every larger case. Separate recovery test: 12 regular plus 4 sauna and 4 red-light candidates produced 12 regular + exactly 3 sauna + 3 red-light. Category filtering revealed no extra slots. All these fixture assertions PASS.

Executed the pure backend selector with 1, 2, 3, 4 and 5 provider fixture sets: 3, 6, 9, 12 and 15 offers respectively, all PASS. All selected objects omitted provider/customer identity. Incomplete-coverage mode returned unavailable; stale upstream data returned unavailable; three providers sharing the identical public category/start collapsed to one truthful visible offer; an unknown provider in a candidate caused unavailable; an exact +24-hour boundary candidate was accepted. All 10 selector assertions PASS. Checked all four Review-9 source files for consistent updated body text, removed global-three filter, unchanged SMS destination and review-9 renderer version; all checks PASS.

**NOT TESTED:** Real Square bookings, complete hours/personal/recurring blocks, actual service/resource conflicts, per-provider allocation using live data, backend deployment, native Wix Editor Preview, physical SMS composer, production feed, publication. These checks are unit/fixture source tests and static consistency checks, NOT an operational availability solution.

## Nonnegotiable continuation and release gates

Keep current public Review 8 (verified published revision 1511) and generic request fallback until the previously identified full source adapter and native near-term controls pass. Do not alter Square's 86,400-second public booking lead time, customer appointments, provider assignments, service durations/prices, cancellation policies, source secrets/scopes, recovery room safety gates, promotion manager, existing CMS collections, or unrelated Wix changes. No messages, links, charges or appointments have been sent/created. The connected live Wix page must receive fresh sanitized feed data; the presenter alone cannot create real openings. Before any native candidate install or release, confirm latest saved/published site history and stop if unrelated Wix draft changes cannot be reconciled. A source-only candidate must not be represented as PUBLISHED.

**STATUS:** Per-practitioner rule DOCUMENTED / Review-9 frontend and private pure selection CODE SAVED / Git blobs VERIFIED / fixture TESTS PASS / LIVE ADAPTER BLOCKED / native Review-9 INSTALL NOT TESTED / published Review-8 UNCHANGED.
