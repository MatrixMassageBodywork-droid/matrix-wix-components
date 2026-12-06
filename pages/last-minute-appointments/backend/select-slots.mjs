import { createHash } from 'node:crypto';

/**
 * Pure candidate selector. This module does not fetch Square data or infer a
 * schedule from bookings. Only a separately verified, complete snapshot may be
 * passed to it. Coverage booleans are assertions made by that trusted adapter;
 * setting them does not make an incomplete Square response complete.
 */
export const COVERAGE_FIELDS = Object.freeze([
  'providerSetComplete',
  'staffWorkdayHoursComplete',
  'allBookingsIncludingRecurringComplete',
  'blockedIntervalsComplete',
  'serviceDurationsAndBuffersComplete',
  'authoritativeWithin24hAvailability',
]);

export const FAMILIES = Object.freeze(['massage', 'facials', 'head-spa', 'lashes']);
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const DEFAULT_MAX_AGE_MS = 90_000;
const MAX_AGE_MS = 120_000;
const MAX_PUBLIC_SLOTS = 1_000;

export class SnapshotValidationError extends Error {
  constructor(code) {
    super(code);
    this.name = 'SnapshotValidationError';
    this.code = code;
  }
}

function requireCondition(condition, code) {
  if (!condition) throw new SnapshotValidationError(code);
}

function instant(value, code = 'INVALID_TIMESTAMP') {
  requireCondition(typeof value === 'string', code);
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?(Z|[+-]\d{2}:\d{2})$/.exec(value);
  requireCondition(Boolean(match), code);
  const [, year, month, day, hour, minute, second, , offset] = match;
  const y = Number(year), m = Number(month), d = Number(day);
  const h = Number(hour), min = Number(minute), sec = Number(second);
  const wall = new Date(Date.UTC(y, m - 1, d, h, min, sec));
  requireCondition(y >= 1970 && wall.getUTCFullYear() === y &&
    wall.getUTCMonth() === m - 1 && wall.getUTCDate() === d &&
    h < 24 && min < 60 && sec < 60, code);
  if (offset !== 'Z') {
    requireCondition(Number(offset.slice(1, 3)) < 24 && Number(offset.slice(4, 6)) < 60, code);
  }
  const ms = Date.parse(value);
  requireCondition(Number.isFinite(ms), code);
  return ms;
}

function positiveInteger(value, code) {
  requireCondition(Number.isSafeInteger(value) && value > 0, code);
  return value;
}

function nonnegativeInteger(value, code) {
  requireCondition(Number.isSafeInteger(value) && value >= 0, code);
  return value;
}

function nonemptyString(value, code) {
  requireCondition(typeof value === 'string' && value.trim() === value && value.length > 0, code);
  return value;
}

function localParts(ms, timezone) {
  const values = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(ms)).map(part => [part.type, part.value]));
  return { date: `${values.year}-${values.month}-${values.day}`,
    time: `${values.hour}:${values.minute}:${values.second}` };
}

function nextDate(date) {
  const ms = Date.parse(`${date}T00:00:00Z`);
  requireCondition(Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === date, 'INVALID_LOCAL_DATE');
  return new Date(ms + DAY).toISOString().slice(0, 10);
}

function coverage(value) {
  for (const field of COVERAGE_FIELDS) {
    requireCondition(value?.[field] === true, `MISSING_COVERAGE_${field}`);
  }
  return Object.fromEntries(COVERAGE_FIELDS.map(field => [field, true]));
}

function intervals(raw, start, end, code) {
  requireCondition(Array.isArray(raw), code);
  const sorted = raw.map(interval => {
    const a = instant(interval?.startAt, code);
    const b = instant(interval?.endAt, code);
    requireCondition(a < b && a >= start && b <= end, code);
    return { startAt: new Date(a).toISOString(), endAt: new Date(b).toISOString() };
  }).sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt));
  const merged = [];
  for (const current of sorted) {
    const previous = merged.at(-1);
    if (previous && Date.parse(current.startAt) <= Date.parse(previous.endAt)) {
      if (Date.parse(current.endAt) > Date.parse(previous.endAt)) previous.endAt = current.endAt;
    } else merged.push({ ...current });
  }
  return merged;
}

/**
 * Validate and project a private snapshot to the documented internal contract.
 * Throws a reason code only; errors never include provider or customer data.
 * The returned snapshot can be passed to selectSlots (normalization is idempotent).
 */
