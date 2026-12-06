/*
 * MATRIX R15 read-only private Google Sheet bridge.
 * Sheet controls weekly/date-exception work hours. Google personal Busy is
 * optional. Square remains the source of actual confirmed bookings.
 * Never output customer information, passwords, titles, or free-form notes.
 */
const LM_ZONE='America/Chicago', LM_SHEET_ID='1nfNrJ10KIW7rfwUxWGHL-uVHLSHp2S5vxwF1syqV8Yk';
function lmReply(v){return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(ContentService.MimeType.JSON);}
function lmFail(){return lmReply({status:'unavailable',timezone:LM_ZONE,generatedAt:new Date().toISOString()});}
function lmAuth(a,b){
 if(typeof a!=='string'||typeof b!=='string'||a.length<32||b.length<32||a.length>512||b.length>512)return false;
 const x=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,a),
       y=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,b);
 let diff=x.length^y.length;
 for(let k=0;k<Math.max(x.length,y.length);k++)diff|=(x[k]||0)^(y[k]||0);
 return diff===0;
}
function lmDay(date){return Utilities.formatDate(date,LM_ZONE,'yyyy-MM-dd');}
function lmWeekday(day){
 const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
 if(!match)throw Error('bad date');
 const n=new Date(Date.UTC(+match[1],+match[2]-1,+match[3],12));
 if(n.toISOString().slice(0,10)!==day)throw Error('bad day');
 return ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][n.getUTCDay()];
}
function lmRead(ss,name,header,maximum){
 const tab=ss.getSheetByName(name);if(!tab||tab.getLastRow()>maximum)throw Error('sheet unavailable');
 const values=tab.getRange(1,1,Math.max(tab.getLastRow(),1),header.length).getDisplayValues();
 if(!values.length||header.some((h,i)=>String(values[0][i]).trim()!==h))throw Error('header changed');
 return values.slice(1).map(row=>row.map(v=>String(v||'').trim()));
}
function lmHours(row,statusAt,timeAt){
 const status=row[statusAt],v=row.slice(timeAt,timeAt+4);
 if(!['WORKING','CLOSED','UNSET'].includes(status))throw Error('status');
 if(v.some(t=>t&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))throw Error('time');
 if(status==='WORKING'){
  if(!v[0]||!v[1]||Boolean(v[2])!==Boolean(v[3])||
     v[1]<=v[0]||(v[2]&&(v[2]<v[1]||v[3]<=v[2])))throw Error('hours');
 }else if(v.some(Boolean))throw Error('closed hours');
 return {status,start1:v[0],end1:v[1],start2:v[2],end2:v[3]};
}
function lmSafeHours(row,statusAt,timeAt){
 try{return lmHours(row,statusAt,timeAt);}
 catch(_){return {status:'UNSET',start1:'',end1:'',start2:'',end2:''};}
}
function lmReadSheet(ss,dates){
 const weekly=lmRead(ss,'Weekly Staff',['Practitioner','Square staff ID (do not edit)','Weekday','Status','Start 1 (HH:MM)','End 1 (HH:MM)','Start 2 (HH:MM)','End 2 (HH:MM)','Internal note'],200);
 const exceptions=lmRead(ss,'Staff Exceptions',['Local date YYYY-MM-DD','Practitioner','Status','Start 1 (HH:MM)','End 1 (HH:MM)','Start 2 (HH:MM)','End 2 (HH:MM)','Internal note'],300);
 const roomWeek=lmRead(ss,'Weekly Recovery',['Weekday','Status','Start 1 (HH:MM)','End 1 (HH:MM)','Start 2 (HH:MM)','End 2 (HH:MM)','Internal note'],40);
 const roomExceptions=lmRead(ss,'Recovery Exceptions',['Local date YYYY-MM-DD','Status','Start 1 (HH:MM)','End 1 (HH:MM)','Start 2 (HH:MM)','End 2 (HH:MM)','Internal note'],300);
 const blocks=lmRead(ss,'Optional Blocks',['Local date YYYY-MM-DD','Practitioner or Recovery','Start (HH:MM)','End (HH:MM)','Note (no client information)'],300);
 const names={},week={},dateOverride={},room={},roomOverride={};
 const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 weekly.forEach(r=>{
  if(!r[0]&&!r[1]&&!r[2]&&!r[3])return;
  if(!/^[A-Za-z0-9_-]{1,128}$/.test(r[1])||!r[0]||!weekdays.includes(r[2]))throw Error('staff identifier');
  if(names[r[0]]&&names[r[0]]!==r[1])throw Error('staff identity collision');
  names[r[0]]=r[1];const key=r[1]+'|'+r[2];
  if(week[key])throw Error('duplicate weekly row');
  week[key]=lmSafeHours(r,3,4);
 });
 exceptions.forEach(r=>{
  if(!r[0]||!dates.includes(r[0]))return;
  const id=names[r[1]];if(!id)throw Error('exception staff');
  const key=id+'|'+r[0];if(dateOverride[key])throw Error('duplicate exception');
  dateOverride[key]=lmSafeHours(r,2,3);
 });
 roomWeek.forEach(r=>{
  if(!r[0]&&!r[1])return;
  if(!weekdays.includes(r[0])||room[r[0]])throw Error('room weekday');
  room[r[0]]=lmSafeHours(r,1,2);
 });
 roomExceptions.forEach(r=>{
  if(!r[0]||!dates.includes(r[0]))return;
  if(roomOverride[r[0]])throw Error('duplicate room exception');
  roomOverride[r[0]]=lmSafeHours(r,1,2);
 });
 const staffDays=[];
 Object.keys(names).forEach(name=>{
  const id=names[name];
  dates.forEach(date=>{
   const entry=dateOverride[id+'|'+date]||week[id+'|'+lmWeekday(date)];
   if(entry)staffDays.push({...entry,providerKey:id,localDate:date});
  });
 });
 const recoveryDays=dates.map(date=>({
  ...(roomOverride[date]||room[lmWeekday(date)]||{
    status:'UNSET',start1:'',end1:'',start2:'',end2:''
  }),localDate:date
 }));
 const manualBlocks=[];
 blocks.forEach(r=>{
  if(!r[0]||!dates.includes(r[0]))return;
  const key=r[1]==='Recovery'?'recoveryRoom':names[r[1]];
  if(!key)return;
  const start=r[2],end=r[3];
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(start)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(end)||end<=start)return;
  manualBlocks.push({providerKey:key,localDate:r[0],startTime:start,endTime:end});
 });
 const controls=ss.getSheetByName('START HERE');
 if(!controls)throw Error('controls missing');
 const turnover=controls.getRange(17,2,2,1).getDisplayValues().map(x=>Number(String(x[0]||'').trim()));
 const val=n=>Number.isInteger(n)&&n>=0&&n<=120?n:null;
 return {staffDays,recoveryDays,manualBlocks,
   recoveryTurnover:{sauna:val(turnover[0]),redLight:val(turnover[1])}};
}
function lmOptionalBusy(props,start,end){
 const result=[];let map;
 try{map=JSON.parse(props.getProperty('MATRIX_R15_OPTIONAL_CALENDAR_MAP')||'{}');}
 catch{return result;}
 if(!map||typeof map!=='object'||Object.keys(map).length>30)return result;
 for(const id of Object.keys(map)){
  if(!/^[A-Za-z0-9_-]{1,128}$/.test(id))continue;
  try{
   const cal=CalendarApp.getCalendarById(map[id]);if(!cal)continue;
   const events=cal.getEvents(start,end);
   if(!Array.isArray(events)||events.length>1000)continue;
   const busy=[];
   for(const e of events){
    if(e.getTransparency()===CalendarApp.EventTransparency.TRANSPARENT)continue;
    const a=Math.max(e.getStartTime().getTime(),start.getTime()),
      b=Math.min(e.getEndTime().getTime(),end.getTime());
    if(b>a)busy.push({startAt:new Date(a).toISOString(),endAt:new Date(b).toISOString()});
   }
   result.push({providerKey:id,busy});
  }catch{/* optional Google calendar never gates sheet hours */}
 }
 return result;
}
function doPost(e){
 try{
  const body=e&&e.postData&&e.postData.contents;
  if(typeof body!=='string'||body.length<55||body.length>2048)return lmFail();
  const req=JSON.parse(body),sent=Date.parse(req.sentAt),
    props=PropertiesService.getScriptProperties();
  if(!Number.isFinite(sent)||Math.abs(Date.now()-sent)>60000||
     !lmAuth(req.sharedKey,props.getProperty('MATRIX_R15_BRIDGE_KEY')))return lmFail();
  const now=new Date(),date1=lmDay(now),date2=lmDay(new Date(now.getTime()+86400000)),
    dates=date1===date2?[date1]:[date1,date2];
  const ss=SpreadsheetApp.openById(LM_SHEET_ID);
  const rows=lmReadSheet(ss,dates);
  const busy=lmOptionalBusy(props,new Date(now.getTime()-7200000),
    new Date(now.getTime()+26*3600000));
  return lmReply({
   status:'ok',generatedAt:new Date().toISOString(),timezone:LM_ZONE,
   source:'owner-maintained-google-sheet',personalBlocksBestEffort:true,
   ...rows,personalCalendarBusy:busy
  });
 }catch{return lmFail();}
}
