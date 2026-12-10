// Public native-plan IDs only. No provider credentials, codes, links or member data.
// A false gate prevents this page from starting checkout. It does not change a
// native Wix plan's availability through any other link or surface.
export const VIRTUAL_CARE_CHECKOUT_RELEASE = Object.freeze({
  enabled: false,
  verifiedMappingRevision: '2026-12-09-native-save-readback-13-plans'
});

// All 13 IDs supplied by the owning agent after native SAVE + GET readback.
// Source review does not itself activate checkout or prove a completed purchase.
export const VIRTUAL_CARE_PLAN_IDS = Object.freeze({
  metabolic: Object.freeze({"12":"509e1f34-8f62-43af-afd2-14e82056c642","6":"e24f2ed3-163c-4da3-9014-b3540f82a80e","3":"ffc9406a-3647-4c8d-be14-609d1b14e6f2","monthly":"3581c946-6863-46d8-921c-6614c641c7d6"}),
  skin: Object.freeze({"12":"ac931e4a-5319-4963-9c42-909a2971e789","6":"67214723-9b9a-49a3-a756-6c45a1db5c90","3":"999badc9-8b97-45bf-b80d-ba26f9c46b0f","monthly":"8b5ac101-adef-4b36-b8b1-8b849c4b2734"}),
  scalp: Object.freeze({"12":"839ef409-e91d-408b-ac7a-9fb9e5d060c5","6":"a717c3d0-fd25-4436-b050-7b6abf027524","3":"008decae-83cf-4f50-9f59-f8940f593e54","monthly":"ec42ca12-4b62-459e-adb6-8c10625dae92"}),
  annual: Object.freeze({"annual":"c496ffbf-753c-4d96-9ce0-c5d8f146f2df"})
});

const families=['metabolic','skin','scalp','annual'];
const monthlyTiers=['12','6','3','monthly'];
const pathways=['','primary-care','urgent-care','dermatology','mental-health'];
const nativeId=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const VIRTUAL_CARE_TARGET_KEYS=Object.freeze(families.flatMap(family=>(family==='annual'?['annual']:monthlyTiers).map(tier=>family+'.'+tier)));

export function validateVirtualCareIntent(input){
  if(!input||typeof input!=='object'||Array.isArray(input))return null;
  const {family,tier}=input;
  const pathway=input.pathway||'';
  if(!families.includes(family)||!pathways.includes(pathway))return null;
  if(family==='annual'?tier!=='annual':!monthlyTiers.includes(tier))return null;
  if(family!=='annual'&&pathway&&!(family!=='metabolic'&&pathway==='dermatology'))return null;
  return {family,tier,pathway:family==='skin'||family==='scalp'?'dermatology':pathway};
}
export function nativeMappingComplete(mapping=VIRTUAL_CARE_PLAN_IDS){
  if(!mapping||typeof mapping!=='object')return false;
  const ids=VIRTUAL_CARE_TARGET_KEYS.map(key=>{const [family,tier]=key.split('.');return mapping[family]&&mapping[family][tier];});
  return ids.length===13&&ids.every(id=>typeof id==='string'&&nativeId.test(id)&&id!=='00000000-0000-0000-0000-000000000000')&&new Set(ids.map(id=>String(id).toLowerCase())).size===13;
}
export function virtualCareCheckoutState({preview=false,release=VIRTUAL_CARE_CHECKOUT_RELEASE,mapping=VIRTUAL_CARE_PLAN_IDS}={}){
  const enabled=preview===false&&release&&release.enabled===true&&typeof release.verifiedMappingRevision==='string'&&release.verifiedMappingRevision.trim().length>0&&nativeMappingComplete(mapping);
  return {enabled:!!enabled,targets:enabled?[...VIRTUAL_CARE_TARGET_KEYS]:[]};
}
export function resolveVirtualCarePlan(input,options={}){
  const intent=validateVirtualCareIntent(input);
  const state=virtualCareCheckoutState(options);
  if(!intent||!state.enabled||!state.targets.includes(intent.family+'.'+intent.tier))return null;
  const mapping=options.mapping||VIRTUAL_CARE_PLAN_IDS;
  return {...intent,planId:mapping[intent.family][intent.tier]};
}
