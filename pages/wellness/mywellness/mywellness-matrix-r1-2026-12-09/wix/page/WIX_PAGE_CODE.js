// Current release-4 hub adapter. Install only after the matching native page,
// backend/public modules and source hashes are reconciled. No enrollment writes.
import {loadMyWellnessConfig} from 'public/matrixMyWellnessData';
import {render,validateContent,renderFaqSchema} from 'public/matrixMyWellnessTemplates';
import {myWellnessFallback} from 'public/matrixMyWellnessFallback';
import wixWindowFrontend from 'wix-window-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixSeoFrontend from 'wix-seo-frontend';
import {virtualCareCheckoutState,resolveVirtualCarePlan,validateVirtualCareIntent} from 'public/matrixVirtualCarePlans';
import {VIRTUAL_CARE_SELECTION_KEY,encodeVirtualCareSelection,decodeVirtualCareSelection} from 'public/matrixVirtualCareSelection';
import {customPurchaseFlow} from 'wix-pricing-plans-frontend';
import {session} from 'wix-storage-frontend';

// Separate page gate: enabling Virtual Care cannot silently release hub enrollment.
const HUB_CHECKOUT_RELEASE=false;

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
  // Scoped public navigation only. The event carries no arbitrary URL.
  let careNavigationPending=false;
  if(browser&&!preview)element.on('matrix-explore-care',event=>{
    if(event.detail?.page!=='virtual-care'||careNavigationPending)return;
    careNavigationPending=true;
    try{wixLocationFrontend.to('/virtual-care');}
    catch(_){careNavigationPending=false;}
  });

  let checkoutPending=false,lastCheckoutState='';
  const releaseState=HUB_CHECKOUT_RELEASE?virtualCareCheckoutState({preview}):{enabled:false,targets:[]};
  function setCheckoutState(){
    const serialized=JSON.stringify(checkoutPending?{enabled:false,targets:[]}:releaseState);
    if(serialized===lastCheckoutState)return;
    const previous=lastCheckoutState;
    // Cache before crossing the native bridge: a synchronous ready echo must
    // observe the state already sent and must not write the same attribute again.
    lastCheckoutState=serialized;
    try{element.setAttribute('checkout-state',serialized);}
    catch(error){lastCheckoutState=previous;throw error;}
  }
  function setMessage(message){element.setAttribute('checkout-message',message);}
  function saveSelection(value){
    const raw=encodeVirtualCareSelection(value);
    if(!raw)return;
    try{session.setItem(VIRTUAL_CARE_SELECTION_KEY,raw);}catch(_){/* Private onboarding offers its verified pathway selector if this hint is absent. */}
  }
  if(browser){
    // Register before content assignment: both initial mount and live refresh
    // can emit ready, without attaching duplicate purchase listeners.
    element.on('matrix-ready',()=>setCheckoutState());
    element.on('matrix-selection',event=>{
      const intent=validateVirtualCareIntent(event.detail);if(intent)saveSelection(intent);
    });
    element.on('matrix-checkout',async event=>{
      if(checkoutPending)return;
      const target=HUB_CHECKOUT_RELEASE?resolveVirtualCarePlan(event.detail,{preview}):null;
      if(!target){setMessage('Enrollment opens soon. Text Matrix if you need help.');return;}
      checkoutPending=true;setCheckoutState();setMessage('Opening your secure Matrix checkout…');
      saveSelection(target);
      try{
        // The native plan ID itself carries the chosen family/commitment through
        // native account sign-in. The session hint carries only Care preference.
        await customPurchaseFlow.navigateToCheckout({
          planId:target.planId,
          thankYouPage:{
            content:{
              title:'Welcome to Matrix. Step 1 is complete.',
              message:target.family==='metabolic'
                ? 'Your Matrix membership is confirmed. Open MyWellness Matrix to access your local benefits and explore optional Care activation.'
                : 'Your Matrix enrollment is confirmed. Your next step is ready in MyWellness Matrix—open your private portal to activate your care and access your member benefits.',
              cta:'Go to Step 2: Activate Your Care'
            },
            navigation:{url:'/my-wellness',type:'url'}
          }
        });
      }catch(_){
        checkoutPending=false;setCheckoutState();
        setMessage('Checkout could not open. Please try again or text Matrix for help.');
      }
    });
    let saved=null;try{saved=decodeVirtualCareSelection(session.getItem(VIRTUAL_CARE_SELECTION_KEY));}catch(_){}
    if(saved)element.setAttribute('checkout-selection',JSON.stringify(saved));
  }
  setCheckoutState();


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
