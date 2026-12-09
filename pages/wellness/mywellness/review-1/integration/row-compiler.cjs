'use strict';

// Pure marketing-content compiler. No network, billing, customer or clinical APIs.
const PAGE = 'mywellness';
const VERSION = 'mywellness-r1';
const CONTENT_HEADERS = ['Page','Version','Field','Type','Value','Photo alt','Notes'];
const LINK_HEADERS = ['Enabled','Page','Version','Field','Offer ID','Exact words','Destination','Notes'];
const PREVIEW = /^preview/i;
const ID = /^[a-z0-9][a-z0-9-]{0,62}$/;
const FORBIDDEN = /leg\s*up\s*rx|health\.matrixmassage\.net/i;
const PROTO = new Set(['__proto__','prototype','constructor']);
const SECTION_TYPES = new Set(['carousel','how','memberships','directory','faq','close']);
const DEFINITIONS = Object.freeze({
  sections:{type:'sectionType',order:'order',visible:'bool',eyebrow:'text',title:'text',intro:'text'},
  services:{group:'group',order:'order',visible:'bool',title:'required',eyebrow:'text',summary:'required',detailTitle:'required',detailBody:'required',localTitle:'text',localBody:'text',ctaLabel:'required',ctaHref:'cta',imageUrl:'photo',icon:'id',slug:'slug',seoTitle:'required',seoDescription:'required'},
  memberships:{order:'order',visible:'bool',title:'required',fullName:'required',eyebrow:'text',price:'money',period:'period',summary:'required',benefits:'lines',ctaLabel:'required'},
  commitments:{label:'required',fee:'money',recapture:'money'},
  faqs:{order:'order',visible:'bool',question:'required',answer:'required'}
});
const ASSETS = {logo:'photoRequired',water:'photoRequired',font:'font'};
const APPROVED = Object.freeze({metabolic:99,skin:149,scalp:179,annual:99});
const TERMS = Object.freeze({'12':{fee:0,recapture:99},'6':{fee:49,recapture:50},'3':{fee:74,recapture:25},monthly:{fee:99,recapture:0}});

