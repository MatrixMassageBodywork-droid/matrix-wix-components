import test from 'node:test';
import assert from 'node:assert/strict';
import { COVERAGE_FIELDS, normalizeSnapshot, selectSlots, SnapshotValidationError } from './select-slots.mjs';

const NOW = '2026-12-06T08:00:00-06:00';
const verifiedAt = '2026-12-06T07:59:55-06:00';
const coverage = () => Object.fromEntries(COVERAGE_FIELDS.map(key => [key, true]));
const iso = (time, date = '2026-12-06', offset = '-06:00') => `${date}T${time}:00${offset}`;
const canonical = value => new Date(value).toISOString();
const interval = (a, b, date) => ({ startAt: iso(a, date), endAt: iso(b, date) });
const service = overrides => ({ id: 'PRIVATE-CATALOG-ID', serviceKey: 'therapeutic-massage-60',
  serviceName: 'Custom Therapeutic Massage', family: 'massage', publicLabelsApproved: true,
  catalogDurationMinutes: 60, advertisedDurationMinutes: 60,
  bufferBeforeMinutes: 0, bufferAfterMinutes: 15, ...overrides });

function candidate(time, svc = service(), overrides = {}) {
  const startAt = time.includes('T') ? time : iso(time);
  const start = Date.parse(startAt), end = start + svc.catalogDurationMinutes * 60_000;
  return { serviceId: svc.id, startAt, endAt: new Date(end).toISOString(),
    occupiedStartAt: new Date(start - svc.bufferBeforeMinutes * 60_000).toISOString(),
    occupiedEndAt: new Date(end + svc.bufferAfterMinutes * 60_000).toISOString(),
    authoritativelyAvailable: true, verifiedAt, ...overrides };
}

function day(overrides = {}) {
  return { providerId: 'PRIVATE-PROVIDER-APRIL', date: '2026-12-06',
    dayStartAt: iso('00:00'), dayEndAt: iso('00:00', '2026-12-07'),
    verifiedAt, coverage: coverage(), workIntervals: [interval('09:00', '18:00')],
    appointments: [], blockedIntervals: [], candidates: [], ...overrides };
}

function fixture(overrides = {}) {
  return { schemaVersion: 1, generatedAt: verifiedAt, timezone: 'America/Chicago',
    coverage: coverage(), providerIds: ['PRIVATE-PROVIDER-APRIL'], services: [service()],
    providerDays: [day(), day({ date: '2026-12-07', dayStartAt: iso('00:00', '2026-12-07'),
      dayEndAt: iso('00:00', '2026-12-08'), workIntervals: [] })], ...overrides };
}

const run = (snapshot, options = {}) => selectSlots(snapshot, { now: NOW, ...options });
const starts = result => result.slots.map(slot => slot.startAt);

test('empty verified day: hourly choices stay anchored to actual 09:15 work start', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].workIntervals = [interval('09:15', '18:00')];
  snapshot.providerDays[0].candidates = ['09:15', '09:30', '10:00', '10:15', '11:15', '17:15'].map(t => candidate(t));
  const result = run(snapshot);
  assert.equal(result.status, 'ok');
  assert.deepEqual(starts(result), ['09:15', '10:15', '11:15'].map(t => canonical(iso(t))));
});

test('a non-hourly first free candidate does not reset the empty-day hourly anchor', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].blockedIntervals = [interval('09:00', '09:30')];
  snapshot.providerDays[0].candidates = ['09:30', '10:00', '10:30', '11:00'].map(t => candidate(t));
  assert.deepEqual(starts(run(snapshot)), ['10:00', '11:00'].map(t => canonical(iso(t))));
});

test('each separate confirmed work interval anchors its own hourly choices', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].workIntervals = [interval('09:00', '12:00'), interval('13:15', '18:00')];
  snapshot.providerDays[0].candidates = ['09:00', '10:00', '11:00', '12:00', '13:00', '13:15', '14:15'].map(t => candidate(t));
  assert.deepEqual(starts(run(snapshot)), ['09:00', '10:00', '13:15', '14:15'].map(t => canonical(iso(t))));
});

test('booked day offers only exact before/after adjacency, including full cleanup', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].appointments = [interval('11:00', '12:20')];
  snapshot.providerDays[0].candidates = ['09:00', '09:45', '10:00', '12:00', '12:20', '12:30', '14:00'].map(t => candidate(t));
  assert.deepEqual(starts(run(snapshot)), ['09:45', '12:20'].map(t => canonical(iso(t))));
});

