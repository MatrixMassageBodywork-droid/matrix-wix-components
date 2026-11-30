// Unchanged helper from the verified MATRIX-PROMO-01 source; no application source is replaced by this fixture.
function matrixPromoDate_(value,lastDay){
  if(!(value instanceof Date)||!Number.isFinite(value.getTime()))throw new Error('Use valid date cells.');
  let date=Utilities.formatDate(value,MATRIX_PROMO_TZ,'yyyy-MM-dd');
  if(lastDay){const d=new Date(date+'T00:00:00.000Z');d.setUTCDate(d.getUTCDate()+1);date=d.toISOString().slice(0,10);}
  return Utilities.parseDate(date,MATRIX_PROMO_TZ,'yyyy-MM-dd').toISOString();
}