function fail(message) { throw new Error('MyWellness content: '+message); }
function own(obj,key) { return Object.prototype.hasOwnProperty.call(obj,key); }
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function plain(value,label) {
  if (typeof value !== 'string') fail(label+' must be text');
  if (value.length>5000) fail(label+' is too long');
  if (/[<>]/.test(value)) fail(label+' must be plain text, without HTML');
  if (FORBIDDEN.test(value)) fail(label+' contains a prohibited public provider name or intake domain');
  return value;
}
function publicUrl(value,label,kind,empty) {
  plain(value,label);
  if (!value && empty) return '';
  if (!value || /[\u0000-\u0020\u007f\\]/.test(value)) fail(label+' has an invalid URL');
  if (kind==='cta' && /^#[a-zA-Z][a-zA-Z0-9_-]*$/.test(value)) return value;
  if (kind==='cta' && value==='sms:+12629399325') return value;
  let u; try {u=new URL(value);} catch (_) {fail(label+' has an invalid URL');}
  if (u.protocol!=='https:' || u.username || u.password || u.port) fail(label+' requires plain HTTPS');
  if (kind==='cta' && !['matrixmassage.net','www.matrixmassage.net'].includes(u.hostname.toLowerCase())) fail(label+' must stay on MATRIX (or use an approved anchor/text link)');
  if (kind==='asset' && !['static.wixstatic.com','cdn.jsdelivr.net'].includes(u.hostname.toLowerCase())) fail(label+' asset host is not approved');
  if (kind==='asset' && u.hostname==='cdn.jsdelivr.net' && !/^\/gh\/MatrixMassageBodywork-droid\/matrix-wix-components@[a-f0-9]{40}\//.test(u.pathname)) fail(label+' needs an immutable MATRIX asset pin');
  if (kind==='inline' && !['matrixmassage.net','www.matrixmassage.net'].includes(u.hostname.toLowerCase())) fail(label+' must be an absolute MATRIX HTTPS URL');
  if (kind==='checkout' && !['www.matrixmassage.net','matrixmassage.net'].includes(u.hostname.toLowerCase())) fail(label+' checkout must be a verified MATRIX URL');
  return value;
}
function typeOf(kind,value) {
  if (kind==='bool') return 'BOOLEAN';
  if (kind==='photo'||kind==='photoRequired') return 'PHOTO';
  if (kind==='cta') return 'URL';
  if (kind==='checkout') return value ? 'URL':'TEXT';
  return 'TEXT';
}
function parse(kind,value,label) {
  if(kind==='bool') {
    if(value===true||value==='TRUE'||value==='true')return true;
    if(value===false||value==='FALSE'||value==='false')return false;
    fail(label+' must be TRUE or FALSE');
  }
  const text=typeof value==='number' ? String(value):value;
  plain(text,label);
  if(kind==='order'||kind==='money') {
    if(!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(text)) fail(label+' must be a finite nonnegative number');
    const n=Number(text);if(!Number.isFinite(n)||n>100000||(kind==='order'&&!Number.isInteger(n)))fail(label+' has an invalid numeric value');return n;
  }
  if(kind==='required'&&!text.trim())fail(label+' cannot be empty');
  if(kind==='cta')return publicUrl(text,label,'cta',false);
  if(kind==='photo'||kind==='photoRequired')return publicUrl(text,label,'asset',kind==='photo');
  if(kind==='font')return publicUrl(text,label,'asset',false);
  if(kind==='checkout')return publicUrl(text,label,'checkout',true);
  if(kind==='slug'&&(!/^\/[a-z0-9][a-z0-9/-]*$/.test(text)||text.includes('//')||text==='/my-wellness'))fail(label+' must be a public root path');
  if(kind==='id'&&!ID.test(text))fail(label+' has an invalid identifier');
  if(kind==='group'&&!['care','wellness','more'].includes(text))fail(label+' group must be care, wellness or more');
  if(kind==='sectionType'&&!SECTION_TYPES.has(text))fail(label+' section type is unsupported');
  if(kind==='period'&&!['monthly','annual'].includes(text))fail(label+' period is unsupported');
  if(kind==='lines'){const lines=text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!lines.length)fail(label+' needs at least one benefit');return lines;}
  return text;
}
function rowKind(field,defaults) {
  if(typeof field!=='string'||field.length>80||field.split('.').some(x=>PROTO.has(x)))fail('invalid or protected field key '+String(field));
  const p=field.split('.');
  if(p[0]==='assets'&&p.length===2&&own(ASSETS,p[1]))return {family:'assets',name:p[1],kind:ASSETS[p[1]]};
  if(p[0]==='copy'&&p.length===2&&own(defaults.copy||{},p[1])&&!PREVIEW.test(p[1]))return {family:'copy',name:p[1],kind:/Href$/.test(p[1])?'cta':'text'};
  if(!own(DEFINITIONS,p[0])||!ID.test(p[1]||''))fail('unknown field '+field);
  if(p[0]==='memberships'&&p.length===4&&p[2]==='checkoutUrls'&&['12','6','3','monthly','annual'].includes(p[3]))return {family:p[0],id:p[1],name:'checkoutUrls',term:p[3],kind:'checkout'};
  if(p.length!==3||!own(DEFINITIONS[p[0]],p[2]))fail('unknown field '+field);
  return {family:p[0],id:p[1],name:p[2],kind:DEFINITIONS[p[0]][p[2]]};
}
function flattenContent(content,options={}) {
  const rows=[], page=options.page||PAGE, version=options.version||VERSION;
  const add=(field,kind,value,alt='',note='')=>rows.push([page,version,field,typeOf(kind,value),Array.isArray(value)?value.join('\n'):value,alt,note]);
  for(const key of Object.keys(ASSETS))add('assets.'+key,ASSETS[key],content.assets[key],'',key==='font'?'Approved font URL; change only to an approved served font.':'Public image URL.');
  for(const key of Object.keys(content.copy))if(!PREVIEW.test(key))add('copy.'+key,/Href$/.test(key)?'cta':'text',content.copy[key]);
  for(const family of Object.keys(DEFINITIONS))for(const item of content[family]||[]){
    if(!ID.test(item.id))fail(family+' item ID is invalid');
    for(const key of Object.keys(DEFINITIONS[family]))add(family+'.'+item.id+'.'+key,DEFINITIONS[family][key],item[key],key==='imageUrl'?item.imageAlt||'':'',key==='price'?'DISPLAY ONLY. Does not change a Wix plan charge.':key==='slug'?'Route identity. Requires approved URL migration before changing a live path.':'');
    if(family==='memberships')for(const term of Object.keys(item.checkoutUrls||{}))add(family+'.'+item.id+'.checkoutUrls.'+term,'checkout',item.checkoutUrls[term],'','Pending native plan verification. Sheet cells cannot enable checkout.');
  }
  return rows;
}
function compileRows(rows,options={}) {
  if(!Array.isArray(rows))fail('content rows must be an array');
  const defaults=options.defaults;if(!defaults||defaults.schemaVersion!==1)fail('known schemaVersion 1 defaults are required');
  const page=options.page||PAGE,version=options.version||VERSION, seen=new Set();
  const maps={};for(const family of Object.keys(DEFINITIONS))maps[family]=new Map();
  const out={schemaVersion:1,revision:options.revision||defaults.revision,assets:{},copy:{},sections:[],services:[],memberships:[],commitments:[],faqs:[],checkoutEnabled:false};
  for(let i=0;i<rows.length;i++){
    const row=rows[i];if(!Array.isArray(row)||row.length>7)fail('row '+(i+1)+' must have seven or fewer cells');
    if(row.every(x=>x===''||x===null||x===undefined))continue;
    if(row[0]==='Page'&&row[2]==='Field')continue;
    if(row[0]!==page||row[1]!==version)continue;
    const [,,field,type,value,photoAlt='']=row;
    if(seen.has(field))fail('duplicate field '+field);seen.add(field);
    const def=rowKind(field,defaults),expected=typeOf(def.kind,value);
    if(type!==expected)fail(field+' expects type '+expected);
    const parsed=parse(def.kind,value,field);plain(String(photoAlt),field+' photo alt');
    if(def.family==='assets'||def.family==='copy'){out[def.family][def.name]=parsed;continue;}
    if(!maps[def.family].has(def.id))maps[def.family].set(def.id,{id:def.id});
    const item=maps[def.family].get(def.id);
    if(def.term){if(!item.checkoutUrls)item.checkoutUrls={};item.checkoutUrls[def.term]=parsed;}
    else item[def.name]=parsed;
    if(def.family==='services'&&def.name==='imageUrl')item.imageAlt=String(photoAlt);
  }
  for(const name of Object.keys(ASSETS))if(!own(out.assets,name))fail('missing assets.'+name);
  for(const name of Object.keys(defaults.copy||{}))if(!PREVIEW.test(name)&&!own(out.copy,name))fail('missing copy.'+name);
  // Preview labels remain local defaults only when explicitly requested for a proof.
  if(options.includePreviewDefaults===true)for(const name of Object.keys(defaults.copy||{}))if(PREVIEW.test(name))out.copy[name]=defaults.copy[name];
  for(const family of Object.keys(DEFINITIONS)){
    out[family]=Array.from(maps[family].values());if(!out[family].length)fail('missing '+family+' records');
    for(const item of out[family])for(const name of Object.keys(DEFINITIONS[family]))if(!own(item,name))fail('incomplete '+family+'.'+item.id+': missing '+name);
  }
  const slugs=new Set();for(const service of out.services){if(slugs.has(service.slug))fail('duplicate service slug '+service.slug);slugs.add(service.slug);if(service.imageUrl&&!service.imageAlt.trim())fail(service.id+' photo needs alt text');}
  validatePricing(out);
  const confirmed=options.verifiedNativeEnrollment===true;
  for(const membership of out.memberships){
    const terms=membership.period==='annual'?['annual']:['12','6','3','monthly'];
    if(!membership.checkoutUrls||Object.keys(membership.checkoutUrls).length!==terms.length||terms.some(x=>!own(membership.checkoutUrls,x)))fail('incomplete checkout mapping for '+membership.id);
    membership.checkoutUrls={};
    for(const term of terms){
      const url=confirmed&&options.checkoutBindings&&options.checkoutBindings[membership.id]&&options.checkoutBindings[membership.id][term];
      if(confirmed&&!url)fail('verified binding missing '+membership.id+'.'+term);
      membership.checkoutUrls[term]=confirmed?publicUrl(url,'verified '+membership.id+'.'+term,'checkout',false):'';
    }
  }
  out.checkoutEnabled=confirmed;
  return out;
}
function validatePricing(config) {
  if(config.memberships.length!==4||config.commitments.length!==4)fail('R4 requires four membership families and four commitment terms');
  const ms=new Map(config.memberships.map(x=>[x.id,x])),cs=new Map(config.commitments.map(x=>[x.id,x]));
  if(ms.size!==4||cs.size!==4)fail('duplicate pricing IDs');
  for(const id of Object.keys(APPROVED)){const m=ms.get(id);if(!m||m.price!==APPROVED[id]||m.period!==(id==='annual'?'annual':'monthly'))fail('R4 display price/period mismatch for '+id);}
  for(const id of Object.keys(TERMS)){const c=cs.get(id);if(!c||c.fee!==TERMS[id].fee||c.recapture!==TERMS[id].recapture)fail('R4 fee/recapture mismatch for '+id);}
  const result=[];for(const id of ['metabolic','skin','scalp'])for(const term of ['12','6','3','monthly'])result.push({family:id,term,dues:ms.get(id).price,fee:cs.get(term).fee,firstPayment:ms.get(id).price+cs.get(term).fee});
  result.push({family:'annual',term:'annual',dues:99,fee:0,firstPayment:99});return result;
}
function resolveText(config,field) {
  const p=field.split('.');if(p.some(x=>PROTO.has(x)))fail('protected inline link field');
  let value;if(p[0]==='copy'&&p.length===2&&own(config.copy,p[1]))value=config.copy[p[1]];
  else if(own(DEFINITIONS,p[0])&&p.length===3&&own(DEFINITIONS[p[0]],p[2])){const item=config[p[0]].find(x=>x.id===p[1]);value=item&&item[p[2]];}
  if(typeof value!=='string')fail('inline link field is not a plain text field: '+field);return value;
}
function compileLinks(rows,config,options={}) {
  const page=options.page||PAGE,version=options.version||VERSION,result=[],used=new Set(),ranges=new Map();
  if(!Array.isArray(rows))fail('inline link rows must be an array');
  for(let i=0;i<rows.length;i++){
    const r=rows[i];if(!Array.isArray(r)||r.length>8)fail('invalid link row '+(i+1));
    if(r[0]==='Enabled')continue;
    if(r[0]!==true&&r[0]!=='TRUE'&&r[0]!=='true')continue;
    if(r[1]!==page||(r[2]&&r[2]!==version))continue;
    const field=r[3],phrase=r[5],href=r[6];
    if(r[4])fail('MyWellness inline links do not use Offer ID');
    plain(phrase,'exact words');if(!phrase)fail('exact words cannot be empty');
    const source=resolveText(config,field),count=source.split(phrase).length-1;
    if(count!==1)fail('exact words must appear once in '+field+'; found '+count);
    publicUrl(href,'inline destination','inline',false);
    const key=field+'\n'+phrase;if(used.has(key))fail('duplicate inline link');used.add(key);
    const start=source.indexOf(phrase),end=start+phrase.length,prior=ranges.get(field)||[];
    if(prior.some(range=>start<range.end&&end>range.start))fail('overlapping inline links in '+field);
    prior.push({start,end});ranges.set(field,prior);
    result.push({field,exactWords:phrase,href});
  }
  return result;
}
function makeImport(content,options={}) {
  const rows=flattenContent(content,options);
  return {status:'DRAFT / NOT CONNECTED',spreadsheetId:'1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg',page:options.page||PAGE,version:options.version||VERSION,
    tabs:[{title:'MyWellness Content',headers:CONTENT_HEADERS,headerRow:4,firstDataRow:5,rows},{title:'MyWellness Links',headers:LINK_HEADERS,headerRow:4,firstDataRow:5,rows:[]}],
    controls:{checkoutEnabled:false,existingTabs:'PRESERVE ALL',existingWriterActivation:false},
    fieldManifest:rows.map(r=>{const def=rowKind(r[2],content);return {field:r[2],type:r[3],kind:def.kind,maxLength:5000,number:['order','money'].includes(def.kind),integer:def.kind==='order',min:['order','money'].includes(def.kind)?0:null,max:['order','money'].includes(def.kind)?100000:null,photoAltTarget:/^services\.[^.]+\.imageUrl$/.test(r[2])?r[2].replace(/imageUrl$/,'imageAlt'):null};})};
}

function compilePublicView(view,options={}) {
  if(!view||view.page!==PAGE||view.version!==VERSION||!view.fields||typeof view.fields!=='object'||Array.isArray(view.fields))fail('unexpected public view page, version or fields');
  if(view.offers&&view.offers.length)fail('MyWellness does not consume commercial offer rows');
  const rows=[],keys=Object.keys(view.fields).sort(),defaults=options.defaults;
  for(const field of keys){
    if(field.endsWith('.alt')){
      const parent=field.slice(0,-4),def=rowKind(parent,defaults);
      if(!['photo','photoRequired'].includes(def.kind)||!own(view.fields,parent))fail('orphan image alt '+field);
      plain(view.fields[field],field);continue;
    }
    const def=rowKind(field,defaults),value=view.fields[field];
    rows.push([PAGE,VERSION,field,typeOf(def.kind,value),value,own(view.fields,field+'.alt')?view.fields[field+'.alt']:'','']);
  }
  const stable=JSON.stringify(keys.map(key=>[key,view.fields[key]]));let hash=2166136261;
  for(let i=0;i<stable.length;i++){hash^=stable.charCodeAt(i);hash=Math.imul(hash,16777619);}
  const config=compileRows(rows,{...options,revision:VERSION+'-'+(hash>>>0).toString(16)});
  const pageKey=options.pageKey||'hub';if(pageKey!=='hub'&&!config.services.some(s=>s.id===pageKey))fail('unknown public service view '+pageKey);
  const links=(view.links||[]).map(link=>[true,PAGE,VERSION,link.field,link.offerId||'',link.words,link.destination,'']);
  if(links.length)config.inlineLinks=compileLinks(links,config);
  return config;
}

module.exports={PAGE,VERSION,CONTENT_HEADERS,LINK_HEADERS,DEFINITIONS,ASSETS,flattenContent,compileRows,compilePublicView,compileLinks,validatePricing,makeImport};