test('does not jump over a personal block to choose a nearby but detached start', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].appointments = [interval('09:00', '10:15')];
  snapshot.providerDays[0].blockedIntervals = [interval('10:15', '10:45')];
  snapshot.providerDays[0].candidates = ['10:15', '10:45', '11:00'].map(t => candidate(t));
  assert.deepEqual(starts(run(snapshot)), []);
  assert.equal(run(snapshot).status, 'ok');
});

test('20-minute existing buffer and 30-minute proposed buffer are both respected', () => {
  const svc = service({ bufferAfterMinutes: 30 });
  const snapshot = fixture({ services: [svc] });
  snapshot.providerDays[0].appointments = [interval('11:00', '12:20')];
  snapshot.providerDays[0].candidates = ['09:30', '10:00', '12:00', '12:20', '12:30'].map(t => candidate(t, svc));
  assert.deepEqual(starts(run(snapshot)), ['09:30', '12:20'].map(t => canonical(iso(t))));
});

test('prep time before service start must fit and touch booking after cleanup', () => {
  const svc = service({ bufferBeforeMinutes: 10, bufferAfterMinutes: 20 });
  const snapshot = fixture({ services: [svc] });
  snapshot.providerDays[0].appointments = [interval('09:00', '10:30')];
  snapshot.providerDays[0].candidates = ['10:30', '10:40', '10:45'].map(t => candidate(t, svc));
  assert.deepEqual(starts(run(snapshot)), [canonical(iso('10:40'))]);
});

test('all evidence flags fail closed, both globally and for an individual day', () => {
  for (const field of COVERAGE_FIELDS) {
    for (const level of ['global', 'day']) {
      const snapshot = fixture();
      snapshot.providerDays[0].candidates = [candidate('09:00')];
      (level === 'global' ? snapshot.coverage : snapshot.providerDays[0].coverage)[field] = false;
      assert.deepEqual(run(snapshot).slots, [], `${field}/${level}`);
      assert.equal(run(snapshot).status, 'unavailable', `${field}/${level}`);
    }
  }
});

test('recurring booking coverage cannot be inferred from an empty ordinary booking list', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].appointments = [];
  snapshot.providerDays[0].candidates = [candidate('09:00')];
  delete snapshot.providerDays[0].coverage.allBookingsIncludingRecurringComplete;
  const result = run(snapshot);
  assert.equal(result.status, 'unavailable');
  assert.deepEqual(result.slots, []);
});

test('a known recurring occupied interval behaves as an appointment anchor', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].appointments = [{ ...interval('11:00', '12:15'), recurring: true }];
  snapshot.providerDays[0].candidates = ['09:00', '09:45', '12:15', '13:00'].map(t => candidate(t));
  assert.deepEqual(starts(run(snapshot)), ['09:45', '12:15'].map(t => canonical(iso(t))));
});

test('30-minute catalog duration cannot be advertised as a 60-minute treatment', () => {
  const svc = service({ catalogDurationMinutes: 30, advertisedDurationMinutes: 60 });
  const snapshot = fixture({ services: [svc] });
  snapshot.providerDays[0].candidates = [candidate('09:00', svc)];
  assert.equal(run(snapshot).status, 'unavailable');
  assert.throws(() => normalizeSnapshot(snapshot), error => error instanceof SnapshotValidationError && error.code === 'SERVICE_DURATION_MISMATCH');
});

test('missing buffer or inconsistent candidate occupancy fails closed, never defaults to 15', () => {
  const missing = fixture();
  delete missing.services[0].bufferAfterMinutes;
  assert.equal(run(missing).status, 'unavailable');
  const mismatch = fixture();
  mismatch.providerDays[0].candidates = [candidate('09:00', service(), { occupiedEndAt: iso('10:00') })];
  assert.equal(run(mismatch).status, 'unavailable');
});

test('new booking invalidates all overlapping previously returned alternatives', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].candidates = ['09:00', '10:00', '11:00', '11:15', '12:00'].map(t => candidate(t));
  assert.deepEqual(starts(run(snapshot)), ['09:00', '10:00', '11:00', '12:00'].map(t => canonical(iso(t))));
  // A previously cached available flag never overrides newly occupied time.
  snapshot.providerDays[0].appointments = [interval('10:00', '11:15')];
  assert.deepEqual(starts(run(snapshot)), [canonical(iso('11:15'))]);
});

