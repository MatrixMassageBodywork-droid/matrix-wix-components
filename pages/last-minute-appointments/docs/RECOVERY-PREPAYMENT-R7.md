# MATRIX Last-Minute Appointments — Recovery Payment-Link and Self-Exit SOP (Review 7)

**Project:** FACIAL WEB SEO PW  
**Approved operating decision:** December 6, 2026, America/Chicago  
**Scope:** New request-only recovery workflow and the customer-facing draft copy. Not an authorization to charge, issue or send a payment link, create a booking, unlock unattended sessions, or publish the website.

## Current status

- **Designed and source saved:** Review-7 Wix page code and the amended customer text request. Source on the isolated branch `prepare/last-minute-appointments-2026-12-05` in `MatrixMassageBodywork-droid/matrix-wix-components`. No previous draft page was recreated.
- **Logic tested:** Category-only regular appointments, per-day caps, separate recovery start-time caps, and the pure 30-minute recovery helper `pages/last-minute-appointments/backend/recovery-requests.cjs`. A 15-minute handoff can precede a longer separate-room recovery session; this does not make the room free for only 15 minutes.
- **No live installation:** Wix custom element still last verified as pinned Review-4 at saved revision 1502, with published history 1485 at the earlier checkpoint. Review 7 remains **NOT INSTALLED, NOT PUBLISHED**, and the automatic Square snapshot/adapter remains **BLOCKED/NOT TESTED**.
- **Square readback:** 30-minute Infrared Sauna (Add-On), variation `W5EIMCHNBZZW7SL3ELWTGIJB`, catalog price $35, no documented transition field. 30-minute Full Body Red Light Therapy (add-on), variation `7C3LQKGBYVHE5VX45PPS6JZM`, catalog price $35, existing 15-minute transition. These are original Square variations; do not clone, edit, reprice or reassign.
- **Payment link capability:** Square supports collecting advance payment by a seller-shared hosted checkout link. Seller must review actual taxes/service charges at checkout; $35 is the listed service price and not a verified inclusive checkout total. Dashboard-created payment links can be reusable; Checkout API links are one-time and intentionally not listed in the Dashboard. The Square read-only call `list_payment_links` returned an empty object, which is **not** proof that no Dashboard payment links exist. Do not assume a reusable payment link automatically limits purchases to an approved date or reserves equipment.

## Explicit owner decisions

1. Suggest up to **three massage/facial/head spa/lash start times collectively per local day**, grouped only by Massage Openings / Facial Openings / Head Spa Openings / Lash Openings, no subtypes or public provider names. Filters cannot reveal additional hidden times.
2. Add **Sauna Openings** and **Red Light Openings**, up to **three separate request starts per category/day** when the booking and resource evidence supports them, with a 30-minute session length. Request-only times may omit some personal blocks and recurring events.
3. For sessions between the owner's massages, an actual **15- or 30-minute massage transition** is sufficient to greet, check in and start the recovery session **only if every safety and space condition below passes**. A 30-minute session may continue while the owner treats the next massage client, within a separate equipped room and a longer complete recovery-room occupancy.
4. The client **may see themselves out** after the recovery session, subject to a verified safe exit, automatic timer/equipment shutoff, secure building access and a responsible available person able to respond to an emergency. Self-exit is a convenience, **not a waiver of onsite emergency support**. Never promise unattended sauna availability solely on the basis of payment.
5. Prepayment by Square-hosted link happens **after owner approval and before final appointment confirmation**, not automatically upon website click.

## Exact operational workflow

### State A — REQUESTED (unconfirmed)

A visitor taps a generic category and time on the Last-Minute Appointments page and sends their own prefilled SMS to `+1 262-939-9325`. This action does not reserve, confirm, charge, create a Square booking or remove the suggested time. The message includes date/year, Central time, the general category and a request for a Square payment link **if approved**.

### State B — PRELIMINARY OWNER REVIEW

Check the actual current Square calendar (including time-off/personal blocks), existing and recurring appointments, provider transition, recovery room equipment occupancy including turnover, separate room accessibility, service applicability and any safety screening. Confirm that check-in/setup completes **before** the next massage client begins. Confirm that the recovery client can be assisted by a responsible reachable person while the massage provider is occupied.

**Do not accept unattended sauna** unless safe operating conditions, device instructions and an emergency-response arrangement are actually satisfied. If there is no capable responder or a client needs assistance that cannot be provided, decline or reschedule. Red-light sessions require their equipment protocol and appropriate eye/contraindication instructions. No anonymous self-entry or self-checkout without verified safe access/exit.

If any condition fails, do not send a payment link; suggest another time instead.

### State C — CONDITIONALLY APPROVED / PAYMENT REQUESTED

After review, state that the **time can be offered subject to advance payment and final confirmation**. Create a Square-hosted payment link for the actual approved recovery service at the verified total. Prefer a request-specific one-time link when using the Checkout API; it must be uniquely associated with **one** customer/request and not be advertised on the public page. If using a Dashboard reusable link, treat payment as a standalone transaction and still correlate manually to the approved customer, service and time.

Square connected-tool `create_payment_link` is a live write that requires review of exact values and explicit owner confirmation **for each actual prospective transaction** before invoking. Do not create one in this draft. Never share client name, phone, provider calendar details or Square private keys in public page markup or public checkout URLs. Do not activate a customer-data or email/SMS sender without authorization.

