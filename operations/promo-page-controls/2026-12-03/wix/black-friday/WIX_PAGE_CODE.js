import {activeBlackFriday,previewBlackFriday} from 'backend/matrixCampaignPages.web';
import {mcRender} from 'public/matrixCampaignPageView';
import {mcDefaults} from 'public/matrixCampaignCore';
import wixWindowFrontend from 'wix-window-frontend';
$w.onReady(async function(){
 const element=$w('#matrixBlackFridayCampaign'),browser=wixWindowFrontend.rendering.env==='browser',read=wixWindowFrontend.viewMode==='Preview'?previewBlackFriday:activeBlackFriday;
 let last=null,safe={fields:mcDefaults('blackFriday'),links:[],offers:[],images:null};
 async function readBounded(){if(!browser)return read();let timer;try{return await Promise.race([read(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Campaign refresh timed out.')),10000);})]);}finally{clearTimeout(timer);}}
 async function refresh(){
 let content;try{content=await readBounded();if(!content||!Array.isArray(content.offers)||!content.fields)throw Error('Invalid content response.');safe=content;}catch{safe={...safe,offers:[],links:(safe.links||[]).filter(l=>!l.offer)};}
 const value=JSON.stringify(safe);
 if(value!==last){element.seoMarkup=mcRender('blackFriday',safe);element.setAttribute('campaign-content',value);
 
 last=value;}
 if(browser)setTimeout(refresh,30000);
 }
 await refresh();
});