test('overlapping appointments merge into occupied blocks before adjacency checks', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].appointments = [interval('10:00', '11:15'), interval('11:00', '12:30')];
  snapshot.providerDays[0].candidates = ['11:15', '12:30', '13:00'].map(t => candidate(t));
  assert.deepEqual(starts(run(snapshot)), [canonical(iso('12:30'))]);
});

test('fifteen-minute minimum display spacing survives pooling different providers', () => {
  const snapshot = fixture();
  const nextDay = structuredClone(snapshot.providerDays[1]);
  snapshot.providerIds = ['p1', 'p2', 'p3', 'p4'];
  snapshot.providerDays = [];
  for (const [providerId, time] of [['p1', '10:00'], ['p2', '10:10'], ['p3', '10:15'], ['p4', '10:20']]) {
    snapshot.providerDays.push(day({ providerId, appointments: [interval('09:00', time)], candidates: [candidate(time)] }));
    snapshot.providerDays.push({ ...structuredClone(nextDay), providerId });
  }
  assert.deepEqual(starts(run(snapshot)), ['10:00', '10:15'].map(t => canonical(iso(t))));
  assert.equal(run(snapshot, { minAdvertisedGapMinutes: 10 }).status, 'unavailable');
});

test('same start across two providers is one public choice with no staff identity', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].candidates = [candidate('09:00')];
  const original = run(snapshot);
  snapshot.providerIds.push('PRIVATE-PROVIDER-DANELLE');
  snapshot.providerDays.push(...snapshot.providerDays.map(d => ({ ...structuredClone(d), providerId: 'PRIVATE-PROVIDER-DANELLE' })));
  const result = run(snapshot);
  assert.equal(result.slots.length, 1);
  assert.equal(result.slots[0].id, original.slots[0].id);
  assert.match(result.slots[0].id, /^lm_[a-f0-9]{32}$/);
});

test('public projection excludes IDs, client details, provider names and diagnostic fields', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].providerName = 'April Secret';
  snapshot.providerDays[0].customerNote = 'PRIVATE MEDICAL NOTE';
  snapshot.providerDays[0].candidates = [candidate('09:00', service(), { customerId: 'CLIENT-123', staffName: 'April Secret' })];
  snapshot.services[0].privateNote = 'PRIVATE CATALOG NOTE';
  const result = run(snapshot);
  assert.deepEqual(Object.keys(result).sort(), ['expiresAt', 'generatedAt', 'slots', 'status', 'timezone']);
  assert.deepEqual(Object.keys(result.slots[0]).sort(), ['durationMinutes', 'family', 'id', 'requestDeadlineAt', 'serviceKey', 'serviceName', 'startAt']);
  assert.doesNotMatch(JSON.stringify(result), /PRIVATE|CLIENT|April|provider|customer|reasonCodes/i);
  snapshot.coverage.blockedIntervalsComplete = false;
  assert.doesNotMatch(JSON.stringify(run(snapshot)), /PRIVATE|CLIENT|April|provider|customer|reasonCodes/i);
});

test('unapproved public labels cannot leak a staff-named service title', () => {
  const snapshot = fixture();
  snapshot.services[0].serviceName = 'Massage with DaNelle';
  snapshot.services[0].publicLabelsApproved = false;
  snapshot.providerDays[0].candidates = [candidate('09:00')];
  assert.equal(run(snapshot).status, 'unavailable');
  assert.doesNotMatch(JSON.stringify(run(snapshot)), /DaNelle/);
});

test('rolling window is (now, now+24h], with no invented lead threshold', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].workIntervals = [interval('08:00', '18:00')];
  snapshot.providerDays[0].appointments = [interval('07:00', '08:05')];
  snapshot.providerDays[0].candidates = [candidate('08:00'), candidate('08:05')];
  const tomorrow = snapshot.providerDays[1];
  tomorrow.workIntervals = [interval('08:00', '18:00', '2026-12-07')];
  tomorrow.candidates = [candidate(iso('08:00', '2026-12-07')), candidate(iso('09:00', '2026-12-07'))];
  assert.deepEqual(starts(run(snapshot)), [canonical(iso('08:05')), canonical(iso('08:00', '2026-12-07'))]);
  assert.equal(run(snapshot).slots[0].requestDeadlineAt, canonical(iso('08:05')));
});

test('explicit request deadline expires without claiming a booking or changing Square', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].candidates = [candidate('09:00', service(), { requestDeadlineAt: NOW }), candidate('10:00')];
  assert.deepEqual(starts(run(snapshot)), [canonical(iso('10:00'))]);
});

