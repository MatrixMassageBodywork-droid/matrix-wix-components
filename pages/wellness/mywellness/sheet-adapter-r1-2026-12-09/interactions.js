/* Release-4 behavior with editable labels and complete listener cleanup. */
function mountMyWellness(root, config, previous={}) {
  if(!root)return ()=>{};
  const clean=[],doc=root.ownerDocument,win=doc.defaultView;
  const fields=config.fields, reduced=win.matchMedia('(prefers-reduced-motion: reduce)');
  const label=key=>String(fields[key]||'');
  const listen=(node,event,handler,options)=>{if(!node)return;node.addEventListener(event,handler,options);clean.push(()=>node.removeEventListener(event,handler,options));};
  const hero=root.querySelector('.mw-hero'),heroButton=root.querySelector('[data-hero-toggle]');
  function heroState(paused){if(!hero||!heroButton)return;hero.classList.toggle('is-paused',paused);heroButton.textContent=label(paused?'copy.heroResumeLabel':'copy.heroPauseLabel');heroButton.setAttribute('aria-pressed',String(paused));}
  heroState(previous.hero == null ? reduced.matches : previous.hero);
  listen(heroButton,'click',()=>heroState(!hero.classList.contains('is-paused')));
  const logo=root.querySelector('[data-approved-logo]');
  const reveal=()=>{if(logo&&logo.naturalWidth)logo.classList.add('is-loaded');};
  listen(logo,'load',reveal);reveal();
  const railStates=[];
  for(const section of root.querySelectorAll('.mw-care,.mw-advanced')) {
    const rail=section.querySelector('[data-rail]'),toggle=section.querySelector('[data-toggle]');
    if(!rail||!toggle)continue;
    let paused=previous.rails&&section.id in previous.rails?previous.rails[section.id]:reduced.matches,hover=false,focus=false,last=0;
    const behavior=()=>reduced.matches?'auto':'smooth';
    function move(direction){
      const card=rail.querySelector('.mw-card');if(!card)return;
      const gap=parseFloat(win.getComputedStyle(rail).columnGap)||0;
      const step=card.getBoundingClientRect().width+gap,max=rail.scrollWidth-rail.clientWidth;
      if(max<2)return;
      if(direction>0&&rail.scrollLeft>=max-4)rail.scrollTo({left:0,behavior:behavior()});
      else if(direction<0&&rail.scrollLeft<=4)rail.scrollTo({left:max,behavior:behavior()});
      else rail.scrollBy({left:direction*step,behavior:behavior()});
      last=Date.now();
    }
    function state(next){paused=next;toggle.textContent=label(next?'copy.playLabel':'copy.pauseLabel');toggle.setAttribute('aria-pressed',String(next));last=Date.now();}
    state(paused);railStates.push(state);
    listen(toggle,'click',()=>state(!paused));
    listen(section.querySelector('[data-prev]'),'click',()=>move(-1));
    listen(section.querySelector('[data-next]'),'click',()=>move(1));
    listen(rail,'mouseenter',()=>{hover=true;});listen(rail,'mouseleave',()=>{hover=false;});
    listen(rail,'focusin',()=>{focus=true;});listen(rail,'focusout',()=>{focus=rail.contains(doc.activeElement);});
    listen(rail,'touchstart',()=>{last=Date.now();},{passive:true});
    listen(rail,'scroll',()=>{last=Date.now();},{passive:true});
    listen(rail,'keydown',event=>{if(event.target===rail&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}});
    const timer=win.setInterval(()=>{if(!paused&&!hover&&!focus&&!doc.hidden&&!reduced.matches&&!rail.querySelector('details[open]')&&Date.now()-last>5200)move(1);},600);
    clean.push(()=>win.clearInterval(timer));
  }
  listen(reduced,'change',()=>{if(reduced.matches){heroState(true);railStates.forEach(state=>state(true));}});
  for(const select of root.querySelectorAll('select[data-monthly]')) {
    const update=()=>{const total=select.closest('.mw-plan').querySelector('[data-total]');if(total)total.textContent='$'+(Number(select.dataset.monthly)+Number(select.value));};
    listen(select,'change',update);update();
  }
  for(const link of root.querySelectorAll('a[href^="#"]'))listen(link,'click',event=>{
    const target=root.querySelector(link.getAttribute('href'));
    if(target){event.preventDefault();target.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});}
  });
  let hashFrame=null;
  function showProgramHash(){
    let id;try{id=decodeURIComponent(win.location.hash.slice(1));}catch(_){return;}
    if(!/^mw-[a-z0-9-]+$/.test(id))return;
    const target=root.querySelector('[id="'+id+'"]');if(!target)return;
    const detail=target.classList.contains('mw-card')?target.querySelector('details'):null;
    if(detail)detail.open=true;
    if(hashFrame!==null)win.cancelAnimationFrame(hashFrame);
    hashFrame=win.requestAnimationFrame(()=>{hashFrame=null;target.scrollIntoView({behavior:'auto',block:'start',inline:'center'});});
  }
  listen(win,'hashchange',showProgramHash);showProgramHash();
  return ()=>{if(hashFrame!==null)win.cancelAnimationFrame(hashFrame);clean.forEach(fn=>fn());};
}
