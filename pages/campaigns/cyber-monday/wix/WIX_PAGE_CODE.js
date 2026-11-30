import { activeCyberOffers, previewCyberOffers } from 'backend/cyberOffers.web';
import { page } from 'public/matrixCyberOfferView';
import wixWindowFrontend from 'wix-window-frontend';
$w.onReady(async function () {
  const element=$w('#matrixCyberMonday');
  const browser=wixWindowFrontend.rendering.env==='browser';
  const read=wixWindowFrontend.viewMode==='Preview'?previewCyberOffers:activeCyberOffers;
  let last=null;
  async function refresh(){
    let rows=[];
    try {rows=await read();} catch { /* Show the evergreen studio page. */ }
    const value=JSON.stringify(rows);
    if(value!==last){element.seoMarkup=page(rows);element.setAttribute('offer-data',value);last=value;}
    if(browser){setTimeout(refresh,30000);}
  }
  await refresh();
});
