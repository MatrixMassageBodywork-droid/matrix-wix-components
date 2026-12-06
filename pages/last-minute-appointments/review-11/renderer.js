/* MATRIX Last-Minute Appointments — Review-11 parent-owned selected-category handoff. */
/* MATRIX last-minute availability UI. No credential, provider data or example openings. */
(function (scope) {
  'use strict';
  const DAY = 86400000;
  const MAX_AGE = 120000;
  const PHONE = '+12629399325';
  const ZONE = 'America/Chicago';
  const FAMILIES = Object.freeze({massage:'Massage',facials:'Facials','head-spa':'Head Spa',lashes:'Lashes',sauna:'Sauna','red-light':'Red Light'});
  const ENVELOPE_KEYS = new Set(['status','generatedAt','expiresAt','timezone','slots']);
  const SLOT_KEYS = new Set(['id','serviceKey','serviceName','family','durationMinutes','startAt','requestDeadlineAt']);
  const PUBLIC_SERVICES = Object.freeze({"massage":{"serviceName":"Massage","family":"massage","durationMinutes":60},"facial":{"serviceName":"Facial","family":"facials","durationMinutes":60},"head-spa":{"serviceName":"Head Spa","family":"head-spa","durationMinutes":60},"lashes":{"serviceName":"Lashes","family":"lashes","durationMinutes":60},"massage-custom-therapeutic-massage-60":{"serviceName":"Custom Therapeutic Massage","family":"massage","durationMinutes":60},"massage-custom-therapeutic-massage-30":{"serviceName":"Custom Therapeutic Massage","family":"massage","durationMinutes":30},"massage-custom-therapeutic-massage-90":{"serviceName":"Custom Therapeutic Massage","family":"massage","durationMinutes":90},"massage-custom-therapeutic-massage-120":{"serviceName":"Custom Therapeutic Massage","family":"massage","durationMinutes":120},"facials-custom-facial-60":{"serviceName":"Custom Facial","family":"facials","durationMinutes":60},"facials-custom-facial-90":{"serviceName":"Custom Facial","family":"facials","durationMinutes":90},"facials-custom-dermaplane-facial-60":{"serviceName":"Custom Dermaplane Facial","family":"facials","durationMinutes":60},"facials-luxe-dermaplane-facial-90":{"serviceName":"Luxe Dermaplane Facial","family":"facials","durationMinutes":90},"facials-circadia-dream-facial-90":{"serviceName":"Circadia Dream Facial","family":"facials","durationMinutes":90},"facials-circadia-luxe-lift-facial-90":{"serviceName":"Circadia Luxe Lift Facial","family":"facials","durationMinutes":90},"facials-seasonal-special-circadia-luxe-lift-facial-90":{"serviceName":"Circadia LUXe Lift Facial","family":"facials","durationMinutes":90,"startsBefore":"2027-01-01T06:00:00.000Z"},"head-spa-matrix-signature-head-spa-60":{"serviceName":"Matrix Signature Head Spa","family":"head-spa","durationMinutes":60},"head-spa-matrix-scalp-cleanse-refresh-head-spa-45":{"serviceName":"Matrix Scalp Cleanse & Refresh Head Spa","family":"head-spa","durationMinutes":45},"head-spa-matrix-deep-relaxation-head-spa-90":{"serviceName":"Matrix Deep Relaxation Head Spa","family":"head-spa","durationMinutes":90},"head-spa-matrix-intensive-scalp-renewal-head-spa-120":{"serviceName":"Matrix Intensive Scalp Renewal Head Spa","family":"head-spa","durationMinutes":120},"lashes-classic-lash-extensions-1-week-fill-45":{"serviceName":"Classic Lash Extensions | 1-Week Fill","family":"lashes","durationMinutes":45},"lashes-classic-lash-extensions-2-week-fill-45":{"serviceName":"Classic Lash Extensions | 2-Week Fill","family":"lashes","durationMinutes":45},"lashes-classic-lash-extensions-3-week-fill-45":{"serviceName":"Classic Lash Extensions | 3-Week Fill","family":"lashes","durationMinutes":45},"lashes-classic-lash-extensions-full-set-60":{"serviceName":"Classic Lash Extensions | Full Set","family":"lashes","durationMinutes":60},"lashes-hybrid-lash-extensions-1-week-fill-45":{"serviceName":"Hybrid Lash Extensions | 1-Week Fill","family":"lashes","durationMinutes":45},"lashes-hybrid-lash-extensions-2-week-fill-45":{"serviceName":"Hybrid Lash Extensions | 2-Week Fill","family":"lashes","durationMinutes":45},"lashes-hybrid-lash-extensions-3-week-fill-45":{"serviceName":"Hybrid Lash Extensions | 3-Week Fill","family":"lashes","durationMinutes":45},"lashes-hybrid-lash-extensions-full-set-60":{"serviceName":"Hybrid Lash Extensions | Full Set","family":"lashes","durationMinutes":60},"lashes-volume-lash-extensions-1-week-fill-45":{"serviceName":"Volume Lash Extensions | 1-Week Fill","family":"lashes","durationMinutes":45},"lashes-volume-lash-extensions-2-week-fill-45":{"serviceName":"Volume Lash Extensions | 2-Week Fill","family":"lashes","durationMinutes":45},"lashes-volume-lash-extensions-3-week-fill-45":{"serviceName":"Volume Lash Extensions | 3-Week Fill","family":"lashes","durationMinutes":45},"lashes-volume-lash-extensions-full-set-60":{"serviceName":"Volume Lash Extensions | Full Set","family":"lashes","durationMinutes":60},"sauna-30":{"serviceName":"Infrared Sauna","family":"sauna","durationMinutes":30},"red-light-30":{"serviceName":"Full-Body Red Light","family":"red-light","durationMinutes":30}});
  const isRecord = value => !!value && typeof value === 'object' && !Array.isArray(value);
  const hasOnly = (value, keys) => Object.keys(value).every(key => keys.has(key));
  const stamp = value => typeof value === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/.test(value) ? Date.parse(value) : NaN;

  function validatePayload(input, now) {
    if (!isRecord(input) || !hasOnly(input,ENVELOPE_KEYS) || input.timezone !== ZONE || !['ok','unavailable'].includes(input.status) || !Array.isArray(input.slots) || input.slots.length > 1000) return null;
    const generated = stamp(input.generatedAt), expires = stamp(input.expiresAt);
    if (!Number.isFinite(generated) || !Number.isFinite(expires) || generated > now+5000 || now-generated > MAX_AGE || expires <= now || expires <= generated || expires-generated > MAX_AGE) return null;
    if (input.status === 'unavailable' && input.slots.length) return null;
    const slots=[];
    for (const slot of input.slots) {
      if (!isRecord(slot) || !hasOnly(slot,SLOT_KEYS)) return null;
      if (typeof slot.id !== 'string' || !/^[A-Za-z0-9_-]{6,96}$/.test(slot.id) || typeof slot.serviceKey !== 'string' || !/^[a-z0-9_-]{2,80}$/.test(slot.serviceKey)) return null;
      if (typeof slot.serviceName !== 'string' || !slot.serviceName.trim() || slot.serviceName.length > 120 || /[<>\u0000-\u001f]/.test(slot.serviceName)) return null;
      if (!Object.prototype.hasOwnProperty.call(FAMILIES,slot.family) || !Number.isInteger(slot.durationMinutes) || slot.durationMinutes < 1 || slot.durationMinutes > 480) return null;
      const approved=PUBLIC_SERVICES[slot.serviceKey];
      if (!approved || slot.serviceName !== approved.serviceName || slot.family !== approved.family || slot.durationMinutes !== approved.durationMinutes) return null;
      const start=stamp(slot.startAt), deadline=slot.requestDeadlineAt === undefined ? start : stamp(slot.requestDeadlineAt);
      if (!Number.isFinite(start) || !Number.isFinite(deadline) || deadline > start || (approved.startsBefore && start >= stamp(approved.startsBefore))) return null;
      slots.push(Object.freeze({id:slot.id,serviceKey:slot.serviceKey,serviceName:slot.serviceName.trim(),family:slot.family,durationMinutes:slot.durationMinutes,startAt:slot.startAt,requestDeadlineAt:slot.requestDeadlineAt || slot.startAt}));
    }
    return Object.freeze({status:input.status,generatedAt:input.generatedAt,expiresAt:input.expiresAt,timezone:ZONE,slots:Object.freeze(slots)});
  }


  const MAX_DAILY_START_TIMES = 3;
  const MIN_SPACING_MS = 15 * 60 * 1000;
  const CATEGORY_TITLES = Object.freeze({
    massage:'Massage Openings',
    facials:'Facial Openings',
    'head-spa':'Head Spa Openings',
    lashes:'Lash Openings',
    sauna:'Sauna Openings',
    'red-light':'Red Light Openings'
  });
  const REQUEST_CATEGORIES = Object.freeze({
    massage:'massage',
    facials:'facial',
    'head-spa':'head spa',
    lashes:'lash appointment',
    sauna:'30-minute infrared sauna session',
    'red-light':'30-minute red light session'
  });
  const REGULAR_FAMILIES = new Set(['massage','facials','head-spa','lashes']);
  function localDayKey(iso) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US',{
      timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'
    }).formatToParts(new Date(iso)).map(part=>[part.type,part.value]));
    return parts.year+'-'+parts.month+'-'+parts.day;
  }

  function filterSlots(payload, now, family='all') {
    if (!payload || payload.status !== 'ok' || stamp(payload.expiresAt) <= now || now-stamp(payload.generatedAt) > MAX_AGE) return [];
    const seenVariations=new Set();
    const eligible=payload.slots.filter(slot=>{
      const start=stamp(slot.startAt), deadline=stamp(slot.requestDeadlineAt);
      const key=[slot.serviceKey,slot.startAt,slot.durationMinutes].join('|');
      if(start<=now||start>now+DAY||deadline<=now||seenVariations.has(key))return false;
      seenVariations.add(key);return true;
    }).sort((a,b)=>stamp(a.startAt)-stamp(b.startAt) ||
      Object.keys(FAMILIES).indexOf(a.family)-Object.keys(FAMILIES).indexOf(b.family) ||
      a.serviceName.localeCompare(b.serviceName) || a.serviceKey.localeCompare(b.serviceKey));
    // Regular starts are selected at THREE OFFERS PER PRACTITIONER per Chicago day by the PRIVATE backend; do not enforce the obsolete global-three cap here.
    // Sauna and Red Light retain separate public pools capped at three each.
    // Recovery may overlap a MASSAGE only when separately qualified by the server;
    // the frontend must never infer room occupancy or session staffing.
    // Apply the recovery cap BEFORE category filtering. The private backend already
    // caps regular offers to three per practitioner per day; never clip those globally.
    // Keep 15-minute spacing for each public service independently.
    const clockTimesByDay=new Map(), familiesAndStarts=new Set(),selected=[];
    for(const slot of eligible){
      const day=localDayKey(slot.startAt),start=stamp(slot.startAt);
      const capKey=(REGULAR_FAMILIES.has(slot.family)?slot.serviceKey:slot.family)+'|'+day;
      let times=clockTimesByDay.get(capKey);
      if(!times){times=[];clockTimesByDay.set(capKey,times);}
      const representation=day+'|'+slot.family+'|'+slot.startAt;
      if(familiesAndStarts.has(representation))continue;
      if(!times.includes(start)){
        if((!REGULAR_FAMILIES.has(slot.family) && times.length>=MAX_DAILY_START_TIMES) ||
          (times.length&&start-times[times.length-1]<MIN_SPACING_MS))continue;
        times.push(start);
      }
      familiesAndStarts.add(representation);
      selected.push(slot);
    }
    return family==='all'?selected:selected.filter(slot=>slot.family===family);
  }

  function localDate(iso) { return new Intl.DateTimeFormat('en-US',{timeZone:ZONE,weekday:'short',month:'short',day:'numeric'}).format(new Date(iso)); }
  function localTime(iso) { return new Intl.DateTimeFormat('en-US',{timeZone:ZONE,hour:'numeric',minute:'2-digit'}).format(new Date(iso)); }
  function buildMessage(slot) {
    const date=new Intl.DateTimeFormat('en-US',{timeZone:ZONE,weekday:'long',month:'long',day:'numeric',year:'numeric'}).format(new Date(slot.startAt));
    const isRecovery=slot.family==='sauna'||slot.family==='red-light';
    if(isRecovery)return 'Hi Matrix! I would like to request a '+REQUEST_CATEGORIES[slot.family]+' on '+date+' at '+localTime(slot.startAt)+' Central. Please check the time and send a Square payment link if approved. I understand I must pay before final confirmation. My name is ____.';
    return 'Hi Matrix! I would like to request a '+REQUEST_CATEGORIES[slot.family]+' on '+date+' at '+localTime(slot.startAt)+' Central. My name is ____. Please confirm whether you can accommodate my preferred service and duration.';
  }
  function buildCategoryRequest(requestFamily) {
    if (!Object.prototype.hasOwnProperty.call(FAMILIES,requestFamily)) throw new Error('Unknown service category');
    const preferred=REQUEST_CATEGORIES[requestFamily];
    const recovery=requestFamily==='sauna'||requestFamily==='red-light';
    const extra=recovery
      ? ' If you can approve the time, please send me a Square payment link. I understand advance payment and final confirmation are required.'
      : ' Please let me know which appointment times can work.';
    return 'Hi Matrix! I would like to request a '+preferred+' in the next 24 hours. My preferred date/time is ____. My name is ____. '+extra;
  }
  function smsUri(message, apple=false) { return 'sms:'+PHONE+(apple?'&':'?')+'body='+encodeURIComponent(message); }

  // Keep the non-sensitive selected category when Wix replaces or reconnects this element.
  const FAMILY_STATE_KEY='matrix-last-minute:p8iyg:family';
  let rememberedFamily='all';
  function readSelectedFamily(){
    let selected=rememberedFamily;
    try {
      const stored=scope.sessionStorage && scope.sessionStorage.getItem(FAMILY_STATE_KEY);
      if(stored!==null && stored!==undefined)selected=stored;
    } catch(_) {}
    return selected==='all' || Object.prototype.hasOwnProperty.call(FAMILIES,selected) ? selected : 'all';
  }
  function rememberSelectedFamily(selected){
    if(selected!=='all' && !Object.prototype.hasOwnProperty.call(FAMILIES,selected))return;
    rememberedFamily=selected;
    try {
      if(scope.sessionStorage)scope.sessionStorage.setItem(FAMILY_STATE_KEY,selected);
    } catch(_) {}
  }
  function validFamily(value){
    return value==='all' || (typeof value==='string' && Object.prototype.hasOwnProperty.call(FAMILIES,value));
  }
  const TRANSPORT_KEYS=new Set(['view','feed']);
  const VIEW_KEYS=new Set(['selectedFamily']);
  // The page owns view state. Only the original five-field public feed
  // is handed to validatePayload; no private backend data is accepted.
  function unpackAvailabilityPacket(raw){
    if(typeof raw!=='string' || !raw.length || raw.length>524288)return {feed:null,selectedFamily:null};
    const input=JSON.parse(raw);
    if(!isRecord(input))return {feed:null,selectedFamily:null};
    if(Object.prototype.hasOwnProperty.call(input,'view') ||
       Object.prototype.hasOwnProperty.call(input,'feed')){
      if(!hasOnly(input,TRANSPORT_KEYS) ||
         !Object.prototype.hasOwnProperty.call(input,'view') ||
         !Object.prototype.hasOwnProperty.call(input,'feed') ||
         !isRecord(input.view) || !hasOnly(input.view,VIEW_KEYS) ||
         !Object.prototype.hasOwnProperty.call(input.view,'selectedFamily') ||
         !validFamily(input.view.selectedFamily))throw new Error('Invalid public view envelope');
      return {feed:input.feed,selectedFamily:input.view.selectedFamily};
    }
    // Read-only compatibility with the existing unwrapped five-field feed.
    return {feed:input,selectedFamily:null};
  }

  function mount(host, options={}) {
    const root=host.querySelector('.matrix-last-minute');
    if (!root) throw new Error('MATRIX page body is required before mounting.');
    const now=typeof options.now === 'function' ? options.now : () => Date.now();
    const apple=typeof navigator !== 'undefined' && (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1));
    const grid=root.querySelector('[data-slot-grid]'), empty=root.querySelector('[data-empty-state]'), status=root.querySelector('[data-feed-status]');
    const emptyTitle=root.querySelector('[data-empty-title]'), emptyCopy=root.querySelector('[data-empty-copy]'), notice=root.querySelector('[data-copy-notice]');
    const filters=Array.from(root.querySelectorAll('[data-family]'));
    let payload=null, family=validFamily(options.initialFamily)?options.initialFamily:readSelectedFamily(), signature='', disposed=false, feedUrl=null, fetchInFlight=false, abortController=null, noticeTimer;
    rememberSelectedFamily(family);
    filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.family===family)));
    const listeners=[];
    function on(node,event,handler){node.addEventListener(event,handler);listeners.push(()=>node.removeEventListener(event,handler));}
    const generic='Hi Matrix! I’m interested in a last-minute appointment within the next 24 hours. I’d like ____. My preferred time is ____, and my name is ____. What is available?';
    root.querySelectorAll('[data-general-text]').forEach(link=>{link.href=smsUri(generic,apple);on(link,'click',event=>{if(options.onRequest){event.preventDefault();options.onRequest(generic,null);}});});
    function showNotice(message) {
      clearTimeout(noticeTimer);notice.textContent=message;notice.hidden=false;
      noticeTimer=setTimeout(()=>{notice.hidden=true;},6000);
    }
    async function copy(message) {
      try {
        if(!navigator.clipboard || !window.isSecureContext) throw new Error('clipboard unavailable');
        await navigator.clipboard.writeText(message);
        showNotice('Request copied. Text it to 262-939-9325.');
      } catch (_) {
        const dialog=document.createElement('dialog');dialog.className='mlm-copy-dialog';
        const title=document.createElement('h3');title.textContent='Copy your request';
        const help=document.createElement('p');help.textContent='Select this message and copy it. Then text 262-939-9325.';
        const area=document.createElement('textarea');area.value=message;area.readOnly=true;area.setAttribute('aria-label','Appointment request');area.rows=6;
        const close=document.createElement('button');close.type='button';close.textContent='Close';close.className='mlm-button mlm-button-primary';
        close.addEventListener('click',()=>{dialog.close();dialog.remove();});dialog.addEventListener('cancel',()=>dialog.remove());
        dialog.append(title,help,area,close);root.append(dialog);
        if(typeof dialog.showModal==='function'){dialog.showModal();area.focus();area.select();}else{dialog.setAttribute('open','');area.focus();area.select();}
      }
    }
    function make(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text !== undefined)node.textContent=text;return node;}
    function slotCurrent(slot) {return filterSlots(payload,now()).some(s=>s.id===slot.id && s.serviceKey===slot.serviceKey && s.startAt===slot.startAt);}
    function notifySize(){host.dispatchEvent(new CustomEvent('matrix-availability-resize',{detail:{height:Math.ceil(root.getBoundingClientRect().height)}}));}
    function render(force=false) {
      if(disposed)return;
      const at=now(), valid=payload && stamp(payload.expiresAt)>at && at-stamp(payload.generatedAt)<=MAX_AGE;
      const available=valid && payload.status==='ok';
      const slots=available?filterSlots(payload,at,family):[];
      const nextSignature=[family,available?payload.generatedAt:'unavailable',...slots.map(s=>s.id+'|'+s.startAt)].join(';');
      if(!force && signature===nextSignature)return;
      signature=nextSignature;grid.replaceChildren();
      status.textContent=available
        ? 'Up to three regular appointment requests per practitioner each day, plus up to three sauna and three red light requests. All require confirmation.'
        : 'Choose a service below and text your preferred day and time. Specific suggested times are not currently confirmed.';
      if(!slots.length) {
        // Accessible, functional request cards even when the automatic Square
        // feed is unavailable. No fictional clock times or fake bookings.
        for(const requestFamily of (family==='all'?Object.keys(FAMILIES):[family])){
          if(!Object.prototype.hasOwnProperty.call(FAMILIES,requestFamily))continue;
          const card=make('article','mlm-card'), top=make('div','mlm-card-top');
          const category=make('p','mlm-card-category'),dot=make('span','mlm-category-dot');
          dot.setAttribute('aria-hidden','true');
          category.append(dot,document.createTextNode(FAMILIES[requestFamily]));
          top.append(category,make('h3','mlm-card-title',CATEGORY_TITLES[requestFamily]));
          const recovery=requestFamily==='sauna'||requestFamily==='red-light';
          top.append(make('p','mlm-card-meta',recovery
            ? '30-minute request · Square payment link after approval'
            : 'Text us to check a time in the next 24 hours'));
          const times=make('div','mlm-card-times'),row=make('div','mlm-time-row');
          const message=buildCategoryRequest(requestFamily),link=make('a','mlm-slot-request');
          link.href=smsUri(message,apple);
          link.setAttribute('aria-label','Text to check '+FAMILIES[requestFamily]+' request times');
          link.append(make('span','mlm-time','Request a time'),make('span','mlm-time-action','Text to check'));
          link.addEventListener('click',event=>{
            if(options.onRequest){event.preventDefault();options.onRequest(message,null);}
          });
          const copyButton=make('button','mlm-copy-request','Copy request');
          copyButton.type='button';
          copyButton.setAttribute('aria-label','Copy '+FAMILIES[requestFamily]+' time request');
          copyButton.addEventListener('click',()=>copy(message));
          row.append(link,copyButton);times.append(row);card.append(top,times);grid.append(card);
        }
        empty.hidden=true;grid.hidden=false;
        notifySize();
        return;
      }
      empty.hidden=true;grid.hidden=false;
      const groups=new Map();
      slots.forEach(slot=>{const key=[slot.family,localDayKey(slot.startAt)].join('|');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(slot);});
      for(const group of groups.values()){
        const first=group[0], card=make('article','mlm-card'), top=make('div','mlm-card-top');
        const category=make('p','mlm-card-category');const dot=make('span','mlm-category-dot');dot.setAttribute('aria-hidden','true');category.append(dot,document.createTextNode(FAMILIES[first.family]));
        const title=make('h3','mlm-card-title',CATEGORY_TITLES[first.family]);
        const meta=make('p','mlm-card-meta');meta.append(make('span','',localDate(first.startAt)),make('span','',first.family==='sauna'||first.family==='red-light'?'30-minute session · prepay before confirmation':'Suggested times · subject to confirmation'));
        top.append(category,title,meta);const times=make('div','mlm-card-times');
        group.forEach(slot=>{
          const row=make('div','mlm-time-row'), link=make('a','mlm-slot-request');link.href=smsUri(buildMessage(slot),apple);
          link.setAttribute('aria-label','Text to request '+FAMILIES[slot.family]+', '+localDate(slot.startAt)+' at '+localTime(slot.startAt)+' Central');
          const action=make('span','mlm-time-action','Text to request');
          const arrow=make('span','mlm-arrow');arrow.setAttribute('aria-hidden','true');action.append(arrow);
          link.append(make('span','mlm-time',localTime(slot.startAt)),action);
          link.addEventListener('click',event=>{
            if(!slotCurrent(slot)){event.preventDefault();render(true);refresh();showNotice('This suggested time needs a fresh schedule check. Please choose another time or text us.');return;}
            if(options.onRequest){event.preventDefault();options.onRequest(buildMessage(slot),slot);}
            host.dispatchEvent(new CustomEvent('matrix-appointment-request',{detail:{slotId:slot.id,serviceKey:slot.serviceKey,startAt:slot.startAt}}));
          });
          const copyButton=make('button','mlm-copy-request','Copy request');copyButton.type='button';copyButton.setAttribute('aria-label','Copy '+FAMILIES[slot.family]+' request for '+localTime(slot.startAt));
          copyButton.addEventListener('click',()=>{if(slotCurrent(slot))copy(buildMessage(slot));else{render(true);refresh();showNotice('This suggested time needs a fresh schedule check.');}});
          row.append(link,copyButton);times.append(row);
        });
        card.append(top,times);grid.append(card);
      }
      notifySize();
    }
    function accept(input,selectedFamily=null){
      if(validFamily(selectedFamily)){
        family=selectedFamily;
        rememberSelectedFamily(family);
        filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.family===family)));
      }
      payload=validatePayload(input,now());render(true);return !!payload;
    }
    function setFeedUrl(value){
      if(value===null || value===''){feedUrl=null;return;}
      const url=new URL(value,window.location.href);
      if(url.protocol!=='https:' || url.origin!==window.location.origin || url.username || url.password || url.hash)throw new Error('Feed URL must be HTTPS and same-origin.');
      feedUrl=url.href;
    }
    async function refresh(){
      if(disposed)return;
      host.dispatchEvent(new CustomEvent('matrix-availability-refresh',{detail:{}}));
      if(!feedUrl || fetchInFlight)return;
      fetchInFlight=true;abortController=new AbortController();const timeout=setTimeout(()=>abortController.abort(),8000);
      try{
        const response=await fetch(feedUrl,{credentials:'omit',cache:'no-store',headers:{'Accept':'application/json'},signal:abortController.signal});
        if(!response.ok)throw new Error('Availability response unavailable');
        const text=await response.text();if(text.length>524288)throw new Error('Availability response too large');
        accept(JSON.parse(text));
      }catch(_){accept(null);}finally{clearTimeout(timeout);fetchInFlight=false;abortController=null;}
    }
    filters.forEach(button=>on(button,'click',()=>{
      const selected=button.dataset.family;
      if(selected!=='all' && !Object.prototype.hasOwnProperty.call(FAMILIES,selected))return;
      family=selected;
      rememberSelectedFamily(selected);
      filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      render(true);
      host.dispatchEvent(new CustomEvent('matrix-family-selected',{detail:{family:selected}}));
    }));
    on(document,'visibilitychange',()=>{if(!document.hidden){render();refresh();}});
    root.querySelectorAll('details').forEach(details=>on(details,'toggle',notifySize));
    const expireTimer=setInterval(()=>render(),1000), refreshTimer=setInterval(()=>{if(!document.hidden)refresh();},60000);
    // Wix Velo calls the initial feed at onReady. A second fetch on each mount
    // can create a rapid remount/fetch loop when availability-data is updated.
    render(true);
    return {accept,refresh,setFeedUrl,getState:()=>({status:payload?.status || 'unavailable',family,visible:filterSlots(payload,now(),family).length}),dispose:()=>{disposed=true;listeners.forEach(remove=>remove());clearInterval(expireTimer);clearInterval(refreshTimer);clearTimeout(noticeTimer);if(abortController)abortController.abort();}};
  }
  const api={validatePayload,filterSlots,buildMessage,buildCategoryRequest,smsUri,unpackAvailabilityPacket,mount};
  if(typeof module!=='undefined' && module.exports)module.exports=api;
  scope.MatrixLastMinuteRuntime=api;
})(typeof globalThis!=='undefined'?globalThis:this);

