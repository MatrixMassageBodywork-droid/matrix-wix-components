import wixWindowFrontend from 'wix-window-frontend';
import { getMatrixPromotion, getMatrixPromotionTest } from 'backend/matrixPromo.web';
// QA: set true only in the unpublished draft when signed in as site admin. Set false before final draft.
const QA_MODE = false;
const PREFIX={home:'mpHome',massage:'mpMassage',headspa:'mpHeadSpa',facials:'mpFacials',beauty:'mpBeauty',lashes:'mpLashes',giftcards:'mpGiftCards'};
export async function initMatrixPromotion($w,page){
  const p=PREFIX[page];if(!p||wixWindowFrontend.rendering.env!=='browser')return;
  let section;
  try {
    section=$w('#'+p+'Section');
    await section.collapse();
    const data=await Promise.race([(QA_MODE?getMatrixPromotionTest(page):getMatrixPromotion(page)),new Promise(resolve=>setTimeout(()=>resolve(null),2500))]);
    if(!data||Date.parse(data.endAt)<=Date.now())return;
    const title=$w('#'+p+'Headline'),body=$w('#'+p+'Message'),button=$w('#'+p+'Button');
    title.text=data.title;body.text=data.body;button.label=data.cta;button.link=data.href;button.target='_self';
    await section.expand();
    // Already-open active banner expires locally. New activations and manual OFF are read on next navigation/reload.
    const expire=()=>{const remaining=Date.parse(data.endAt)-Date.now();if(remaining<=0){section.collapse().catch(()=>{});}else{setTimeout(expire,Math.min(remaining,2147483647));}};
    expire();
  } catch(_){if(section)try{await section.collapse();}catch(__){}}
}
