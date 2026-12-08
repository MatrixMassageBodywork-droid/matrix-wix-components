const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(process.env.MATRIX_BRIDGE_SOURCE_PATH || __dirname + '/Home.ghmgt.js', 'utf8');
const bridge = source.slice(source.indexOf('// Home-only Google review bridge.'));
const GOOGLE = 'https://maps.google.com/maps?cid=13922054554836148682';
const DAY = 86400000;
const flush = () => new Promise(resolve => setImmediate(resolve));

function fixture({ fail = false, synchronousFailure = false, autoResponse = false, environment = 'browser' } = {}) {
  let now = Date.parse('2026-12-08T21:00:00Z');
  let calls = 0, sequence = 0, resolveBackend, rejectBackend;
  const ready = [], handlers = [], writes = [], timers = new Map();
  const response = () => ({ schemaVersion: 1, sourceUrl: GOOGLE,
    fetchedAt: new Date(now).toISOString(), expiresAt: new Date(now + DAY).toISOString(),
    reviews: Array.from({ length: 43 }, (_, i) => ({ author: 'Guest ' + (i + 1), rating: 5,
      excerpt: i < 38 ? 'Helpful care and a calm appointment.' : '', ratingOnly: i >= 38, sourceUrl: GOOGLE })) });
  function emitReady() { handlers.forEach(handler => handler({ detail: { version: 'test' } })); }
  const component = {
    on(name, fn) { assert.equal(name, 'matrix-ready'); handlers.push(fn); },
    setAttribute(name, value) {
      assert.equal(name, 'reviews-data');
      writes.push(value);
      assert.ok(writes.length <= 12, 'attribute/remount feedback must remain bounded');
      // Reproduce the Wix Preview host: setting the attribute immediately reconnects
      // its custom element and reports matrix-ready before this call returns.
      emitReady();
    }
  };
  function $w(selector) { assert.equal(selector, '#matrixHomePage'); return component; }
  $w.onReady = fn => ready.push(fn);
  const context = vm.createContext({
    $w, wixWindowFrontend: { rendering: { env: environment } },
    Date: class extends Date { static now() { return now; } },
    setTimeout(fn, ms) { const id = ++sequence; timers.set(id, { fn, due: now + ms }); return id; },
    clearTimeout(id) { timers.delete(id); },
    getGoogleReviewCards() {
      calls++;
      if (synchronousFailure) throw new Error('Synchronous backend failure');
      if (fail) return Promise.reject(new Error('Backend unavailable'));
      if (autoResponse) return Promise.resolve(response());
      return new Promise((resolve, reject) => { resolveBackend = resolve; rejectBackend = reject; });
    }
  });
  vm.runInContext(bridge + '\nglobalThis.bridgeTest = {refresh: refreshMatrixHomeReviews, send: sendMatrixReviewPayload};', context);
  function tick(ms) {
    const end = now + ms;
    while (true) {
      const entry = [...timers.entries()].filter(([, t]) => t.due <= end).sort((a, b) => a[1].due - b[1].due)[0];
      if (!entry) break;
      now = entry[1].due; timers.delete(entry[0]); entry[1].fn();
    }
    now = end;
  }
  return { ready, handlers, writes, timers, emitReady, component, response, tick,
    calls: () => calls, resolve: () => resolveBackend(response()), reject: () => rejectBackend(new Error('Backend unavailable')),
    api: context.bridgeTest };
}

test('synchronous host remount is finite: one empty write, one fresh delivery, one fetch', async () => {
  const f = fixture(); f.ready[0](); f.emitReady();
  await flush(); assert.equal(f.calls(), 1); assert.equal(f.writes.length, 1);
  assert.deepEqual(JSON.parse(f.writes[0]), { records: [] });
  f.resolve(); await flush();
  assert.equal(f.writes.length, 2); assert.equal(f.calls(), 1);
  const delivered = JSON.parse(f.writes[1]);
  assert.equal(delivered.records.length, 43); assert.equal(delivered.records.filter(x => !x.hasComment).length, 5);
  assert.ok(delivered.records.every(x => x.sourceUrl === GOOGLE && Object.keys(x).length === 5));
  for (let i = 0; i < 100; i++) f.emitReady();
  await flush(); assert.equal(f.writes.length, 2); assert.equal(f.calls(), 1);
});

