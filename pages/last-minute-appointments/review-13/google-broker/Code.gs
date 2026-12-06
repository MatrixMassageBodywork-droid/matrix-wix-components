/*
 * MATRIX R13 — read-only Google Calendar busy + explicit work windows broker.
 * Owner-controlled, standalone Apps Script; DO NOT paste into an operational script.
 * Deploy "execute as me", access "anyone", with shared-key authentication in HTTPS POST body.
 * This endpoint returns no titles, people, event IDs, descriptions, or Square credentials.
 * Work must never turn policyVerified on until Square-only legacy blocks/recurrences
 * and recovery calendars have been reconciled and ongoing Google source rules approved.
 */
var MATRIX_R11_ZONE = 'America/Chicago';
var MATRIX_R11_DAY = 86400000;
var MATRIX_R11_HOURS_TITLE = 'MATRIX WORK HOURS';
var MATRIX_R11_CLOSED_TITLE = 'MATRIX CLOSED';

function matrixR11Respond_(body) {
  return ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}
function matrixR11Failure_() {
  return matrixR11Respond_({
    status: 'unavailable',
    generatedAt: new Date().toISOString(),
    timezone: MATRIX_R11_ZONE
  });
}
function matrixR11SameSecret_(candidate, expected) {
  if (typeof candidate !== 'string' || typeof expected !== 'string' ||
      candidate.length < 32 || expected.length < 32 ||
      candidate.length > 512 || expected.length > 512) return false;
  var a = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, candidate);
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, expected);
  var difference = a.length ^ b.length;
  for (var i = 0; i < Math.max(a.length, b.length); i++) {
    difference |= (a[i] || 0) ^ (b[i] || 0);
  }
  return difference === 0;
}
function matrixR11Stamp_(date) {
  return Utilities.formatDate(date, MATRIX_R11_ZONE, 'yyyy-MM-dd');
}
function matrixR11Range_(event, from, through) {
  var start = event.getStartTime();
  var end = event.getEndTime();
  if (!(start instanceof Date) || !(end instanceof Date) ||
      !(end.getTime() > start.getTime())) {
    throw new Error('invalid calendar interval');
  }
  var clippedStart = Math.max(start.getTime(), from.getTime());
  var clippedEnd = Math.min(end.getTime(), through.getTime());
  if (clippedEnd <= clippedStart) throw new Error('calendar interval out of range');
  return { startAt: new Date(clippedStart).toISOString(),
    endAt: new Date(clippedEnd).toISOString() };
}
function matrixR11ReadCalendar_(id, from, through, includeWork) {
  if (typeof id !== 'string' || !id || id.length > 256) {
    throw new Error('calendar id missing');
  }
  var calendar = CalendarApp.getCalendarById(id);
  if (!calendar) throw new Error('calendar inaccessible');
  if (calendar.getTimeZone() !== MATRIX_R11_ZONE) {
    throw new Error('calendar timezone must be America/Chicago');
  }
  var events = calendar.getEvents(from, through);
  if (!Array.isArray(events) || events.length > 1000) {
    throw new Error('calendar result incomplete');
  }
  var busy = [], work = [], closed = [];
  for (var i = 0; i < events.length; i++) {
    var event = events[i];
    var free = event.getTransparency() === CalendarApp.EventTransparency.TRANSPARENT;
    var title = includeWork ? String(event.getTitle() || '').trim() : '';
    if (includeWork && free && title === MATRIX_R11_HOURS_TITLE &&
        !event.isAllDayEvent()) {
      work.push(matrixR11Range_(event, from, through));
    } else if (includeWork && free && title === MATRIX_R11_CLOSED_TITLE &&
               event.isAllDayEvent()) {
      // Explicit closure may span several days. Google end date is exclusive;
      // enumerate each local date in the event to avoid reopening vacation days.
      var closedStart = event.getAllDayStartDate();
      var closedEnd = event.getAllDayEndDate();
      if (!(closedStart instanceof Date) || !(closedEnd instanceof Date) ||
          closedEnd.getTime() <= closedStart.getTime() ||
          closedEnd.getTime() - closedStart.getTime() > 40 * MATRIX_R11_DAY) {
        throw new Error('closed date range unsupported');
      }
      for (var day = closedStart.getTime(); day < closedEnd.getTime();
           day += MATRIX_R11_DAY) {
        closed.push(matrixR11Stamp_(new Date(day + 12 * 3600000)));
        if (closed.length > 60) throw new Error('excessive closed dates');
      }
    } else if (!free) {
      busy.push(matrixR11Range_(event, from, through));
    }
    if (work.length + busy.length + closed.length > 1000) {
      throw new Error('calendar too large');
    }
  }
  return {busy: busy, work: work, closedDates: Array.from(new Set(closed))};
}
function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents;
    if (typeof raw !== 'string' || raw.length < 60 || raw.length > 2048) {
      return matrixR11Failure_();
    }
    var request = JSON.parse(raw);
    var sentAt = Date.parse(request.sentAt);
    if (!Number.isFinite(sentAt) ||
        Math.abs(Date.now() - sentAt) > 60000 ||
        !matrixR11SameSecret_(
          request.sharedKey,
          PropertiesService.getScriptProperties().getProperty('MATRIX_R11_BRIDGE_KEY')
        )) return matrixR11Failure_();
    var config = JSON.parse(
      PropertiesService.getScriptProperties().getProperty('MATRIX_R11_CALENDAR_CONFIG') || 'null'
    );
    if (!config || config.policyVerified !== true ||
        !config.providers || !config.resources ||
        typeof config.providers !== 'object' ||
        typeof config.resources !== 'object') {
      return matrixR11Failure_();
    }
    var providerIds = Object.keys(config.providers);
    var resourceNames = Object.keys(config.resources);
    if (providerIds.length === 0 || providerIds.length > 25 ||
        resourceNames.length < 1 || resourceNames.length > 10) {
      return matrixR11Failure_();
    }
    var generated = new Date(), stamp = generated.getTime();
    var start = new Date(stamp - 2 * 3600000);
    var end = new Date(stamp + 26 * 3600000);
    var providers = providerIds.map(function(providerKey) {
      if (!/^[A-Za-z0-9_-]{1,128}$/.test(providerKey)) {
        throw new Error('invalid provider key');
      }
      var mapping = config.providers[providerKey];
      if (!mapping || typeof mapping !== 'object') {
        throw new Error('provider calendar mapping incomplete');
      }
      var blocksId = mapping.blocksCalendarId, hoursId = mapping.workCalendarId;
      // Blocks calendar remains Square Import Only. A separate work calendar
      // is NOT linked to Square. Optional legacy calendar mirrors preexisting
      // Square-only events without importing duplicate Busy events into Square.
      if (!blocksId || !hoursId || blocksId === hoursId) {
        throw new Error('distinct blocks and work calendars required');
      }
      var blocks = matrixR11ReadCalendar_(blocksId, start, end, false);
      var hours = matrixR11ReadCalendar_(hoursId, start, end, true);
      var legacyBusy = [];
      if (mapping.legacyCalendarId) {
        if (mapping.legacyCalendarId === blocksId ||
            mapping.legacyCalendarId === hoursId) {
          throw new Error('legacy mirror calendar not distinct');
        }
        legacyBusy = matrixR11ReadCalendar_(
          mapping.legacyCalendarId, start, end, false
        ).busy;
      }
      return { providerKey: providerKey,
        busy: blocks.busy.concat(hours.busy, legacyBusy),
        work: hours.work, closedDates: hours.closedDates };
    });
    var resources = resourceNames.map(function(name) {
      if (!/^[A-Za-z0-9_-]{1,64}$/.test(name)) throw new Error('invalid resource');
      var result = matrixR11ReadCalendar_(
        config.resources[name], start, end, name === 'recoveryRoom'
      );
      return { name: name, busy: result.busy, work: result.work,
        closedDates: result.closedDates };
    });
    return matrixR11Respond_({
      status: 'ok', generatedAt: generated.toISOString(),
      rangeStartAt: start.toISOString(), rangeEndAt: end.toISOString(),
      timezone: MATRIX_R11_ZONE, providers: providers, resources: resources
    });
  } catch (err) {
    // Never return event titles, private calendar IDs, exceptions, or credentials.
    return matrixR11Failure_();
  }
}
