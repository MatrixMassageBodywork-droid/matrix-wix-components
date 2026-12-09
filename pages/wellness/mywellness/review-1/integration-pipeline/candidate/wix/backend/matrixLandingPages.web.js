import {Permissions,webMethod} from 'wix-web-module';
import {readLandingPage} from 'backend/matrixLandingPages';
// The caller cannot select a mode, private version, arbitrary page or future clock.
export const activeHolidayLanding=webMethod(Permissions.Anyone,()=>readLandingPage('holiday-gifts','live'));
export const previewHolidayLanding=webMethod(Permissions.Admin,()=>readLandingPage('holiday-gifts','preview'));

// One source record serves the public hub and the reviewed service views.
// No caller-selected mode, private version, clock, receipt or enrollment status.
async function readMyWellnessV1(mode){
  const view=await readLandingPage('mywellness',mode);
  // The shared reader's historical fallback is Holiday-specific. Never expose it
  // as MyWellness content, and never pass commercial offer rows into this page.
  if(!view||view.page!=='mywellness'||view.version!=='mywellness-r1'||!view.fields||Array.isArray(view.fields)||typeof view.fields!=='object'||(view.offers&&view.offers.length))return null;
  return {page:view.page,version:view.version,fields:view.fields,links:view.links||[],offers:[],seoTitle:view.seoTitle,seoDescription:view.seoDescription,serverNow:view.serverNow};
}
export const activeMyWellness=webMethod(Permissions.Anyone,()=>readMyWellnessV1('live'));
export const previewMyWellness=webMethod(Permissions.Admin,()=>readMyWellnessV1('preview'));