test('duplicate onReady and concurrent refreshes share one in-flight request', async () => {
  const f = fixture(); f.ready[0](); f.ready[0]();
  const first = f.api.refresh(); const second = f.api.refresh();
  assert.equal(first, second); await flush();
  assert.equal(f.calls(), 1); assert.equal(f.handlers.length, 1);
  f.resolve(); await first; await flush();
  assert.equal(f.writes.length, 1); assert.equal(JSON.parse(f.writes[0]).records.length, 43);
});

test('failed request stays empty and repeated readiness does not retry', async () => {
  const f = fixture({ fail: true }); f.ready[0](); await flush();
  assert.equal(f.calls(), 1); assert.equal(f.writes.length, 1);
  for (let i = 0; i < 50; i++) f.emitReady();
  await flush(); assert.equal(f.calls(), 1); assert.equal(f.writes.length, 1); assert.equal(f.timers.size, 0);
  await f.api.refresh(); assert.equal(f.calls(), 2); assert.equal(f.writes.length, 1);
});

test('synchronous backend failure clears the in-flight guard for an explicit retry', async () => {
  const f = fixture({ synchronousFailure: true }); f.ready[0](); await flush();
  assert.equal(f.calls(), 1); assert.equal(f.writes.length, 1);
  await f.api.refresh(); assert.equal(f.calls(), 2); assert.equal(f.writes.length, 1);
});

test('24-hour expiry clears once, then refreshes once after 1500 ms', async () => {
  const f = fixture({ autoResponse: true }); f.ready[0](); await flush();
  assert.equal(f.calls(), 1); assert.equal(f.writes.length, 1);
  const firstExpiry = JSON.parse(f.writes[0]).expiresAt;
  f.tick(DAY); assert.equal(f.writes.length, 2); assert.deepEqual(JSON.parse(f.writes[1]), { records: [] });
  for (let i = 0; i < 25; i++) f.emitReady();
  assert.equal(f.calls(), 1); assert.equal(f.writes.length, 2);
  f.tick(1499); await flush(); assert.equal(f.calls(), 1);
  f.tick(1); await flush();
  assert.equal(f.calls(), 2); assert.equal(f.writes.length, 3);
  assert.equal(JSON.parse(f.writes[2]).records.length, 43);
  assert.notEqual(JSON.parse(f.writes[2]).expiresAt, firstExpiry);
});

test('server rendering never registers the review bridge or fetches', async () => {
  const f = fixture({ environment: 'backend' }); f.ready[0](); await flush();
  assert.equal(f.handlers.length, 0); assert.equal(f.calls(), 0); assert.equal(f.writes.length, 0);
});

test('all non-bridge handlers stay exact; the approved SEO markup equals body.html', () => {
  const before = fs.readFileSync(__dirname + '/Home.bridge-before.js', 'utf8');
  const marker = '// Home-only Google review bridge.';
  function extract(prefix) {
    const matches = [...prefix.matchAll(/(\$w\("#matrixHomePage"\)\.seoMarkup\s*=\s*)("(?:\\.|[^"\\])*")(?=;)/g)];
    assert.equal(matches.length, 1, 'only the existing SEO markup literal is normalized');
    const match = matches[0];
    return {
      markup: JSON.parse(match[2]),
      handlers: prefix.slice(0, match.index) + match[1] + '"__APPROVED_BODY_MARKUP__"' + prefix.slice(match.index + match[0].length)
    };
  }
  const current = extract(source.split(marker)[0]);
  const baseline = extract(before.split(marker)[0]);
  assert.equal(current.handlers, baseline.handlers);
  assert.equal(current.markup, fs.readFileSync(__dirname + '/body.html', 'utf8'));
});
