// Append exactly once to existing backend/http-functions.js; preserve all existing endpoints.
import { handleMatrixPromotionApply } from 'backend/matrixPromoHttp';
export function post_matrixPromotionApply(request) { return handleMatrixPromotionApply(request); }
