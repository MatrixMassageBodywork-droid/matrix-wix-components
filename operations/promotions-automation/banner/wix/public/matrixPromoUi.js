import wixWindowFrontend from 'wix-window-frontend';
import { getMatrixPromotion, getMatrixPromotionTest } from 'backend/matrixPromo.web';
// QA: set true only in the unpublished draft when signed in as site admin. Set false before release.
const QA_MODE = false;
const PREFIX={home:'mpHome',massage:'mpMassage',headspa:'mpHeadSpa',facials:'mpFacials',beauty:'mpBeauty',lashes:'mpLashes',giftcards:'mpGiftCards'};
const REFRESH_MS=30000;
const REQUEST_TIMEOUT_MS=2500;
let stopCurrent=null;

export async function initMatrixPromotion($w,page){
  const p=PREFIX[page];
  if(!p||wixWindowFrontend.rendering.env!=='browser')return;
  if(stopCurrent)stopCurrent();
  let section,refreshTimer=null,expiryTimer=null,requestTimer=null;
  let stopped=false,busy=false,shown=false,signature='';
  const stop=()=>{
    stopped=true;
    clearTimeout(refreshTimer);clearTimeout(expiryTimer);
  };
  stopCurrent=stop;
  const hide=async()=>{
    clearTimeout(expiryTimer);expiryTimer=null;signature='';shown=false;
    if(section)try{await section.collapse();}catch(_){}
  };
  try{section=$w('#'+p+'Section');await section.collapse();}catch(_){stop();return;}

  const refresh=async()=>{
    if(stopped||busy)return;
    busy=true;
    clearTimeout(refreshTimer);
    try{
      const data=await Promise.race([
        QA_MODE?getMatrixPromotionTest(page):getMatrixPromotion(page),
        new Promise(resolve=>{requestTimer=setTimeout(()=>resolve(null),REQUEST_TIMEOUT_MS);})
      ]);
      clearTimeout(requestTimer);requestTimer=null;
      if(stopped)return;
      const end=data?Date.parse(data.endAt):NaN;
      if(!data||!Number.isFinite(end)||end<=Date.now()){
        await hide();
        return;
      }
      const nextSignature=JSON.stringify(data);
      if(nextSignature!==signature||!shown){
        const title=$w('#'+p+'Headline'),body=$w('#'+p+'Message'),button=$w('#'+p+'Button');
        title.text=data.title;body.text=data.body;button.label=data.cta;button.link=data.href;button.target='_self';
        if(!shown)await section.expand();
        if(stopped)return;
        shown=true;signature=nextSignature;
        clearTimeout(expiryTimer);
        const expire=async()=>{
          if(stopped)return;
          const remaining=end-Date.now();
          if(remaining>0){expiryTimer=setTimeout(expire,Math.min(remaining,2147483647));return;}
          await hide();
          // A new, non-overlapping scheduled banner may begin at this boundary.
          if(!stopped)void refresh();
        };
        expiryTimer=setTimeout(expire,Math.min(Math.max(0,end-Date.now()),2147483647));
      }
    }catch(_){if(!stopped)await hide();}
    finally{
      clearTimeout(requestTimer);requestTimer=null;
      busy=false;
      if(!stopped)refreshTimer=setTimeout(refresh,REFRESH_MS);
    }
  };
  await refresh();
}
