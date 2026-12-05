/* Browser updates use DOM/text APIs; spreadsheet content never becomes executable HTML. */
function staticNode(node, doc) {
  if (typeof node === 'string') return doc.createTextNode(node);
  const element=doc.createElement(node.tag);
  for(const [name,value] of Object.entries(node.attrs))element.setAttribute(name,value==null?'':value);
  for(const child of node.children||[])element.appendChild(staticNode(child,doc));
  return element;
}
function putText(element, value, field, offerId, view, allowLinks=true) {
  const parts=textParts(value,field,offerId,view,allowLinks);
  const signature=JSON.stringify(parts);
  if(element._matrixTextSignature===signature)return;
  const doc=element.ownerDocument,icons=Array.from(element.children).filter(child=>child.getAttribute('aria-hidden')==='true').map(child=>child.cloneNode(true));
  const nodes=parts.map(part=>{
    if(!part.href)return doc.createTextNode(part.text);
    const link=doc.createElement('a');link.className='mh-inline-link';link.setAttribute('href',part.href);link.textContent=part.text;return link;
  });
  element.replaceChildren(...nodes,...icons);element._matrixTextSignature=signature;
}
function makeElement(doc,tag,className,text) {
  const element=doc.createElement(tag);if(className)element.className=className;if(text!=null)element.textContent=String(text);return element;
}
function makeOffer(offer,view,index,doc) {
  const d=offerDisplay(offer,view,index),article=makeElement(doc,'article','mh-offer-card '+d.variant[0]);
  article.dataset.offerId=String(offer.id);
  const art=makeElement(doc,'div','mh-card-art');
  if(d.photo){const photo=makeElement(doc,'img','mh-offer-image');photo.src=d.photo;photo.alt=d.alt;photo.loading='lazy';art.appendChild(photo);}
  else{art.setAttribute('aria-hidden','true');art.append(makeElement(doc,'span','mh-card-number',d.number),makeElement(doc,'span','mh-card-sigil '+d.variant[1]));}
  const copy=makeElement(doc,'div','mh-card-copy');
  copy.append(makeElement(doc,'p','mh-eyebrow',d.label),makeElement(doc,'h3','',offer.name));
  if(d.regular){const price=makeElement(doc,'p','mh-price');if(d.sale){price.append(makeElement(doc,'s','',d.regular),doc.createTextNode(' '),makeElement(doc,'strong','',d.sale));}else price.textContent=d.regular;copy.appendChild(price);}
  if(d.duration)copy.appendChild(makeElement(doc,'p','mh-offer-meta',d.duration));
  for(const [field,className] of [['description',''],['inclusions','mh-offer-terms']])if(offer[field]){const p=makeElement(doc,'p',className);putText(p,offer[field],field,offer.id,view);copy.appendChild(p);}
  if(d.href){const link=makeElement(doc,'a','mh-card-link',offer.button);link.href=d.href;const arrow=makeElement(doc,'span','mh-arrow');arrow.setAttribute('aria-hidden','true');link.appendChild(arrow);copy.appendChild(link);}
  article.append(art,copy);return article;
}
class MatrixHolidayPage extends HTMLElement {
  static get observedAttributes(){return ['landing-data'];}
  connectedCallback(){
    if(this._matrixMounted)return;
    const style=this.ownerDocument.createElement('style');style.textContent=PAGE_CSS;
    this.replaceChildren(style,staticNode(BODY_TREE,this.ownerDocument));
    this.style.display='block';this.style.height='auto';this._matrixMounted=true;
    this.applyAttribute();
    this.dispatchEvent(new CustomEvent('matrix-ready',{detail:{version:BUILD_REVISION},bubbles:true}));
  }
  attributeChangedCallback(name,oldValue,newValue){if(name==='landing-data'&&oldValue!==newValue&&this._matrixMounted)this.applyAttribute();}
  set landingData(value){this.applyView(value);}
  applyAttribute(){
    const raw=this.getAttribute('landing-data');
    try{this.applyView(raw?JSON.parse(raw):{});this.removeAttribute('data-content-error');}
    catch(error){this.setAttribute('data-content-error','true');if(!this._matrixView)this.applyView({});this.dispatchEvent(new CustomEvent('matrix-content-error',{detail:{message:'Invalid landing data.'},bubbles:true}));}
  }
  applyView(input){
    if(!this._matrixMounted)return;
    const view=normalizeView(input),root=this.querySelector('.matrix-holiday');
    root.dataset.theme=view.theme;root.dataset.pickupState=view.pickupState;
    for(const element of this.querySelectorAll('[data-field]')){const key=element.getAttribute('data-field');if(Object.prototype.hasOwnProperty.call(view.fields,key))putText(element,view.fields[key],key,'',view,!['A','SUMMARY','BUTTON'].includes(element.tagName));}
    for(const element of this.querySelectorAll('[data-href-field]')){const href=safeHref(view.fields[element.getAttribute('data-href-field')]);if(href){element.setAttribute('href',href);element.removeAttribute('aria-disabled');}else{element.removeAttribute('href');element.setAttribute('aria-disabled','true');}}
    for(const element of this.querySelectorAll('[data-image-field]')){const key=element.getAttribute('data-image-field'),src=imageValue(view.fields[key]);element.hidden=!src;if(src){element.src=src;element.alt=imageAlt(view.fields,key);}}
    for(const element of this.querySelectorAll('[data-background-field]')){const key=element.getAttribute('data-background-field'),style=backgroundStyle(key,view.fields);if(style){element.setAttribute('style',style);element.dataset.hasPhoto='true';}else{element.removeAttribute('style');delete element.dataset.hasPhoto;}}
    for(const element of this.querySelectorAll('[data-pickup-only]'))element.hidden=!showPickup(view);
    const urgency=this.querySelector('[data-section="urgency"]');if(urgency)urgency.hidden=view.fields['urgency.enabled']!==true;
    for(const container of this.querySelectorAll('[data-offer-container]')){
      const retail=container.getAttribute('data-offer-container')==='retail',offers=view.offers.filter(o=>['RETAIL','GIFT_SET'].includes(o.kind)===retail);
      const signature=JSON.stringify([offers,view.fields['offer.serviceLabel'],view.fields['offer.retailLabel'],view.fields['offer.giftCardLabel'],view.fields['offer.durationSuffix'],view.links.filter(l=>l&&l.offerId)]);
      if(container._matrixOffersSignature!==signature){container.replaceChildren(...offers.map((offer,i)=>makeOffer(offer,view,i,this.ownerDocument)));container._matrixOffersSignature=signature;}
    }
    this._matrixView=view;
    this.dispatchEvent(new CustomEvent('matrix-content-rendered',{detail:{version:view.version,phase:view.phase,theme:view.theme,pickupState:view.pickupState,offerCount:view.offers.length},bubbles:true}));
  }
}
if(!customElements.get(PAGE_TAG))customElements.define(PAGE_TAG,MatrixHolidayPage);
