// NEW native /virtual-care page only; existing /health-wellness remains unchanged.
import {loadVirtualCareConfig} from 'public/matrixVirtualCareData';
import {render,validateContent,renderFaqSchema} from 'public/matrixVirtualCareTemplates';
import {virtualCareFallback} from 'public/matrixVirtualCareFallback';
import {virtualCareCheckoutState,resolveVirtualCarePlan,validateVirtualCareIntent} from 'public/matrixVirtualCarePlans';
import {VIRTUAL_CARE_SELECTION_KEY,encodeVirtualCareSelection,decodeVirtualCareSelection} from 'public/matrixVirtualCareSelection';
import {customPurchaseFlow} from 'wix-pricing-plans-frontend';
import {authentication} from 'wix-members-frontend';
import {session} from 'wix-storage-frontend';
import wixWindowFrontend from 'wix-window-frontend';
import wixSeoFrontend from 'wix-seo-frontend';

// Bounded diagnostics: public plan ID and sanitized scalar error fields only.
function checkoutDiagnostic(level,event,phase,planId,error=null,state={}){
  const clean=(value,max)=>{
    if(typeof value!=='string'&&typeof value!=='number')return '';
    return String(value)
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,' ')
      .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,'[redacted-email]')
      .replace(/\b(proxy-authorization|authorization|set-cookie|cookie)["']?\s*[:=]\s*[^\r\n]*/gi,'$1=[redacted]')
      .replace(/\bBearer\s+[^\s,;]+/gi,'Bearer [redacted]')
      .replace(/\b(password|passwd|authorization|cookie|secret|token|(?:access|refresh|id)[_-]?token)["']?\s*[:=]\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\s,"';]+)/gi,'$1=[redacted]')
      .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,'[redacted-token]')
      .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi,'[redacted-id]')
      .replace(/https?:\/\/[^\s)]+/gi,url=>url.replace(/\/\/[^/@\s]+:[^/@\s]+@/,'//[redacted]@').split(/[?#]/)[0])
      .slice(0,max);
  };
  try{
    const entry={
      event,phase,
      planId:typeof planId==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(planId)?planId:'',
      attempt:Number.isInteger(state.attempt)?state.attempt:0,
      pending:state.pending===true,
      name:clean(error&&error.name,80),
      code:clean(error&&error.code,120),
      message:clean(typeof error==='string'?error:error&&error.message,600),
      stack:clean(error&&error.stack,2400)
    };
    if(typeof state.promiseLike==='boolean')entry.promiseLike=state.promiseLike;
    const line='MATRIX_R4_CHECKOUT '+JSON.stringify(entry);
    if(level==='error')console.error(line);else console.info(line);
  }catch(_){/* Logging must not interrupt checkout or finally cleanup. */}
}

const CHECKOUT_TIMEOUT_MS=15000;
const CANONICAL='https://www.matrixmassage.net/virtual-care';
const originalMeta=Array.isArray(wixSeoFrontend.metaTags)?wixSeoFrontend.metaTags:[];
const originalStructured=Array.isArray(wixSeoFrontend.structuredData)?wixSeoFrontend.structuredData:[];
const ownMeta=new Set(['description','og:title','og:description','twitter:title','twitter:description']);
function preserveUnrelatedSchema(items){
  return items.flatMap(item=>{
    if(item&&item['@id']===CANONICAL+'#faq')return [];
    if(item&&Array.isArray(item['@graph']))return [{...item,'@graph':preserveUnrelatedSchema(item['@graph'])}];
    return [item];
  });
}

// Migrate only known legacy copy after validation; future Sheet edits remain authoritative.
const ACTIVE_ENROLLMENT_COPY=Object.freeze({
  "copy.serviceNextBody": {
    "from": "Enrollment opens soon. Text Matrix if you need help.",
    "to": "Choose your Matrix plan, then select Get Started."
  },
  "faqs.faq-4.answer": {
    "from": "Yes. Local spa services remain available separately. The planned Annual Wellness Portal Pass will offer an annual option with one biotech circuit when enrollment opens.",
    "to": "Yes. Local spa services remain available separately. The $99/year Annual Wellness Portal Pass gives you access to our Care pathways and Matrix Dispensary without a monthly onsite spa membership."
  }
});

$w.onReady(async function(){
  const element=$w('#matrixVirtualCarePage');
  const browser=wixWindowFrontend.rendering.env==='browser';
  const preview=wixWindowFrontend.viewMode==='Preview';
  let lastMarkup='',lastSeo='',lastGood=null,pollTimer,inFlight=false,refreshAgain=false,checkoutPending=false,lastCheckoutState='';
  const releaseState=virtualCareCheckoutState({preview});
  let checkoutAttempt=0,checkoutAttemptSequence=0;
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
      checkoutDiagnostic('info','entry','event',null,null,{attempt:checkoutAttempt,pending:checkoutPending});
      if(checkoutAttempt||checkoutPending)return;
      const target=resolveVirtualCarePlan(event.detail,{preview});
      if(!target||typeof target.planId!=='string'||!target.planId.trim()){
        checkoutDiagnostic('error','invalid-selection','validation',target&&target.planId,{name:'MatrixCheckoutValidationError',code:'INVALID_PLAN_SELECTION',message:'The selected native plan ID must be a nonempty string.'});
        setMessage('Please select an available Matrix plan or text us for help.');return;
      }
      const attempt=++checkoutAttemptSequence;
      checkoutAttempt=attempt;
      let checkoutTimer,phase='auth';
      const timeoutError=new Error('Matrix checkout navigation timed out.');
      const isCurrent=()=>checkoutAttempt===attempt;
      const show=message=>{
        if(!isCurrent())return;
        try{setMessage(message);}catch(error){checkoutDiagnostic('error','status-write',phase,target.planId,error,{attempt,pending:checkoutPending});}
      };
      try{
        // Human signup is untimed. Keep CTA state enabled until login completes.
        if(!authentication.loggedIn()){
          show('Sign in or create your Matrix account to continue.');
          await authentication.promptLogin({mode:'signup'});
        }
        if(!isCurrent())return;
        if(!authentication.loggedIn()){
          show('Please finish signing in to your Matrix account, then try again.');
          return;
        }
        phase='checkout';
        checkoutPending=true;setCheckoutState();show('Opening your secure Matrix checkout…');
        saveSelection(target);
        // Preserve the exact target captured by this click and the native Thank You.
        checkoutDiagnostic('info','native-start',phase,target.planId,null,{attempt,pending:checkoutPending});
        const navigation=customPurchaseFlow.navigateToCheckout({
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
        const promiseLike=!!navigation&&typeof navigation.then==='function';
        checkoutDiagnostic('info','native-returned',phase,target.planId,null,{attempt,pending:checkoutPending,promiseLike});
        // The watchdog releases local UI only; the Wix navigation has no abort API.
        await Promise.race([
          navigation,
          new Promise((_,reject)=>{checkoutTimer=setTimeout(()=>reject(timeoutError),CHECKOUT_TIMEOUT_MS);})
        ]);
        if(isCurrent()){
          checkoutDiagnostic('info','native-resolved',phase,target.planId,null,{attempt,pending:checkoutPending,promiseLike});
          show('');
        }
      }catch(error){
        checkoutDiagnostic('error','caught',phase,target.planId,error,{attempt,pending:checkoutPending});
        if(!isCurrent())return;
        show(phase==='auth'
          ? 'Sign-in was not completed. Please try again when you are ready.'
          : error===timeoutError
            ? 'Checkout is taking longer than expected. Please try again or text Matrix for help.'
            : 'Checkout could not open. Please try again or text Matrix for help.');
      }finally{
        clearTimeout(checkoutTimer);
        if(isCurrent()){
          checkoutAttempt=0;
          checkoutPending=false;
          try{setCheckoutState();}catch(error){checkoutDiagnostic('error','state-restore',phase,target.planId,error,{attempt,pending:checkoutPending});}
        }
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
      // Identical validated content drives visible and native SEO markup.
      element.seoMarkup=render(config,'hub');
      element.setAttribute('content',serialized);lastMarkup=serialized;
    }
    if(serialized===lastSeo)return;
    const title=String(config.fields['copy.seoTitle']).slice(0,160);
    const description=String(config.fields['copy.seoDescription']).slice(0,400);
    const faq=renderFaqSchema(config),nodes=Array.isArray(faq)?faq:faq?[faq]:[];
    const preserved=originalMeta.filter(tag=>!ownMeta.has(tag.name||tag.property));
    const results=await Promise.allSettled([
      wixSeoFrontend.setTitle(title),
      wixSeoFrontend.setMetaTags([...preserved,{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{name:'twitter:title',content:title},{name:'twitter:description',content:description}]),
      wixSeoFrontend.setStructuredData([...preserveUnrelatedSchema(originalStructured),...nodes])
    ]);
    if(results.every(result=>result.status==='fulfilled'))lastSeo=serialized;
  }
  function queuePoll(delay=30000){if(browser){clearTimeout(pollTimer);pollTimer=setTimeout(refresh,delay);}}
  async function refresh(){
    if(inFlight){refreshAgain=true;return;}
    inFlight=true;
    try{const config=await loadVirtualCareConfig({preview,browser});await apply(config);lastGood=config;}
    catch(_){await apply(lastGood||virtualCareFallback);}
    finally{inFlight=false;queuePoll(refreshAgain?250:30000);refreshAgain=false;}
  }
  // Show the active reviewed copy immediately; feed refreshes use the same normalization.
  await apply(virtualCareFallback);
  await refresh();
});
