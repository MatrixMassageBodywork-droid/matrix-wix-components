import { activeCyberContent, previewCyberContent } from 'backend/cyberOffers.web';
import { page, pageImages, legacySafeOffers } from 'public/matrixCyberOfferView';
import wixWindowFrontend from 'wix-window-frontend';
$w.onReady(async function () {
  const element=$w('#matrixCyberMonday');
  const browser=wixWindowFrontend.rendering.env==='browser';
  const read=wixWindowFrontend.viewMode==='Preview'?previewCyberContent:activeCyberContent;
  let last=null,lastImages=pageImages();
  async function readRows(){
    if(!browser)return read();
    let timeout;
    try {
      return await Promise.race([
        read(),
        new Promise((_,reject)=>{timeout=setTimeout(()=>reject(new Error('Offer refresh timed out.')),10000);})
      ]);
    } finally {clearTimeout(timeout);}
  }
  async function refresh(){
    let offers=[];
    try {
      const content=await readRows();
      if(!content||!Array.isArray(content.offers))throw new Error('Invalid offer response.');
      offers=content.offers;lastImages=pageImages(content.images);
    } catch { /* Clear stale offers, retain the last safe page images and continue polling. */ }
    const value=JSON.stringify({offers,images:lastImages});
    if(value!==last){
      element.seoMarkup=page(offers,lastImages);
      element.setAttribute('page-images',JSON.stringify(lastImages));
      element.setAttribute('offer-data',JSON.stringify(legacySafeOffers(offers)));
      last=value;
    }
    if(browser){setTimeout(refresh,30000);}
  }
  await refresh();
});
