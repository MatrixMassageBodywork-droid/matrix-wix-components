/* Shared pure rendering functions. Constants are supplied by build_dynamic.py. */
const MATRIX_LINK_HOSTS = new Set(['matrixmassage.net', 'www.matrixmassage.net', 'app.squareup.com', 'book.squareup.com', 'squareup.com', 'www.squareup.com', 'square.link', 'checkout.square.site']);
const MATRIX_INLINE_HOSTS = new Set(['matrixmassage.net', 'www.matrixmassage.net']);
const MATRIX_OFFER_KINDS = new Set(['SERVICE', 'RETAIL', 'GIFT_SET', 'GIFT_CARD']);
const MATRIX_VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
}
function safeHref(value, inline = false) {
  if (typeof value !== 'string' || value.length > 2048 || /[\s\\<>"'`\u0000-\u001f\u007f]|%(?:0[ad]|00)/i.test(value)) return '';
  if (!inline && (value === 'sms:+12629399325' || /^#[a-z][\w-]*$/i.test(value))) return value;
  const match = value.match(/^https:\/\/([^/?#]+)(?:[/?#].*)?$/i);
  return match && (inline ? MATRIX_INLINE_HOSTS : MATRIX_LINK_HOSTS).has(match[1].toLowerCase()) ? value : '';
}
function safeImage(value) {
  return typeof value === 'string' && value.length <= 2048 && /^https:\/\/[^/?#:@\s\\<>"'`]+(?:[/?#][^\s\\<>"'`]*)?$/i.test(value) ? value : '';
}
function plainValue(value) {
  return ['string','number','boolean'].includes(typeof value) ? String(value) : '';
}
function imageValue(value) {
  return safeImage(typeof value === 'object' && value ? value.src : value);
}
function imageAlt(fields, key) {
  return plainValue(fields[key + '.alt'] ?? (typeof fields[key] === 'object' && fields[key] ? fields[key].alt : ''));
}
function fallbackPickupState() {
  const now = Date.now();
  return now < Date.parse('2026-12-23T12:00:00-06:00') ? 'before' : now < Date.parse('2026-12-23T20:00:00-06:00') ? 'open' : 'after';
}
function normalizeView(input) {
  const raw = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const fields = Object.assign({}, DEFAULT_FIELDS, raw.fields && typeof raw.fields === 'object' && !Array.isArray(raw.fields) ? raw.fields : {});
  const offers = (Array.isArray(raw.offers) ? raw.offers : DEFAULT_OFFERS).filter(o => o && MATRIX_OFFER_KINDS.has(o.kind) && ['READY','INQUIRY'].includes(o.availability));
  const theme = ['holiday','winter','evergreen'].includes(raw.theme) ? raw.theme : ['holiday','winter','evergreen'].includes(fields.theme) ? fields.theme : 'holiday';
  const pickupState = ['before','open','after','none'].includes(raw.pickupState) ? raw.pickupState : fallbackPickupState();
  return {fields, offers, links:Array.isArray(raw.links) ? raw.links : [], theme, pickupState, phase:plainValue(raw.phase), version:plainValue(raw.version)};
}
function showPickup(view) {
  return ['before','open'].includes(view.pickupState) && view.fields['pickup.visible'] !== false;
}
function inlineRanges(value, field, offerId, links) {
  const ranges = links.filter(l => l && l.field === field && (l.offerId || '') === (offerId || '') && Number.isInteger(l.start) && Number.isInteger(l.end) && l.start >= 0 && l.end > l.start && l.end <= value.length && value.slice(l.start,l.end) === l.words && safeHref(l.destination, true)).sort((a,b) => a.start-b.start);
  const accepted = []; let end = 0;
  for (const range of ranges) { if (range.start >= end) { accepted.push(range); end = range.end; } }
  return accepted;
}
function textParts(value, field, offerId, view, allowLinks = true) {
  const text = plainValue(value), parts = []; let cursor = 0;
  for (const range of allowLinks ? inlineRanges(text,field,offerId,view.links) : []) {
    if (range.start > cursor) parts.push({text:text.slice(cursor,range.start)});
    parts.push({text:text.slice(range.start,range.end), href:safeHref(range.destination,true)}); cursor = range.end;
  }
  if (cursor < text.length || !parts.length) parts.push({text:text.slice(cursor)});
  return parts;
}
function renderText(value, field, offerId, view, allowLinks = true) {
  return textParts(value,field,offerId,view,allowLinks).map(part => part.href ? '<a class="mh-inline-link" href="' + escapeHtml(part.href) + '">' + escapeHtml(part.text) + '</a>' : escapeHtml(part.text)).join('');
}
function money(cents) {
  return Number.isSafeInteger(cents) && cents >= 0 && cents <= 100000000 ? '$' + (cents / 100).toFixed(2) : '';
}
function offerDisplay(offer, view, index) {
  const retail = ['RETAIL','GIFT_SET'].includes(offer.kind);
  const variants = {'massage-gift-guide':['mh-card-massage','mh-sigil-flow'],'holiday-massage':['mh-card-massage','mh-sigil-flow'],'head-spa-gift-guide':['mh-card-headspa','mh-sigil-ripple'],'holiday-head-spa':['mh-card-headspa','mh-sigil-ripple'],'facial-gift-guide':['mh-card-facials','mh-sigil-sun'],'holiday-facials':['mh-card-facials','mh-sigil-sun'],'egift-card':['mh-card-choice','mh-sigil-envelope'],'holiday-egift':['mh-card-choice','mh-sigil-envelope']};
  const variant = variants[offer.id] || (retail ? ['mh-retail-card','mh-sigil-gift'] : offer.kind === 'GIFT_CARD' ? ['mh-card-choice','mh-sigil-envelope'] : ['mh-card-massage','mh-sigil-flow']);
  const inquiry = offer.availability === 'INQUIRY';
  const regular = inquiry ? '' : money(offer.priceCents);
  const sale = !inquiry && offer.discountType === 'PRICE_OVERRIDE' && Number.isSafeInteger(offer.salePriceCents) && offer.salePriceCents >= 0 && offer.salePriceCents < offer.priceCents ? money(offer.salePriceCents) : '';
  const duration = !inquiry && offer.kind === 'SERVICE' && Number.isInteger(offer.durationMinutes) && offer.durationMinutes > 0 && offer.durationMinutes <= 1440 ? offer.durationMinutes + ' ' + plainValue(view.fields['offer.durationSuffix']) : '';
  const label = plainValue(view.fields[retail ? 'offer.retailLabel' : offer.kind === 'GIFT_CARD' ? 'offer.giftCardLabel' : 'offer.serviceLabel']);
  return {retail, variant, label, regular, sale, duration, photo:safeImage(offer.photo), alt:plainValue(offer.photoAlt), number:String(index+1).padStart(2,'0'), href:safeHref(offer.destination)};
}
function renderOfferHtml(offer, view, index) {
  const display = offerDisplay(offer,view,index);
  let art = '<div class="mh-card-art"' + (display.photo ? '' : ' aria-hidden="true"') + '>';
  art += display.photo ? '<img class="mh-offer-image" src="' + escapeHtml(display.photo) + '" alt="' + escapeHtml(display.alt) + '" loading="lazy">' : '<span class="mh-card-number">' + display.number + '</span><span class="mh-card-sigil ' + display.variant[1] + '"></span>';
  art += '</div>';
  let copy = '<div class="mh-card-copy"><p class="mh-eyebrow">' + escapeHtml(display.label) + '</p><h3>' + escapeHtml(offer.name) + '</h3>';
  if (display.regular) copy += '<p class="mh-price">' + (display.sale ? '<s>' + display.regular + '</s> <strong>' + display.sale + '</strong>' : display.regular) + '</p>';
  if (display.duration) copy += '<p class="mh-offer-meta">' + escapeHtml(display.duration) + '</p>';
  if (offer.description) copy += '<p>' + renderText(offer.description,'description',offer.id,view) + '</p>';
  if (offer.inclusions) copy += '<p class="mh-offer-terms">' + renderText(offer.inclusions,'inclusions',offer.id,view) + '</p>';
  if (display.href) copy += '<a class="mh-card-link" href="' + escapeHtml(display.href) + '">' + escapeHtml(offer.button) + '<span class="mh-arrow" aria-hidden="true"></span></a>';
  return '<article class="mh-offer-card ' + display.variant[0] + '" data-offer-id="' + escapeHtml(offer.id) + '">' + art + copy + '</div></article>';
}
function backgroundStyle(key, fields) {
  const src = imageValue(fields[key]);
  if (!src) return '';
  return 'background-image:' + (key === 'close.background' ? 'linear-gradient(#0e3438df,#0c2e32e8),' : '') + 'url("' + src + '");background-position:center;background-size:cover';
}
function renderTreeNode(node, view) {
  if (typeof node === 'string') return escapeHtml(node);
  const attrs = Object.assign({},node.attrs);
  if (Object.prototype.hasOwnProperty.call(attrs,'data-pickup-only') && !showPickup(view)) return '';
  if (attrs.class === 'matrix-holiday') attrs['data-theme'] = view.theme;
  if (Object.prototype.hasOwnProperty.call(attrs,'data-pickup-only')) { if (!showPickup(view)) attrs.hidden = ''; else delete attrs.hidden; }
  if (attrs['data-section'] === 'urgency') { if (view.fields['urgency.enabled'] === true) delete attrs.hidden; else attrs.hidden = ''; }
  if (attrs['data-href-field']) { const href=safeHref(view.fields[attrs['data-href-field']]); if (href) attrs.href=href; else {delete attrs.href;attrs['aria-disabled']='true';} }
  if (attrs['data-image-field']) { const key=attrs['data-image-field'],src=imageValue(view.fields[key]); if(src){attrs.src=src;attrs.alt=imageAlt(view.fields,key);delete attrs.hidden;}else{delete attrs.src;attrs.hidden='';} }
  if (attrs['data-background-field']) { const key=attrs['data-background-field'],style=backgroundStyle(key,view.fields); if(style){attrs.style=style;attrs['data-has-photo']='true';} }
  const opening = '<' + node.tag + Object.entries(attrs).map(([key,value]) => ' ' + key + (value === null || value === '' ? '' : '="' + escapeHtml(value) + '"')).join('') + '>';
  if (MATRIX_VOID_TAGS.has(node.tag)) return opening;
  let inner;
  if (attrs['data-offer-container']) {
    const retail=attrs['data-offer-container']==='retail';
    inner=view.offers.filter(o=>['RETAIL','GIFT_SET'].includes(o.kind)===retail).map((o,i)=>renderOfferHtml(o,view,i)).join('');
  } else if (attrs['data-field'] && Object.prototype.hasOwnProperty.call(view.fields,attrs['data-field'])) {
    inner=renderText(view.fields[attrs['data-field']],attrs['data-field'],'',view,!['a','summary','button'].includes(node.tag));
    inner+=(node.children||[]).filter(c=>typeof c!=='string'&&c.attrs['aria-hidden']==='true').map(c=>renderTreeNode(c,view)).join('');
  } else inner=(node.children||[]).map(c=>renderTreeNode(c,view)).join('');
  return opening+inner+'</'+node.tag+'>';
}
function renderSeoMarkup(input) {
  return renderTreeNode(BODY_TREE,normalizeView(input));
}
function renderFaqSchema(input) {
  const view=normalizeView(input),mainEntity=[];
  for(let i=1;i<=8;i++) {
    if((i===3||i===4)&&!showPickup(view))continue;
    const question=plainValue(view.fields['faq.q'+i]),answer=plainValue(view.fields['faq.a'+i]);
    if(question&&answer)mainEntity.push({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}});
  }
  return {'@context':'https://schema.org','@type':'FAQPage',mainEntity};
}
