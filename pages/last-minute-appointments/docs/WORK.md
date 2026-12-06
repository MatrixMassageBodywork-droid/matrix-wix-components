# MATRIX Last-Minute Appointments — deterministic Work instructions

**Project:** FACIAL WEB SEO PW  
**Target:** Existing Matrix Massage & Bodywork Wix site only  
**Scope now:** Bounded source/calendar verification and safe new-page draft installation/QA. **No production Publish, booking mutation or sent message.**  
**Controlling specification:** `docs/SPECIFICATION.md`; final root review receipt and its selected build manifest.

## 0. What requires Work access

Chat/connected tools have already completed the design, API/source review, selector, public-data contract and QA cases. Work is limited to authenticated calendar observation, native Wix page/menu/custom-element operations, save/readback and native preview evidence. Do not ask Work to design a new API, choose a replacement availability source, troubleshoot broadly or alter booking rules.

The automatic feed is **BLOCKED** until a separately reviewed adapter has proven all coverage requirements. The page may be saved as a truthful, fail-closed draft without that feed. Do not claim the requested automatic feature works on the strength of the draft.

Before handoff, the root receipt must identify one final build directory and its exact hashes. The root-selected candidate is `review-2`; follow its manifest and the final receipt. Do not mix renderer, SEO and FAQ files across reviews or use `build-static` as a substitute.

## A. Recheck authoritative state — read only

