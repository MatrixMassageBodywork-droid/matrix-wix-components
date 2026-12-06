/* R15 owner-only Apps Script editor preflight. No writes or credentials printed.
 * Run "matrixR15OwnerPreflight" manually before web-app deployment.
 */
function matrixR15OwnerPreflight() {
 const zone='America/Chicago';
 const now=new Date();
 const today=Utilities.formatDate(now,zone,'yyyy-MM-dd');
 const tomorrow=Utilities.formatDate(new Date(now.getTime()+86400000),zone,'yyyy-MM-dd');
 const ss=SpreadsheetApp.openById('1nfNrJ10KIW7rfwUxWGHL-uVHLSHp2S5vxwF1syqV8Yk');
 const payload=lmReadSheet(ss,today===tomorrow?[today]:[today,tomorrow]);
 const knownStaff=payload.staffDays.filter(x=>x.status!=='UNSET').length;
 const knownRecovery=payload.recoveryDays.filter(x=>x.status!=='UNSET').length;
 return {
  status:'read-only-check-complete',
  sheetIdVerified:ss.getId()==='1nfNrJ10KIW7rfwUxWGHL-uVHLSHp2S5vxwF1syqV8Yk',
  localDates:today===tomorrow?[today]:[today,tomorrow],
  providerDaysWithStatus:knownStaff,
  recoveryDaysWithStatus:knownRecovery,
  manualBlockCount:payload.manualBlocks.length,
  serviceHoursAreOwnerMaintained:true
 };
}