test('seasonal cutoff excludes appointment starts at or after the cutoff', () => {
  const svc = service({ seasonalEndsAt: iso('10:00') });
  const snapshot = fixture({ services: [svc] });
  snapshot.providerDays[0].candidates = ['09:00', '10:00', '11:00'].map(t => candidate(t, svc));
  assert.deepEqual(starts(run(snapshot)), [canonical(iso('09:00'))]);
});

test('missing complete day for any declared provider closes the whole feed', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].candidates = [candidate('09:00')];
  snapshot.providerDays.pop();
  assert.equal(run(snapshot).status, 'unavailable');
});

test('stale data fails closed; expiry uses the oldest day or candidate proof', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].candidates = [candidate('09:00', service(), { verifiedAt: iso('07:59') })];
  assert.equal(run(snapshot).expiresAt, '2026-12-06T14:00:30.000Z');
  const stale = structuredClone(snapshot);
  stale.providerDays[0].candidates[0].verifiedAt = '2026-12-06T07:58:30-06:00';
  assert.equal(run(stale).status, 'unavailable');
  assert.equal(run(fixture(), { now: '2026-12-06T07:59:50-06:00' }).status, 'unavailable');
});

test('normalization is idempotent and never mutates input', () => {
  const snapshot = fixture();
  snapshot.providerDays[0].candidates = [candidate('09:00')];
  const original = structuredClone(snapshot);
  const normalized = normalizeSnapshot(snapshot);
  assert.deepEqual(snapshot, original);
  assert.deepEqual(normalizeSnapshot(normalized), normalized);
  assert.deepEqual(run(normalized), run(snapshot));
});

test('local day uses Chicago boundaries, not UTC calendar dates', () => {
  const now = '2026-12-06T23:30:00-06:00';
  const proof = '2026-12-06T23:29:55-06:00';
  const snapshot = fixture({ generatedAt: proof });
  for (const d of snapshot.providerDays) d.verifiedAt = proof;
  snapshot.providerDays[1].workIntervals = [interval('09:00', '18:00', '2026-12-07')];
  snapshot.providerDays[1].candidates = [candidate(iso('09:00', '2026-12-07'), service(), { verifiedAt: proof })];
  assert.deepEqual(starts(run(snapshot, { now })), [canonical(iso('09:00', '2026-12-07'))]);
});

function dstFixture({ now, proof, date, startOffset, endOffset, nextDayDate, nextEndOffset = endOffset }) {
  const snapshot = fixture({ generatedAt: proof, providerIds: ['dst'] });
  snapshot.providerDays = [day({ providerId: 'dst', date,
    dayStartAt: iso('00:00', date, startOffset), dayEndAt: iso('00:00', nextDayDate, endOffset),
    verifiedAt: proof, workIntervals: [], candidates: [] }),
  day({ providerId: 'dst', date: nextDayDate,
    dayStartAt: iso('00:00', nextDayDate, endOffset),
    dayEndAt: new Date(Date.parse(iso('00:00', nextDayDate, nextEndOffset)) + 86_400_000).toISOString(),
    verifiedAt: proof, workIntervals: [], candidates: [] })];
  return { snapshot, options: { now } };
}

test('spring DST: complete 23-hour day is accepted and window is elapsed 24 hours', () => {
  const { snapshot, options } = dstFixture({ now: '2026-03-08T00:30:00-06:00',
    proof: '2026-03-08T00:29:55-06:00', date: '2026-03-08', startOffset: '-06:00', endOffset: '-05:00', nextDayDate: '2026-03-09' });
  const d = snapshot.providerDays[1];
  d.workIntervals = [{ startAt: iso('00:30', '2026-03-09', '-05:00'), endAt: iso('04:00', '2026-03-09', '-05:00') }];
  d.candidates = ['00:30', '01:30', '02:30'].map(t => candidate(iso(t, '2026-03-09', '-05:00'), service(), { verifiedAt: snapshot.generatedAt }));
  const result = run(snapshot, options);
  assert.equal(result.status, 'ok');
  assert.deepEqual(starts(result), ['00:30', '01:30'].map(t => canonical(iso(t, '2026-03-09', '-05:00'))));
});

