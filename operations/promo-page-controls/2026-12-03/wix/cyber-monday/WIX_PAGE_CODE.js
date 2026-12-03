import {activeCyberPage,previewCyberPage} from 'backend/matrixCampaignPages.web';
import {mcRender} from 'public/matrixCampaignPageView';
import {mcDefaults} from 'public/matrixCampaignCore';
import {legacySafeOffers} from 'public/matrixCyberOfferView';
import wixWindowFrontend from 'wix-window-frontend';
$w.onReady(async function(){
 const element=$w('#matrixCyberMonday'),browser=wixWindowFrontend.rendering.env==='browser',read=wixWindowFrontend.viewMode==='Preview'?previewCyberPage:activeCyberPage;
 let last=null,safe={fields:mcDefaults('cyberPage'),links:[],offers:[],images:null};
 async function readBounded(){if(!browser)return read();let timer;try{return await Promise.race([read(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Campaign refresh timed out.')),10000);})]);}finally{clearTimeout(timer);}}
 async function refresh(){
 let content;try{content=await readBounded();if(!content||!Array.isArray(content.offers)||!content.fields)throw Error('Invalid content response.');safe=content;}catch{safe={...safe,offers:[],links:(safe.links||[]).filter(l=>!l.offer)};}
 const value=JSON.stringify(safe);
 if(value!==last){element.seoMarkup=mcRender('cyberPage',safe);element.setAttribute('campaign-content',value);
 element.setAttribute('page-images',JSON.stringify(safe.images));element.setAttribute('offer-data',JSON.stringify(legacySafeOffers(safe.offers)));
 last=value;}
 if(browser)setTimeout(refresh,30000);
 }
 await refresh();
});
