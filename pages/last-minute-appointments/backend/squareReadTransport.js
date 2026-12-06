/* MATRIX backend-only, Square read-only REST transport.
 * A real seller-authorized, continuously valid token must be provided through
 * secure server auth. NEVER place bearer data in Wix page code, attributes,
 * browser console, CMS public data or any output payload.
 */
const URL='https://connect.squareup.com',VERSION='2026-11-18';
const ALLOWED=/^\/v2\/bookings(?:\?(?:[^#]*))?$|^\/v2\/bookings\/team-member-booking-profiles(?:\?(?:[^#]*))?$/;
export function createSquareReadTransport({accessToken,fetchImpl}){
 if(typeof accessToken!=='string'||accessToken.length<10||accessToken.length>4096||
   /[\r\n]/.test(accessToken)||typeof fetchImpl!=='function')throw Error('authenticated transport unavailable');
 return async function getSquareJSON(relative){
  if(typeof relative!=='string'||!ALLOWED.test(relative)||
    relative.includes('..')||relative.includes('#'))throw Error('unapproved Square route');
  const response=await fetchImpl(URL+relative,{
   method:'get',headers:{
     'Authorization':'Bearer '+accessToken,
     'Square-Version':VERSION,
     'Accept':'application/json'
   }
  });
  if(!response||response.ok!==true)throw Error('Square read failed');
  const data=await response.json();
  if(!data||typeof data!=='object'||(Array.isArray(data.errors)&&data.errors.length))throw Error('Square response invalid');
  return data;
 };
}
