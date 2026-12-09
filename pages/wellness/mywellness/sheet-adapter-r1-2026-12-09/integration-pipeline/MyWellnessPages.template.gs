/* Additive MyWellness marketing content adapter, prepared 2026-12-09.
 * Candidate only. No trigger, endpoint, mode, credential, billing or gate setup.
 * Uses the existing owner-installed coordinator and authenticated landing stream.
 */
const MATRIX_MY_WELLNESS_V1=Object.freeze({
  sourceEnabled:false, // Deployment order only: enable after the matching backend and page are ready.
  page:'mywellness',version:'mywellness-r1',url:'https://www.matrixmassage.net/health-wellness',
  contentTab:'MyWellness Content',linksTab:'MyWellness Links',maxContent:1500,maxLinks:200
});
const MATRIX_MY_WELLNESS_HEADERS_V1=Object.freeze({
  'MyWellness Content':['Page','Version','Field','Type','Value','Photo alt','Notes'],
  'MyWellness Links':['Enabled','Page','Version','Field','Offer ID','Exact words','Destination','Notes']
});
// Generated from the reviewed compiler manifest. Field names and identities are code.
const MATRIX_MY_WELLNESS_FIELDS_V1=Object.freeze(__FIELD_MANIFEST__);
const MATRIX_MY_WELLNESS_FORBIDDEN_V1=/leg\s*up\s*rx|health\.matrixmassage\.net/i;
const MATRIX_MY_WELLNESS_APPROVED_ASSETS_V1=Object.freeze(__APPROVED_ASSETS__);

