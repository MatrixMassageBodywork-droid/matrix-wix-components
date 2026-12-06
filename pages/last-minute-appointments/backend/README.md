# Last-minute appointment selector

Status: **IMPLEMENTED AND TESTED LOCALLY. NO LIVE ADAPTER, DEPLOYMENT OR SQUARE WRITES.**

The selector deliberately cannot manufacture availability from ordinary bookings.
It consumes a complete, privately verified scheduling snapshot and returns only
public service choices. A website-callable authoritative feed inside the existing
24-hour Square cutoff is still an unresolved dependency.

## Files and usage

- `select-slots.mjs`: ESM module for Node-compatible server runtimes; uses only the
  built-in `node:crypto` module and `Intl` timezone formatting.
- `select-slots.test.mjs`: synthetic fixtures and meaningful scheduling/privacy tests.

```js
import { normalizeSnapshot, selectSlots } from './select-slots.mjs';

// Private trusted adapter supplies this. No Square adapter is implemented here.
const normalized = normalizeSnapshot(privateVerifiedSnapshot);
const publicResult = selectSlots(normalized, {
  now: new Date().toISOString(),
  maxSnapshotAgeMs: 90_000,
  minAdvertisedGapMinutes: 15,
});
```

`selectSlots` also accepts the raw snapshot and normalizes it internally. It catches
invalid or incomplete input and returns an unavailable public result. If diagnostic
detail is needed privately, call `normalizeSnapshot`: its
`SnapshotValidationError.code` contains a reason code, never client or staff data.

Run the tests:

```bash
node --test last-minute-page/backend/select-slots.test.mjs
```

## Private input contract

All timestamps use explicit RFC 3339 offsets or `Z`. This Matrix-specific selector
requires `America/Chicago` exactly. Local-day boundaries must match that timezone;
a Chicago day can be 23, 24 or 25 elapsed hours.
The rolling display horizon is always exactly 24 elapsed hours.

```js
{
  schemaVersion: 1,
  generatedAt: '2026-12-06T13:59:55Z',
  timezone: 'America/Chicago',
  coverage: {
    providerSetComplete: true,
    staffWorkdayHoursComplete: true,
    allBookingsIncludingRecurringComplete: true,
    blockedIntervalsComplete: true,
    serviceDurationsAndBuffersComplete: true,
    authoritativeWithin24hAvailability: true
  },
  providerIds: ['PRIVATE_PROVIDER_ID'],
  services: [{
    id: 'PRIVATE_CATALOG_VARIATION_ID',
    serviceKey: 'therapeutic-massage-60',
    serviceName: 'Custom Therapeutic Massage',
    family: 'massage',
    publicLabelsApproved: true,
    catalogDurationMinutes: 60,
    advertisedDurationMinutes: 60,
    bufferBeforeMinutes: 0,
    bufferAfterMinutes: 15
    // Optional seasonalEndsAt: exact exclusive start-time cutoff instant.
  }],
  providerDays: [{
    providerId: 'PRIVATE_PROVIDER_ID',
    date: '2026-12-06',
    dayStartAt: '2026-12-06T00:00:00-06:00',
    dayEndAt: '2026-12-07T00:00:00-06:00',
    verifiedAt: '2026-12-06T13:59:55Z',
    coverage: { /* the same six fields, each explicitly true */ },
    workIntervals: [{
      startAt: '2026-12-06T09:00:00-06:00',
      endAt: '2026-12-06T18:00:00-06:00'
    }],
    appointments: [],
    blockedIntervals: [],
    candidates: [{
      serviceId: 'PRIVATE_CATALOG_VARIATION_ID',
      startAt: '2026-12-06T09:00:00-06:00',
      endAt: '2026-12-06T10:00:00-06:00',
      occupiedStartAt: '2026-12-06T09:00:00-06:00',
      occupiedEndAt: '2026-12-06T10:15:00-06:00',
      authoritativelyAvailable: true,
      verifiedAt: '2026-12-06T13:59:55Z'
      // Optional requestDeadlineAt; defaults to startAt, never after startAt.
    }]
  }
  // Supply each declared provider's complete record for EVERY local date touched
  // by the rolling horizon, including closed days with explicit empty arrays.
  ]
}
```

`family` is one of `massage`, `facials`, `head-spa`, `lashes`. Public keys must be
lowercase words joined by hyphens. Every public service key is unique. The approved
public service name and key are configuration values, never copied from staff
display names. `publicLabelsApproved` means those labels have already been checked
to contain only service identity. The selector cannot verify that editorial review.

### Evidence requirements

Coverage flags are **assertions by a trusted, independently verified adapter**;
they are not evidence created by this module. Do not set a flag true merely to
obtain output. A booking-list response, an owner-declared work window, or ordinary
online availability that does not cover the requested near-term period cannot
satisfy all six flags.

