// Current release-4 hub adapter. Install only after the matching native page,
// backend/public modules and source hashes are reconciled. No enrollment writes.
import {loadMyWellnessConfig} from 'public/matrixMyWellnessData';
import {render,validateContent,renderFaqSchema} from 'public/matrixMyWellnessTemplates';
import {myWellnessFallback} from 'public/matrixMyWellnessFallback';
import wixWindowFrontend from 'wix-window-frontend';
import wixSeoFrontend from 'wix-seo-frontend';

// Only the existing public hub apwgk at /health-wellness is in scope, continuing
// from verified published release1688. Do not create or replace another page.
const PAGE_KEY='hub';
const originalMeta=Array.isArray(wixSeoFrontend.metaTags)?wixSeoFrontend.metaTags:[];
const originalStructured=Array.isArray(wixSeoFrontend.structuredData)?wixSeoFrontend.structuredData:[];
const ownMeta=new Set(['description','og:title','og:description','twitter:title','twitter:description']);
const ownFaqIds=new Set(['https://www.matrixmassage.net/mywellness#faq','https://www.matrixmassage.net/health-wellness#faq']);
function preserveUnrelatedSchema(items){
  return items.flatMap(item=>{
    if(item&&ownFaqIds.has(item['@id']))return [];
    if(item&&Array.isArray(item['@graph']))return [{...item,'@graph':preserveUnrelatedSchema(item['@graph'])}];
    return [item];
  });
}

$w.onReady(async function(){
  const element=$w('#matrixMyWellnessPage');
  const browser=wixWindowFrontend.rendering.env==='browser';
  const preview=wixWindowFrontend.viewMode==='Preview';
  let lastMarkup='',lastSeo='',lastGood=null,pollTimer,inFlight=false,refreshAgain=false;
  element.setAttribute('page-key',PAGE_KEY);

  async function apply(value){
    const config=validateContent(value);
    const serialized=JSON.stringify(config);
    if(serialized!==lastMarkup){
      // One validated field record supplies visible markup and the native SEO body.
      element.seoMarkup=render(config,PAGE_KEY);
      element.setAttribute('content',serialized);
      lastMarkup=serialized;
    }
    if(serialized===lastSeo)return;
    const title=String(config.fields['copy.seoTitle']).slice(0,160);
    const description=String(config.fields['copy.seoDescription']).slice(0,400);
    const faq=renderFaqSchema(config);
    const nodes=Array.isArray(faq)?faq:faq?[faq]:[];
    const preserved=originalMeta.filter(tag=>!ownMeta.has(tag.name||tag.property));
    const results=await Promise.allSettled([
      wixSeoFrontend.setTitle(title),
      wixSeoFrontend.setMetaTags([...preserved,{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{name:'twitter:title',content:title},{name:'twitter:description',content:description}]),
      wixSeoFrontend.setStructuredData([...preserveUnrelatedSchema(originalStructured),...nodes])
    ]);
    // Retry a failed metadata write on the next refresh without remounting the UI.
    if(results.every(result=>result.status==='fulfilled'))lastSeo=serialized;
  }
  function queuePoll(delay=30000){
    if(browser){clearTimeout(pollTimer);pollTimer=setTimeout(refresh,delay);}
  }
  async function refresh(){
    if(inFlight){refreshAgain=true;return;}
    inFlight=true;
    try{
      const config=await loadMyWellnessConfig({preview,browser});
      await apply(config);lastGood=config;
    }catch{
      // Initial outage uses the reviewed release-4 source record. Later outages
      // retain the last valid session record. Both retain opening-soon SMS CTAs.
      await apply(lastGood||myWellnessFallback);
    }finally{
      inFlight=false;queuePoll(refreshAgain?250:30000);refreshAgain=false;
    }
  }
  await refresh();
});
