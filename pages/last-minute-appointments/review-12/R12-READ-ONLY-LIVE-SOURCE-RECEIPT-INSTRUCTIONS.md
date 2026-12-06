# MATRIX R12 — Work Read-Only Live-Source Receipt
**Task type:** PRE-INSTALLATION EVIDENCE ONLY. **NOT AN INSTALL.** Prepared by Chat December 6, 2026, America/Chicago.
**Controlling project checkpoint:** https://docs.google.com/document/d/1UMJ1VnfGs1OhQDq4P2yBmi3fUgsX0z-MPtYijydZbv8/edit
**Pre-install audit:** https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/blob/230918e6240c70e33b0bab47807a24a06fad7f31/pages/last-minute-appointments/review-12/R12-PREINSTALL-READINESS-AUDIT-2026-12-06.md

## Permission and scope
Owner authorizes **read-only authenticated live UI inspection and screenshot evidence only**. Do NOT create, edit, delete, link, share or refresh any event/calendar, Square appointment, Wix code, Wix Secret, Wix CMS collection or token. No sending messages, payments, new apps, Google scripts, OAuth grants, publishing or staff schedule edits. No account creation, no resetting sessions, no billing changes. Reuse existing credentials only via official secure sign-in UI; don't capture passwords/2FA/token values or browser cookies. If not already logged in, request secure owner sign-in rather than using a workaround. Work does not research, choose schedules, design a solution, compute slots or install the adapter.

## Source anchor
Square merchant `MLJ7B3VJVPBSS`, Salem location `LGNQ4P8GPMSEQ`. Existing staff: owner `TM9QAb_o_MEVYMVP`, Lexy `TMPI8PcGwojPrWrm`, April `TMDgAKDYaCU7oYvG`.
Wix site `cdec8df6-d518-4859-9f1e-f06bf5346d41`; page p8iyg; published page `https://www.matrixmassage.net/last-minute-appointments-salem-wi`. Existing Google block calendars for Lexy/April are DONE—do not recreate.

## Exact live observation order
### A. Square working hours — no changes
1. Securely open existing Square Dashboard → Appointments → Calendar. Verify seller and Salem location. Record Central timestamp `checkedAt`; if account mismatch, STOP without changes.
2. Set the Calendar view to each of the two local dates intersected by the **rolling next 24 elapsed hours** (compute bounds from system Central clock at execution). For each of the three existing bookable practitioners, observe exact **effective scheduled working intervals**, including one-off added hours, one-off unavailable dates and full closures. Where calendar view shows only appointments but not the applied working template, open Square Appointments settings for staff availability (read-only) and record both recurring template and any dated exceptions. No inferred start/end from first visible appointment.
3. For the same interval, inspect the visible Square Calendar's **non-booking Personal Events**, recurring personal blocks, and recurring appointment instances and their dated exceptions. Record only `providerKey, localDate, occupiedStartAt, occupiedEndAt, blockType` and whether the recurrence is weekly/daily/other and remains active; never export customer names, descriptions, notes, phones or appointment ID.
4. Record one actually **unoccupied/working** control (staff, actual service, treatment duration, full existing buffer, local datetime) and one **occupied or Personal Event blocked** control inside rolling 24 hours. Mark `none observed` rather than inventing a free control. Capture redacted screenshots of native UI evidence. Identify if Square offers a work-hours UI but there is no interval compatible with requested services.
5. Read-only inspect the existing owner’s Square Google calendar links under Appointments → Settings → Calendar & booking → Manage calendar sync: report whether adding another private owner Import Only source would preserve the current owner appointment export. **Do not click Connect/Disconnect/Refresh or make changes.** No Lexy/April test repetition; simply read back their connected Import Only source names, staff mappings and current badges.

### B. Recovery resource source — no changes
6. In Square Calendar, look at owner massage appointments and existing recovery/sauna/red-light bookings for those dates. Distinguish massage treatment end, owner's approved **setup/handoff window**, recovery-room actual 30-minute session occupancy, equipment turnaround, room closed/maintenance intervals. Read-only compare against the existing MATRIX Google calendars `Facility - Room 2 - RLT` and `Resource - RLT Panel` (both previously found empty for Dec6–20). Do not assume that an empty resource calendar is proof a room is free. If the room calendar is not a complete log of use, mark `resource source incomplete`. Do not invent turnaround minutes or claim they are zero.
7. Record the **exact person authorized to verify** physical sauna and red-light turnover/handoff requirements as `owner must approve` if not captured in authoritative project sources. No operational action.

### C. Wix editor/version/capability state — no changes
8. Open Wix Dashboard for `cdec8df6-d518-4859-9f1e-f06bf5346d41` → Site History (read-only). Record latest SAVED and PUBLISHED revision numbers and their Central timestamps. Identify whether the currently saved draft includes unrelated pending page/global changes. **Do not restore or publish.**
9. Read-only verify page p8iyg still exists, custom element #matrixLastMinutePage still uses the last verified renderer, existing source tag remains `matrix-last-minute-page` and all six fallback text-request options remain functional. No Velo code changes.
10. Read-only Wix backend Files and Secrets **names only**; list whether any `lastMinuteAvailability.web.js`, `googleCalendarReader.js`, `MatrixLastMinutePrivateCoverage`, `MATRIX_SQUARE_LM_PRODUCTION_PAT`, `MATRIX_R11_GOOGLE_BRIDGE_URL`, or `MATRIX_R11_GOOGLE_BRIDGE_KEY` already exist. Check whether Wix site's existing Secrets Manager **UI** permits creation without requiring app/plan install; no creation. Never access actual secret values.

## Output/evidence receipt
Deliver one read-only receipt to the existing project folder `FACIAL WEB SEO PW`, with `checkedAt` and screenshots redacted for clients/security. Include:
- full two-day source coverage matrix (3 staff × 2 dates): exact provider/date/working interval(s), closures and one-off exceptions, blocked intervals and recurring-instance status, source screen + timestamp; mark UNKNOWN where not determinable.
- one native known-free and one known-blocked control or explicit `not observed`; no invented time.
- owner calendar link status, Lexy/April existing Import Only mapping readback; no Refresh.
- existing room/equipment occupancy source, owner handoff and turnover **only if already documented**, else UNKNOWN.
- latest Wix saved/published versions, component identity, existing CMS and secret **names/counts only**, pending unrelated draft.
- a change audit confirming ZERO Square/Google/Wix mutations, bookings, texts, charges, grants, secrets, script or publish actions.
Save receipt without public access. Return its exact verified Google Drive URL and concise evidence summary to Chat. **STOP immediately** if identity mismatch, existing required calendars inaccessible, room source unavailable, sign-in wall, unexpected new permission/upgrade, or any request to make a change; provide screenshot of exact UI blocker but no speculative fix.

## Required status
Return **READ-ONLY FACTS VERIFIED** for only what the native UI actually shows. Do not mark `INSTALL READY`, `TESTED AUTOMATIC SYNC`, `WIX FEED CONNECTED` or `PUBLISHED`. Chat will use this receipt to fill fixed source values, correct the install package and request informed owner consent for any new privileged credentials or Google-first working practice before final live installation.
