/* MATRIX Virtual Care Guide + Compare — pure public-marketing renderer compiler.
   Strict text only. Does not modify checkout, member entitlement or provider state. */
const PAGE_TYPES=new Set(['virtual-care-options','compare-wellness-plans']);
const MAX_FIELD=5000;
const FAQ_BINDINGS=[{"question":[["combos.summary.001","Can I explore care without using health insurance?"]],"answer":[["combos.text.018","Yes. MATRIX helps you explore self-pay virtual care pathways alongside your wellness memberships. Each option has its own services and eligibility."]]},{"question":[["combos.summary.002","Can I join MATRIX without a monthly studio commitment?"]],"answer":[["combos.text.019","Yes. The Annual Wellness Portal Pass is $99 per year and includes access to the MATRIX wellness ecosystem, a complimentary annual Hands-Free Biotech Circuit, and available virtual care pathways."]]},{"question":[["combos.summary.003","What is included with the Skin and Scalp memberships?"]],"answer":[["combos.text.020","Skin Collective includes a monthly Custom Facial, two Hands-Free Biotech Boosters, and virtual dermatology member benefits. Scalp Ritual includes a monthly Signature Japanese Head Spa, two Biotech sessions, and hair, scalp and dermatology member benefits."]]},{"question":[["combos.summary.004","Can I use HSA or FSA funds for virtual care?"]],"answer":[["combos.text.021","HSA/FSA eligibility depends on the qualifying medical service and your account rules. Check with your plan administrator for the specific expense."]]},{"question":[["combos.summary.005","Can my primary care clinician order labs and prescriptions?"]],"answer":[["combos.text.022","Yes, when medically appropriate. Primary Care offers a dedicated provider relationship, lab ordering and results review, and coordinated ongoing care. Some family plans include an annual wellness lab benefit."]]},{"question":[["combos.summary.006","Is virtual urgent care right for an emergency?"]],"answer":[["combos.text.023","No. If you may be having a medical emergency, call 911 or seek emergency care immediately. Virtual urgent care is for appropriate non-emergency concerns."]]},{"question":[["combos.summary.007","What types of mental health support can I explore?"]],"answer":[["combos.text.024","Explore behavioral health, counseling resources, and available professional consultations. The exact services depend on the care option you select."]]},{"question":[["combos.summary.008","Where are MATRIX studio appointments held?"]],"answer":[["combos.text.025","In-person Matrix Massage & Bodywork wellness appointments are in Salem, Wisconsin, welcoming clients from Paddock Lake, Bristol, Twin Lakes, Kenosha and surrounding communities. Virtual medical care is provided separately by licensed clinicians where available."]]}];
const safeLink=x=>typeof x==='string'&&x.length<1000&&( /^\/(?!\/)[-a-z0-9/#?=&%_.]+$/i.test(x)||/^https:\/\/www\.matrixmassage\.net\/[a-z0-9/#?=&%_.-]+$/i.test(x)||/^sms:\+\d+$/.test(x)||/^tel:\d+$/.test(x)||/^#[-a-z0-9]+$/.test(x));
const safeImage=x=>typeof x==='string'&&x.length<1000&&/^https:\/\/(?:cdn\.jsdelivr\.net|static\.wixstatic\.com)\//i.test(x);
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
function cleanFields(fields){
  if(!fields||typeof fields!=='object'||Array.isArray(fields))return Object.freeze({});
  const out={};
  for(const [key,value] of Object.entries(fields)){
    if(!/^[a-z0-9][a-z0-9.\-]{0,100}$/i.test(key)||typeof value!=='string'||value.length>MAX_FIELD)continue;
    if((key.includes('.link.')||key.startsWith('links.')||key.endsWith('.url'))&&!safeLink(value)&&!safeImage(value))continue;
    if(key.endsWith('.src')&&!safeImage(value))continue;
    if(/\.price$/.test(key)&&(!/^\d{1,4}(?:\.\d{1,2})?$/.test(value)||Number(value)>2000))continue;
    if(/\.features$/.test(key)&&!/^[-a-zA-Z0-9]+(?:,[-a-zA-Z0-9]+)*$/.test(value))continue;
    out[key]=value;
  }
  return out;
}
export function compileGuideSeoHtml(html,untrustedFields){
  const fields=cleanFields(untrustedFields);
  let result=String(html);
  result=result.replace(/(<(span|b|strong)\b[^>]*data-matrix-field="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,(match,open,tag,key,old,close)=>{
    if(!Object.prototype.hasOwnProperty.call(fields,key))return match;
    let value=fields[key];
    if(key.endsWith('.price'))value='$'+value;
    return open+esc(value)+close;
  });
  result=result.replace(/<a\b[^>]*>/g,open=>{
    const m=open.match(/data-matrix-href-field="([^"]+)"/);
    if(!m||!safeLink(fields[m[1]]))return open;
    return open.replace(/href="[^"]*"/,'href="'+esc(fields[m[1]])+'"');
  });
  result=result.replace(/<img\b[^>]*>/g,open=>{
    const src=open.match(/data-matrix-src-field="([^"]+)"/),alt=open.match(/data-matrix-alt-field="([^"]+)"/);
    if(src&&safeImage(fields[src[1]]))open=open.replace(/src="[^"]*"/,'src="'+esc(fields[src[1]])+'"');
    if(alt&&typeof fields[alt[1]]==='string'&&fields[alt[1]].length<240)open=open.replace(/alt="[^"]*"/,'alt="'+esc(fields[alt[1]])+'"');
    return open;
  });
  return result;
}
// Keeps Google/Wix FAQ JSON-LD answers identical to each displayed, edited answer.
export function renderGuideFaqSchema(originalSchema,fields,page){
  if(!PAGE_TYPES.has(page))return [];
  const output=JSON.parse(JSON.stringify(Array.isArray(originalSchema)?originalSchema:[]));
  if(page!=='virtual-care-options')return output;
  const faq=output.find(x=>x&&x['@type']==='FAQPage');
  if(!faq||!Array.isArray(faq.mainEntity)||faq.mainEntity.length!==FAQ_BINDINGS.length)return output;
  const clean=cleanFields(fields);
  function apply(text,parts){
    let result=String(text);
    for(const [key,from] of parts){
      if(Object.prototype.hasOwnProperty.call(clean,key)&&typeof clean[key]==='string'&&from)result=result.replace(from,clean[key]);
    }
    return result;
  }
  faq.mainEntity.forEach((row,i)=>{
    row.name=apply(row.name,FAQ_BINDINGS[i].question);
    if(row.acceptedAnswer)row.acceptedAnswer.text=apply(row.acceptedAnswer.text,FAQ_BINDINGS[i].answer);
  });
  return output;
}
export function validatePublicWellnessGuide(view,page){
  if(!PAGE_TYPES.has(page)||!view||view.page!==page||view.version!==(page==='virtual-care-options'?'guide-r2':'compare-r1')||!view.fields||typeof view.fields!=='object'||Array.isArray(view.fields)||view.offers?.length)return null;
  return {valid:true,enabled:true,page,fields:cleanFields(view.fields),revision:view.revision||''};
}
