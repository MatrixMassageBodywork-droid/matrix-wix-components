const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const modules=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {chromium}=require(modules?path.join(modules,'playwright'):'playwright');
const packageRoot=path.resolve(__dirname,'..');
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.MATRIX_CHROMIUM_PATH?{executablePath:process.env.MATRIX_CHROMIUM_PATH}:{}),args:['--no-sandbox']});
  const outcomes=[];
  try{
    for(const width of [1536,390,320]){
      const page=await browser.newPage({viewport:{width,height:960},reducedMotion:'reduce'});
      const failed=[],errors=[];page.on('requestfailed',r=>failed.push({url:r.url(),error:r.failure()?.errorText}));page.on('pageerror',e=>errors.push(e.message));
      await page.goto(pathToFileURL(path.join(packageRoot,'preview/virtual-care.html')).href,{waitUntil:'load',timeout:30000});
      await page.locator('matrix-virtual-care-page .matrix-mywellness').waitFor();
      await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,8000))]));
      const state=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,careCards:document.querySelectorAll('.mw-card').length,buttons:document.querySelectorAll('[data-vc-checkout]').length,disabled:document.querySelectorAll('[data-vc-checkout]:disabled').length,fonts:[...document.fonts].map(x=>({family:x.family,status:x.status})),images:[...document.images].map(x=>({src:x.currentSrc,loaded:x.complete&&x.naturalWidth>0})),contentStatus:document.querySelector('matrix-virtual-care-page').dataset.contentStatus}));
      assert.equal(state.scrollWidth,width,'Page has horizontal overflow');assert.equal(state.careCards,4);assert.equal(state.buttons,9);assert.equal(state.disabled,9);assert.equal(errors.length,0);
      await page.screenshot({path:path.join(packageRoot,'preview/virtual-care-'+width+'.png'),fullPage:true,animations:'disabled'});
      outcomes.push({...state,requestFailures:failed,pageErrors:errors});
      if(width===1536){
        await page.evaluate(()=>{
          const el=document.querySelector('matrix-virtual-care-page');window.intentEvents=[];el.addEventListener('matrix-checkout',e=>window.intentEvents.push(e.detail));
          const keys=['metabolic','skin','scalp'].flatMap(f=>['12','6','3','monthly'].map(t=>f+'.'+t)).concat(['annual.annual']);
          el.setAttribute('checkout-state',JSON.stringify({enabled:true,targets:keys}));
        });
        const fees={'12':'0','6':'49','3':'74',monthly:'99'};
        for(const family of ['metabolic','skin','scalp'])for(const [tier,fee] of Object.entries(fees)){
          await page.selectOption('select[data-vc-family="'+family+'"]',fee);
          await page.locator('[data-vc-checkout][data-vc-family="'+family+'"]').click();
          const event=await page.evaluate(()=>window.intentEvents.at(-1));assert.equal(event.family,family);assert.equal(event.tier,tier);
        }
        for(const pathway of ['primary-care','urgent-care','dermatology','mental-health']){
          await page.locator('[data-vc-checkout][data-vc-pathway="'+pathway+'"]').click();
          assert.deepEqual(await page.evaluate(()=>window.intentEvents.at(-1)),{family:'annual',tier:'annual',pathway});
        }
        await page.evaluate(()=>document.querySelector('matrix-virtual-care-page').setAttribute('checkout-selection',JSON.stringify({family:'annual',tier:'annual',pathway:'urgent-care'})));
        await page.locator('[data-vc-family="selected"]').click();
        assert.deepEqual(await page.evaluate(()=>window.intentEvents.at(-1)),{family:'annual',tier:'annual',pathway:'urgent-care'});
        const selection=await page.locator('[data-vc-selection]').textContent();assert(selection.includes('Urgent Care selected'));
        await page.evaluate(()=>{const el=document.querySelector('matrix-virtual-care-page');el.setAttribute('checkout-selection',JSON.stringify({family:'skin',tier:'6',pathway:'dermatology'}));});
        await page.evaluate(()=>{const el=document.querySelector('matrix-virtual-care-page');el.setAttribute('content',JSON.stringify({schemaVersion:2,revision:'qa-refresh',fields:{}}));});
        assert.equal(await page.locator('select[data-vc-family="skin"]').inputValue(),'49');
        await page.locator('[data-vc-family="selected"]').click();
        assert.equal((await page.evaluate(()=>window.intentEvents.at(-1))).tier,'6');
        outcomes[0].interactionChecks=['12 monthly targets preserve explicit selected commitment','4 pathway cards select Annual Pass and exact preference','Restored Annual preference reaches closing checkout','Live content refresh preserves selected six-month Skin tier'];
      }
      await page.close();
    }
  }finally{await browser.close();}
  const receipt={runAt:new Date().toISOString(),mode:'Local generated-file Chromium preview only; no live account or native checkout',status:'PASS',outcomes,nativeWixTested:false};
  fs.writeFileSync(path.join(packageRoot,'RENDER_QA_RECEIPT.json'),JSON.stringify(receipt,null,2)+'\n');
  console.log(JSON.stringify(receipt,null,2));
})().catch(e=>{console.error(e);process.exitCode=1;});
