// Page-specific checkout events; no payment API, member identity or provider code.
const VC_FAMILIES=['metabolic','skin','scalp','annual'];
const VC_TIERS=['12','6','3','monthly','annual'];
const VC_PATHWAYS=['','primary-care','urgent-care','dermatology','mental-health'];
const VC_FEES={'12':0,'6':49,'3':74,monthly:99};
const VC_TIER_BY_FEE={'0':'12','49':'6','74':'3','99':'monthly'};
function virtualCareIntent(family,tier,pathway=''){
  if(!VC_FAMILIES.includes(family)||!VC_TIERS.includes(tier)||!VC_PATHWAYS.includes(pathway))return null;
  if((family==='annual')!==(tier==='annual'))return null;
  return {family,tier,pathway};
}
function validateCheckoutState(raw){
  let input;try{input=typeof raw==='string'?JSON.parse(raw):raw;}catch(_){return {enabled:false,targets:[]};}
  if(!input||input.enabled!==true||!Array.isArray(input.targets))return {enabled:false,targets:[]};
  const allowed=[];
  for(const target of input.targets){
    if(typeof target!=='string')continue;
    const parts=target.split('.');
    if(parts.length===2&&virtualCareIntent(parts[0],parts[1]))allowed.push(target);
  }
  return {enabled:true,targets:[...new Set(allowed)]};
}
function readVirtualCareSelection(raw){
  let input;try{input=typeof raw==='string'?JSON.parse(raw):raw;}catch(_){return null;}
  return input&&virtualCareIntent(input.family,input.tier,input.pathway||'');
}
function mountVirtualCareCheckout(host,root,config,initialFamily){
  const clean=[],fields=config.fields;
  let selectedFamily=VC_FAMILIES.includes(initialFamily)?initialFamily:'annual';
  let selectedPathway=VC_PATHWAYS.includes(host._selectedPathway)?host._selectedPathway:'';
  const on=(node,event,fn)=>{node.addEventListener(event,fn);clean.push(()=>node.removeEventListener(event,fn));};
  function tierFor(family){
    if(family==='annual')return 'annual';
    const select=root.querySelector('select[data-vc-family="'+family+'"]');
    return select?VC_TIER_BY_FEE[String(select.value)]||null:null;
  }
  function currentSelection(){return virtualCareIntent(selectedFamily,tierFor(selectedFamily),selectedFamily==='annual'?selectedPathway:'');}
  function targetFor(link){
    const family=link.dataset.vcFamily==='selected'?selectedFamily:link.dataset.vcFamily;
    return virtualCareIntent(family,tierFor(family),family==='annual'?(link.dataset.vcPathway||selectedPathway):'');
  }
  function isAvailable(intent){
    const state=validateCheckoutState(host.getAttribute('checkout-state'));
    return !!intent&&state.enabled&&state.targets.includes(intent.family+'.'+intent.tier);
  }
  function update(){
    host._selectedFamily=selectedFamily;
    host._selectedPathway=selectedPathway;
    for(const link of root.querySelectorAll('[data-vc-checkout]')){const disabled=!isAvailable(targetFor(link));link.disabled=disabled;link.setAttribute('aria-disabled',String(disabled));}
    const summary=root.querySelector('[data-vc-selection]'),intent=currentSelection();
    if(summary&&intent){
      const title=String(fields['memberships.'+intent.family+'.title']||'Annual Wellness Portal Pass');
      const price=Number(fields['memberships.'+intent.family+'.price']);
      const pathwayLabel=intent.pathway?String(fields['services.'+intent.pathway+'.title']||''):'';
      summary.textContent=String(fields['copy.closeBody']||'')+' '+title+' — $'+price+(intent.family==='annual'?'/year':'/month · '+String(fields['commitments.'+intent.tier+'.label']||''))+(pathwayLabel?' · '+pathwayLabel+' selected':'');
    }
  }
  function selectIntent(intent){
    if(!intent)return;
    selectedFamily=intent.family;
    selectedPathway=intent.pathway;
    const select=root.querySelector('select[data-vc-family="'+intent.family+'"]');
    if(select&&intent.family!=='annual')select.value=String(VC_FEES[intent.tier]);
    update();
    // The inherited calculator reads the selected option on the same event.
    if(select)select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  if(!initialFamily){
    const saved=readVirtualCareSelection(host.getAttribute('checkout-selection'));
    if(saved){selectedFamily=saved.family;selectedPathway=saved.pathway;const select=root.querySelector('select[data-vc-family="'+saved.family+'"]');if(select&&saved.family!=='annual')select.value=String(VC_FEES[saved.tier]);}
  }
  for(const select of root.querySelectorAll('select[data-vc-family]'))on(select,'change',()=>{selectedFamily=select.dataset.vcFamily;update();const intent=currentSelection();if(intent)host.dispatchEvent(new CustomEvent('matrix-selection',{detail:intent}));});
  for(const link of root.querySelectorAll('[data-vc-checkout]'))on(link,'click',event=>{
    event.preventDefault();event.stopImmediatePropagation();
    const intent=targetFor(link);
    if(!isAvailable(intent)){
      host.dispatchEvent(new CustomEvent('matrix-checkout-unavailable',{detail:{code:'ENROLLMENT_UNAVAILABLE'}}));
      const status=root.querySelector('[data-vc-status]');
      if(status)status.textContent='Enrollment opens soon. Text Matrix if you need help.';
      return;
    }
    selectedFamily=intent.family;selectedPathway=intent.pathway;update();
    host.dispatchEvent(new CustomEvent('matrix-checkout',{detail:intent}));
  });
  update();
  return {update,selectIntent,dispose:()=>clean.forEach(fn=>fn())};
}

// Bind the existing hub markup. No new element, class, layout or CSS is added.
function mountMatrixHubCheckout(host,root,config,initialFamily){
  const clean=[];
  function makeCheckoutButton(cta,family){
    if(!cta)return;
    // Keep original Sheet SMS values as support data. Native checkout uses the
    // scoped event instead of treating those SMS URLs as a payment destination.
    cta.removeAttribute('href');cta.setAttribute('role','button');cta.setAttribute('tabindex','0');
    cta.setAttribute('data-vc-checkout','');cta.setAttribute('data-vc-family',family);cta.setAttribute('aria-disabled','true');
    let spaceArmed=false;
    const on=(event,fn)=>{cta.addEventListener(event,fn);clean.push(()=>cta.removeEventListener(event,fn));};
    on('keydown',event=>{if(event.key!=='Enter'&&event.key!==' ')return;event.preventDefault();if(event.repeat)return;if(event.key==='Enter')cta.click();else spaceArmed=true;});
    on('keyup',event=>{if(event.key!==' ')return;event.preventDefault();if(spaceArmed){spaceArmed=false;cta.click();}});
    on('blur',()=>{spaceArmed=false;});
  }
  const cards={metabolic:'mw-plan-metabolic',skin:'mw-plan-skin-plan',scalp:'mw-plan-scalp',annual:'mw-plan-annual'};
  for(const [family,id] of Object.entries(cards)){
    const card=root.querySelector('[id="'+id+'"]');if(!card)continue;
    const select=card.querySelector('select[data-monthly]');if(select)select.setAttribute('data-vc-family',family);
    makeCheckoutButton(card.querySelector('a.mw-button'),family);
  }
  const closing=root.querySelector('.mw-enrollment');
  if(closing){
    makeCheckoutButton(closing.querySelector('a.mw-button'),'selected');
    const selection=closing.querySelector('.mw-opening');if(selection)selection.setAttribute('data-vc-selection','');
    const status=closing.querySelector('.mw-disclosure');if(status){status.setAttribute('data-vc-status','');status.setAttribute('role','status');status.setAttribute('aria-live','polite');}
  }
  const bound=mountVirtualCareCheckout(host,root,config,initialFamily);
  return {update:bound.update,selectIntent:bound.selectIntent,dispose:()=>{bound.dispose();clean.forEach(fn=>fn());}};
}