export function normalizeSnapshot(raw) {
  requireCondition(raw?.schemaVersion === 1, 'UNSUPPORTED_SCHEMA');
  const generated = instant(raw.generatedAt);
  const timezone = nonemptyString(raw.timezone, 'INVALID_TIMEZONE');
  requireCondition(timezone === 'America/Chicago', 'UNSUPPORTED_MATRIX_TIMEZONE');
  try { localParts(generated, timezone); }
  catch { throw new SnapshotValidationError('INVALID_TIMEZONE'); }
  const confirmedCoverage = coverage(raw.coverage);
  requireCondition(Array.isArray(raw.providerIds), 'MISSING_PROVIDER_SET');
  const providerIds = raw.providerIds.map(id => nonemptyString(id, 'INVALID_PROVIDER_ID'));
  requireCondition(new Set(providerIds).size === providerIds.length, 'DUPLICATE_PROVIDER');
  requireCondition(Array.isArray(raw.services), 'MISSING_SERVICES');
  const services = raw.services.map(service => {
    const id = nonemptyString(service?.id, 'INVALID_SERVICE_ID');
    const serviceKey = nonemptyString(service?.serviceKey, 'INVALID_PUBLIC_SERVICE_KEY');
    requireCondition(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(serviceKey), 'INVALID_PUBLIC_SERVICE_KEY');
    const serviceName = nonemptyString(service?.serviceName, 'INVALID_PUBLIC_SERVICE_NAME');
    requireCondition(serviceName.length <= 120 && !/[<>\x00-\x1f\x7f]/.test(serviceName), 'INVALID_PUBLIC_SERVICE_NAME');
    requireCondition(service.publicLabelsApproved === true, 'UNAPPROVED_PUBLIC_LABELS');
    requireCondition(FAMILIES.includes(service.family), 'INVALID_SERVICE_FAMILY');
    const catalogDurationMinutes = positiveInteger(service.catalogDurationMinutes, 'INVALID_CATALOG_DURATION');
    const advertisedDurationMinutes = positiveInteger(service.advertisedDurationMinutes, 'INVALID_ADVERTISED_DURATION');
    requireCondition(catalogDurationMinutes === advertisedDurationMinutes, 'SERVICE_DURATION_MISMATCH');
    const bufferBeforeMinutes = nonnegativeInteger(service.bufferBeforeMinutes, 'MISSING_OR_INVALID_BEFORE_BUFFER');
    const bufferAfterMinutes = nonnegativeInteger(service.bufferAfterMinutes, 'MISSING_OR_INVALID_AFTER_BUFFER');
    const seasonalEndsAt = service.seasonalEndsAt === undefined ? undefined :
      new Date(instant(service.seasonalEndsAt, 'INVALID_SEASONAL_CUTOFF')).toISOString();
    return { id, serviceKey, serviceName, family: service.family, publicLabelsApproved: true,
      catalogDurationMinutes, advertisedDurationMinutes, bufferBeforeMinutes, bufferAfterMinutes,
      ...(seasonalEndsAt ? { seasonalEndsAt } : {}) };
  });
  requireCondition(new Set(services.map(service => service.id)).size === services.length, 'DUPLICATE_SERVICE_ID');
  requireCondition(new Set(services.map(service => service.serviceKey)).size === services.length, 'DUPLICATE_PUBLIC_SERVICE_KEY');
  const serviceById = new Map(services.map(service => [service.id, service]));
  requireCondition(Array.isArray(raw.providerDays), 'MISSING_PROVIDER_DAYS');
  const dayKeys = new Set();
  const providerDays = raw.providerDays.map(day => {
    requireCondition(providerIds.includes(day?.providerId), 'UNDECLARED_PROVIDER');
    requireCondition(/^\d{4}-\d{2}-\d{2}$/.test(day.date), 'INVALID_LOCAL_DATE');
    const followingDate = nextDate(day.date);
    const key = `${day.providerId}\0${day.date}`;
    requireCondition(!dayKeys.has(key), 'DUPLICATE_PROVIDER_DAY');
    dayKeys.add(key);
    const start = instant(day.dayStartAt, 'INVALID_DAY_BOUNDARY');
    const end = instant(day.dayEndAt, 'INVALID_DAY_BOUNDARY');
    const localStart = localParts(start, timezone), localEnd = localParts(end, timezone);
    requireCondition(start < end && start % 1000 === 0 && end % 1000 === 0 &&
      localStart.date === day.date && localEnd.date === followingDate &&
      localStart.time === '00:00:00' && localEnd.time === '00:00:00', 'INVALID_DAY_BOUNDARY');
    const verified = instant(day.verifiedAt, 'MISSING_DAY_VERIFICATION_TIME');
    requireCondition(verified <= generated, 'FUTURE_DAY_VERIFICATION');
    const confirmedDayCoverage = coverage(day.coverage);
    const workIntervals = intervals(day.workIntervals, start, end, 'INVALID_WORK_INTERVALS');
    const appointments = intervals(day.appointments, start, end, 'INVALID_OCCUPIED_APPOINTMENTS');
    const blockedIntervals = intervals(day.blockedIntervals, start, end, 'INVALID_BLOCKED_INTERVALS');
    requireCondition(Array.isArray(day.candidates), 'MISSING_AUTHORITATIVE_CANDIDATES');
    const candidates = day.candidates.map(candidate => {
      const service = serviceById.get(candidate?.serviceId);
      requireCondition(Boolean(service), 'UNKNOWN_CANDIDATE_SERVICE');
      requireCondition(candidate.authoritativelyAvailable === true, 'UNVERIFIED_CANDIDATE');
      const a = instant(candidate.startAt, 'INVALID_CANDIDATE_TIME');
      const b = instant(candidate.endAt, 'INVALID_CANDIDATE_TIME');
      const oa = instant(candidate.occupiedStartAt, 'MISSING_OCCUPANCY_BOUNDARY');
      const ob = instant(candidate.occupiedEndAt, 'MISSING_OCCUPANCY_BOUNDARY');
      requireCondition(a >= start && a < end && localParts(a, timezone).date === day.date,
        'CANDIDATE_OUTSIDE_LOCAL_DAY');
      requireCondition(b - a === service.catalogDurationMinutes * MINUTE, 'CANDIDATE_DURATION_MISMATCH');
      requireCondition(oa === a - service.bufferBeforeMinutes * MINUTE &&
        ob === b + service.bufferAfterMinutes * MINUTE, 'CANDIDATE_BUFFER_MISMATCH');
      requireCondition(oa >= start && ob <= end, 'CANDIDATE_OCCUPANCY_OUTSIDE_DAY');
      const candidateVerified = instant(candidate.verifiedAt, 'MISSING_CANDIDATE_VERIFICATION_TIME');
      requireCondition(candidateVerified <= generated && candidateVerified <= verified, 'FUTURE_CANDIDATE_VERIFICATION');
      const requestDeadline = candidate.requestDeadlineAt === undefined ? a :
        instant(candidate.requestDeadlineAt, 'INVALID_REQUEST_DEADLINE');
      requireCondition(requestDeadline <= a, 'REQUEST_DEADLINE_AFTER_START');
      return { serviceId: service.id, authoritativelyAvailable: true,
        startAt: new Date(a).toISOString(), endAt: new Date(b).toISOString(),
        occupiedStartAt: new Date(oa).toISOString(), occupiedEndAt: new Date(ob).toISOString(),
        verifiedAt: new Date(candidateVerified).toISOString(),
        requestDeadlineAt: new Date(requestDeadline).toISOString() };
    });
    return { providerId: day.providerId, date: day.date,
      dayStartAt: new Date(start).toISOString(), dayEndAt: new Date(end).toISOString(),
      verifiedAt: new Date(verified).toISOString(), coverage: confirmedDayCoverage,
      workIntervals, appointments, blockedIntervals, candidates };
  });
  return { schemaVersion: 1, generatedAt: new Date(generated).toISOString(), timezone,
    coverage: confirmedCoverage, providerIds, services, providerDays };
}