Square Dashboard alternative if the seller does it manually: **Payments & orders → Payment links → Create link**, choose **Collect a payment** or a correctly scoped item, review title, location, amount and checkout total, save and share via the customer's existing text conversation. See https://squareup.com/help/us/en/article/6692-get-started-with-square-checkout-links. Do not reuse a Checkout API single-use link for another transaction. See https://developer.squareup.com/docs/checkout-api/common-pitfalls.

### State D — PAYMENT VERIFIED / FINAL CONFIRMATION

Look up the matching payment or order and verify actual **payment status COMPLETED** and the intended amount/service, not merely a link view, client screenshot, email redirect or pending ACH transaction. If status is pending or fails, the time remains unconfirmed. Payment alone is **not** a Square appointment. After verified payment and a final up-to-date calendar/equipment check, record the appointment using the existing approved Square booking workflow, reconcile the payment to the session, and send the exact final date/time, arrival, screening, equipment and exit instructions. This design is manual-confirmation-first and does not authorize Chat or Work to send communications or create bookings now.

Avoid promising the space to multiple customers concurrently. If a time becomes unavailable after payment, contact the customer to choose a new slot or process a compliant refund under disclosed existing policies. No unapproved new no-show, refund or non-refundable-prepay policy is created.

### State E — ARRIVAL / PREP / HANDOFF

Client arrives during the actual 15- or 30-minute massage transition; complete verification, health/safety and equipment instructions, set the proper session timer and verify the 30-minute independent recovery occupancy plus the exact room turnover plan. The owner starts the next massage **only after the client is properly set up**, the responder arrangements are verified and a safe independent exit path is available. If preparation runs late, reschedule the recovery slot or massage workflow; don't squeeze a 30-minute session into a 15-minute resource interval.

### State F — SELF-EXIT / CLOSE

The client completes the assigned session, uses device shutoff and exit instructions, and exits without interrupting the treatment room, **only if that self-exit path has been verified safe**. The responsible person must remain able to respond to a problem during the session. Check that equipment shutdown, post-use room turnover and order/booking reconciliation occur at an appropriate time. Do not represent an unattended sauna as automatically safe.

## Technical constraints and acceptance

**Frontend source currently staged, not installed:**
- `pages/last-minute-appointments/review-7/renderer.js` — Git blob `b801c41afebb3bfe8d27d20fd59a50f50fc7bcf6`, 44,176 JS characters.
- `pages/last-minute-appointments/review-7/runtime.js` — blob `7635142dcc92329b5517c4ce2ef417e0d886810a`.
- `pages/last-minute-appointments/review-7/body.html` — blob `ff65b2a3acccd045e1d5b9bceb117618971faef6`.
- `pages/last-minute-appointments/review-7/WIX_SEO_SNIPPET_CANDIDATE.js` — blob `a1de2ad4f1ea07b18f1c747b96c22003001acaf3`.
- `pages/last-minute-appointments/review-7/faq-schema.json` — unchanged FAQ from prior review.
- The separate candidate generator is still `pages/last-minute-appointments/backend/recovery-requests.cjs`, blob `27aefcb53f366e9c88b6c533718f1477729ba41c`; **not** an installed Wix backend or an independently authenticated bookings source.

**Immutable Review-7 CDN candidate** (NOT VERIFIED as HTTP 200, no native Wix binding):
`https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@e145f6703a810a022402a96e7099e04844a6822f/pages/last-minute-appointments/review-7/renderer.js`

The source commit `e145f6703a810a022402a96e7099e04844a6822f` is the final Stage-7 source addition; it includes the preceding Review-7 files. Verify byte-for-byte Git blob/hash and exact JS MIME over two independent CDN GETs **before** any editor source switch. No claim of HTTP availability is made. The previous Review-6 handoff `docs/REQUEST-ONLY-R6-HANDOFF.md` and final initial draft receipt `docs/FINAL-RECEIPT.md` remain history.

**Native editor continuation** requires only an exact additive source URL switch for the existing Wix custom element, a reviewed page-code SEO markup replacement and scoped Wix SEO description if needed, followed by native desktop/mobile QA. Do not recreate page `p8iyg`, section `comp-mxbcvwc1`, custom element `comp-mxbcznea`, menu, FAQ schema, old Velo file, site-wide design or Square services. Keep the original saved Review-4 source if Review-7 CDN verification fails. Never publish without separately reconciling sitewide drafts, verifying the live scheduling adapter and receiving approval of exact release scope.

**Explicit NOT IMPLEMENTED:** auto-read of Square time off/personal events, recurring booking completeness, automatic payment-link creation, automatic SMS sending, payment-status webhook, automatic paid-to-booking transition, real-time last-minute public scheduling feed, production publication.

## Work stop and evidence requirements

Never invent a public availability feed, discount, tax, checkout amount, cancellation rule, sender identity, account permission or customer link. Stop on missing current Wix identities, source/hash mismatch, unsupported runtime, missing resource coverage, unexpected payment status, missing safe onsite response, actual sitewide draft conflict or any need to change live customer data/permissions/gates. Return exact reason and evidence rather than improvising.

Receipt must state separately: DESIGNED, CODE SAVED, LOCALLY TESTED, WIX DRAFT INSTALLED, LIVE FEED VERIFIED, PAYMENT VERIFIED, PUBLICATION, NOT TESTED/BLOCKED, actual Wix saved/published revision and confirmation of **zero unauthorized Square writes/sends/charges**.

Project canonical checkpoint: https://docs.google.com/document/d/1UMJ1VnfGs1OhQDq4P2yBmi3fUgsX0z-MPtYijydZbv8/edit
