import { response } from 'wix-http-functions';
import { secrets } from 'wix-secrets-backend.v2';
import { elevate } from 'wix-auth';
import { validateSnapshot } from 'backend/matrixPromoCore';
import { readSnapshot, writeSnapshot } from 'backend/matrixPromoStore';
const readSecret=elevate(secrets.getSecretValue);
const secretName='MATRIX_PROMOTION_SYNC_V1';
function res(status,body){return response({status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});}
function matches(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==64||b.length!==64)return false;let x=0;for(let i=0;i<64;i++)x|=a.charCodeAt(i)^b.charCodeAt(i);return x===0;}
export async function handleMatrixPromotionApply(request){
  try {
    const key=(await readSecret(secretName)).value;
    if(!matches(request.headers['x-matrix-promotion-key'],key))return res(403,{ok:false,error:'Unauthorized'});
    const body=await request.body.text();
    if(typeof body!=='string'||body.length>200000)return res(400,{ok:false,error:'Invalid request size'});
    let req;try{req=JSON.parse(body);}catch(_){return res(400,{ok:false,error:'Invalid JSON'});}
    if(!req||!['live','test'].includes(req.mode)||!['apply','read'].includes(req.action))return res(400,{ok:false,error:'Invalid operation'});
    // Saved Editor Preview is test-only. Published automation is live-only.
    const path=new URL(request.url).pathname;
    const permittedMode=path==='/_functions-dev/matrixPromotionApply'?'test':path==='/_functions/matrixPromotionApply'?'live':null;
    if(req.mode!==permittedMode)return res(403,{ok:false,error:'Wrong endpoint mode'});
    if(req.action==='read'){
      const snap=await readSnapshot(req.mode);return res(200,{ok:true,mode:req.mode,snapshot:snap});
    }
    let candidate;try{candidate=validateSnapshot(req.snapshot);}catch(e){return res(400,{ok:false,error:String(e.message).slice(0,180)});}
    // The test record may contain only synthetic QA text, never customer offers.
    if(req.mode==='test'&&candidate.promotions.some(p=>!p.title.startsWith('QA ONLY')))return res(400,{ok:false,error:'Test snapshot requires QA ONLY headlines'});
    const saved=await writeSnapshot(req.mode,candidate);
    return res(200,{ok:true,mode:req.mode,snapshot:saved});
  } catch(_){return res(503,{ok:false,error:'Sync unavailable or readback uncertain. Verify before retrying.'});}
}
