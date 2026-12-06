/*
 * MATRIX R16.1: bounded backend-only transport for existing Google Sheet bridge.
 * Read-only; never logs credentials, full redirect URLs, responses or staff data.
 * Google Apps Script ContentService answers POST /exec by redirecting to a
 * one-time HTTPS response on script.googleusercontent.com, retrieved by GET.
 */
const ZONE = 'America/Chicago';
const SCRIPT_URL = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
const REDIRECT_CODES = new Set([301,302,303,307,308]);
const MAX_BYTES = 250000;

function nextGoogleLocation(from, location) {
  if (typeof location !== 'string' || !location) return null;
  try {
    const u = new URL(location, from);
    if (u.protocol !== 'https:' || u.hostname !== 'script.googleusercontent.com' ||
        !u.pathname.startsWith('/macros/echo')) return null;
    return u.href;
  } catch { return null; }
}

function checkResponsePayload(response, raw, nowMs) {
  if (!response || response.status !== 200 || typeof raw !== 'string' ||
      raw.length < 2 || raw.length > MAX_BYTES) throw Error('source response invalid');
  let data;
  try { data = JSON.parse(raw); } catch { throw Error('source response invalid'); }
  if (!data || typeof data !== 'object' || data.status !== 'ok' ||
      data.timezone !== ZONE || !Array.isArray(data.staffDays) ||
      !Array.isArray(data.recoveryDays) || !Array.isArray(data.manualBlocks)) {
    throw Error('source response unavailable');
  }
  const generated = Date.parse(data.generatedAt);
  if (!Number.isFinite(generated) || generated > nowMs + 30000 ||
      nowMs - generated > 90000) throw Error('source response stale');
  return data;
}

async function requestOnce({ url, body, fetchImpl, now, mode }) {
  let response = await fetchImpl(url, {
    method: 'post',
    redirect: mode,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body
  });
  if (mode === 'manual') {
    let from = url;
    for (let hop = 0; hop < 4 && REDIRECT_CODES.has(response?.status); hop++) {
      const location = response?.headers?.get?.('location');
      const nextUrl = nextGoogleLocation(from, location);
      if (!nextUrl) throw Error('redirect unavailable');
      response = await fetchImpl(nextUrl, { method: 'get', redirect: 'manual' });
      from = nextUrl;
    }
  }
  if (!response || response.status !== 200 || REDIRECT_CODES.has(response.status))
    throw Error('source HTTP unavailable');
  const raw = await response.text();
  return checkResponsePayload(response, raw, now());
}

export async function readWeeklySheetHttp({ url, key, fetchImpl, now = Date.now }) {
  if (!SCRIPT_URL.test(url) || typeof key !== 'string' || key.length < 32 ||
      key.length > 512 || typeof fetchImpl !== 'function') {
    throw Error('source authorization invalid');
  }
  // Existing Apps Script doPost is READ-ONLY. Never send keys to redirects.
  for (let attempt = 0; attempt < 2; attempt++) {
    const body = JSON.stringify({ sentAt: new Date(now()).toISOString(), sharedKey: key });
    for (const mode of ['manual', 'follow']) {
      try {
        return await requestOnce({ url, body, fetchImpl, now, mode });
      } catch { /* one bounded alternative, then one bounded retry */ }
    }
  }
  throw Error('weekly Google source unavailable');
}