The full provider-day record includes appointments that have already passed. A
provider who had an appointment earlier today is a booked-day provider under the
requested rule. Each appointment interval includes every occupied part, including
its actual buffers. Recurring appointments, pending bookings that occupy time,
personal blocks, connected-calendar busy periods, time off, schedule exceptions,
and any other relevant resource constraint must be reflected by the authoritative
adapter. An API that cannot prove them leaves coverage false and the feed unavailable.

Candidates are exact verified service/provider opportunities. Each has its own
fresh verification time. Their service interval and before/after occupancy must
exactly match the reconciled service configuration. Missing buffers do not default
to zero or 15 minutes. A 30-minute catalog service labeled as a 60-minute treatment
fails validation. This version intentionally requires catalog duration to equal
advertised duration; complex processing-time or provider-duration overrides need
an explicitly reconciled contract change, not an implicit coercion.

Day interval records must be bounded by their full local day. An occupied booking
spanning midnight must be represented conservatively in every affected day by the
adapter. Candidate occupancy crossing a day boundary is unsupported and fails
closed; this avoids claiming cross-day coverage that is not represented.

## Selection behavior

1. Require complete global and per-day evidence and a record for every declared
   provider on every local date within the horizon. Any uncertainty returns no slots.
2. Require the snapshot, each relevant day and every candidate proof to be newer
   than `maxSnapshotAgeMs` (default 90 seconds, maximum 120 seconds) and not in the future. This freshness
   threshold is a documented implementation setting, not a booking lead-time policy.
3. Keep starts strictly after `now` and at or before `now + 24 hours`. There is no
   invented 15-minute advance-notice rule. The default request deadline is the start.
4. Require the full occupied interval to fit within one confirmed work interval and
   avoid every occupied appointment and blocked interval.
5. On a day containing appointments, the candidate's occupied interval must touch
   the beginning or end of an actual occupied appointment block exactly. Overlapping
   and back-to-back appointments merge into occupied blocks. There is no arbitrary
   nearby-time fallback and no jump over a personal block.
6. On a day without appointments, starts occur at confirmed work-interval start
   plus whole elapsed hours. The earliest available candidate never resets the
   anchor. Separate work intervals have separate anchors; touching ones are merged.
7. Exclude appointment starts at or after an optional seasonal cutoff.
8. Pool providers by service key and exact start. Keep one choice. If duplicate
   candidates carry different request deadlines, use the earliest conservatively.
9. Sort chronologically and keep at least 15 minutes between advertised starts for
   the same exact service, after pooling providers. Raising the spacing is allowed;
   lowering it below 15 minutes closes the feed. This never changes treatment length
   or Square cleanup time.
10. Return at most 1,000 public slots. An over-limit result closes the feed rather
    than silently truncating available choices. The frontend additionally limits
    a response body to 512 KB; its exact neutral 27-service public label map keeps
    this selector's bounded public envelope comfortably below that byte limit.

A new appointment suppresses overlapping alternatives even if a candidate's earlier
availability flag remains true. The caller must still refresh from the authoritative
source: this function does not subscribe to changes, fetch data, reserve a time,
send a message, or book anything.

## Public output contract

```js
{
  status: 'ok', // or 'unavailable'
  generatedAt: '2026-12-06T13:59:55.000Z',
  expiresAt: '2026-12-06T14:01:25.000Z',
  timezone: 'America/Chicago',
  slots: [{
    id: 'lm_<32 lowercase hex characters>',
    serviceKey: 'therapeutic-massage-60',
    serviceName: 'Custom Therapeutic Massage',
    family: 'massage',
    durationMinutes: 60,
    startAt: '2026-12-06T15:00:00.000Z',
    requestDeadlineAt: '2026-12-06T15:00:00.000Z'
  }]
}
```

`ok` with an empty array means the supplied complete, current evidence produced no
eligible advertised choice. `unavailable` always has an empty array and no internal
reason codes. It is a fresh status envelope generated at the execution time and
expires 90 seconds later, allowing the frontend to validate and display its
unavailable state. It carries no failed or stale source data and must never be
treated as a successful availability result.

Slot IDs hash only public service key, start and duration. They remain stable when
an eligible provider changes and reveal no provider identifier. They are content
references, **not** signed authorization, reservations, holds or proof that a slot
remains free. No raw Square payload, client identifiers, staff names, internal
variation IDs or personal notes are returned.

## What is not established by local tests

Tests prove the deterministic selector and failure behavior with synthetic data.
They do not prove that Square or the current private Matrix integration exposes a
complete near-term snapshot, that an endpoint is deployed, or that the public
website refreshes. Do not label this module a live availability integration until
the missing source capability has passed live, read-only calendar comparison.
