/* Read-only live Square roster. Discover all bookable team profiles each refresh.
 * Never expose their IDs or names to the public browser.
 */
const ID=/^[A-Za-z0-9_-]{1,128}$/;
export async function readSquareRoster({locationId,fetchJSON,maxPages=20}){
 if(!ID.test(locationId||'')||typeof fetchJSON!=='function')throw Error('roster setup');
 const ids=new Set(),seen=new Set();let cursor=null,pages=0;
 do {
  if(++pages>maxPages)throw Error('roster pagination incomplete');
  const q=[['bookable_only','true'],['location_id',locationId],['limit','100']];
  if(cursor)q.push(['cursor',cursor]);
  const path='/v2/bookings/team-member-booking-profiles?'+q.map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');
  const res=await fetchJSON(path);
  if(!res||!Array.isArray(res.team_member_booking_profiles)||
    (Array.isArray(res.errors)&&res.errors.length))throw Error('roster read failed');
  for(const p of res.team_member_booking_profiles){
    if(!p||!ID.test(p.team_member_id||'')||p.is_bookable!==true)throw Error('invalid roster profile');
    ids.add(p.team_member_id);
  }
  const next=res.cursor;
  if(next&&(typeof next!=='string'||next.length>65536||!next.length||seen.has(next)))throw Error('roster cursor invalid');
  if(next)seen.add(next);
  cursor=next||null;
 }while(cursor);
 if(!ids.size)throw Error('no verified bookable providers');
 return {ids:[...ids],pages};
}
