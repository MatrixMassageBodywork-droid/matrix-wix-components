/* Safe field binding for the immutable release-4 markup. No HTML is accepted from Sheets. */
function createMatrixWellnessTemplates(TEMPLATE, DEFAULT_CONTENT, CSS_SOURCE) {
  'use strict';
  const source = TEMPLATE.sourceValues;
  const approvedFields = new Set([...Object.keys(DEFAULT_CONTENT.fields), ...Object.keys(source)]);
  const escape = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const money = value => '$' + Number(value).toLocaleString('en-US', {maximumFractionDigits:2});
  const canonical = 'https://www.matrixmassage.net/health-wellness';
  const serviceNodes=[];
  (function collect(node){if(typeof node!=='object')return;if(node.record&&node.record.startsWith('services.'))serviceNodes.push(node);for(const child of node.children)collect(child);})(TEMPLATE.tree);
  const safeUrl = (value, asset=false) => {
    if (!value) return '';
    const text = String(value).trim();
    if (/[\s<>"'\\()]/.test(text)) return '';
    if (!asset && /^#[A-Za-z][\w-]*$/.test(text)) return text;
    if (!asset && text === 'sms:+12629399325') return text;
    try {
      const u = new URL(text);
      if (u.protocol !== 'https:' || u.username || u.password || u.port) return '';
      if (!asset && u.hostname === 'www.matrixmassage.net') return u.href;
      if (asset && u.hostname === 'static.wixstatic.com' && u.pathname.startsWith('/media/')) return u.href;
      if (asset && u.hostname === 'cdn.jsdelivr.net' && /^\/gh\/MatrixMassageBodywork-droid\/matrix-wix-components@[a-f0-9]{40}\//.test(u.pathname)) return u.href;
    } catch (_) {}
    return '';
  };
  function validateContent(input) {
    const c = typeof input === 'string' ? JSON.parse(input) : input;
    if (!c || c.schemaVersion !== 2 || typeof c.revision !== 'string' || !c.revision || c.revision.length > 180 || !c.fields || Array.isArray(c.fields)) throw new Error('Invalid MyWellness content');
    if (JSON.stringify(c).length > 350000) throw new Error('Oversized MyWellness content');
    for (const [field, value] of Object.entries(c.fields)) {
      if (!approvedFields.has(field)) throw new Error('Unknown MyWellness field: '+field);
      if (!['string','number','boolean'].includes(typeof value) || (typeof value === 'string' && value.length > 16000) || (typeof value === 'number' && !Number.isFinite(value))) throw new Error('Invalid MyWellness field value');
      if (field.startsWith('theme.') && !/^#[0-9a-f]{6}$/i.test(String(value))) throw new Error('Invalid appearance color');
      if (/\.visible$/.test(field) && typeof value !== 'boolean') throw new Error('Invalid visibility');
      if (/\.(?:order|price|fee|recapture)$/.test(field) && (!Number.isFinite(Number(value)) || Number(value) < 0)) throw new Error('Invalid numeric field');
      if ((/^assets\.(logo|water|room|font)$/.test(field) || /\.imageUrl$/.test(field)) && value && !safeUrl(value,true)) throw new Error('Unapproved public asset');
      if ((/Href$/.test(field) || /\.checkoutUrls\./.test(field)) && value && !safeUrl(value)) throw new Error('Unapproved public link');
    }
    const fields = {...DEFAULT_CONTENT.fields, ...c.fields};
    for (const name of ['logo','water','room','font']) if (!safeUrl(fields['assets.'+name],true)) throw new Error('Missing approved asset');
    for (const id of Object.keys(TEMPLATE.services)) {
      if (!TEMPLATE.icons[fields['services.'+id+'.icon']]) throw new Error('Unapproved service icon');
      if (!['care','wellness'].includes(fields['services.'+id+'.group'])) throw new Error('Invalid service rail');
    }
    const links = c.inlineLinks == null ? [] : c.inlineLinks;
    if (!Array.isArray(links) || links.length > 200) throw new Error('Invalid inline links');
    for (const rule of links) if (!rule || !approvedFields.has(rule.field) || typeof rule.exactWords !== 'string' || !rule.exactWords || rule.exactWords.length > 180 || !safeUrl(rule.href)) throw new Error('Invalid inline link rule');
    return {schemaVersion:2, revision:c.revision, fields, inlineLinks:links, checkoutEnabled:false};
  }
  const value = (c,field,ctx={}) => Object.prototype.hasOwnProperty.call(ctx.overrides||{},field) ? ctx.overrides[field] : (c.fields[field] == null ? source[field] : c.fields[field]);
  function href(c,target,ctx) {
    const result = safeUrl(target);
    if (ctx.pageKey && ctx.pageKey !== 'hub' && result.startsWith('#')) {
      const base = safeUrl(c.fields['copy.detailBackHref']) || canonical;
      try {return safeUrl(new URL(result,base).href);} catch (_) {return '';}
    }
    return result;
  }
  function rich(c,field,text,ctx) {
    const input=String(text == null ? '' : text), hits=[];
    for(const rule of c.inlineLinks.filter(rule=>rule.field===field)) {
      const start=input.indexOf(rule.exactWords), target=href(c,rule.href,ctx);
      if(start>=0&&target)hits.push({start,end:start+rule.exactWords.length,target});
    }
    hits.sort((a,b)=>a.start-b.start||b.end-a.end);
    let result='',cursor=0;
    for(const hit of hits){if(hit.start<cursor)continue;result+=escape(input.slice(cursor,hit.start))+'<a href="'+escape(hit.target)+'">'+escape(input.slice(hit.start,hit.end))+'</a>';cursor=hit.end;}
    return result+escape(input.slice(cursor));
  }
  function setAttribute(open,name,next,previous) {
    const val=String(next == null ? '' : next);
    if(val===String(previous == null ? '' : previous))return open;
    const pattern = new RegExp('\\s'+name+'(?:\\s*=\\s*(?:"[^\"]*"|\'[^\']*\'|[^\\s>]+))?(?=\\s|/?>)','i');
    const attribute=' '+name+'="'+escape(val)+'"';
    if(pattern.test(open))return open.replace(pattern,()=>attribute);
    return open.replace(/\s*\/?>$/, ending=>attribute+ending);
  }
  function openTag(n,c,ctx) {
    let open=n.open;
    for(const [name,binding] of Object.entries(n.attrFields||{})) {
      let next=value(c,binding.field,ctx);
      if(binding.field==='assets.logo.alt')next=next||value(c,'copy.logoAlt',ctx);
      if(binding.kind==='url')next=href(c,next,ctx);
      if(binding.kind==='asset')next=safeUrl(next,true);
      open=setAttribute(open,name,next,n.attrs[name]);
    }
    if(n.derivedAria){const d=n.derivedAria;open=setAttribute(open,'aria-label',(d.prefix||'')+value(c,d.field,ctx)+(d.suffix||''),n.attrs['aria-label']);}
    if(n.monthlyFor)open=setAttribute(open,'data-monthly',value(c,'memberships.'+n.monthlyFor+'.price',ctx),n.attrs['data-monthly']);
    if(n.feeFor)open=setAttribute(open,'value',value(c,'commitments.'+n.feeFor+'.fee',ctx),n.attrs.value);
    if(n.contentKey)open=setAttribute(open,'data-content-key',n.contentKey,n.attrs['data-content-key']);
    if(ctx.forceOpen && n.tag==='details')open=setAttribute(open,'open','open',n.attrs.open);
    return open;
  }
  function renderChildren(n,c,ctx) {
    if(n.serviceGroup) {
      return serviceNodes.map((node,index)=>({node,index})).filter(({node})=>value(c,node.record+'.visible',ctx)!==false&&value(c,node.record+'.group',ctx)===n.serviceGroup)
        .sort((a,b)=>Number(value(c,a.node.record+'.order',ctx))-Number(value(c,b.node.record+'.order',ctx))||a.index-b.index)
        .map(({node})=>renderNode(node,c,ctx)).join('');
    }
    let children=n.children;
    if(n.collection) {
      const records=children.filter(child=>typeof child==='object'&&child.record).map((node,index)=>({node,index})).filter(({node})=>value(c,node.record+'.visible',ctx)!==false);
      records.sort((a,b)=>Number(value(c,a.node.record+'.order',ctx))-Number(value(c,b.node.record+'.order',ctx))||a.index-b.index);
      let i=0;
      children=children.map(child=>typeof child==='object'&&child.record?(records[i++]?.node||''):child);
    }
    return children.map(child=>renderNode(child,c,ctx)).join('');
  }
  function renderNode(n,c,ctx={}) {
    if(typeof n==='string')return n;
    if(n.record && value(c,n.record+'.visible',ctx)===false)return '';
    if(n.visibleField && value(c,n.visibleField,ctx)===false)return '';
    if(n.tag==='#binding') {
      const text=value(c,n.textField,ctx);
      return String(text)===String(n.sourceText)?n.original:escape(text)+(n.suffix||'');
    }
    if(n.iconField)return TEMPLATE.icons[value(c,n.iconField,ctx)] || '';
    let inner;
    if(n.priceField)inner=money(value(c,n.priceField,ctx))+n.children.filter(child=>typeof child==='object').map(child=>renderNode(child,c,ctx)).join('');
    else if(n.totalFor)inner=money(Number(value(c,'memberships.'+n.totalFor+'.price',ctx))+(n.totalFor==='annual'?0:Number(value(c,'commitments.12.fee',ctx))));
    else if(n.listField) {
      const text=String(value(c,n.listField,ctx)||'');
      inner=text===source[n.listField]?renderChildren(n,c,ctx):text.split(/\r?\n/).filter(line=>line.trim()).map(line=>'<li>'+escape(line.trim())+'</li>').join('');
    } else if(n.textField) {
      const text=value(c,n.textField,ctx), links=n.rich&&c.inlineLinks.some(rule=>rule.field===n.textField);
      inner=String(text)===String(n.sourceText)&&!links&&!n.inlineOwned?renderChildren(n,c,ctx):(n.rich?rich(c,n.textField,text,ctx):escape(text).replace(/\n/g,'<br>'));
    } else if(n.artPrefix && value(c,n.artPrefix+'.imageUrl',ctx)) {
      inner='<img class="mw-sheet-image" src="'+escape(safeUrl(value(c,n.artPrefix+'.imageUrl',ctx),true))+'" alt="'+escape(value(c,n.artPrefix+'.imageUrl.alt',ctx)||'')+'" loading="lazy">'+n.children.filter(child=>typeof child!=='object'||child.tag!=='svg').map(child=>renderNode(child,c,ctx)).join('');
    } else inner=renderChildren(n,c,ctx);
    if(n.ecosystemImage && value(c,n.ecosystemImage+'.imageUrl',ctx))inner='<img class="mw-sheet-ecosystem-image" src="'+escape(safeUrl(value(c,n.ecosystemImage+'.imageUrl',ctx),true))+'" alt="'+escape(value(c,n.ecosystemImage+'.imageUrl.alt',ctx)||'')+'" loading="lazy">'+inner;
    return openTag(n,c,ctx)+inner+n.close;
  }
  function findNode(predicate,n=TEMPLATE.tree) {
    if(typeof n!=='object')return null;
    if(predicate(n))return n;
    for(const child of n.children){const result=findNode(predicate,child);if(result)return result;}
    return null;
  }
  function render(input,pageKey='hub') {
    const c=validateContent(input);
    if(pageKey==='hub')return renderNode(TEMPLATE.tree,c,{pageKey});
    if(!TEMPLATE.services[pageKey])throw new Error('Unknown MyWellness service view');
    const service='services.'+pageKey, hidden=value(c,service+'.visible')===false;
    const ctx={pageKey,overrides:{
      'sections.hero.visible':true,
      'copy.heroTitle':value(c,hidden?'copy.directoryTitle':service+'.title'),
      'copy.heroEyebrow':value(c,hidden?'copy.directoryEyebrow':service+'.eyebrow'),
      'copy.heroLead':value(c,hidden?'copy.directoryIntro':service+'.summary'),
      'copy.heroPrimaryLabel':value(c,hidden?'copy.detailBackLabel':service+'.ctaLabel'),
      'copy.heroPrimaryHref':value(c,hidden?'copy.detailBackHref':service+'.ctaHref'),
      'copy.heroSecondaryLabel':value(c,'copy.detailBackLabel'),
      'copy.heroSecondaryHref':value(c,'copy.detailBackHref')
    }};
    const hero=findNode(node=>node.record==='sections.hero');
    const card=findNode(node=>node.record===service);
    return '<div class="matrix-mywellness" data-revision="'+escape(TEMPLATE.sourceRevision)+'" data-page-key="'+escape(pageKey)+'">'+renderNode(hero,c,ctx)+(hidden?'':'<section class="mw-section mw-sheet-service-view"><div class="mw-inner">'+renderNode(card,c,{...ctx,forceOpen:true})+'</div></section>')+'</div>';
  }
  function styleFor(input,pageKey='hub') {
    const c=validateContent(input);
    let css=CSS_SOURCE;
    const assetMap=new Map(['water','room','font'].map(name=>[source['assets.'+name],value(c,'assets.'+name)]));
    const escapePattern=text=>text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    css=css.replace(new RegExp(Array.from(assetMap.keys(),escapePattern).join('|'),'g'),original=>assetMap.get(original));
    const colors=new Map(Object.entries(TEMPLATE.theme).map(([key,before])=>[before.toLowerCase(),String(value(c,'theme.'+key))]).filter(([before,after])=>before!==after.toLowerCase()));
    // Resolve every match against the original token once; color swaps cannot cascade.
    css=css.replace(/#[0-9a-f]{6}(?:[0-9a-f]{2})?\b/gi,original=>{const next=colors.get(original.slice(0,7).toLowerCase());return next?next+original.slice(7):original;});
    if(Object.entries(c.fields).some(([field,value])=>/\.imageUrl$/.test(field)&&value))css+='\n.matrix-mywellness .mw-sheet-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.matrix-mywellness .mw-sheet-ecosystem-image{display:block;width:100%;aspect-ratio:1.6;object-fit:cover;margin-bottom:14px}\n';
    if(pageKey!=='hub')css+='\n.matrix-mywellness .mw-sheet-service-view .mw-card{max-width:760px;margin:auto;width:100%}.matrix-mywellness .mw-sheet-service-view .mw-art{height:210px}\n';
    return css;
  }
  function renderFaqSchema(input) {
    const c=validateContent(input);
    if(value(c,'sections.faq.visible')===false)return [];
    const ids=['faq-1','faq-2','faq-3','faq-4','faq-5'].filter(id=>value(c,'faqs.'+id+'.visible')!==false).sort((a,b)=>Number(value(c,'faqs.'+a+'.order'))-Number(value(c,'faqs.'+b+'.order')));
    if(!ids.length)return [];
    return [{'@context':'https://schema.org','@type':'FAQPage','@id':canonical+'#faq',mainEntity:ids.map(id=>({'@type':'Question',name:String(value(c,'faqs.'+id+'.question')),acceptedAnswer:{'@type':'Answer',text:String(value(c,'faqs.'+id+'.answer'))}}))}];
  }
  return {render,validateContent,renderFaqSchema,styleFor,safeUrl,defaultContent:DEFAULT_CONTENT,serviceIds:Object.keys(TEMPLATE.services)};
}
if(typeof module!=='undefined'&&module.exports)module.exports=createMatrixWellnessTemplates;
