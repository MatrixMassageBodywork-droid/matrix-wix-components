import { Permissions, webMethod } from 'wix-web-module';
import { activeBanner } from 'backend/matrixPromoStore';
// Public read returns only a currently active, targeted banner. Never returns drafts or secrets.
export const getMatrixPromotion = webMethod(Permissions.Anyone, async page=>activeBanner('live',page));
// Only synthetic QA copy can be placed in this separate record. Test mode is removed from UI before release.
export const getMatrixPromotionTest = webMethod(Permissions.Admin, async page=>activeBanner('test',page));
