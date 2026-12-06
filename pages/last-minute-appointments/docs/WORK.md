# MATRIX Last-Minute Appointments — deterministic continuation

**Project:** FACIAL WEB SEO PW  
**Scope:** Continue only the unresolved availability-source dependency. The review-4 native draft and receipt are complete. **No production Publish, appointment mutation or sent message.**  
**Controlling sources:** [Current architecture/checkpoint](https://docs.google.com/document/d/1UMJ1VnfGs1OhQDq4P2yBmi3fUgsX0z-MPtYijydZbv8/edit), `docs/SPECIFICATION.md`, `review-4/build-manifest.json`, and `docs/FINAL-RECEIPT.md`. The latest verified receipt controls temporal facts; do not repeat work already verified there.

## 0. Current state and remaining work

The page, section, custom element, main-menu entry, page code and SEO/FAQ already exist and are **SAVED / VERIFIED**. Do not create or install them again. The successful renderer delivery method is **Server URL** on the existing custom element.

The selected final candidate is **review 4**. Its only change from the working review-3 draft is replacement of decorative diagonal-arrow glyphs with CSS-drawn arrows, including the generated request-button arrow. It preserves wording, body HTML, SEO snippet, FAQ JSON, service mapping, feed logic and the review-3 host-sizing/UMD corrections.

**Final checkpoint:** Review 4 was installed, reopened and read back, visually checked in desktop/native mobile Preview, and saved as revision **1502, December 5 at 11:12 p.m. Central**. The newest Published history entry remained 8:38 p.m. Central. Section 3 below is the retained exact procedure, now completed; it is not a new execution assignment. Do not repeat the source switch, page/menu creation, SEO, layout or screenshots.

The automatic availability feed remains **BLOCKED**. A working draft renderer is not evidence that appointment availability is connected. The known-open Square control remains **INCONCLUSIVE**; login has not been established as a solution to the underlying data-coverage limitation.

**What currently requires Work:** nothing further on the saved Wix draft. A narrowly specified Square calendar-control observation may require authenticated UI access only if owner-supplied facts and connected tools cannot provide it; see section 4. Chat completed design, diagnosis, source corrections and tests. Work must not design an adapter, choose another source or troubleshoot broadly.

## 1. Exact existing identities — do not recreate

| Resource | Verified identity / state |
| --- | --- |
| Wix site | `cdec8df6-d518-4859-9f1e-f06bf5346d41` — Matrix Massage & Bodywork |
| Classic editor document | `a276c9bf-bc17-4680-959b-a24ebe7370f6` |
| Existing page | `p8iyg` — **Last-Minute Appointments** |
| Page path | `/last-minute-appointments-salem-wi` |
| Native section | `comp-mxbcvwc1`, Velo ID `section1` |
| Native custom element | `comp-mxbcznea`, Velo ID `matrixLastMinutePage` |
| Registered tag | `matrix-last-minute-page` |
| Working source mode | **Server URL** |
| Main menu | One top-level **Last-Minute Appointments** entry immediately after **BOOK NOW**; desktop/mobile placement and click target verified |
| Page code / SEO markup | Already saved; identical in review 4 |
| Native FAQ entry name | **Last-Minute Appointments FAQ**; already saved; do not add another FAQPage |
| Old Velo file | `public/custom-elements/matrixLastMinutePage.js` contains the saved review-2 archival copy and is **unbound**; leave it alone |

The intended permanent URL is `https://www.matrixmassage.net/last-minute-appointments-salem-wi`. A saved draft path or preview does not establish publication.

### Selected review-4 source

- **Commit:** `447874d5de9ddf30ce82aa0fcc51be62545b7b5d`
- **Tree:** `44af1403b1093ff48b938b695fcbe62a522ed6de`
- **File:** `pages/last-minute-appointments/review-4/renderer.js`
- **Expected bytes:** `40187`
- **Expected SHA-256:** `8d513435fd256aa5e988438c14c429eacf63c7d953d243f1418ab4763f9068f8`
- **Exact immutable HTTPS URL:**

```text
https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@447874d5de9ddf30ce82aa0fcc51be62545b7b5d/pages/last-minute-appointments/review-4/renderer.js
```

That exact source passed HTTP/byte/hash verification and native readback. Do not replace it with mutable `main`, another review, `build-static-review-4/renderer.js` or a guessed URL. Consult the final receipt for the objective evidence.

## 2. Completed work — SAVED / VERIFIED; do not repeat

### Native page, menu and source binding

The native page, section and custom element exist with the identities above. The menu is saved once after **BOOK NOW**, and its desktop/mobile destination works. Preserve them.

Server URL delivery repaired a Velo-file binding failure that displayed `wix-default-custom-element` and the editor error `No getter registered for type customElementsPointer`. Do not repeat the failed Velo-only path or overwrite the shared/default component. Review-2 and review-3 source directories remain immutable.

### Page code, SEO and FAQ

These are already saved and verified, and unchanged in review 4:

- **Title:** Last-Minute Appointments in Salem, WI | Matrix Massage & Bodywork
- **Description:** Looking for a massage, facial, head spa or lash appointment within 24 hours? Check last-minute openings at Matrix in Salem, WI and text to request your time.
- **SEO markup:** complete static body targeting `$w('#matrixLastMinutePage')`.
- **FAQ:** four questions matching the visible body in the existing **Last-Minute Appointments FAQ** entry.

Do not re-paste identical page code, recreate schema, copy preview noindex/nofollow tags or change another page’s metadata, redirects or indexing.

### Verified native layout before the glyph-only switch

| Surface | Observed result |
| --- | --- |
| Desktop Preview, actual width **1348 px** | Body, host, native custom element and section all **2718 px** high; zero top/bottom gap; approved logo loaded; one H1; zero appointment cards |
| Native mobile, width **320 px** | Custom element **X=0**, **Y=62**, **W=320**, **H=2975**; section **H=2975** |
| Native mobile FAQ reflow | Expanded outer element/section **3088 px**, then **2975 px** on collapse; no gap |
| Filters / FAQs | Five service filters and four FAQ open/close interactions verified |
| Navigation | One main-menu item after **BOOK NOW**; desktop/mobile target verified |
| Blocked-feed state | General text-to-check fallback with zero specific appointment times |

The measured desktop width is **1348**, not 1280 or 1440. Carry unmeasured requested widths as **NOT TESTED** in the final receipt. Do not repeat completed layout work merely because this continuation replaces older instructions.

## 3. Completed deterministic procedure — retained for evidence, do not rerun

### A. Read the current checkpoint and source once

1. Consult `docs/FINAL-RECEIPT.md` if present, this file and the review-4 manifest. Before a remaining live mutation, consult the current sections of the [Christmas/site checkpoint](https://docs.google.com/document/d/1fvwEjXtE0TG03TVvnaMOmu7k09X5GRI6K0kMmmaLXR8/edit) and [promotions checkpoint](https://docs.google.com/document/d/1khWf1gV0ifX5yTUDV_B-Lbi33U9IoyiKsw-h--kehxs/edit). Historical pending states do not reset current gates.
2. In the existing Classic editor, select **Last-Minute Appointments** / page `p8iyg` through **Pages & Menu**. Confirm the slug, then select existing custom element `comp-mxbcznea` / `matrixLastMinutePage`.
3. Open **Choose Source**. Read mode, full URL and tag. If review 4 is already bound, do not set it again. If the current source differs from the latest receipt unexpectedly, stop the source mutation and return the mismatch rather than rolling back.
4. Read **Site History** through supported controls. Record actual latest saved/published revisions and timestamps. Historical observations included production 1485 and later drafts; later legitimate saves are expected. **Never restore history or force current revision numbers to match an older checkpoint.**

### B. Complete the review-4 source switch only if still pending

Prerequisite: root/connected-tool evidence confirms the exact URL above returns HTTP 200, a JavaScript MIME type, **40,187 bytes** and the expected SHA-256. If missing or failed, stop only this change and return the actual result; do not substitute a build.

1. On the existing custom element, choose **Server URL** and enter the exact immutable review-4 URL.
2. Keep tag **matrix-last-minute-page**. Commit fields through supported real keyboard entry and blur. Preserve element ID, section, stretch, width, margins and position.
3. Save the small checkpoint, reopen **Choose Source** and read back full URL/tag. A timeout requires readback before retrying.
4. Leave the unbound review-2 Velo file, page SEO code, FAQ entry, menu, verified review-3 geometry and all other pages untouched.

### C. Focused glyph QA and preservation check

Use saved Preview and existing native mobile Preview. Do not publish or create a Test Site to inspect this correction.

1. Inspect the diagonal arrows in the fallback SMS CTA, closing SMS CTA, empty-state mark and regular-booking FAQ link. Expected: CSS-drawn diagonal arrows, no missing-glyph square; hero down-arrow unchanged.
2. Inspect the same static arrows in native mobile at **320 px**. Expected: no new clipping or horizontal overflow; X=0, Y=62 and W=320 remain correct.
3. Confirm complete page rendering, loaded approved logo, one H1 and zero specific appointment times. Compare body/host/native element/section geometry to the verified baseline. Perform only a focused FAQ expansion if needed to confirm unchanged mobile reflow. Do not redesign or blindly set another height.
4. Generated time-action arrows remain covered by the isolated proof/code tests while the real feed is unavailable. **Do not inject example appointments into this draft’s attribute, a live CMS record or a public endpoint.** Any private proof inspection is **FIXTURE TESTED**, not real availability.
5. Confirm the general SMS destination remains `+12629399325` without sending. Native phone-composer and cross-device SMS tests remain **NOT TESTED** unless actually performed. Do not send a test message.

If an arrow remains incorrect, geometry changes unexpectedly, native readback fails or another element is affected, stop the affected change and return exact source/DOM/geometry/screenshot evidence to Chat for a targeted correction. Do not edit renderer code inside Work.

### D. Final save, history readback and receipt

1. Save only if an actual unsaved authorized change remains. Reopen/read back final source/tag and existing native identities.
2. Read actual Site History again; record final saved/published revisions/timestamps and unrelated/concurrent drafts. Do not restore or publish them.
3. Return the useful preview/handoff tab and focused evidence to root. Root writes the authoritative outcome and remaining gaps in **`docs/FINAL-RECEIPT.md`** and saves it through the existing GitHub/canonical project documentation workflow.
4. Stop before production publication. This package does not authorize release of unrelated site-wide drafts, live-feed activation or a claim that a text request was sent.

## 4. Automatic feed — BLOCKED; bounded future work only

The requested next-24-hour schedule is not connected. The known-open control is **INCONCLUSIVE**, so zero API starts are not proof of no availability. Login alone is not a verified fix, and no new Square sign-in or permission request is part of this glyph/receipt continuation.

A separate Chat-reviewed adapter must establish the specification’s complete source coverage: actual daily working intervals, all booking occupancy including recurring appointments, non-booking blocks/time off and applicable calendar/resource constraints, exact service timing/buffers, current provider eligibility and freshness. Ordinary bookings subtracted from location hours or an owner-declared AV165 window do not meet that gate.

Before a future live-feed Work assignment, Chat must provide:

- Exact existing source/transport and supported permissions, without exposing credentials.
- One observed known-open and one observed known-blocked control for the same real service/provider/day, plus complete coverage evidence; no test bookings created for that purpose.
- Exact normalization rules, files/module/endpoint, immutable hashes, changes and readback instructions.
- Bounded tests for the 24-hour window, appointment-adjacent/hourly rules, transitions, 15-minute spacing, stale/failed-source suppression and removal after an independently authorized genuine booking change.

Work executes that package; it does not design or improvise the missing adapter. Until then:

- Keep zero specific times and the truthful text-to-check fallback.
- Preserve the **86,400-second** online booking cutoff and **HALF_HOURLY** setting.
- Do not change staff hours, catalog services, customers, appointments, cancellation/card settings, private scripts, triggers, gates or permissions.
- Do not add an assumed backend source, endpoint or page-data fetch call.
- Real automatic booked-slot removal remains **NOT TESTED**.

## 5. Required final receipt

`docs/FINAL-RECEIPT.md` must distinguish **DESIGNED / SAVED / VERIFIED / TESTED / PUBLISHED / BLOCKED / NOT TESTED** and record:

- Existing site/page/section/element IDs, slug, tag and menu placement.
- Final immutable source commit/URL, HTTP status/MIME, bytes/hash and native readback.
- Actual starting/ending saved/published revisions/timestamps, with no restore or unauthorized publication.
- Exact desktop/native-mobile measurements and focused review-4 glyph evidence. Carry other widths/device SMS as NOT TESTED.
- Preserved page code/SEO/FAQ and completed menu/FAQ/filter checks; no duplicate resources or repeated creation.
- Zero advertised times at the blocked-feed stage; known-open control INCONCLUSIVE and the exact unresolved adapter/coverage dependency.
- Unchanged Square cutoff, seasonal lifecycle, promotional integration, permissions and triggers.
- **Production publication NOT PERFORMED** and **automatic feed BLOCKED**, unless a later independently authorized, objectively verified step changes those exact statuses.

Keep the established canonical folder and live resource locations. Do not move workbooks, scripts or assets for organization.

## Historical note — not current execution instructions

The original package selected review 2 and described creating the page and binding a Velo file. Those steps are complete or superseded. Server URL repaired the Velo pointer failure. Review 3 corrected own-host flex stretching and runtime export compatibility; review 4 changes decorative arrows only. Earlier instructions to treat the page as absent, create page/element/menu/FAQ, use Velo-only hosting or select review 2 must not be repeated. Their history remains in Git.

## Immediate stop conditions

Wrong identity; unexplained concurrent state; source/hash mismatch; failed save/readback; sensitive data in a public payload; new layout/SEO regression; or a required unrelated script/gate/permission change not specified here. Preserve evidence, stop only the affected mutation and return to Chat. Never restore, recreate, republish or blindly retry a timed-out action.
