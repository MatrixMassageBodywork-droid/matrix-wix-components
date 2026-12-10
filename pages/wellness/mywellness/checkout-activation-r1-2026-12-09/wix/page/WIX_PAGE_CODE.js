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
const HUB_CHECKOUT_RELEASE=true;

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

// Migrate only known legacy copy after validation; future Sheet edits remain authoritative.
const ACTIVE_ENROLLMENT_COPY=Object.freeze({
  "copy.dueTodayLabel": {
    "from": "First payment preview",
    "to": "First month total"
  },
  "copy.annualBadge": {
    "from": "NO MONTHLY SPA DUES",
    "to": "Annual total"
  },
  "copy.clinicalBilling": {
    "from": "Your Matrix enrollment covers your local spa services and wellness onboarding; clinical evaluations and prescriptions are billed separately by our partnered medical providers during medical intake.",
    "to": "Complete your Matrix enrollment first, then activate your selected Care services inside MyWellness Matrix."
  },
  "copy.annualTerms": {
    "from": "No initial fee waiver. Earn a future annual renewal with local referrals.",
    "to": "$99 per year. Standard annual renewal applies."
  },
  "copy.closeEyebrow": {
    "from": "YOUR NEXT CHAPTER",
    "to": "YOUR NEXT STEP"
  },
  "copy.closeTitle": {
    "from": "One Matrix enrollment. A world of wellness.",
    "to": "Your next step starts with Matrix."
  },
  "copy.closeBody": {
    "from": "Membership enrollment is opening soon. Contact Matrix to choose your plan.",
    "to": "Choose your plan and we’ll guide you from here."
  },
  "copy.closeCtaLabel": {
    "from": "Contact Matrix",
    "to": "Get Started"
  },
  "copy.enrollmentIntro": {
    "from": "When enrollment opens, your next steps will be simple:",
    "to": "Choose Plan → Pay on Matrix (Step 1) → Activate Your Care (Step 2)."
  },
  "copy.howOneTitle": {
    "from": "Choose",
    "to": "Choose Plan"
  },
  "copy.howTwoTitle": {
    "from": "Enroll",
    "to": "Pay on Matrix"
  },
  "copy.howTwoBody": {
    "from": "Create your account, accept the agreement and pay Matrix.",
    "to": "Complete Step 1 securely through Matrix checkout."
  },
  "copy.howThreeTitle": {
    "from": "Make it yours",
    "to": "Activate Your Care"
  },
  "copy.howThreeBody": {
    "from": "Open MyWellness Matrix, schedule local services and continue to private medical intake.",
    "to": "Open your private MyWellness Matrix portal and complete Step 2."
  },
  "memberships.annual.benefits": {
    "from": "1 Hands-Free Biotech Circuit each year\nNo monthly dues or monthly spa credits\nInitial $99 paid in full",
    "to": "Primary Care, Urgent Care, Dermatology and Mental Health/Counseling pathways\nMatrix Dispensary access without a monthly onsite spa membership\n1 complimentary Hands-Free Biotech Circuit per annual term"
  },
  "memberships.metabolic.ctaLabel": {
    "from": "Contact Matrix about this plan →",
    "to": "Get Started"
  },
  "memberships.skin.ctaLabel": {
    "from": "Contact Matrix about this plan →",
    "to": "Get Started"
  },
  "memberships.scalp.ctaLabel": {
    "from": "Contact Matrix about this plan →",
    "to": "Get Started"
  },
  "memberships.annual.ctaLabel": {
    "from": "Contact Matrix about this plan →",
    "to": "Get Started"
  },
  "copy.membershipsIntro": {
    "from": "Four ways to make Matrix part of your routine. Membership enrollment is opening soon. Explore the planned local benefits, member supplement savings and private wellness pathways below.",
    "to": "Four ways to make Matrix part of your routine. Choose your plan below, pay securely on Matrix, then open MyWellness Matrix for your benefits and next steps."
  },
  "copy.serviceNextBody": {
    "from": "Membership enrollment is opening soon. Contact Matrix to choose your plan.",
    "to": "Choose your Matrix plan, then select Get Started."
  },
  "faqs.faq-1.answer": {
    "from": "No. Browse and compare Matrix membership options freely. When enrollment opens, you will create or sign into your account during enrollment.",
    "to": "No. Browse and compare Matrix membership options freely. Create or sign into your Matrix account when you choose your plan."
  },
  "faqs.faq-2.answer": {
    "from": "Once membership enrollment opens, MyWellness Matrix will be your private member area for Matrix benefits, nutrition resources, local booking instructions and medical-intake pathways.",
    "to": "MyWellness Matrix is your private member area for Matrix benefits, nutrition resources, local booking instructions and Care activation."
  },
  "faqs.faq-4.answer": {
    "from": "Yes. Local spa services remain available separately. The planned Annual Wellness Portal Pass will offer an annual option with one biotech circuit when enrollment opens.",
    "to": "Yes. Local spa services remain available separately. The $99/year Annual Wellness Portal Pass gives you access to our Care pathways and Matrix Dispensary without a monthly onsite spa membership."
  },
  "copy.membershipsEyebrow": {
    "from": "MEMBERSHIP PREVIEW",
    "to": "YOUR MATRIX MEMBERSHIP"
  }
});

$w.onReady(async function(){
  const element=$w('#matrixMyWellnessPage');
  const browser=wixWindowFrontend.rendering.env==='browser';
  const preview=wixWindowFrontend.viewMode==='Preview';
  let lastMarkup='',lastSeo='',lastGood=null,pollTimer,inFlight=false,refreshAgain=false;
  element.setAttribute('page-key',PAGE_KEY);
  // Scoped public navigation only. The event carries no arbitrary URL.
  let careNavigationPending=false;
  if(browser)element.on('matrix-explore-care',event=>{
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
      if(!target){setMessage('Please select an available Matrix plan or text us for help.');return;}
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
    for(const [field,copy] of Object.entries(ACTIVE_ENROLLMENT_COPY)){
      if(config.fields[field]===copy.from)config.fields[field]=copy.to;
    }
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
      // retain the last valid session record. Both pass through the scoped active enrollment copy.
      await apply(lastGood||myWellnessFallback);
    }finally{
      inFlight=false;queuePoll(refreshAgain?250:30000);refreshAgain=false;
    }
  }
  // Show the active reviewed copy immediately; feed refreshes use the same normalization.
  await apply(myWellnessFallback);
  await refresh();
});
