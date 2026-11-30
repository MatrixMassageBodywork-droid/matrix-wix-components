const fields = {name:80,price:34,duration:50,description:460,terms:260,photo:20,label:40,href:600,startAt:24,endAt:24};
const photos = ['Massage','Facial','Head Spa','Lashes','Brand water'];
const destinations = ['matrixmassage.net','www.matrixmassage.net','book.squareup.com','checkout.square.site','square.link'];
function allowed(href) {
  if (href === 'sms:+12629399325') return true;
  try {
    const u = new URL(href);
    return u.protocol === 'https:' && !u.port && !u.username && !u.password &&
      destinations.includes(u.hostname) && !/[\s\\<>"]/.test(href);
  } catch { return false; }
}
export function clean(rows) {
  if (!Array.isArray(rows) || rows.length > 50) throw Error('Use up to 50 offers.');
  return rows.map((row,index) => {
    const o = {};
    for (const [field,max] of Object.entries(fields)) {
      const v = row[field];
      if (typeof v !== 'string' || (!v.trim() && field !== 'terms') || v.length > max || /[\u0000-\u001f]/.test(v)) throw Error('Offer '+(index+1)+': check '+field+'.');
      o[field] = v.trim();
    }
    if (!photos.includes(o.photo) || !allowed(o.href)) throw Error('Check photo or booking destination.');
    for (const stamp of [o.startAt,o.endAt]) {
      if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.000Z$/.test(stamp) || !Number.isFinite(Date.parse(stamp)) || new Date(stamp).toISOString() !== stamp) throw Error('Check the date cells.');
    }
    if (o.endAt <= o.startAt) throw Error('Last day must be on or after start date.');
    return o;
  });
}
export function current(rows, now = new Date().toISOString()) {
  return clean(rows).filter(o => o.startAt <= now && now < o.endAt);
}