test('fall DST: repeated 01:30 times are distinct real instants on a 25-hour day', () => {
  const { snapshot, options } = dstFixture({ now: '2026-11-01T00:00:00-05:00',
    proof: '2026-10-31T23:59:55-05:00', date: '2026-11-01', startOffset: '-05:00', endOffset: '-06:00', nextDayDate: '2026-11-02' });
  const d = snapshot.providerDays[0];
  d.workIntervals = [{ startAt: iso('00:30', '2026-11-01', '-05:00'), endAt: iso('05:00', '2026-11-01', '-06:00') }];
  d.candidates = [candidate(iso('01:30', '2026-11-01', '-05:00'), service(), { verifiedAt: snapshot.generatedAt }),
    candidate(iso('01:30', '2026-11-01', '-06:00'), service(), { verifiedAt: snapshot.generatedAt })];
  const result = run(snapshot, options);
  assert.equal(result.status, 'ok');
  assert.deepEqual(starts(result), ['2026-11-01T06:30:00.000Z', '2026-11-01T07:30:00.000Z']);
  assert.notEqual(result.slots[0].id, result.slots[1].id);
});

test('wrong fixed offset at a DST day boundary is rejected', () => {
  const { snapshot, options } = dstFixture({ now: '2026-03-08T00:30:00-06:00',
    proof: '2026-03-08T00:29:55-06:00', date: '2026-03-08', startOffset: '-06:00', endOffset: '-05:00', nextDayDate: '2026-03-09' });
  snapshot.providerDays[0].dayEndAt = '2026-03-09T00:00:00-06:00';
  assert.equal(run(snapshot, options).status, 'unavailable');
});

test('invalid date, missing availability proof, unknown service and expired source all close safely', () => {
  for (const mutate of [
    s => { s.generatedAt = '2026-02-30T10:00:00Z'; },
    s => { s.providerDays[0].candidates[0].authoritativelyAvailable = false; },
    s => { s.providerDays[0].candidates[0].serviceId = 'missing'; },
    s => { s.generatedAt = iso('07:00'); },
  ]) {
    const snapshot = fixture();
    snapshot.providerDays[0].candidates = [candidate('09:00')];
    mutate(snapshot);
    assert.equal(run(snapshot).status, 'unavailable');
    assert.deepEqual(run(snapshot).slots, []);
  }
});

test('malformed execution time also returns an unavailable result without throwing', () => {
  for (const now of ['not-a-time', Infinity, 9e15, new Date('invalid')]) {
    assert.doesNotThrow(() => run(fixture(), { now }));
    assert.equal(run(fixture(), { now }).status, 'unavailable');
  }
});

test('frontend freshness contract permits at most 120 seconds', () => {
  assert.equal(run(fixture(), { maxSnapshotAgeMs: 120_000 }).status, 'ok');
  assert.equal(run(fixture(), { maxSnapshotAgeMs: 120_001 }).status, 'unavailable');
});

test('Matrix-specific backend rejects a different otherwise valid IANA timezone', () => {
  const snapshot = fixture({ timezone: 'America/New_York' });
  assert.equal(run(snapshot).status, 'unavailable');
  assert.throws(() => normalizeSnapshot(snapshot), error => error.code === 'UNSUPPORTED_MATRIX_TIMEZONE');
});

test('unavailable envelope is fresh for 90 seconds and contains no failed source data', () => {
  const snapshot = fixture({ generatedAt: '2020-01-01T00:00:00Z' });
  snapshot.providerDays[0].candidates = [candidate('09:00')];
  const result = run(snapshot);
  assert.deepEqual(result, { status: 'unavailable', generatedAt: canonical(NOW),
    expiresAt: '2026-12-06T14:01:30.000Z', timezone: 'America/Chicago', slots: [] });
  assert.doesNotMatch(JSON.stringify(result), /2020|PRIVATE|customer|provider/i);
});

test('public slot count 1000 is accepted; 1001 fails closed without silent truncation', () => {
  const snapshot = fixture();
  snapshot.services = Array.from({ length: 1_001 }, (_, i) => service({ id: `PRIVATE-${i}`, serviceKey: `massage-${i}` }));
  snapshot.providerDays[0].candidates = snapshot.services.map(svc => candidate('09:00', svc));
  assert.equal(run(snapshot).status, 'unavailable');
  assert.equal(run(snapshot).slots.length, 0);
  snapshot.services.pop();
  snapshot.providerDays[0].candidates.pop();
  const result = run(snapshot);
  assert.equal(result.status, 'ok');
  assert.equal(result.slots.length, 1_000);
});
