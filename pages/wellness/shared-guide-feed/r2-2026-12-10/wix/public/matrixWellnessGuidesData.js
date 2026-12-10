// Public read-only marketing feeds, with separate page-specific Wix web methods.
// Never accept a caller-supplied backend page or private mode.
import {activeVirtualCareOptions,activeWellnessPlanCompare} from 'backend/matrixLandingPages.web';
import {validatePublicWellnessGuide} from 'public/matrixWellnessGuidesCompiler';
const readers={
  'virtual-care-options':activeVirtualCareOptions,
  'compare-wellness-plans':activeWellnessPlanCompare
};
const cache=Object.create(null);
const MAX_AGE=25000;
export async function readPublicWellnessGuide(page){
  const fn=readers[page];if(!fn)return null;
  const now=Date.now(),saved=cache[page];
  if(saved?.value&&now-saved.at<MAX_AGE)return saved.value;
  if(saved?.pending)return saved.pending;
  const pending=Promise.resolve().then(fn).then(view=>validatePublicWellnessGuide(view,page)).then(value=>{
    if(value)cache[page]={value,at:Date.now(),pending:null};return value;
  }).finally(()=>{if(cache[page]?.pending===pending)cache[page].pending=null});
  cache[page]={value:saved?.value||null,at:saved?.at||0,pending};
  return pending;
}
