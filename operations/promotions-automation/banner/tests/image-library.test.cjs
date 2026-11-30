const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const source = fs.readFileSync(path.join(__dirname, '../google/MatrixPromotions.gs'), 'utf8');
const context = vm.createContext({ console, Date, Set, JSON });
vm.runInContext(source, context);
const workbookId = '1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg';
const female = 'https://static.wixstatic.com/media/e4cc43_f112c91dabaf413ea182eda711c97cb8~mv2.jpg';
const external = 'https://images.example.org/new-facial.jpg';
const libraryHeader = ['Key', 'Public HTTPS image URL', 'Alt text', 'Preview'];
const settingsHeader = ['Setting', 'Image reference', 'Alt override'];
const plain = value => JSON.parse(JSON.stringify(value));
function sheet(name, rows, lastRow = rows.length) {
  return {
    getName: () => name,
    getLastRow: () => lastRow,
    getRange: (row, column, count = 1, width = 1) => ({
      getValues: () => Array.from({length: count}, (_, r) => Array.from({length: width}, (_, c) => rows[row + r - 1]?.[column + c - 1] ?? '')),
      getValue: () => false
    })
  };
}
function workbook(library, settings, overrides = {}) {
  const tabs = { Control: sheet('Control', []), ...(library ? {'Photo Library': library} : {}), ...(settings ? {'Image Settings': settings} : {}) };
  return { getId: () => workbookId, getSpreadsheetTimeZone: () => 'America/Chicago', getSheetByName: name => tabs[name] || null, ...overrides };
}
function event(name, column, width = 1, row = 2) {
  return { source: workbook(), range: {getSheet: () => ({getName: () => name}),getColumn: () => column,getNumColumns: () => width,getRow: () => row,getNumRows: () => 1} };
}
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('default Facial is the approved replacement and settings preserve existing hero/logo', () => {
  const images = context.matrixWebsiteImages_(workbook());
  assert.equal(images.resolve('Facial', '', true).src, female);
  assert.match(images.settings.hero.src, /11062b_2413040bb0e142369d76f3878b966792/);
  assert.match(images.settings.logo.src, /e4cc43_c35a32fb07bc4445bb822ed185350e25/);
  assert.equal(images.settings.hero.alt, '');
  assert.equal(images.settings.logo.alt, 'Matrix Massage & Bodywork');
});
test('library alt defaults, an explicit override wins, and Preview is not data', () => {
  const images = context.matrixWebsiteImages_(workbook(sheet('Photo Library', [libraryHeader, ['Custom', external, 'A woman receiving facial care', '=IMAGE(B2)']])));
  assert.deepEqual(plain(images.resolve('Custom', '', true)), {src: external, alt: 'A woman receiving facial care'});
  assert.equal(images.resolve('Custom', 'My alternative description', true).alt, 'My alternative description');
});
test('public URL works without fetching or requiring an extension', () => {
  const images = context.matrixWebsiteImages_(workbook());
  assert.deepEqual(plain(images.resolve('https://images.example.org/render?id=123', 'Treatment room', true)), {src: 'https://images.example.org/render?id=123', alt: 'Treatment room'});
});
test('required image rejects blank; optional image supports blank', () => {
  const images = context.matrixWebsiteImages_(workbook());
  assert.equal(images.resolve('', '', false), null);
  assert.throws(() => images.resolve('', '', true), /required/);
});
test('unused incomplete or invalid library entries do not interrupt a referenced image', () => {
  const images = context.matrixWebsiteImages_(workbook(sheet('Photo Library', [libraryHeader, ['Ready', external, 'Approved'], ['Draft', '', ''], ['', 'not a URL', 19], ['Bad', 'http://localhost/x', '<html>']])));
  assert.equal(images.resolve('Ready', '', true).src, external);
  assert.throws(() => images.resolve('Draft', '', true), /Photo Library row 3/);
});
test('a referenced duplicate key is rejected without choosing an arbitrary photo', () => {
  const images = context.matrixWebsiteImages_(workbook(sheet('Photo Library', [libraryHeader, ['Duplicate', external, 'A'], ['Duplicate', female, 'B']])));
  assert.throws(() => images.resolve('Duplicate', '', true), /duplicated/);
});
test('missing referenced key is rejected rather than silently reverting to a default', () => {
  const images = context.matrixWebsiteImages_(workbook(sheet('Photo Library', [libraryHeader, ['Other', external, 'Photo']])));
  assert.throws(() => images.resolve('Facial', '', true), /not found/);
});
test('row limit and exact first three headers are enforced without reading Preview', () => {
  assert.throws(() => context.matrixWebsiteImages_(workbook(sheet('Photo Library', [libraryHeader], 102))).resolve('Facial', '', true), /100 entries/);
  assert.throws(() => context.matrixWebsiteImages_(workbook(sheet('Photo Library', [['Changed', ...libraryHeader.slice(1)]]))).resolve('Facial', '', true), /columns changed/);
});
test('settings keys are stable but row order can change', () => {
  const settings = sheet('Image Settings', [settingsHeader, ['Cyber Monday logo', external, 'Custom logo'], ['Cyber Monday hero/background', female, 'Decorative override ignored']]);
  const images = context.matrixWebsiteImages_(workbook(null, settings));
  assert.deepEqual(plain(images.settings), {hero: {src: female, alt: ''}, logo: {src: external, alt: 'Custom logo'}});
});
test('missing, duplicate, extra, blank or broken settings are rejected', () => {
  const base = [settingsHeader, ['Cyber Monday hero/background', female, ''], ['Cyber Monday logo', external, '']];
  for (const rows of [[settingsHeader, base[1]], [settingsHeader, base[1], base[1]], [...base, ['Extra', external, '']], [settingsHeader, base[1], ['Cyber Monday logo', '', '']], [['Wrong', 'Image reference', 'Alt override'], ...base.slice(1)]]) {
    assert.throws(() => context.matrixWebsiteImages_(workbook(null, sheet('Image Settings', rows))).settings);
  }
});
test('bad settings do not affect an independent library lookup', () => {
  const images = context.matrixWebsiteImages_(workbook(null, sheet('Image Settings', [['Broken header']])));
  assert.equal(images.resolve('Facial', '', true).src, female);
});
test('wrong workbook or time zone fails before using any source', () => {
  assert.throws(() => context.matrixWebsiteImages_(workbook(null, null, {getId: () => 'wrong'})), /Wrong sheet/);
  assert.throws(() => context.matrixWebsiteImages_(workbook(null, null, {getSpreadsheetTimeZone: () => 'UTC'})), /time zone/);
});
test('HTTPS validator rejects credentials, ports, IP addresses, private/single-label hosts and active schemes', () => {
  for (const url of ['http://images.example.org/x.jpg', 'data:image/png;base64,x', 'javascript:alert(1)', 'https://user:pass@example.org/x', 'https://example.org:443/x', 'https://127.0.0.1/x', 'https://[::1]/x', 'https://localhost/x', 'https://device.local/x', 'https://intranet.internal/x', 'https://images.example/x', 'https://-bad.example.org/x', 'https://bad-.example.org/x']) assert.equal(context.matrixWebsiteSafeImageUrl_(url), false, url);
});
test('HTTPS validator rejects raw controls, quotes, HTML, backslash, encoded controls and malformed escapes', () => {
  for (const suffix of ['a b', 'a\nb', 'a\tb', 'a"b', "a'b", '<x>', '\\path', '%0a', '%1f', '%7f', '%ZZ']) assert.equal(context.matrixWebsiteSafeImageUrl_('https://images.example.org/' + suffix), false, suffix);
});
test('URL limit accepts 2048 characters and rejects 2049', () => {
  const prefix = 'https://images.example.org/';
  assert.equal(context.matrixWebsiteSafeImageUrl_(prefix + 'a'.repeat(2048-prefix.length)), true);
  assert.equal(context.matrixWebsiteSafeImageUrl_(prefix + 'a'.repeat(2049-prefix.length)), false);
});
test('every confirmed removed asset and the retired repo paths are blocked', () => {
  for (const id of ['e4cc43_4fd8d4df341349cf94f36d8937577367', 'e4cc43_ea6d3a31a61644a185ee752ab2c42716', 'e4cc43_51e016a7dec74483b77b2a66a6c3a108', '1YLL2SxXPpyzFAEYSWMdEtFmFGjVpzxR_']) assert.equal(context.matrixWebsiteSafeImageUrl_('https://images.example.org/' + id + '.jpg'), false, id);
  assert.equal(context.matrixWebsiteSafeImageUrl_('https://cdn.jsdelivr.net/gh/x@abc/pages/spa-beauty/facials/assets/review-2/facial-treatment.webp'), false);
  assert.equal(context.matrixWebsiteSafeImageUrl_('https://cdn.jsdelivr.net/gh/x@abc/pages/spa-beauty/facials/assets/review-2/facial-treatment-original.jpg'), false);
  for (const size of [480,720,960]) assert.equal(context.matrixWebsiteSafeImageUrl_('https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/facial-' + size + '.webp'), false);
  assert.equal(context.matrixWebsiteSafeImageUrl_('https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@main/pages/home/performance-2026-11-09/facial-720.webp'), false);
  assert.equal(context.matrixWebsiteSafeImageUrl_('https://raw.githubusercontent.com/MatrixMassageBodywork-droid/matrix-wix-components/ab3490ce9d3c9044ea9f3790899731e078c7a960/pages/home/performance-2026-11-09/facial-960.webp'), false);
  assert.equal(context.matrixWebsiteSafeImageUrl_('https://images.example.org/new/facial-treatment.jpg'), true);
  assert.equal(context.matrixWebsiteSafeImageUrl_(female), true);
});
test('alt text uses Unicode character count and preserves ordinary punctuation', () => {
  assert.equal(context.matrixWebsiteImageAlt_('  A woman’s facial, "at Matrix"  '), 'A woman’s facial, "at Matrix"');
  assert.equal(context.matrixWebsiteImageAlt_('🌸'.repeat(160)).length, 320);
  assert.throws(() => context.matrixWebsiteImageAlt_('🌸'.repeat(161)), /160/);
  assert.throws(() => context.matrixWebsiteImageAlt_('<b>caption</b>'), /plain-text/);
  assert.throws(() => context.matrixWebsiteImageAlt_(12), /plain text/);
});
test('library and settings A:C edits route once to Cyber under the existing queue', () => {
  const calls = [];
  context.matrixWebsiteQueueSync_ = (ss, stream) => calls.push(stream);
  for (const e of [event('Photo Library', 1), event('Photo Library', 2), event('Photo Library', 3, 2), event('Image Settings', 2), event('Photo Library', 1, 1, 102)]) context.matrixPromoApplyEdit(e);
  assert.deepEqual(calls, ['cyber', 'cyber', 'cyber', 'cyber', 'cyber']);
});
test('Preview column D and unrelated edits do not send image updates', () => {
  const calls = [];
  context.matrixWebsiteQueueSync_ = (ss, stream) => calls.push(stream);
  for (const e of [event('Photo Library', 4), event('Image Settings', 4), event('Guide', 1)]) context.matrixPromoApplyEdit(e);
  const wrong = event('Photo Library', 2); wrong.source.getId = () => 'wrong'; context.matrixPromoApplyEdit(wrong);
  assert.deepEqual(calls, []);
});
test('existing banner event routing stays separate and A:O-limited', () => {
  const calls = [];
  context.matrixPromoSync_ = () => calls.push('banner');
  context.matrixPromoApplyEdit(event('Promotions', 15));
  context.matrixPromoApplyEdit(event('Promotions', 16));
  assert.deepEqual(calls, ['banner']);
});
let passed = 0;
for (const [name, fn] of tests) { try { fn(); ++passed; console.log('PASS ' + name); } catch (error) { console.error('FAIL ' + name); throw error; } }
console.log(`${passed} image-library tests passed.`);