function matrixMyWellnessEditV1_(e){
  const name=e.range.getSheet().getName();
  if(!Object.prototype.hasOwnProperty.call(MATRIX_MY_WELLNESS_HEADERS_V1,name))return false;
  if(!MATRIX_MY_WELLNESS_V1.sourceEnabled)return true;
  if(e.range.getLastRow()>=4&&e.range.getColumn()<=MATRIX_MY_WELLNESS_HEADERS_V1[name].length){
    matrixWebsiteQueueMany_(e.source,['landingPages']);
  }
  return true;
}
function matrixMyWellnessRowsV1_(ss,name,max){
  const tab=ss.getSheetByName(name);if(!tab)return null;
  const headers=MATRIX_MY_WELLNESS_HEADERS_V1[name];
  if(JSON.stringify(tab.getRange(4,1,1,headers.length).getValues()[0])!==JSON.stringify(headers))throw Error(name+': keep row 4 headers unchanged.');
  const last=tab.getLastRow();if(last>max+4)throw Error(name+': supported row capacity exceeded.');
  if(last<5)return [];
  return tab.getRange(5,1,last-4,headers.length).getValues().map((r,i)=>({r,row:i+5})).filter(x=>x.r.some(v=>v!==''&&v!==null&&v!==undefined&&v!==false));
}
function matrixMyWellnessPlainV1_(value,label,max=5000){
  if(typeof value!=='string'||value.length>max||/[<>\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))throw Error(label+': use plain text within the supported length.');
  if(MATRIX_MY_WELLNESS_FORBIDDEN_V1.test(value))throw Error(label+': public copy and links must remain MATRIX branded.');
  return value;
}
function matrixMyWellnessNumberV1_(value,label,integer=false){
  if(!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(value)||!Number.isFinite(Number(value))||Number(value)>100000||(integer&&!Number.isInteger(Number(value))))throw Error(label+': use a supported nonnegative number.');
  return Number(value);
}
function matrixMyWellnessFieldV1_(field,kind,value,alt){
  const def=MATRIX_MY_WELLNESS_FIELDS_V1[field];
  if(!def)throw Error('Unknown or protected MyWellness field: '+field+'.');
  const expected=def.kind==='checkout'?(value===''?'TEXT':'URL'):def.type;
  if(kind!==expected)throw Error(field+': expected '+expected+'.');
  matrixMyWellnessPlainV1_(alt,field+' photo alt',240);
  if(kind==='BOOLEAN'){
    if(typeof value!=='boolean')throw Error(field+': use a checkbox.');
    return value;
  }
  const text=matrixMyWellnessPlainV1_(String(value==null?'':value),field,Math.min(5000,def.maxLength||5000));
  if(def.kind==='required'&&!text.trim())throw Error(field+': cannot be empty.');
  if(def.kind==='order')matrixMyWellnessNumberV1_(text,field,true);
  if(def.kind==='money')matrixMyWellnessNumberV1_(text,field);
  if(def.kind==='color'&&!/^#[0-9A-Fa-f]{6}$/.test(text))throw Error(field+': use a six-digit hex color.');
  if(def.kind==='opacity'){
    if(!/^(?:0(?:\.\d+)?|1(?:\.0+)?)$/.test(text))throw Error(field+': use a number from 0 to 1.');
  }
  if(def.enum&&Array.isArray(def.enum)&&!def.enum.includes(text))throw Error(field+': choose a supported value.');
  if(def.min!=null||def.max!=null){
    const n=Number(text);if(!text||!Number.isFinite(n)||(def.min!=null&&n<def.min)||(def.max!=null&&n>def.max))throw Error(field+': value is outside the supported range.');
  }
  if(def.kind==='group'&&!['care','wellness','more'].includes(text))throw Error(field+': unsupported care group.');
  if(def.kind==='sectionType'&&!['carousel','how','memberships','directory','faq','close'].includes(text))throw Error(field+': unsupported section type.');
  if(def.kind==='period'&&!['monthly','annual'].includes(text))throw Error(field+': unsupported period.');
  if(def.kind==='id'&&!/^[a-z0-9][a-z0-9-]{0,62}$/.test(text))throw Error(field+': unsupported identifier.');
  if(def.kind==='slug'&&(!/^\/[a-z0-9][a-z0-9/-]*$/.test(text)||text.includes('//')||text==='/my-wellness'))throw Error(field+': invalid public route.');
  if(def.kind==='lines'&&!text.split(/\r?\n/).some(x=>x.trim()))throw Error(field+': at least one benefit is required.');
  if(def.kind==='font'&&!/^https:\/\/cdn\.jsdelivr\.net\/gh\/MatrixMassageBodywork-droid\/matrix-wix-components@[a-f0-9]{40}\/[^\s<>]+\.woff2?(?:[?#][^\s<>]*)?$/.test(text))throw Error(field+': use an approved immutable MATRIX font URL.');
  if(kind==='URL'){
    // CTA and checkout rows must remain on MATRIX; only the existing SMS/anchor
    // forms are permitted for normal calls to action. No external intake link.
    if(def.kind==='checkout'||!text.startsWith('#')&&!text.startsWith('sms:'))MATRIX_LANDING_CORE_V1.href(text,true);
    else MATRIX_LANDING_CORE_V1.href(text);
  }
  if(kind==='PHOTO'){
    MATRIX_LANDING_CORE_V1.image(text);
    const approved=MATRIX_MY_WELLNESS_APPROVED_ASSETS_V1[field]||[];
    if(text&&!/^https:\/\/static\.wixstatic\.com\/media\//.test(text)&&!approved.includes(text))throw Error(field+': use a served Wix media image or an explicitly approved MATRIX asset.');
    if(def.kind==='photoRequired'&&!text)throw Error(field+': an image is required.');
    if(/^services\./.test(field)&&text&&!alt.trim())throw Error(field+': a service image needs descriptive alt text.');
  }
  return text;
}
function matrixMyWellnessPricingV1_(fields){
  const prices={metabolic:99,skin:149,scalp:179,annual:99};
  const terms={'12':{fee:0,recapture:99},'6':{fee:49,recapture:50},'3':{fee:74,recapture:25},monthly:{fee:99,recapture:0}};
  for(const id of Object.keys(prices)){
    const periodKey='memberships.'+id+'.period';
    if(Number(fields['memberships.'+id+'.price'])!==prices[id]||(Object.prototype.hasOwnProperty.call(fields,periodKey)&&fields[periodKey]!==(id==='annual'?'annual':'monthly')))throw Error('The '+id+' display price/period must match the approved membership specification.');
  }
  for(const id of Object.keys(terms))for(const field of ['fee','recapture']){
    if(Number(fields['commitments.'+id+'.'+field])!==terms[id][field])throw Error('The '+id+' commitment display must match the approved membership specification.');
  }
}
function matrixMyWellnessAppendV1_(ss,snapshot,validateOnly=false){
  if(!ss||ss.getId()!==MATRIX_PROMO_SHEET)throw Error('Wrong MyWellness workbook.');
  const cfg=MATRIX_MY_WELLNESS_V1;
  if(!cfg.sourceEnabled&&!validateOnly)return snapshot;
  const rows=matrixMyWellnessRowsV1_(ss,cfg.contentTab,cfg.maxContent);
  const linkRows=matrixMyWellnessRowsV1_(ss,cfg.linksTab,cfg.maxLinks)||[];
  if(!rows||!rows.length){
    if(linkRows.some(x=>x.r[0]===true))throw Error('MyWellness links require a complete MyWellness content record.');
    return snapshot;
  }
  // Dedicated source tabs are authoritative for this page. Never merge duplicate
  // rows from legacy Landing Page tabs or change any legacy record.
  for(const key of ['pages','content','offers','links','schedules','pickups']){
    if((snapshot[key]||[]).some(x=>x.page===cfg.page))throw Error('Keep MyWellness rows in their dedicated source tabs only.');
  }
  const content=[],links=[],fields=Object.create(null),seen=new Set();
  for(const {r,row} of rows){
    try{
      if(r[0]!==cfg.page||r[1]!==cfg.version)throw Error('Page and Version must remain '+cfg.page+' / '+cfg.version+'.');
      const field=String(r[2]||''),kind=String(r[3]||''),alt=String(r[5]||'');
      if(seen.has(field))throw Error('Duplicate field '+field+'.');
      const value=matrixMyWellnessFieldV1_(field,kind,r[4],alt);seen.add(field);fields[field]=value;
      content.push({page:cfg.page,version:cfg.version,field,kind,value,alt});
    }catch(error){throw Error(cfg.contentTab+' row '+row+': '+error.message);}
  }
  for(const field of Object.keys(MATRIX_MY_WELLNESS_FIELDS_V1))if(MATRIX_MY_WELLNESS_FIELDS_V1[field].required!==false&&!seen.has(field))throw Error(cfg.contentTab+': missing required field '+field+'.');
  matrixMyWellnessPricingV1_(fields);
  const slugSet=new Set();
  for(const field of Object.keys(fields))if(/^services\.[^.]+\.slug$/.test(field)){
    if(slugSet.has(fields[field]))throw Error('Use a unique public route for each MyWellness service.');slugSet.add(fields[field]);
  }
  const ranges=Object.create(null);
  for(const {r,row} of linkRows){
    try{
      if(r[0]!==true&&r[0]!==false&&r[0]!=='')throw Error('Use the Enabled checkbox.');
      if(r[0]!==true)continue;
      if(r[1]!==cfg.page||(r[2]!==cfg.version&&r[2]!==''))throw Error('Use the MyWellness page and version.');
      if(r[4]!==''&&r[4]!=null)throw Error('MyWellness inline links do not use Offer ID.');
      const field=String(r[3]||''),words=matrixMyWellnessPlainV1_(String(r[5]||''),'Exact words',200),destination=String(r[6]||'');
      const def=MATRIX_MY_WELLNESS_FIELDS_V1[field],source=fields[field];
      if(!def||!['text','required','lines'].includes(def.kind)||typeof source!=='string'||!words)throw Error('Choose a plain text field and nonempty exact words.');
      const start=source.indexOf(words);if(start<0||source.indexOf(words,start+1)!==-1)throw Error('Exact words must appear once in the selected field.');
      matrixMyWellnessPlainV1_(destination,'Destination',2048);MATRIX_LANDING_CORE_V1.href(destination,true);
      const end=start+words.length,used=ranges[field]||[];
      if(used.some(x=>start<x.end&&x.start<end))throw Error('Inline link ranges must not overlap.');
      used.push({start,end});ranges[field]=used;
      links.push({enabled:true,page:cfg.page,version:r[2]||'',field,offerId:'',words,destination});
    }catch(error){throw Error(cfg.linksTab+' row '+row+': '+error.message);}
  }
  const page={page:cfg.page,url:cfg.url,mode:'MANUAL',manualVersion:cfg.version,fallbackVersion:cfg.version,overrideVersion:'',overrideUntil:'',seoTitle:fields['copy.seoTitle'],seoDescription:fields['copy.seoDescription']};
  // Validate the complete addition before touching the caller's in-memory arrays.
  // Zero offers, schedules and pickups; no Square action can originate here.
  const addition=MATRIX_LANDING_CORE_V1.cleanSnapshot({version:1,pages:[page],schedules:[],content,offers:[],links,pickups:[]});
  snapshot.pages.push(...addition.pages);snapshot.content.push(...addition.content);snapshot.links.push(...addition.links);
  return snapshot;
}
function matrixMyWellnessReadOnlyPreviewV1(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  const snapshot={version:1,pages:[],schedules:[],content:[],offers:[],links:[],pickups:[]};
  matrixMyWellnessAppendV1_(ss,snapshot,true);
  const result={valid:snapshot.pages.length===1,page:MATRIX_MY_WELLNESS_V1.page,contentFields:snapshot.content.length,inlineLinks:snapshot.links.length,sourceEnabled:MATRIX_MY_WELLNESS_V1.sourceEnabled,externalWrites:0};
  console.log(JSON.stringify(result));return result;
}
