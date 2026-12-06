/*
 * TEMPORARY R16 Google Apps Script diagnostic. DO NOT DEPLOY OR PUBLISH.
 * Read-only and privacy-safe. Never log script key or raw response.
 * Remove this file immediately after one owner-run test.
 */
function matrixR16BridgeSelfTest() {
  const checkedAt = new Date().toISOString();
  const props = PropertiesService.getScriptProperties();
  const secret = props.getProperty('MATRIX_R15_BRIDGE_KEY');
  const keyPresent = typeof secret === 'string' && secret.length >= 32 &&
    secret.length <= 512;
  if (!keyPresent) return {checkedAt,status:'blocked',stage:'script-property'};
  let authPass = false;
  try { authPass = lmAuth(secret, secret) === true; } catch (_) {}
  if (!authPass) return {checkedAt,status:'blocked',stage:'script-auth'};
  let ownerSheetStatus = 'unavailable';
  try {
    const today = lmDay(new Date());
    const tomorrow = lmDay(new Date(Date.now() + 86400000));
    const days = [...new Set([today,tomorrow])];
    const rows = lmReadSheet(SpreadsheetApp.openById(LM_SHEET_ID),days);
    ownerSheetStatus = Array.isArray(rows.staffDays) &&
      Array.isArray(rows.recoveryDays) ? 'ok' : 'unavailable';
  } catch (_) {}
  if (ownerSheetStatus !== 'ok') return {
    checkedAt,status:'blocked',stage:'sheet-read'
  };
  try {
    const e = {postData:{contents:JSON.stringify({
      sentAt:new Date().toISOString(),sharedKey:secret
    })}};
    const output = doPost(e);
    const value = JSON.parse(output.getContent());
    return {
      checkedAt, status:value && value.status === 'ok' ? 'ok' : 'blocked',
      stage:'native-doPost',
      timezoneMatches:value && value.timezone === 'America/Chicago',
      staffDaysCount:Array.isArray(value?.staffDays) ? value.staffDays.length : null,
      recoveryDaysCount:Array.isArray(value?.recoveryDays) ? value.recoveryDays.length : null,
      manualBlocksCount:Array.isArray(value?.manualBlocks) ? value.manualBlocks.length : null
    };
  } catch (_) {return {checkedAt,status:'blocked',stage:'native-doPost'};}
}
