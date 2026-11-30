import { activeCyberOffers, previewCyberOffers } from 'backend/cyberOffers.web';
import { page } from 'public/matrixCyberOfferView';
import wixWindowFrontend from 'wix-window-frontend';
$w.onReady(async function () {
  const element=$w('#matrixCyberMonday');
  const browser=wixWindowFrontend.rendering.env==='browser';
  const read=wixWindowFrontend.viewMode==='Preview'?previewCyberOffers:activeCyberOffers;
  let last=null;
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
    let rows=[];
    try {rows=await readRows();} catch { /* Clear stale offers and continue polling. */ }
    const value=JSON.stringify(rows);
    if(value!==last){element.seoMarkup=page(rows);element.setAttribute('offer-data',value);last=value;}
    if(browser){setTimeout(refresh,30000);}
  }
  await refresh();
});