1. Read the top current section of the [1485 checkpoint](https://docs.google.com/document/d/1fvwEjXtE0TG03TVvnaMOmu7k09X5GRI6K0kMmmaLXR8/edit), [promotions checkpoint](https://docs.google.com/document/d/1khWf1gV0ifX5yTUDV_B-Lbi33U9IoyiKsw-h--kehxs/edit) and this package's root receipt. Retained historical blocks do not reset current live gates.
2. Use the existing authenticated Wix Classic editor for site `cdec8df6-d518-4859-9f1e-f06bf5346d41`, editor document `a276c9bf-bc17-4680-959b-a24ebe7370f6`. Do not create or migrate a site.
3. Open Site History through the existing editor controls. Record latest saved/published revisions and timestamps. Expected last observed production is **1485, December 5 at 8:38 p.m. Central**; latest saved observation is **1490 at 10:21 p.m.** Later legitimate saves are possible. Never restore those numbers merely to match this document.
4. Open **Pages & Menu** and record the current page inventory and main menu. Verify whether the label/slug `Last-Minute Appointments` / `last-minute-appointments-salem-wi` now exists. Root observed it absent. If it exists, capture its actual page ID, source and settings; do not create a duplicate.
5. Record existing main-menu labels/order/destinations, header/footer appearance and the BOOK NOW item. Preserve the route targets and code of existing pages. Record current new-page-path response as absent if still absent; do not treat a future candidate URL as live.
6. If source identity, concurrent edits or an existing same-name resource is unexplained, stop only the affected mutation and return exact evidence to Chat. Preserve the current editor. Unrelated drafts must remain intact and must not be silently published.

**Checkpoint A evidence:** site identity; actual saved/published history; menu inventory; collision check for page, element ID and proposed renderer file; timestamp. No changes yet.

## B. Availability source gate — read only; no workaround

### B1. Authorization/access

Use the existing Square sign-in handoff. If the sign-in wall remains, use the documented secure owner handoff and stop Square work until the owner returns control. Do not request a password/token in chat, inspect existing secrets, create an alternative login route or change permissions. Independent Wix draft work may continue if authorized.

### B2. Two specified calendar controls

Only after sign-in, use the existing Square Dashboard's **Appointments → Calendar** navigation if those actual labels are present. Select the existing Salem location and the exact current date/provider identified in the root's private control record. If navigation or target differs, capture the visible state and return it; do not search for undocumented internals.

The control record must identify one **known open** start within the next 24 hours and one **known blocked/booked** start for the same actual service/provider/date. Obtain these from observed existing calendar facts or an owner-supplied exact control, not from synthetic appointments. If no known-open control can be established, record **INCONCLUSIVE**; do not interpret zero API results as a passed test.

For those two controls only, read the actual displayed work hours, relevant existing appointment occupancy, breaks/personal blocks, service duration/transition and any visible calendar-sync limitations. Do not open customer details or capture names, contact details, notes or payment information. Use a redacted private evidence summary with timestamps and occupied intervals.

Root/connected tools rerun the already-specified read-only availability queries for the exact same window and compare the two controls. Work supplies UI evidence; it does not design an API repair.

### B3. Required result and stop

All six coverage requirements in SPECIFICATION §3 must be evidenced, including daily staff hours, recurring appointments and non-booking blocks. A successful known-open result alone does not establish complete coverage.

If the API suppresses the known-open control, data coverage is incomplete, scope is unknown, or there is a mismatch: **STOP FEED DEPLOYMENT.** Return the exact observation, current booking rule and missing data. Do not lower the 86,400-second online cutoff, change HALF_HOURLY, infer hours from location hours, reuse an owner-declared AV165 window, create test bookings, change a staff schedule or write an owner-maintained source without a separate specification.

**Current expected status:** dependency unresolved. No adapter or public endpoint is included in this package. Therefore do not add live backend files or a page-data fetch call. A future adapter package must specify exact transport, permissions, source coverage, normalization, endpoint/module, runtime compatibility, immutable file hashes and readback/QA before Work may install it.

## C. Safe new-page draft — native Wix operations

This phase does not require a working live feed; its visible state must remain the truthful general text fallback. Recheck checkpoint A immediately before editing.

### C1. Create or reuse the exact draft page

1. In **Pages & Menu**, use **Add Page** only if the exact label/slug is still absent. Choose the existing editor's blank-page option; do not duplicate another populated page.
2. Set the page name to **Last-Minute Appointments**. Through its page settings, set slug **last-minute-appointments-salem-wi**. Capture the actual generated page ID; never copy a different page's ID.
3. Place the new top-level main-menu item immediately after **BOOK NOW**, pointing to this same page. Preserve all other labels/order/destinations/hierarchy. If the long label causes desktop wrapping/clipping or mobile-menu failure, save no shared-style redesign; return the measured issue for Chat's exact correction.
4. Save once, reopen page settings/menu and verify label, slug, target, order and actual page ID. A timeout requires readback before retrying.

### C2. Install the selected renderer without shared-code edits

1. In Velo public files, inspect whether `public/custom-elements/matrixLastMinutePage.js` exists. If absent, create that file once and paste **exactly** the root-selected review's `renderer.js`. If present, capture content/hash and stop for reconciliation; do not overwrite unknown work.
2. Save, reopen and read back the complete file. Match its byte count/SHA-256 to the final manifest. Do not reformat, minify, rebuild or replace its approved logo URL in Work.
3. In the new page's blank content area, use the editor's supported **Add Elements → Embed Code → Custom Element** path when those controls are present. If controls differ, return a screenshot for a targeted navigation update; do not improvise another embedding technology.
4. Set **Choose Source → Velo file** to `public/custom-elements/matrixLastMinutePage.js`. This package follows the existing site’s already-used Wix-hosted delivery pattern. Do not invent a jsDelivr/CDN URL or use a mutable external URL.
5. Set tag **matrix-last-minute-page** and Velo ID **matrixLastMinutePage**. Verify `page-config.json` agrees. Set no `availability-data` attribute, fixture, provider field, secret or feed URL at this blocked stage.
6. Set native **Stretch → full width**, side margins **0**. Preserve the existing header/footer and intended top position. Do not use a 100vw escape workaround or copy another page's fixed height/section ID. Record actual new section/component IDs.
7. Save; reopen Choose Source/Properties and read back file, tag, ID, stretch and margins. Preview the page. Expected result is the complete styled page and general text fallback, with **zero specific appointment times**.

**Checkpoint C2 evidence:** complete renderer hash; native source/tag/element/section identities; saved revision; fresh draft screenshot; zero slot cards. If renderer fails, retain saved state and return exact error/source/geometry to Chat. Do not broadly rewrite source in the editor.

### C3. New-page SEO only

1. Read any current new-page Velo code before editing. If the page is newly blank, apply the selected review's `WIX_SEO_SNIPPET_CANDIDATE.js` only after verifying it targets `$w('#matrixLastMinutePage')`. If any existing code exists, capture it and obtain a precomputed merge; do not replace unknown handlers.
2. Set the new page's SEO title exactly to **Last-Minute Appointments in Salem, WI | Matrix Massage & Bodywork**.
3. Set description exactly to **Looking for a massage, facial, head spa or lash appointment within 24 hours? Check last-minute openings at Matrix in Salem, WI and text to request your time.**
4. Preserve Wix's correct own-page canonical pattern; the approved permanent URL is `https://www.matrixmassage.net/last-minute-appointments-salem-wi`. Do not touch other pages' SEO, redirects or indexing.
5. Use only the selected review's matching four-question FAQ JSON. If an FAQ entry already exists on this page, record its native ID and replace that entry only when it matches the exact new-page scope; never add a duplicate FAQPage.
6. Never copy the preview's noindex/nofollow head or preview-only fixtures. Do not publish SEO separately from the body.
7. Save, reopen and read back complete page code, title/description and schema. Record the actual revision.

## D. Bounded draft QA and source-gated tests

### D1. Native presentation and navigation

Use current saved Preview at 100% zoom. Target actual CSS viewports **320, 390, 1280, 1440 and 1920 px**. Record `innerWidth`, document client/scroll width and representative screenshots through supported inspection. If exact viewport control is unavailable, mark that target NOT TESTED; do not report a near width as the requested width or repeatedly retry unavailable controls.

At each available width:

- One visible H1; approved logo loads; no provider names/private data.
- Full-width content inside the native section; no horizontal overflow, clipped CTA or menu collision.
- All four FAQs open and close; body height and footer follow without overlap or a large artificial blank gap.
- All service filter buttons respond and have visible keyboard focus/selected state.
- Main-menu entry appears exactly once after BOOK NOW and opens this draft page; prior menu destinations remain unchanged.
- Native Wix mobile is checked separately. A narrow desktop browser is not sufficient evidence for that branch.
- General SMS destination is `+12629399325`; body is encoded correctly and contains no fabricated slot. Verify link/composer without sending. Copy-request path may be tested on a private fixture only.

### D2. Current unavailable-feed behavior

With no `availability-data` or feed:

- Zero specific times are displayed.
- The page says it cannot confirm specific openings and offers a general text request.
- It does not claim “fully booked,” “live availability” or completed automatic synchronization.
- Returning from background preserves the truthful fallback. No network destination containing a credential, provider ID or invented endpoint is created.

### D3. Isolated fixture checks only

Use the supplied local/private noindex proof and its controlled test harness. Do not seed fixtures into a live CMS record, public endpoint or production attribute. Local tests already passed should not be repeated unless the source changed or a concrete runtime risk remains.

Required fixture outcomes, recorded as **FIXTURE TESTED**, not live calendar proof:

| Case | Expected outcome |
|---|---|
| Complete fresh source | Only eligible service-based starts appear. |
| Existing appointment | Only fitting candidates touching its occupied boundary survive. |
| Empty day, real start 10:15 | Hourly anchors retain :15; no invented :00 starts. |
| Longer buffer or short gap | Nonfitting time omitted. |
| Added booked/block interval | Conflicting start disappears on new payload. |
| Same service/time, two staff | One public option; no staff identity/count. |
| Starts less than 15 minutes apart for one service | Deterministic thinning maintains the minimum gap. |
| Exactly now / beyond 24 hours | Omitted; exact upper 24-hour boundary is eligible if otherwise valid. |
| Passed request deadline/start | Removed locally; stale click is prevented. |
| Past expiry or source age above cap | Zero slots and truthful unavailable fallback. |
| Failed/malformed/extra-private-field payload | Zero slots; no leaked field or misleading success. |
| Missing day, recurring/block coverage or unverified hours | Fail closed. |
| SMS request | Exact service/duration/date/year/Central time and business number; no booking or send. |

### D4. Future live adapter QA — not executable from this package

Do not run a live-feed test until Chat supplies the independently reviewed adapter and all B3 coverage is proved. That follow-up must prescribe the exact file/module/endpoint and authenticated readback; Work must not fill those blanks. A future test may observe a genuine owner-entered booking change without creating/canceling an appointment solely for QA. Until observed, real automatic booked-slot removal remains **NOT TESTED**.

## E. Stop before publication and return evidence

1. Save the completed safe draft. Reopen it once and verify the final renderer/page-code hashes, element settings, menu and fallback state.
2. Reopen Site History. Confirm current production remains 1485 unless an independently authorized external release occurred. If production changed, report actual state without restoring it.
3. Preserve all unrelated later saved drafts. The site's Publish action would include them; do not publish until they are reconciled and explicitly covered by approval.
4. Return the final preview/handoff tab and an evidence receipt. No promotional writer mode, Square setting, seasonal gate, registry, credential, permission, trigger or real customer data changes are part of this task.

Required receipt fields:

- Actual site/page/section/element identities and slug/menu placement.
- Starting and ending saved/published revisions/timestamps; any concurrent changes.
- Exact final selected source manifest, file hashes and readback results.
- Separate DESIGNED, SAVED, VERIFIED, TESTED, PUBLISHED, BLOCKED and NOT TESTED statements.
- Measured widths/screenshots, one-H1/overflow/FAQ/menu/SMS results; no sent communication.
- Availability positive/blocked control results or specific sign-in/coverage blocker.
- Exact do-not-touch preservation summary, including unchanged 24-hour cutoff and existing seasonal lifecycle.
- **Feed deployment BLOCKED**, **production publication NOT PERFORMED**, and each remaining acceptance item unless independently completed.

Save the receipt/source package through the root's existing canonical documentation workflow. Do not move live workbooks, scripts or assets. Do not create another project folder or overwrite historical evidence.

## Immediate stop conditions

Wrong site or location; resource collision; unexplained existing code; unsupported calendar access; credential/permission expansion; incomplete availability coverage; unexpected save outcome; sensitive information in public payload; a newly introduced layout/SEO regression; or any required change to existing scripts/gates/triggers not specified here. Stop the affected action, retain evidence and return to Chat for one exact correction. Never restore, recreate, republish or retry a timed-out mutation blindly.
