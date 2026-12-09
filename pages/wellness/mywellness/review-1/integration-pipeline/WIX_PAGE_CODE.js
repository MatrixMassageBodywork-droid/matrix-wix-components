import {activeMyWellness,previewMyWellness} from 'backend/matrixLandingPages.web';
import {compilePublicView,compileRows,flattenContent} from 'public/matrixMyWellnessContentCompiler';
import {render,validateContent} from 'public/matrixMyWellnessTemplates';
import {myWellnessDefaults} from 'public/matrixMyWellnessDefaults';
import wixWindowFrontend from 'wix-window-frontend';
import wixSeoFrontend from 'wix-seo-frontend';

// The reviewed route-binding manifest supplies this single literal per native
// Wix page. Do not derive it from an arbitrary caller-controlled query string.
const PAGE_KEY='hub';
const originalMeta=Array.isArray(wixSeoFrontend.metaTags)?wixSeoFrontend.metaTags:[];
const originalStructured=Array.isArray(wixSeoFrontend.structuredData)?wixSeoFrontend.structuredData:[];
const ownMeta=new Set(['description','og:title','og:description','twitter:title','twitter:description']);
const OWN_FAQ_ID='https://www.matrixmassage.net/mywellness#faq';
function preserveUnrelatedSchema(items){
  return items.flatMap(item=>{
    if(item&&item['@id']===OWN_FAQ_ID)return [];
    if(item&&Array.isArray(item['@graph']))return [{...item,'@graph':preserveUnrelatedSchema(item['@graph'])}];
    return [item];
  });
}
function currentFaqSchema(config){
  if(PAGE_KEY!=='hub'||!config.sections.some(s=>s.type==='faq'&&s.visible!==false))return [];
  const faqs=config.faqs.filter(f=>f.visible!==false).sort((a,b)=>a.order-b.order);
  if(!faqs.length)return [];
  return [{'@context':'https://schema.org','@type':'FAQPage','@id':OWN_FAQ_ID,
    mainEntity:faqs.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))}];
}

$w.onReady(async function(){
  const element=$w('#matrixMyWellnessPage');
  const browser=wixWindowFrontend.rendering.env==='browser';
  const read=wixWindowFrontend.viewMode==='Preview'?previewMyWellness:activeMyWellness;
  let last='',lastGood=null,pollTimer,inFlight=false,refreshAgain=false;
  element.setAttribute('page-key',PAGE_KEY);

  function fallback(){
    // This is the reviewed marketing snapshot, never an enrollment entitlement.
    // Spreadsheet data cannot enable checkout or grant clinical portal access.
    return compileRows(flattenContent(myWellnessDefaults),{defaults:myWellnessDefaults,verifiedNativeEnrollment:false});
  }
  async function apply(config){
    config=validateContent(config);
    const serialized=JSON.stringify(config);if(serialized===last)return;
    // The same validated config and renderer supply native SEO and visible HTML.
    element.seoMarkup=render(config,PAGE_KEY);
    element.setAttribute('content',serialized);
    const service=PAGE_KEY==='hub'?null:config.services.find(s=>s.id===PAGE_KEY);
    const hidden=service&&service.visible===false;
    const title=(hidden?config.copy.directoryTitle:service?service.seoTitle:config.copy.seoTitle).slice(0,160);
    const description=(hidden?config.copy.directoryIntro:service?service.seoDescription:config.copy.seoDescription).slice(0,400);
    const preserved=originalMeta.filter(t=>!ownMeta.has(t.name||t.property));
    await Promise.allSettled([
      wixSeoFrontend.setTitle(title),
      wixSeoFrontend.setMetaTags([...preserved,{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{name:'twitter:title',content:title},{name:'twitter:description',content:description}]),
      wixSeoFrontend.setStructuredData([...preserveUnrelatedSchema(originalStructured),...currentFaqSchema(config)])
    ]);
    last=serialized;
  }
  async function readBounded(){
    if(!browser)return read();
    let timeout;
    try{return await Promise.race([read(),new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('MyWellness refresh timed out.')),10000);})]);}
    finally{clearTimeout(timeout);}
  }
  function queuePoll(delay=30000){
    if(browser){clearTimeout(pollTimer);pollTimer=setTimeout(refresh,delay);}
  }
  async function refresh(){
    if(inFlight){refreshAgain=true;return;}
    inFlight=true;
    try{
      const view=await readBounded();
      const config=compilePublicView(view,{defaults:myWellnessDefaults,pageKey:PAGE_KEY,verifiedNativeEnrollment:false});
      // A deliberate visibility=false is a valid current record. The renderer
      // produces its neutral page; it must never revive the old service fallback.
      await apply(config);lastGood=config;
    }catch{
      // A transient refresh failure keeps the last validated session content.
      // On an initial outage the reviewed snapshot is used, with checkout off.
      await apply(lastGood||fallback());
    }finally{
      inFlight=false;queuePoll(refreshAgain?250:30000);refreshAgain=false;
    }
  }
  await refresh();
});