function horizonDates(now, horizon, timezone) {
  const dates = new Set();
  for (let cursor = now; cursor < horizon; cursor += HOUR) dates.add(localParts(cursor, timezone).date);
  dates.add(localParts(horizon, timezone).date);
  return dates;
}

function intersects(a, b, interval) {
  return a < Date.parse(interval.endAt) && b > Date.parse(interval.startAt);
}

function contentId(service, startAt) {
  // This contains no private ID and confers no reservation or authorization.
  return `lm_${createHash('sha256').update(JSON.stringify([
    'matrix-last-minute-v1', service.serviceKey, startAt, service.advertisedDurationMinutes,
  ])).digest('hex').slice(0, 32)}`;
}

function nowValue(raw) {
  if (raw instanceof Date) return raw.getTime();
  if (typeof raw === 'number') return raw;
  if (typeof raw === 'string') return instant(raw, 'INVALID_NOW');
  return NaN;
}

/**
 * Return the public, privacy-projected result. No internal diagnostic or private
 * data is returned on failure. A verified empty schedule is `ok` with `slots: []`;
 * an incomplete or stale source is `unavailable` with `slots: []`.
 *
 * @param {object} raw Private raw or normalized snapshot.
 * @param {object} options Inject `now` for deterministic use and tests.
 */
