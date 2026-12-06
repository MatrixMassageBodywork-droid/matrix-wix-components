# MATRIX Last-Minute Availability — Private Coverage Control Schema (R10)

**Status:** DESIGN & SOURCE CODE ONLY, NOT A CREATED CMS COLLECTION. **Do not create or enable a private control unless authorized and its complete source can be reconciled.** This private control is necessary because Square's public Bookings API does not include Square Personal Events or all recurring schedule exceptions. All required date coverage must be verified in Square's native calendar before any `covered=true` assertion. A one-time screenshot is not a continuous sync.

## Collection and permissions

- Proposed new Wix CMS collection ID: `MatrixLastMinutePrivateCoverage`.
- **Permissions**: no unauthenticated/signed-in visitor reads, writes or list access; site administrators only. It may be accessed on the server by the isolated backend with `suppressAuth:true`. Verify that this does NOT change any existing collection, permissions, SEO, promotion collection, trigger or app.
- Rows have private `kind` and `enabled` fields. No `kind` is exposed on the frontend.
- Never store Square seller bearer token, client/customer names, appointment notes, health screening, purchase details, home addresses or personal secrets in this collection.
- Store ISO 8601 offset-aware timestamps for intervals; timezone `America/Chicago` is used for day allocation and all public copy. JSON interval fields are JSON-text strings containing only `[{"startAt":"RFC3339","endAt":"RFC3339"}]` records, NOT an inferred schedule or arbitrary HTML.

## Exact fields required by staged backend

Common fields:
`kind` (text), `enabled` (boolean), `covered` (boolean).

**staff_day** — one enabled row for EVERY bookable practitioner AND each Chicago date touched by the rolling next 24h, including a closed-day row with both interval arrays `[]`:
- `providerKey` (private Square team_member_id, text; do not publish)
- `localDate` (text, YYYY-MM-DD, Chicago)
- `personalBlockCoverageVerified` (boolean)
- `recurringCoverageVerified` (boolean)
- `lastReconciledAt` (RFC3339 text, diagnostics only; it does not imply continuous sync)
- `workIntervalsJson` (text containing JSON array; exact dated **effective** working intervals after one-time changes)
- `blockIntervalsJson` (text JSON array; all owner-approved personal/time-off/nonbooking/recurring occupancy for this provider/date).

**service** — one enabled row for each approved public service option; `serviceKey` and `serviceName` MUST exactly match one of existing Review-9 frontend's PUBLIC_SERVICES entries. Scope the first release only to:
- `massage`, `Massage`, family `massage`, 60 minutes
- `facial`, `Facial`, family `facials`, 60 minutes
- `head-spa`, `Head Spa`, family `head-spa`, 60 minutes
- `lashes`, `Lashes`, family `lashes`, 60 minutes

Fields:
`serviceKey` (text), `serviceName` (text), `family` (text),
`durationMinutes` (number), `beforeBufferMinutes` (number),
`afterBufferMinutes` (number),
`eligibleProviderKeysJson` (JSON text array of private verified Square team IDs).
Do not invent service eligibility, or substitute a generic 60-minute service if an actual assigned Square variation is not the confirmed duration. Exact buffers must match the relevant existing Square variation, including longer transitions.

**recovery_control** — exactly one enabled row covering both recovery types and the local dates in the horizon:
- `ownerProviderKey` (private actual owner team ID)
- `ownerMassageVariationIdsJson` (JSON text array of VERIFIED Square massage variation IDs, so owner massage handoff can be read from booked segments)
- `roomOccupancyCovered`, `ownerHandoffCovered` (boolean gates after real verification)
- `wellnessOpenIntervalsJson`, `sharedBusyJson`, `saunaBusyJson`, `redLightBusyJson` (interval JSON)
- `saunaTurnoverMinutes`, `redLightTurnoverMinutes` (nonnegative integer, verified from operating rules).
The recovery helper requires 15-minute minimum handoff, full 30-minute occupied room plus turnover, no shared-room/resource conflicts and a following massage. It does not assume a sauna turnover of zero. Recovery requests are never auto-booked; confirmed payment + safe handoff + exit/responder arrangements stay manual.

## Activation and source truth

- **No stale snapshot is a continuous source.** Square-only edits to personal blocks will NOT propagate to this collection using the supported API. The maintained source needs a safe daily/exception workflow and an explicit owner agreement, or the strict `covered` flags must stay false.
- The public page can show **request-only suggestions** if owner explicitly accepts an owner-maintained source that may omit Square-only blocks; never call those guaranteed actual openings. The latest user request seeks actual times; this compatibility issue is a release gate, not a silent change of language.
- The collection must cover all current Square bookable team IDs returned by the live roster reader. Adding another practitioner automatically raises the 3-per-practitioner ceiling only AFTER a verified provider/date record and service eligibility exist. Otherwise, the whole adapter fails closed.
- Partial pagination, missing dates, duplicated provider-day rows, disabled source, unknown transition/turnover, invalid timestamp or resource conflict → `status:"unavailable"` with no specific public times.
- The proposed `kind` rows are not automatically created by this package. There are **zero approved real staff-hour/blocks rows to seed automatically** from prior diagnostic UI observations.

## Protected dependencies

Site p8iyg, existing published Review-8 source, existing 21 CMS collections, seasonal $119 offer, bookable providers, Matrix Social OS, promo workbook writers, all current webhooks/permissions/credentials/triggers and client data are do-not-touch. New source stays off until independently verified.