(() => {
  const body="<div class=\"matrix-last-minute\">\n  <section class=\"mlm-hero\" aria-labelledby=\"mlm-title\">\n    <div class=\"mlm-wrap\">\n      <div class=\"mlm-logo-frame\"><img src=\"https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg\" alt=\"Matrix Massage &amp; Bodywork\" width=\"660\" height=\"330\" fetchpriority=\"high\"></div>\n      <p class=\"mlm-eyebrow\">A little time for you · Salem, Wisconsin</p>\n      <h1 id=\"mlm-title\">Last-Minute Appointments</h1>\n      <p class=\"mlm-lead\">Massage, facials, head spa, lashes, infrared sauna and red light.<br class=\"mlm-desktop-break\"> Check our six last-minute service categories. When suggested times are available, choose one; otherwise text us your preferred time.</p>\n      <a class=\"mlm-button mlm-button-primary\" href=\"#mlm-openings\">Find your appointment <span aria-hidden=\"true\">↓</span></a>\n      <p class=\"mlm-hero-note\">Request only. No time is reserved until we confirm.</p>\n    </div>\n  </section>\n\n  <section class=\"mlm-openings-section\" id=\"mlm-openings\" aria-labelledby=\"mlm-openings-title\">\n    <div class=\"mlm-wrap\">\n      <div class=\"mlm-section-heading\">\n        <div><p class=\"mlm-eyebrow\">Make room to feel good</p><h2 id=\"mlm-openings-title\">Your next little escape.</h2></div>\n        <div class=\"mlm-window-label\"><span class=\"mlm-clock\" aria-hidden=\"true\">◷</span><span>Next 24 hours<br><small>All times Central</small></span></div>\n      </div>\n      <div class=\"mlm-filter-list\" role=\"group\" aria-label=\"Filter appointments by service\">\n        <button type=\"button\" class=\"mlm-filter\" data-family=\"all\" aria-pressed=\"true\">All services</button>\n        <button type=\"button\" class=\"mlm-filter\" data-family=\"massage\" aria-pressed=\"false\">Massage</button>\n        <button type=\"button\" class=\"mlm-filter\" data-family=\"facials\" aria-pressed=\"false\">Facials</button>\n        <button type=\"button\" class=\"mlm-filter\" data-family=\"head-spa\" aria-pressed=\"false\">Head Spa</button>\n        <button type=\"button\" class=\"mlm-filter\" data-family=\"lashes\" aria-pressed=\"false\">Lashes</button>\n        <button type=\"button\" class=\"mlm-filter\" data-family=\"sauna\" aria-pressed=\"false\">Sauna</button>\n        <button type=\"button\" class=\"mlm-filter\" data-family=\"red-light\" aria-pressed=\"false\">Red Light</button>\n      </div>\n      <p class=\"mlm-feed-status\" role=\"status\" aria-live=\"polite\" data-feed-status>Text us to check the latest openings.</p>\n      <div class=\"mlm-slot-grid\" data-slot-grid></div>\n      <div class=\"mlm-empty\" data-empty-state>\n        <div class=\"mlm-empty-mark\" aria-hidden=\"true\">↗</div>\n        <h3 data-empty-title>Let’s find a time for you.</h3>\n        <p data-empty-copy>We can’t confirm specific openings here right now. Text us with the service you’d like and when you’re hoping to come in.</p>\n        <a class=\"mlm-button mlm-button-primary\" data-general-text href=\"sms:+12629399325\">Text to check availability <span aria-hidden=\"true\">↗</span></a>\n      </div>\n      <div class=\"mlm-request-note\"><span aria-hidden=\"true\">✧</span><p>Suggested times are not guaranteed. Some Square personal blocks or recurring appointments may not be reflected. Sauna and red light are 30-minute sessions in our separate recovery area. After we approve your request, we send a Square payment link; payment must be completed before final confirmation. Arrival, equipment and exit arrangements are confirmed individually. Texting never reserves a time.</p></div>\n    </div>\n  </section>\n\n  <section class=\"mlm-how-section\" aria-labelledby=\"mlm-how-title\">\n    <div class=\"mlm-wrap\">\n      <p class=\"mlm-eyebrow\">Simple, personal, direct</p>\n      <h2 id=\"mlm-how-title\">Choose a time. Send a text.</h2>\n      <div class=\"mlm-how-grid\">\n        <div class=\"mlm-how-step\"><span class=\"mlm-step-number\">01</span><h3>Choose a suggested time</h3><p>Browse up to three regular appointment openings per practitioner per day, plus up to three sauna and three red light requests when possible. Every request requires confirmation.</p></div>\n        <div class=\"mlm-how-step\"><span class=\"mlm-step-number\">02</span><h3>Send your text</h3><p>Choose a category, tap a suggested time if one appears, or use Request a time. Review your text, add your name and tap Send.</p></div>\n        <div class=\"mlm-how-step\"><span class=\"mlm-step-number\">03</span><h3>We’ll confirm with you</h3><p>We’ll check your requested time. For sauna or red light, we send a Square payment link after approval and confirm your visit once paid, with arrival instructions.</p></div>\n      </div>\n      <div class=\"mlm-desktop-help\"><strong>Browsing on a computer?</strong><p>Use “Copy request” beside your preferred time, then text it to <a href=\"sms:+12629399325\">262-939-9325</a> from your phone.</p></div>\n    </div>\n  </section>\n\n  <section class=\"mlm-faq-section\" aria-labelledby=\"mlm-faq-title\">\n    <div class=\"mlm-wrap mlm-narrow\">\n      <p class=\"mlm-eyebrow\">Before you request</p>\n      <h2 id=\"mlm-faq-title\">A few helpful details.</h2>\n      <div class=\"mlm-faq-list\">\n        <details><summary>Why do I need to text for a last-minute appointment?</summary><p>Our regular online booking closes 24 hours before an appointment. Texting lets us check whether a closer opening can work for you.</p></details>\n        <details><summary>Is the appointment booked when I tap a time?</summary><p>No. The button opens a text request for you to send. Please wait for our reply confirming the appointment before coming in.</p></details>\n        <details><summary>What if I don’t see the service or time I want?</summary><p>Text 262-939-9325 with the service you’re interested in and your preferred time. We’ll let you know what’s possible.</p></details>\n        <details><summary>Can I book further ahead?</summary><p>Yes. Use our regular online booking to see appointments beyond the last-minute window.</p><p><a href=\"https://square.site/book/LGNQ4P8GPMSEQ/matrix-massage-bodywork-salem-wi\">View regular online booking <span aria-hidden=\"true\">↗</span></a></p></details>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"mlm-close\" aria-labelledby=\"mlm-close-title\">\n    <div class=\"mlm-wrap\">\n      <p class=\"mlm-eyebrow\">Matrix Massage &amp; Bodywork</p>\n      <h2 id=\"mlm-close-title\">Good care. Close to home.</h2>\n      <p>24804 75th Street · Salem, WI 53168</p>\n      <a class=\"mlm-button mlm-button-cream\" data-general-text href=\"sms:+12629399325\">Text us at 262-939-9325 <span aria-hidden=\"true\">↗</span></a>\n      <a class=\"mlm-regular-link\" href=\"https://square.site/book/LGNQ4P8GPMSEQ/matrix-massage-bodywork-salem-wi\">Planning ahead? Browse regular appointments →</a>\n    </div>\n  </section>\n  <div class=\"mlm-copy-notice\" role=\"status\" aria-live=\"polite\" data-copy-notice hidden></div>\n</div>\n", css="matrix-last-minute-page{display:block;width:100%;height:auto;min-width:0;align-self:flex-start;min-height:0}\n.matrix-last-minute{--mlm-cream:#f7f1e8;--mlm-paper:#fdfcf9;--mlm-ink:#123d40;--mlm-dark:#102e30;--mlm-accent:#087776;--mlm-aqua:#eaf5f1;--mlm-line:#d7ded7;color:var(--mlm-ink);background:var(--mlm-paper);font-family:Montserrat,Arial,sans-serif;font-size:16px;line-height:1.65;width:100%;overflow-wrap:break-word;box-sizing:border-box}\n.matrix-last-minute *,.matrix-last-minute *::before,.matrix-last-minute *::after{box-sizing:border-box}\n.matrix-last-minute [hidden]{display:none!important}\n.matrix-last-minute h1,.matrix-last-minute h2,.matrix-last-minute h3,.matrix-last-minute p{margin:0}\n.matrix-last-minute h1,.matrix-last-minute h2,.matrix-last-minute h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:400;line-height:1.12;text-wrap:balance}\n.matrix-last-minute h1{font-size:clamp(40px,4.2vw,64px);letter-spacing:-1.7px;max-width:900px;margin:0 auto}\n.matrix-last-minute h2{font-size:clamp(35px,3.3vw,49px);letter-spacing:-1.1px}\n.matrix-last-minute h3{font-size:28px;letter-spacing:-.45px}\n.matrix-last-minute a{color:inherit;text-underline-offset:4px}\n.matrix-last-minute button,.matrix-last-minute a{-webkit-tap-highlight-color:transparent}\n.matrix-last-minute button{font:inherit;cursor:pointer}\n.matrix-last-minute button:focus-visible,.matrix-last-minute a:focus-visible,.matrix-last-minute summary:focus-visible{outline:3px solid #ba7f40;outline-offset:5px}\n.matrix-last-minute .mlm-wrap{max-width:1220px;padding:0 40px;margin:0 auto;width:100%}\n.matrix-last-minute .mlm-narrow{max-width:980px}\n.matrix-last-minute .mlm-eyebrow{font-size:11px;font-weight:700;letter-spacing:2.25px;text-transform:uppercase;line-height:1.7;margin-bottom:12px}\n.matrix-last-minute .mlm-hero{padding:44px 0 50px;text-align:center;background:var(--mlm-cream);border-bottom:1px solid var(--mlm-line)}\n.matrix-last-minute .mlm-logo-frame{width:min(660px,100%);aspect-ratio:2/1;border:6px solid #111;background:#fff;margin:0 auto 30px;overflow:hidden}\n.matrix-last-minute .mlm-logo-frame img{display:block;width:100%;height:100%;object-fit:cover;object-position:center}\n.matrix-last-minute .mlm-lead{font-size:17px;line-height:1.75;max-width:690px;margin:20px auto 26px;color:#345759}\n.matrix-last-minute .mlm-button{display:inline-flex;align-items:center;justify-content:center;gap:18px;min-height:52px;padding:13px 24px;text-decoration:none;border:1px solid transparent;border-radius:4px;font-size:13px;font-weight:700;letter-spacing:.1px;transition:background .15s,color .15s}\n.matrix-last-minute .mlm-button-primary{background:var(--mlm-ink);color:#fff}\n.matrix-last-minute .mlm-button-primary:hover{background:var(--mlm-accent)}\n.matrix-last-minute .mlm-button span{font-family:Arial,sans-serif;font-size:19px;font-weight:400;line-height:1}\n.matrix-last-minute .mlm-hero-note{font-size:11px;letter-spacing:.35px;margin-top:13px;color:#4b6768}\n.matrix-last-minute .mlm-openings-section{padding:64px 0 54px}\n.matrix-last-minute .mlm-section-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:28px;margin-bottom:30px}\n.matrix-last-minute .mlm-window-label{display:flex;align-items:center;gap:11px;padding-bottom:3px;flex-shrink:0;font-size:13px;font-weight:600;line-height:1.35}\n.matrix-last-minute .mlm-window-label small{font-size:11px;font-weight:400;color:#597172}\n.matrix-last-minute .mlm-clock{font-size:35px;font-weight:400;line-height:1;color:#477e7b}\n.matrix-last-minute .mlm-filter-list{display:flex;flex-wrap:wrap;gap:9px;border-bottom:1px solid var(--mlm-line);padding-bottom:22px}\n.matrix-last-minute .mlm-filter{min-height:44px;border:1px solid #ccd8d2;background:transparent;color:var(--mlm-ink);border-radius:24px;padding:10px 21px;font-size:12px;font-weight:600;white-space:nowrap}\n.matrix-last-minute .mlm-filter[aria-pressed=true]{color:#fff;background:var(--mlm-ink);border-color:var(--mlm-ink)}\n.matrix-last-minute .mlm-filter:hover{border-color:var(--mlm-accent)}\n.matrix-last-minute .mlm-feed-status{font-size:12px;color:#5a7373;padding:18px 0 22px;min-height:58px}\n.matrix-last-minute .mlm-slot-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}\n.matrix-last-minute .mlm-card{border:1px solid var(--mlm-line);background:#fff;border-radius:7px;overflow:hidden;box-shadow:0 3px 12px rgba(18,61,64,.025)}\n.matrix-last-minute .mlm-card-top{padding:25px 26px 19px;border-bottom:1px solid #e6ebe5}\n.matrix-last-minute .mlm-card-category{display:flex;align-items:center;gap:8px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.65px;margin-bottom:11px}\n.matrix-last-minute .mlm-category-dot{width:7px;height:7px;display:inline-block;border-radius:50%;background:#6a9b8d}\n.matrix-last-minute .mlm-card-title{font-size:29px;margin-bottom:9px;min-height:33px}\n.matrix-last-minute .mlm-card-meta{font-size:12px;color:#536e6e;display:flex;flex-wrap:wrap;gap:8px}\n.matrix-last-minute .mlm-card-meta span+span::before{content:\"\u00b7\";display:inline;margin-right:8px;color:#8ba29c}\n.matrix-last-minute .mlm-card-times{padding:10px 26px 14px}\n.matrix-last-minute .mlm-time-row{display:flex;align-items:center;gap:12px;padding:10px 0;min-width:0}\n.matrix-last-minute .mlm-time-row+.mlm-time-row{border-top:1px solid #e6ebe5}\n.matrix-last-minute .mlm-slot-request{display:flex;align-items:center;justify-content:space-between;gap:12px;flex:1;min-width:0;min-height:49px;border:1px solid #c9dcd2;border-radius:4px;background:var(--mlm-aqua);padding:10px 14px;text-decoration:none}\n.matrix-last-minute .mlm-slot-request:hover{background:#dbeee5;border-color:#93b7a4}\n.matrix-last-minute .mlm-time{font-size:18px;font-weight:600;letter-spacing:-.4px;white-space:nowrap}\n.matrix-last-minute .mlm-time-action{font-family:Arial,sans-serif;font-size:11px;font-weight:600;text-align:right}\n.matrix-last-minute .mlm-button[href^=\"sms:\"]>span,.matrix-last-minute .mlm-faq-list a>span,.matrix-last-minute .mlm-arrow{position:relative;display:inline-block;flex-shrink:0;width:14px;height:14px;font-size:0;line-height:0;vertical-align:middle}\n.matrix-last-minute .mlm-button[href^=\"sms:\"]>span::before,.matrix-last-minute .mlm-faq-list a>span::before,.matrix-last-minute .mlm-arrow::before,.matrix-last-minute .mlm-empty-mark::before{content:\"\";position:absolute;left:calc(50% - 6px);top:calc(50% + 5px);width:15px;height:0;border-top:1.5px solid currentColor;transform:rotate(-45deg);transform-origin:left center}\n.matrix-last-minute .mlm-button[href^=\"sms:\"]>span::after,.matrix-last-minute .mlm-faq-list a>span::after,.matrix-last-minute .mlm-arrow::after,.matrix-last-minute .mlm-empty-mark::after{content:\"\";position:absolute;right:calc(50% - 5px);top:calc(50% - 6px);width:8px;height:8px;border-top:1.5px solid currentColor;border-right:1.5px solid currentColor}\n.matrix-last-minute .mlm-time-action{display:inline-flex;align-items:center;gap:5px}\n.matrix-last-minute .mlm-copy-request{flex-shrink:0;border:0;background:transparent;color:#557473;max-width:47px;padding:6px 0;font-size:10px;line-height:1.3;text-decoration:underline;text-underline-offset:3px;min-height:44px}\n.matrix-last-minute .mlm-empty{padding:36px 28px 38px;text-align:center;background:var(--mlm-cream);border:1px solid #e4dfd5;border-radius:6px}\n.matrix-last-minute .mlm-empty-mark{font-family:Arial,sans-serif;width:43px;height:43px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 15px;font-size:25px;background:#e7e8dc;color:#507c72}\n.matrix-last-minute .mlm-empty-mark{position:relative;font-size:0;line-height:0}\n.matrix-last-minute .mlm-empty h3{font-size:34px;margin-bottom:13px}\n.matrix-last-minute .mlm-empty p{max-width:570px;font-size:14px;margin:0 auto 22px;color:#446163}\n.matrix-last-minute .mlm-request-note{display:flex;align-items:center;gap:12px;margin-top:23px;font-size:12px;line-height:1.65;color:#597271}\n.matrix-last-minute .mlm-request-note>span{font-size:24px;line-height:1;color:#6b9c91}\n.matrix-last-minute .mlm-how-section{background:var(--mlm-cream);padding:56px 0 48px;border-top:1px solid #e9e4da;border-bottom:1px solid #e9e4da}\n.matrix-last-minute .mlm-how-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:38px;margin-top:34px}\n.matrix-last-minute .mlm-step-number{font-family:Georgia,serif;font-size:31px;color:#79a195;line-height:1;display:block;margin-bottom:17px}\n.matrix-last-minute .mlm-how-step h3{font-size:27px;margin-bottom:12px}\n.matrix-last-minute .mlm-how-step p{font-size:13px;line-height:1.8;color:#4b6667;max-width:320px}\n.matrix-last-minute .mlm-desktop-help{display:flex;gap:16px;border-top:1px solid #dcded2;padding-top:25px;margin-top:35px;font-size:12px;line-height:1.8}\n.matrix-last-minute .mlm-desktop-help strong{white-space:nowrap;font-weight:700}\n.matrix-last-minute .mlm-faq-section{padding:62px 0 65px}\n.matrix-last-minute .mlm-faq-list{margin-top:28px;border-top:1px solid var(--mlm-line)}\n.matrix-last-minute .mlm-faq-list details{border-bottom:1px solid var(--mlm-line);padding:0}\n.matrix-last-minute .mlm-faq-list summary{cursor:pointer;padding:20px 30px 20px 0;list-style:none;position:relative;font-size:14px;font-weight:600;line-height:1.65}\n.matrix-last-minute .mlm-faq-list summary::-webkit-details-marker{display:none}\n.matrix-last-minute .mlm-faq-list summary::after{content:\"+\";position:absolute;right:2px;top:17px;font-size:24px;font-weight:400;color:#4e7d72}\n.matrix-last-minute .mlm-faq-list details[open] summary::after{content:\"\u2212\"}\n.matrix-last-minute .mlm-faq-list details p{font-size:13px;color:#4b6667;line-height:1.8;padding:0 36px 20px 0;max-width:780px}\n.matrix-last-minute .mlm-faq-list details p+p{padding-top:0}\n.matrix-last-minute .mlm-close{padding:54px 0 52px;text-align:center;background:var(--mlm-dark);color:#fff}\n.matrix-last-minute .mlm-close>.mlm-wrap>p:not(.mlm-eyebrow){color:#c5d7d1;font-size:13px;margin:16px 0 24px}\n.matrix-last-minute .mlm-close .mlm-eyebrow{color:#b6d1c7}\n.matrix-last-minute .mlm-button-cream{background:var(--mlm-cream);color:var(--mlm-ink)}\n.matrix-last-minute .mlm-button-cream:hover{background:#fff}\n.matrix-last-minute .mlm-regular-link{display:block;width:fit-content;margin:20px auto 0;font-size:12px;color:#d6e4de}\n.matrix-last-minute .mlm-copy-notice{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--mlm-dark);color:#fff;border:1px solid #6b9c91;border-radius:5px;padding:13px 21px;max-width:calc(100% - 32px);box-shadow:0 3px 16px #0003;font-size:12px;z-index:30;text-align:center}\n.matrix-last-minute .mlm-copy-dialog{width:min(560px,calc(100% - 32px));padding:27px;border:1px solid var(--mlm-ink);border-radius:7px;background:var(--mlm-paper);color:var(--mlm-ink)}\n.matrix-last-minute .mlm-copy-dialog::backdrop{background:#102e3099}\n.matrix-last-minute .mlm-copy-dialog h3{font-size:30px;margin-bottom:12px}\n.matrix-last-minute .mlm-copy-dialog p{font-size:13px;margin-bottom:16px}\n.matrix-last-minute .mlm-copy-dialog textarea{width:100%;display:block;border:1px solid var(--mlm-line);border-radius:4px;background:var(--mlm-aqua);color:var(--mlm-ink);font:14px/1.7 Arial,sans-serif;padding:14px;resize:vertical;margin-bottom:20px}\n@media(min-width:1600px){.matrix-last-minute .mlm-wrap{max-width:1300px}.matrix-last-minute .mlm-hero{padding-top:52px}}\n@media(max-width:760px){.matrix-last-minute .mlm-wrap{padding:0 24px}.matrix-last-minute .mlm-hero{padding:28px 0 35px}.matrix-last-minute .mlm-logo-frame{border-width:4px;margin-bottom:25px}.matrix-last-minute h1{font-size:44px;letter-spacing:-1.2px}.matrix-last-minute h2{font-size:37px}.matrix-last-minute .mlm-lead{font-size:15px;margin-top:17px;line-height:1.8}.matrix-last-minute .mlm-desktop-break{display:none}.matrix-last-minute .mlm-openings-section{padding:40px 0}.matrix-last-minute .mlm-section-heading{align-items:flex-start;gap:15px;margin-bottom:24px}.matrix-last-minute .mlm-window-label{font-size:11px;padding-top:5px}.matrix-last-minute .mlm-window-label small{font-size:10px}.matrix-last-minute .mlm-clock{font-size:28px}.matrix-last-minute .mlm-filter-list{gap:8px}.matrix-last-minute .mlm-filter{padding:10px 16px;font-size:11px}.matrix-last-minute .mlm-slot-grid{grid-template-columns:1fr;gap:17px}.matrix-last-minute .mlm-card-top{padding:22px 23px 18px}.matrix-last-minute .mlm-card-times{padding-left:23px;padding-right:23px}.matrix-last-minute .mlm-card-title{font-size:29px}.matrix-last-minute .mlm-how-section{padding:41px 0}.matrix-last-minute .mlm-how-grid{grid-template-columns:1fr;gap:28px;margin-top:30px}.matrix-last-minute .mlm-how-step{display:grid;grid-template-columns:42px 1fr;column-gap:14px}.matrix-last-minute .mlm-step-number{grid-row:1/3;font-size:27px;margin:4px 0 0}.matrix-last-minute .mlm-how-step h3{font-size:26px;margin-bottom:8px}.matrix-last-minute .mlm-how-step p{max-width:none}.matrix-last-minute .mlm-desktop-help{display:block;margin-top:29px;padding-top:22px}.matrix-last-minute .mlm-desktop-help strong{display:block;margin-bottom:5px}.matrix-last-minute .mlm-faq-section{padding:41px 0 45px}.matrix-last-minute .mlm-close{padding:43px 0}.matrix-last-minute .mlm-faq-list summary{font-size:13px}.matrix-last-minute .mlm-empty{padding:30px 20px}.matrix-last-minute .mlm-empty h3{font-size:31px}.matrix-last-minute .mlm-empty p{font-size:13px}}\n@media(max-width:400px){.matrix-last-minute .mlm-wrap{padding:0 19px}.matrix-last-minute h1{font-size:37px}.matrix-last-minute h2{font-size:32px}.matrix-last-minute .mlm-eyebrow{font-size:9px;letter-spacing:1.65px}.matrix-last-minute .mlm-section-heading{display:block}.matrix-last-minute .mlm-window-label{margin-top:17px}.matrix-last-minute .mlm-window-label br{display:none}.matrix-last-minute .mlm-window-label small{margin-left:8px}.matrix-last-minute .mlm-clock{font-size:22px}.matrix-last-minute .mlm-filter{padding:9px 14px}.matrix-last-minute .mlm-card-top{padding:21px 19px 17px}.matrix-last-minute .mlm-card-times{padding-left:19px;padding-right:19px}.matrix-last-minute .mlm-card-title{font-size:27px}.matrix-last-minute .mlm-slot-request{padding:9px 11px;gap:8px}.matrix-last-minute .mlm-time{font-size:16px}.matrix-last-minute .mlm-time-action{font-size:10px}.matrix-last-minute .mlm-copy-request{font-size:9px;max-width:37px}.matrix-last-minute .mlm-time-row{gap:9px}.matrix-last-minute .mlm-button{padding:12px 18px;font-size:12px;gap:12px}.matrix-last-minute .mlm-how-step{grid-template-columns:35px 1fr;column-gap:12px}}\n@media(prefers-reduced-motion:reduce){.matrix-last-minute *{scroll-behavior:auto!important;transition:none!important}}\n";
  class MatrixLastMinutePage extends HTMLElement {
    static get observedAttributes(){return ['availability-data'];}
    connectedCallback(){
      if(this._controller)return;
      this.innerHTML='<style>'+css+'</style>'+body;
      this.style.display='block';this.style.height='auto';
      const packet=this._parseAvailability();
      this._controller=MatrixLastMinuteRuntime.mount(this,{initialFamily:packet.selectedFamily});
      this._controller.accept(packet.feed,packet.selectedFamily);
      this.dispatchEvent(new CustomEvent('matrix-ready',{detail:{version:'last-minute-review-11'}}));
    }
    attributeChangedCallback(){if(this._controller)this._readAvailability();}
    disconnectedCallback(){if(this._controller){this._controller.dispose();this._controller=null;}}
    _parseAvailability(){try{return MatrixLastMinuteRuntime.unpackAvailabilityPacket(this.getAttribute('availability-data'));}catch(_){return {feed:null,selectedFamily:null};}}
    _readAvailability(){const packet=this._parseAvailability();this._controller.accept(packet.feed,packet.selectedFamily);}
    set feedUrl(value){if(!this._controller)throw new Error('Mount the page before setting feedUrl.');this._controller.setFeedUrl(value);this._controller.refresh();}
  }
  if(!customElements.get('matrix-last-minute-page'))customElements.define('matrix-last-minute-page',MatrixLastMinutePage);
})();
