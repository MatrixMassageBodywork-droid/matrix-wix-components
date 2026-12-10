// A session hint for product selection, never proof of payment or eligibility.
// Private onboarding must confirm the member's active native plan independently.
import {validateVirtualCareIntent} from 'public/matrixVirtualCarePlans';

export const VIRTUAL_CARE_SELECTION_KEY='matrix.virtualCareSelection.v1';
const MAX_AGE=24*60*60*1000;
export function encodeVirtualCareSelection(value,now=Date.now()){
  const intent=validateVirtualCareIntent(value);
  if(!intent||!Number.isFinite(now)||now<0)return null;
  return JSON.stringify({version:1,...intent,savedAt:now});
}
export function decodeVirtualCareSelection(raw,now=Date.now()){
  let value;try{value=JSON.parse(raw);}catch(_){return null;}
  if(!value||value.version!==1||!Number.isFinite(now)||!Number.isFinite(value.savedAt)||value.savedAt>now||now-value.savedAt>MAX_AGE)return null;
  return validateVirtualCareIntent(value);
}
