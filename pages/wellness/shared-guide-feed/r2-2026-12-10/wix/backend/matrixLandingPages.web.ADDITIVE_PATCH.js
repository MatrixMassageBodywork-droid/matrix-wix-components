// Add ONLY after reading and preserving the fresh current matrixLandingPages.web.js.
// Import already exists in that file: readLandingPage from backend/matrixLandingPages.
async function matrixWellnessGuideV1_(page,version,mode){
  const data=await readLandingPage(page,mode);
  if(!data||data.page!==page||data.version!==version||!data.fields||Array.isArray(data.fields)||typeof data.fields!=='object'||data.offers?.length)return null;
  return {page:data.page,version:data.version,fields:data.fields,links:[],offers:[],seoTitle:data.seoTitle,seoDescription:data.seoDescription,revision:data.revision||''};
}
export const activeVirtualCareOptions=webMethod(Permissions.Anyone,()=>matrixWellnessGuideV1_('virtual-care-options','guide-r2','live'));
export const previewVirtualCareOptions=webMethod(Permissions.Admin,()=>matrixWellnessGuideV1_('virtual-care-options','guide-r2','preview'));
export const activeWellnessPlanCompare=webMethod(Permissions.Anyone,()=>matrixWellnessGuideV1_('compare-wellness-plans','compare-r1','live'));
export const previewWellnessPlanCompare=webMethod(Permissions.Admin,()=>matrixWellnessGuideV1_('compare-wellness-plans','compare-r1','preview'));
