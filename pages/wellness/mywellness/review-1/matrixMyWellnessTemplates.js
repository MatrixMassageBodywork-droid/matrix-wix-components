/* Public marketing renderer. All editable copy comes from the validated content record. */
const MatrixWellnessTemplates = (() => {
  'use strict';
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = (v) => '$' + Number(v).toLocaleString('en-US', {maximumFractionDigits:2});
  const safeUrl = (value, asset = false) => {
    if (!value) return '';
    const s = String(value).trim();
    if (/[\s\"'<>\\()]/.test(s)) return ''; 
    if (!asset && /^#[a-zA-Z][\w-]*$/.test(s)) return s;
    if (!asset && /^\/(?!\/)[\w\-./#?=&%]*$/.test(s)) return s;
    if (!asset && /^sms:\+?[0-9]{7,15}$/.test(s)) return s;
    try {
      const u = new URL(s);
      if (u.protocol !== 'https:' || u.username || u.password || u.port) return '';
      if (!asset && u.hostname === 'www.matrixmassage.net') return u.href;
      if (asset && u.hostname === 'static.wixstatic.com' && u.pathname.startsWith('/media/')) return u.href;
      if (asset && u.hostname === 'cdn.jsdelivr.net' && /^\/gh\/MatrixMassageBodywork-droid\/matrix-wix-components@[a-f0-9]{40}\//.test(u.pathname)) return u.href;
    } catch (_) {}
    return '';
  };
  function rich(c, field, value) {
    const text=String(value==null?'':value), matches=[];
    (c.inlineLinks||[]).filter(rule=>rule.field===field).forEach(rule=>{
      const start=text.indexOf(rule.exactWords);
      let href=safeUrl(rule.href);
      if(c._renderPageKey&&c._renderPageKey!=='hub'&&href.startsWith('#')&&[...c.sections,...c.services].some(row=>'#'+row.id===href))href=hubHref(c,href);
      if(start>=0&&href)matches.push({start,end:start+rule.exactWords.length,href});
    });
    matches.sort((a,b)=>a.start-b.start||b.end-a.end);
    let cursor=0,result='';
    matches.forEach(m=>{if(m.start<cursor)return;result+=esc(text.slice(cursor,m.start))+'<a class="mw-inline-link" href="'+esc(m.href)+'">'+esc(text.slice(m.start,m.end))+'</a>';cursor=m.end;});
    return result+esc(text.slice(cursor));
  }
  const list = (rows) => rows.filter(r => r.visible !== false).sort((a,b) => a.order-b.order);
  function validateContent(value) {
    const c = typeof value === 'string' ? JSON.parse(value) : value;
    if (!c || c.schemaVersion !== 1 || typeof c.revision !== 'string') throw new Error('Unsupported public content revision.');
    if (JSON.stringify(c).length > 250000) throw new Error('Public content is too large.');
    if (!c.assets || !c.copy || typeof c.copy !== 'object') throw new Error('Missing public page content.');
    ['logo','water','font'].forEach(k => { if (!safeUrl(c.assets[k],true)) throw new Error('Invalid '+k+' asset.'); });
    Object.values(c.copy).forEach(v => { if (typeof v !== 'string' || v.length > 12000) throw new Error('Invalid copy field.'); });
    ['heroTitle','heroLead','membershipsTitle','directoryTitle','faqTitle','seoTitle','seoDescription'].forEach(k => { if (!c.copy[k]) throw new Error('Missing '+k); });
    ['sections','services','memberships','commitments','faqs'].forEach(k => { if (!Array.isArray(c[k]) || c[k].length > 100) throw new Error('Invalid '+k); });
    const ids = new Set();
    c.services.forEach(s => {
      if (!s || !/^[a-z][a-z0-9-]{0,60}$/.test(s.id) || ids.has(s.id)) throw new Error('Invalid service identity.');
      ids.add(s.id);
      if (!['care','wellness','more'].includes(s.group) || !s.title || !s.summary || !s.detailBody) throw new Error('Incomplete service.');
      if (s.imageUrl && !safeUrl(s.imageUrl,true)) throw new Error('Invalid service image.');
      if (s.ctaHref && !safeUrl(s.ctaHref)) throw new Error('Invalid service destination.');
    });
    c.memberships.forEach(p => {
      if (!/^[a-z][a-z0-9-]*$/.test(p.id) || !Number.isFinite(p.price) || p.price < 0 || !['monthly','annual'].includes(p.period) || !Array.isArray(p.benefits)) throw new Error('Invalid membership.');
      Object.values(p.checkoutUrls || {}).forEach(url => { if (url && !safeUrl(url)) throw new Error('Invalid checkout destination.'); });
    });
    c.commitments.forEach(t => { if (!/^(12|6|3|monthly)$/.test(t.id) || !Number.isFinite(t.fee) || t.fee < 0) throw new Error('Invalid commitment.'); });
    if(c.inlineLinks!==undefined){if(!Array.isArray(c.inlineLinks)||c.inlineLinks.length>200)throw new Error('Invalid inline links.');c.inlineLinks.forEach(l=>{if(!l||typeof l.field!=='string'||l.field.length>180||typeof l.exactWords!=='string'||!l.exactWords||l.exactWords.length>180||!safeUrl(l.href))throw new Error('Invalid inline link.');});}
    return c;
  }
  const paths = {
    cross:'M32 17v30M17 32h30',
    pulse:'M8 33h13l6-14 10 29 7-15h12',
    skin:'M20 17c-5 9-7 19-2 28 6 9 21 9 27 0 5-9 3-19-2-28M25 29h1M39 29h1M26 41c4 3 8 3 12 0',
    mind:'M25 14c-9 0-14 7-12 14-7 7-2 18 7 18 0 7 8 10 12 4V17c0-5-5-7-7-3M39 14c9 0 14 7 12 14 7 7 2 18-7 18 0 7-8 10-12 4M21 27c5-2 9 2 11 6M19 39c7-4 10-2 13 3M43 27c-5-2-9 2-11 6M45 39c-7-4-10-2-13 3',
    talk:'M12 15h40v29H30L18 54V44h-6V15M21 25h22M21 33h15',
    balance:'M32 11v43M17 21h30M12 38l9-17 9 17H12M34 38l9-17 9 17H34M23 54h18',
    leaf:'M49 12C22 11 8 25 17 43s29 5 32-31M18 44l21-22M25 37l-1-13M31 31l13 1',
    molecule:'M19 18l24 2 10 22-21 12-21-16 8-20M19 18l13 36M43 20L11 38',
    hair:'M19 52c-10-14-8-35 9-39 15-5 29 7 22 24-3 8-2 13 2 18M22 47c-6-12-6-25 6-28 10-3 17 5 13 16-4 10-4 16 0 21M31 25c-8 5-7 20-1 30',
    dna:'M17 10c0 22 30 22 30 44M47 10c0 22-30 22-30 44M20 17h24M25 26h14M25 38h14M20 47h24',
    pet:'M25 36c-5 6-13 11-9 17 3 5 10 2 16 2s13 3 16-2c4-6-4-11-9-17-5-6-10-6-14 0M14 19c-6-1-7 12-1 13s7-12 1-13M25 11c-6 0-6 14 0 14s6-14 0-14M39 11c-6 0-6 14 0 14s6-14 0-14M50 19c-6 1-5 14 1 13s5-14-1-13'
  };
  function icon(name) { return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="'+(paths[name]||paths.cross)+'" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>'; }
  function link(label,href,cls='mw-button') {const url=safeUrl(href); return url ? '<a class="'+cls+'" href="'+esc(url)+'">'+esc(label)+' <span aria-hidden="true">→</span></a>' : '';}
  function hubHref(c, href) {
    const target=safeUrl(href);
    if(!target||!target.startsWith('#'))return target;
    const base=safeUrl(c.copy.detailBackHref);
    if(!base)return '';
    try{return safeUrl(new URL(target,base).href);}catch(_){return '';}
  }
  function hiddenService(c) {
    const x=c.copy;
    return '<section class="mw-hero" aria-labelledby="mw-title"><img class="mw-water" src="'+esc(c.assets.water)+'" alt="" aria-hidden="true" width="1280" height="1280"><div class="mw-hero-shade" aria-hidden="true"></div><div class="mw-hero-inner"><img class="mw-logo" src="'+esc(c.assets.logo)+'" alt="'+esc(x.logoAlt)+'" width="440" height="220"><p class="mw-eyebrow">'+esc(x.directoryEyebrow)+'</p><h1 id="mw-title">'+rich(c,'copy.directoryTitle',x.directoryTitle)+'</h1><p class="mw-lead">'+rich(c,'copy.directoryIntro',x.directoryIntro)+'</p><div class="mw-actions">'+link(x.detailBackLabel,x.detailBackHref,'mw-button mw-light')+'</div></div></section>';
  }
  function hero(c, service) {
    const x=c.copy, title=service?service.title:x.heroTitle;
    return '<section class="mw-hero" aria-labelledby="mw-title"><img class="mw-water" src="'+esc(c.assets.water)+'" alt="" aria-hidden="true" width="1280" height="1280"><div class="mw-hero-shade" aria-hidden="true"></div><div class="mw-hero-inner"><img class="mw-logo" src="'+esc(c.assets.logo)+'" alt="'+esc(x.logoAlt)+'" width="440" height="220" fetchpriority="high"><p class="mw-eyebrow">'+esc(service?service.eyebrow:x.heroEyebrow)+'</p><h1 id="mw-title">'+rich(c,service?'services.'+service.id+'.title':'copy.heroTitle',title)+'</h1><p class="mw-lead">'+rich(c,service?'services.'+service.id+'.summary':'copy.heroLead',service?service.summary:x.heroLead)+'</p>'+(service?'':'<p class="mw-hero-intro">'+rich(c,'copy.heroIntro',x.heroIntro)+'</p>')+'<div class="mw-actions">'+link(service?service.ctaLabel:x.heroPrimaryLabel,service?hubHref(c,service.ctaHref):x.heroPrimaryHref,'mw-button mw-light')+link(service?x.detailBackLabel:x.heroSecondaryLabel,service?x.detailBackHref:x.heroSecondaryHref,'mw-button mw-outline')+'</div>'+(service?'':'<a class="mw-member-link" href="'+esc(safeUrl(x.heroMemberHref))+'">'+esc(x.heroMemberLabel)+'</a>')+'</div><button class="mw-motion-toggle mw-hero-toggle" data-hero-toggle data-pause-label="'+esc(x.heroPauseLabel)+'" type="button">'+esc(x.heroPauseLabel)+'</button></section>';
  }
  function card(c,s,index) {
    const art=s.imageUrl?'<img src="'+esc(safeUrl(s.imageUrl,true))+'" alt="'+esc(s.imageAlt)+'" loading="lazy" width="720" height="510">':'<span class="mw-art-number">'+String(index+1).padStart(2,'0')+'</span>'+icon(s.icon)+'<span class="mw-art-caption">'+esc(s.eyebrow)+'</span>';
    return '<article class="mw-card" data-card aria-label="'+esc(s.title)+'"><a class="mw-card-art mw-art-'+esc(s.group)+'" href="#'+s.id+'" aria-hidden="true" tabindex="-1">'+art+'</a><div class="mw-card-copy"><p class="mw-eyebrow">'+esc(s.eyebrow)+'</p><h3>'+rich(c,'services.'+s.id+'.title',s.title)+'</h3><p>'+rich(c,'services.'+s.id+'.summary',s.summary)+'</p><div class="mw-card-links">'+link(c.copy.learnMoreLabel,'#'+s.id,'mw-text-link')+'</div></div></article>';
  }
  function carousel(c,section) {
    const group=section.id==='everyday-care'?'care':'wellness',rows=list(c.services).filter(s=>s.group===group);
    return '<section id="'+esc(section.id)+'" class="mw-section mw-carousel-section '+(group==='wellness'?'mw-wellness-section':'')+'" data-carousel aria-labelledby="'+section.id+'-title"><div class="mw-inner"><div class="mw-section-heading"><div><p class="mw-eyebrow">'+esc(section.eyebrow)+'</p><h2 id="'+section.id+'-title">'+rich(c,'sections.'+section.id+'.title',section.title)+'</h2><p>'+rich(c,'sections.'+section.id+'.intro',section.intro)+'</p></div><div class="mw-controls"><button type="button" class="mw-motion-toggle" data-motion-toggle data-pause-label="'+esc(c.copy.pauseLabel)+'">'+esc(c.copy.pauseLabel)+'</button><button type="button" class="mw-arrow" data-prev aria-label="Previous '+esc(group)+' options">←</button><button type="button" class="mw-arrow" data-next aria-label="Next '+esc(group)+' options">→</button></div></div><div class="mw-rail" data-rail role="region" aria-roledescription="carousel" aria-label="'+esc(section.eyebrow)+'" tabindex="0">'+rows.map((s,i)=>card(c,s,i)).join('')+'</div><div class="mw-rail-foot"><p>'+esc(group==='care'?c.copy.careNote:c.copy.wellnessNote)+'</p>'+link(c.copy.allOptionsLabel,c.copy.allOptionsHref,'mw-text-link')+'</div></div></section>';
  }
  function how(c) {const x=c.copy; return '<section class="mw-section mw-how"><div class="mw-inner"><p class="mw-eyebrow">'+esc(x.howEyebrow)+'</p><h2>'+rich(c,'copy.howTitle',x.howTitle)+'</h2><div class="mw-steps">'+['One','Two','Three'].map((key,i)=>'<article><span class="mw-step-number">0'+(i+1)+'</span><h3>'+rich(c,'copy.how'+key+'Title',x['how'+key+'Title'])+'</h3><p>'+rich(c,'copy.how'+key+'Body',x['how'+key+'Body'])+'</p></article>').join('')+'</div></div></section>';}
  function plan(c,p) {
    const x=c.copy,annual=p.period==='annual',first=c.commitments[0];
    return '<article class="mw-plan '+(annual?'mw-plan-annual':'')+'" data-plan-card="'+esc(p.id)+'"><div class="mw-plan-main"><p class="mw-eyebrow">'+esc(p.eyebrow)+'</p><h3>'+esc(p.title)+'</h3><p class="mw-plan-full-name">'+esc(p.fullName)+'</p><p class="mw-plan-price"><strong>'+money(p.price)+'</strong><span>'+esc(annual?x.annualSuffix:x.monthlySuffix)+'</span></p><p class="mw-plan-summary">'+rich(c,'memberships.'+p.id+'.summary',p.summary)+'</p><ul>'+p.benefits.map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul></div><div class="mw-plan-choice">'+(annual?'<p class="mw-annual-terms">'+rich(c,'copy.annualTerms',x.annualTerms)+'</p>':'<label for="mw-term-'+esc(p.id)+'">'+esc(x.commitmentLabel)+'</label><select id="mw-term-'+esc(p.id)+'" data-commitment>'+c.commitments.map(t=>'<option value="'+esc(t.id)+'">'+esc(t.label)+'</option>').join('')+'</select><div class="mw-plan-math" aria-live="polite"><p><span>'+esc(x.entryFeeLabel)+'</span><strong data-entry-fee>'+money(first.fee)+'</strong></p><p><span>'+esc(x.dueTodayLabel)+'</span><strong data-due-today>'+money(p.price+first.fee)+'</strong></p></div>')+'<button class="mw-button" type="button" data-enroll '+(!c.checkoutEnabled?'disabled aria-disabled="true"':'')+'>'+esc(p.ctaLabel)+' <span aria-hidden="true">→</span></button></div></article>';
  }
  function membershipSection(c) {const x=c.copy,rows=list(c.memberships);return '<section class="mw-section mw-memberships" id="memberships" aria-labelledby="mw-memberships-title"><div class="mw-inner"><div class="mw-section-heading"><div><p class="mw-eyebrow">'+esc(x.membershipsEyebrow)+'</p><h2 id="mw-memberships-title">'+rich(c,'copy.membershipsTitle',x.membershipsTitle)+'</h2><p>'+rich(c,'copy.membershipsIntro',x.membershipsIntro)+'</p></div></div><div class="mw-member-benefits"><strong>'+rich(c,'copy.commonBenefitTitle',x.commonBenefitTitle)+'</strong><p>'+rich(c,'copy.commonBenefitBody',x.commonBenefitBody)+'</p></div><div class="mw-plan-grid">'+rows.filter(p=>p.period==='monthly').map(p=>plan(c,p)).join('')+'</div>'+rows.filter(p=>p.period==='annual').map(p=>plan(c,p)).join('')+'<p class="mw-billing">'+rich(c,'copy.clinicalBilling',x.clinicalBilling)+'</p><p class="mw-terms">'+rich(c,'copy.renewalLine',x.renewalLine)+'</p><p class="mw-terms">'+rich(c,'copy.commitmentTerms',x.commitmentTerms)+'</p></div></section>';}
  function directory(c) {const x=c.copy;return '<section class="mw-section mw-directory" id="all-options" aria-labelledby="mw-directory-title"><div class="mw-inner"><div class="mw-section-heading"><div><p class="mw-eyebrow">'+esc(x.directoryEyebrow)+'</p><h2 id="mw-directory-title">'+rich(c,'copy.directoryTitle',x.directoryTitle)+'</h2><p>'+rich(c,'copy.directoryIntro',x.directoryIntro)+'</p></div></div><div class="mw-directory-grid">'+list(c.services).map(s=>'<details id="'+s.id+'" class="mw-service-detail" data-service-detail><summary>'+esc(s.title)+'</summary><div><p>'+rich(c,'services.'+s.id+'.detailBody',s.detailBody)+'</p><h3>'+esc(s.localTitle)+'</h3><p>'+rich(c,'services.'+s.id+'.localBody',s.localBody)+'</p>'+link(s.ctaLabel,s.ctaHref,'mw-text-link')+'</div></details>').join('')+'</div></div></section>';}
  function faq(c) {return '<section class="mw-section mw-faq"><div class="mw-inner"><p class="mw-eyebrow">'+esc(c.copy.faqEyebrow)+'</p><h2>'+rich(c,'copy.faqTitle',c.copy.faqTitle)+'</h2><div class="mw-faq-list">'+list(c.faqs).map(f=>'<details data-faq id="'+esc(f.id)+'"><summary>'+rich(c,'faqs.'+f.id+'.question',f.question)+'</summary><div><p>'+rich(c,'faqs.'+f.id+'.answer',f.answer)+'</p></div></details>').join('')+'</div></div></section>';}
  function close(c) {const x=c.copy;return '<section class="mw-close"><div class="mw-inner mw-close-inner"><div><p class="mw-eyebrow">'+esc(x.closeEyebrow)+'</p><h2>'+rich(c,'copy.closeTitle',x.closeTitle)+'</h2><p>'+rich(c,'copy.closeBody',x.closeBody)+'</p></div><div class="mw-close-actions">'+link(x.closeCtaLabel,x.closeCtaHref,'mw-button mw-light')+link(x.contactLabel,x.contactHref,'mw-text-link')+'</div></div></section>';}
  function render(c,pageKey='hub') {
    c={...validateContent(c),_renderPageKey:pageKey};
    const s=pageKey==='hub'?null:c.services.find(s=>s.id===pageKey);
    if (pageKey!=='hub'&&!s) throw new Error('Unknown public page.');
    const hidden=Boolean(s&&s.visible===false);
    let body=hidden?hiddenService(c):hero(c,s);
    if(hidden){}
    else if(!s) body+='<div class="mw-trust"><span>'+esc(c.copy.trustOne)+'</span><span>'+esc(c.copy.trustTwo)+'</span><span>'+esc(c.copy.trustThree)+'</span></div>'+list(c.sections).map(section=>({carousel:()=>carousel(c,section),how:()=>how(c),memberships:()=>membershipSection(c),directory:()=>directory(c),faq:()=>faq(c),close:()=>close(c)}[section.type]||(()=>''))()).join('');
    else body+='<section class="mw-section mw-service-page"><div class="mw-inner mw-service-grid"><div><p class="mw-eyebrow">'+esc(s.eyebrow)+'</p><h2>'+esc(s.detailTitle)+'</h2><p>'+rich(c,'services.'+s.id+'.detailBody',s.detailBody)+'</p></div><div class="mw-service-local"><p class="mw-eyebrow">'+esc(c.copy.serviceLocalEyebrow)+'</p><h2>'+esc(s.localTitle)+'</h2><p>'+rich(c,'services.'+s.id+'.localBody',s.localBody)+'</p></div></div></section><section class="mw-section mw-service-next"><div class="mw-inner"><h2>'+rich(c,'copy.serviceNextTitle',c.copy.serviceNextTitle)+'</h2><p>'+rich(c,'copy.serviceNextBody',c.copy.serviceNextBody)+'</p>'+link(s.ctaLabel,hubHref(c,s.ctaHref))+'<p class="mw-billing">'+rich(c,'copy.clinicalBilling',c.copy.clinicalBilling)+'</p></div></section>';
    return '<div class="matrix-mywellness" style="--mw-water-url:url(&quot;'+esc(c.assets.water)+'&quot;)" data-page-key="'+esc(pageKey)+'" data-content-revision="'+esc(c.revision)+'">'+body+'</div>';
  }
  function bindPlans(root,c) {
    const cleanups=[];
    root.querySelectorAll('[data-plan-card]').forEach(card=>{
      const p=c.memberships.find(x=>x.id===card.dataset.planCard),sel=card.querySelector('[data-commitment]'),button=card.querySelector('[data-enroll]');
      if(!p||!button)return;
      const getTerm=()=>p.period==='annual'?'annual':sel.value;
      function update(){const t=c.commitments.find(t=>t.id===getTerm());if(t){card.querySelector('[data-entry-fee]').textContent=money(t.fee);card.querySelector('[data-due-today]').textContent=money(p.price+t.fee);}const url=safeUrl((p.checkoutUrls||{})[getTerm()]);button.disabled=!(c.checkoutEnabled&&url);button.setAttribute('aria-disabled',String(button.disabled));}
      function enroll(){const url=safeUrl((p.checkoutUrls||{})[getTerm()]);if(c.checkoutEnabled&&url)root.ownerDocument.defaultView.location.assign(url);}
      if(sel){sel.addEventListener('change',update);cleanups.push(()=>sel.removeEventListener('change',update));}
      button.addEventListener('click',enroll);cleanups.push(()=>button.removeEventListener('click',enroll));update();
    });
    return()=>cleanups.forEach(fn=>fn());
  }
  return {render,validateContent,bindPlans,safeUrl};
})();
export const render = MatrixWellnessTemplates.render;
export const validateContent = MatrixWellnessTemplates.validateContent;
export const safeUrl = MatrixWellnessTemplates.safeUrl;
