// Shared public marketing read. Hub and Health & Wellness navigation import the
// same module, so concurrent reads share a request. No credentials or user data.
import {activeVirtualCare,previewVirtualCare} from 'backend/matrixLandingPages.web';
import {compilePublicView} from 'public/matrixVirtualCareContentCompiler';

const states={live:{value:null,at:0,pending:null},preview:{value:null,at:0,pending:null}};
const MAX_AGE=25000;
export function loadVirtualCareConfig({preview=false,browser=false}={}){
  if(typeof preview!=='boolean'||typeof browser!=='boolean')return Promise.reject(Error('Invalid public reader mode.'));
  // Server preview requests must each recheck their own Admin permission. Never
  // share either pending or completed preview content across server requests.
  const state=preview&&!browser?{value:null,at:0,pending:null}:states[preview?'preview':'live'];
  if(state.pending)return state.pending;
  // Completed preview responses are reused only within a browser session. Server
  // preview reads always recheck the Admin web method; live content is public.
  if(state.value&&(browser||!preview)&&Date.now()-state.at<MAX_AGE)return Promise.resolve(state.value);
  const read=preview?previewVirtualCare:activeVirtualCare;
  let timeout;
  const bounded=Promise.race([Promise.resolve().then(read),new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('Virtual Care refresh timed out.')),10000);})]);
  state.pending=bounded.then(view=>compilePublicView(view)).then(config=>{
    state.value=config;state.at=Date.now();return config;
  }).finally(()=>{clearTimeout(timeout);state.pending=null;});
  return state.pending;
}

