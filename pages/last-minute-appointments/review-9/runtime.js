/* MATRIX last-minute availability UI — review 9. No credential, provider data or example openings. */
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
    // Apply the cap BEFORE the category filter, so tabs cannot reveal extra times.
    const clockTimesByDay=new Map(), familiesAndStarts=new Set(),selected=[];
    for(const slot of eligible){
      const day=localDayKey(slot.startAt),start=stamp(slot.startAt);
      const capKey=(REGULAR_FAMILIES.has(slot.family)?'regular':slot.family)+'|'+day;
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

  function mount(host, options={}) {
    const root=host.querySelector('.matrix-last-minute');
    if (!root) throw new Error('MATRIX page body is required before mounting.');
    const now=typeof options.now === 'function' ? options.now : () => Date.now();
    const apple=typeof navigator !== 'undefined' && (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1));
    const grid=root.querySelector('[data-slot-grid]'), empty=root.querySelector('[data-empty-state]'), status=root.querySelector('[data-feed-status]');
    const emptyTitle=root.querySelector('[data-empty-title]'), emptyCopy=root.querySelector('[data-empty-copy]'), notice=root.querySelector('[data-copy-notice]');
    const filters=Array.from(root.querySelectorAll('[data-family]'));
    let payload=null, family='all', signature='', disposed=false, feedUrl=null, fetchInFlight=false, abortController=null, noticeTimer;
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
    function accept(input){payload=validatePayload(input,now());render(true);return !!payload;}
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
    filters.forEach(button=>on(button,'click',()=>{family=button.dataset.family;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render(true);}));
    on(document,'visibilitychange',()=>{if(!document.hidden){render();refresh();}});
    root.querySelectorAll('details').forEach(details=>on(details,'toggle',notifySize));
    const expireTimer=setInterval(()=>render(),1000), refreshTimer=setInterval(()=>{if(!document.hidden)refresh();},60000);
    render(true);refresh();
    return {accept,refresh,setFeedUrl,getState:()=>({status:payload?.status || 'unavailable',visible:filterSlots(payload,now(),family).length}),dispose:()=>{disposed=true;listeners.forEach(remove=>remove());clearInterval(expireTimer);clearInterval(refreshTimer);clearTimeout(noticeTimer);if(abortController)abortController.abort();}};
  }
  const api={validatePayload,filterSlots,buildMessage,buildCategoryRequest,smsUri,mount};
  if(typeof module!=='undefined' && module.exports)module.exports=api;
  scope.MatrixLastMinuteRuntime=api;
})(typeof globalThis!=='undefined'?globalThis:this);