export function selectSlots(raw, options = {}) {
  let now;
  try { now = nowValue(options.now ?? Date.now()); }
  catch { now = 0; }
  if (!Number.isFinite(now) || Math.abs(now) > 8.64e15) now = 0;
  const fallbackTime = new Date(now).toISOString();
  const unavailable = () => ({ status: 'unavailable', generatedAt: fallbackTime,
    expiresAt: new Date(now + DEFAULT_MAX_AGE_MS).toISOString(), timezone: 'America/Chicago', slots: [] });
  try {
    requireCondition(Number.isFinite(nowValue(options.now ?? now)) && now > 0, 'INVALID_NOW');
    const maxAge = positiveInteger(options.maxSnapshotAgeMs ?? DEFAULT_MAX_AGE_MS, 'INVALID_MAX_AGE');
    requireCondition(maxAge <= MAX_AGE_MS, 'MAX_AGE_EXCEEDS_PUBLIC_CONTRACT');
    const minimumGap = positiveInteger(options.minAdvertisedGapMinutes ?? 15, 'INVALID_MINIMUM_GAP');
    requireCondition(minimumGap >= 15, 'MINIMUM_GAP_BELOW_REQUIREMENT');
    const snapshot = normalizeSnapshot(raw);
    const generated = Date.parse(snapshot.generatedAt);
    requireCondition(generated <= now && now < generated + maxAge, 'STALE_OR_FUTURE_SNAPSHOT');
    const horizon = now + DAY;
    const dates = horizonDates(now, horizon, snapshot.timezone);
    const relevantDays = snapshot.providerDays.filter(day => dates.has(day.date));
    for (const providerId of snapshot.providerIds) {
      for (const date of dates) {
        requireCondition(relevantDays.some(day => day.providerId === providerId && day.date === date),
          'INCOMPLETE_HORIZON_DAYS');
      }
    }
    let oldestVerification = generated;
    const serviceById = new Map(snapshot.services.map(service => [service.id, service]));
    const unique = new Map();
    for (const day of relevantDays) {
      const dayVerified = Date.parse(day.verifiedAt);
      requireCondition(dayVerified <= now && now < dayVerified + maxAge, 'STALE_OR_FUTURE_DAY');
      oldestVerification = Math.min(oldestVerification, dayVerified);
      for (const candidate of day.candidates) {
        const verified = Date.parse(candidate.verifiedAt);
        requireCondition(verified <= now && now < verified + maxAge, 'STALE_OR_FUTURE_CANDIDATE');
        oldestVerification = Math.min(oldestVerification, verified);
        const service = serviceById.get(candidate.serviceId);
        const a = Date.parse(candidate.startAt), oa = Date.parse(candidate.occupiedStartAt);
        const ob = Date.parse(candidate.occupiedEndAt);
        if (!(a > now && a <= horizon && now < Date.parse(candidate.requestDeadlineAt))) continue;
        if (service.seasonalEndsAt && a >= Date.parse(service.seasonalEndsAt)) continue;
        const workingInterval = day.workIntervals.find(interval =>
          oa >= Date.parse(interval.startAt) && ob <= Date.parse(interval.endAt));
        if (!workingInterval) continue;
        if (day.appointments.some(interval => intersects(oa, ob, interval)) ||
            day.blockedIntervals.some(interval => intersects(oa, ob, interval))) continue;
        if (day.appointments.length > 0) {
          // The occupied interval must touch an actual appointment block. Never
          // jump over an intervening personal block or choose a distant fallback.
          const adjacent = day.appointments.some(interval =>
            ob === Date.parse(interval.startAt) || oa === Date.parse(interval.endAt));
          if (!adjacent) continue;
        } else {
          // Hourly anchors are confirmed work-interval starts, not earliest free slots.
          if ((a - Date.parse(workingInterval.startAt)) % HOUR !== 0) continue;
        }
        const key = `${service.serviceKey}\0${candidate.startAt}`;
        const existing = unique.get(key);
        // A duplicate staff option uses the earliest deadline conservatively.
        const requestDeadlineAt = existing && Date.parse(existing.requestDeadlineAt) < Date.parse(candidate.requestDeadlineAt)
          ? existing.requestDeadlineAt : candidate.requestDeadlineAt;
        unique.set(key, { id: contentId(service, candidate.startAt), serviceKey: service.serviceKey,
          serviceName: service.serviceName, family: service.family,
          durationMinutes: service.advertisedDurationMinutes, startAt: candidate.startAt,
          requestDeadlineAt });
      }
    }
    const sorted = [...unique.values()].sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt) ||
      FAMILIES.indexOf(a.family) - FAMILIES.indexOf(b.family) || a.serviceKey.localeCompare(b.serviceKey));
    const lastStartByService = new Map();
    const slots = sorted.filter(slot => {
      const start = Date.parse(slot.startAt), previous = lastStartByService.get(slot.serviceKey);
      if (previous !== undefined && start - previous < minimumGap * MINUTE) return false;
      lastStartByService.set(slot.serviceKey, start);
      return true;
    });
    requireCondition(slots.length <= MAX_PUBLIC_SLOTS, 'PUBLIC_SLOT_LIMIT_EXCEEDED');
    return { status: 'ok', generatedAt: snapshot.generatedAt,
      expiresAt: new Date(oldestVerification + maxAge).toISOString(), timezone: snapshot.timezone, slots };
  } catch {
    return unavailable();
  }
}
