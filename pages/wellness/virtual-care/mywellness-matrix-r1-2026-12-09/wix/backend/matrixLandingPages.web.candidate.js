import {Permissions,webMethod} from 'wix-web-module';
import {readLandingPage} from 'backend/matrixLandingPages';
// The caller cannot select a mode, private version, arbitrary page or future clock.
export const activeHolidayLanding=webMethod(Permissions.Anyone,()=>readLandingPage('holiday-gifts','live'));
export const previewHolidayLanding=webMethod(Permissions.Admin,()=>readLandingPage('holiday-gifts','preview'));

// Current MyWellness hub uses the same trusted snapshot reader, hardcoded mode
// and page. No caller chooses a private version, future clock or entitlement.
async function readMyWellnessV1(mode){
  const view=await readLandingPage('mywellness',mode);
  if(!view||view.page!=='mywellness'||view.version!=='mywellness-r1'||!view.fields||Array.isArray(view.fields)||typeof view.fields!=='object'||(view.offers&&view.offers.length))return null;
  // The shared reader's historical fallback is Holiday-specific. Its page check
  // above prevents it from entering the public MyWellness response.
  return {page:view.page,version:view.version,fields:view.fields,links:view.links||[],offers:[],seoTitle:view.seoTitle,seoDescription:view.seoDescription,serverNow:view.serverNow};
}
export const activeMyWellness=webMethod(Permissions.Anyone,()=>readMyWellnessV1('live'));
export const previewMyWellness=webMethod(Permissions.Admin,()=>readMyWellnessV1('preview'));


// Matrix Virtual Care uses the existing public snapshot reader.
async function readVirtualCareV1(mode){
  const view=await readLandingPage('virtual-care',mode);
  if(!view||view.page!=='virtual-care'||view.version!=='virtual-care-r1'||!view.fields||Array.isArray(view.fields)||typeof view.fields!=='object'||(view.offers&&view.offers.length))return null;
  return view;
}
export const activeVirtualCare=webMethod(Permissions.Anyone,()=>readVirtualCareV1('live'));
export const previewVirtualCare=webMethod(Permissions.Admin,()=>readVirtualCareV1('preview'));
