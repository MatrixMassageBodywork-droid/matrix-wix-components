const MC_PAGE_NAMES={"blackFriday":"Black Friday","cyberPage":"Cyber Monday"};
const MC_SCHEMAS={"blackFriday":{"hero.eyebrow":"Text","hero.heading":"Text","hero.intro":"Text","hero.primary":"Button","hero.primary.url":"Destination","hero.secondary":"Button","hero.secondary.url":"Destination","hero.note":"Text","hero.background":"Photo","hero.logo":"Photo","ribbon.first":"Text","ribbon.second":"Text","ribbon.third":"Text","pairings.eyebrow":"Text","pairings.heading":"Text","pairings.intro":"Text","lashes.eyebrow":"Text","lashes.heading":"Text","lashes.intro":"Text","lashes.fine":"Text","lashes.button":"Button","lashes.button.url":"Destination","lashes.image":"Photo","gift.artEyebrow":"Text","gift.artHeadline":"Text","gift.artLabel":"Text","gift.eyebrow":"Text","gift.heading":"Text","gift.intro":"Text","gift.button":"Button","gift.button.url":"Destination","gift.fine":"Text","steps.eyebrow":"Text","steps.heading":"Text","steps.oneHeading":"Text","steps.oneText":"Text","steps.twoHeading":"Text","steps.twoText":"Text","steps.threeHeading":"Text","steps.threeText":"Text","faq.eyebrow":"Text","faq.heading":"Text","faq.intro":"Text","faq.q1":"Question","faq.a1":"Text","faq.q2":"Question","faq.a2":"Text","faq.q3":"Question","faq.a3":"Text","faq.q4":"Question","faq.a4":"Text","faq.q5":"Question","faq.a5":"Text","close.eyebrow":"Text","close.heading":"Text","close.intro":"Text","close.button":"Button","close.button.url":"Destination","close.address":"Text","close.nav1":"Button","close.nav1.url":"Destination","close.nav2":"Button","close.nav2.url":"Destination","close.nav3":"Button","close.nav3.url":"Destination","closed.heading":"Text","closed.intro":"Text","closed.button":"Button","closed.button.url":"Destination"},"cyberPage":{"hero.eyebrow":"Text","hero.heading":"Text","hero.intro":"Text","hero.button":"Button","offers.eyebrow":"Text","offers.heading":"Text","empty.intro":"Text","empty.button":"Button","empty.button.url":"Destination","visit.heading":"Text","visit.intro":"Text","visit.question":"Text","visit.text":"Text","visit.button":"Button","visit.button.url":"Destination","nav.1":"Button","nav.1.url":"Destination","nav.2":"Button","nav.2.url":"Destination","nav.3":"Button","nav.3.url":"Destination"}};
const MC_DEFAULTS={"blackFriday":{"hero.eyebrow":"EARLY BIRD BLACK FRIDAY · 2026","hero.heading":"Black Friday Spa Deals\nin Salem, WI","hero.intro":"Put yourself on the calendar.\nA scalp massage you can sink into. Freshly cared-for skin. Lashes that make getting ready feel easier. Explore Black Friday massage, Head Spa, facial and lash offers at Matrix Massage & Bodywork in Salem, Wisconsin.","hero.primary":"Find my Black Friday offer","hero.primary.url":"#pairings","hero.secondary":"Ask Matrix a question","hero.secondary.url":"sms:+12629399325","hero.note":"Spa pairings from $135. Lash packages from $170, with one matching fill included. Appointments are subject to availability.","hero.background":{"src":"https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg","alt":""},"hero.logo":{"src":"https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg","alt":"Matrix Massage & Bodywork"},"ribbon.first":"Massage · Head Spa · Facials","ribbon.second":"Full set + one FREE lash fill","ribbon.third":"Salem, Wisconsin","pairings.eyebrow":"MAKE TIME FOR YOURSELF","pairings.heading":"Two services.\nTime to fully settle in.","pairings.intro":"Choose scalp care and a facial, massage and Head Spa, or massage and a facial. One appointment, with time for both.","lashes.eyebrow":"YOUR HOLIDAY LASHES, YOUR WAY","lashes.heading":"Love the full set.\nYour first fill is on us.","lashes.intro":"Soft and natural-looking, textured and fuller, or boldly defined—choose the lash line you want to see in the mirror. Each Black Friday package includes your full set plus one FREE matching 45-minute fill as a separate visit within 21 days.","lashes.fine":"Full-set appointments are 60 minutes. Your included matching fill is a separate 45-minute appointment within 21 days; arrange it with Matrix. Savings compare the regular full-set price plus the matching three-week fill. Earlier fills have a lower regular price. Your finished look varies with your natural lashes and selected style.","lashes.button":"Help me choose my lash style","lashes.button.url":"sms:+12629399325","lashes.image":{"src":"https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@e949d41c1b782c57d5002c4d514ce0d4f3675c6e/pages/spa-beauty/lash-extensions/assets/hybrid.webp","alt":"Lash extension service imagery"},"gift.artEyebrow":"A GIFT OF TIME","gift.artHeadline":"Their next good day\nstarts here.","gift.artLabel":"Matrix eGift cards","gift.eyebrow":"FOR SOMEONE WHO DOES SO MUCH","gift.heading":"Give them time\nto be taken care of.","gift.intro":"A quiet appointment. Hands-on care. Time with nothing else to organize. A Matrix eGift card lets someone you love choose the service they’ve been meaning to book at our Salem studio. Give them something to look forward to, with the freedom to choose their own experience.","gift.button":"Choose a Matrix eGift card","gift.button.url":"https://app.squareup.com/gift/MLJ7B3VJVPBSS/order","gift.fine":"Regular Matrix eGift cards are available separately. No Black Friday bonus credit is included. Explore gift-card details.","steps.eyebrow":"MAKE IT HAPPEN","steps.heading":"Pick your offer.\nPut yourself on the calendar.","steps.oneHeading":"Choose your kind of care","steps.oneText":"Pick your spa pairing or lash style. Each offer shows the price, appointment time and what’s included.","steps.twoHeading":"Reserve online or text Matrix","steps.twoText":"Book Head Spa + Express Facial or a lash full set online. For Massage + Head Spa or Massage + Facial, text 262-939-9325 with the offer name and your preferred timing.","steps.threeHeading":"Arrange your included lash fill","steps.threeText":"A lash booking reserves your full set only. Arrange the included 45-minute matching fill with Matrix as a separate visit within 21 days of your full set.","faq.eyebrow":"BEFORE YOU BOOK","faq.heading":"Your questions, answered.","faq.intro":"Need help choosing? Text Matrix and we’ll help you find the right appointment.","faq.q1":"How do I book a Black Friday offer?","faq.a1":"Book Head Spa + Express Facial or a Classic, Hybrid or Volume lash full set through the offer’s online booking button. For Massage + Head Spa or Massage + Facial, text Matrix at 262-939-9325 with the offer you want and your preferred timing. Opening a text message does not reserve an appointment; Matrix will help you arrange your visit.","faq.q2":"Which lash package should I choose, and what is included?","faq.a2":"Choose Classic for soft, natural-looking definition, Hybrid for a textured, fuller look, or Volume for the boldest finish. Black Friday packages are $170 for Classic, $190 for Hybrid and $210 for Volume. Each includes a 60-minute full-set appointment plus one FREE matching 45-minute fill as a separate visit within 21 days. Your finished look depends on your natural lashes and chosen style.","faq.q3":"Does booking my lash full set also reserve the included fill?","faq.a3":"No. The online booking reserves your full-set appointment only. Arrange your separate 45-minute matching fill with Matrix. That included fill must take place within 21 days of your full-set visit and match the style you booked: Classic, Hybrid or Volume.","faq.q4":"Can I give a Matrix eGift card instead?","faq.a4":"Yes. The gift-card button opens Matrix’s regular eGift-card page, where you can purchase a gift separately from these service offers. No Black Friday bonus card or additional gift-card credit is included. See the gift-card details page for more information.","faq.q5":"Where will my appointment take place?","faq.a5":"All appointments take place at Matrix Massage & Bodywork, 24804 75th St, Salem, WI 53168. Our Salem studio is near Paddock Lake and Bristol and welcomes guests from the surrounding Kenosha County area and nearby Antioch, Illinois. Text 262-939-9325 if you need help planning your visit.","close.eyebrow":"YOUR SALEM STUDIO","close.heading":"Make this the appointment\nyou look forward to.","close.intro":"Choose your Black Friday spa pairing or lash package, reserve your time and let us take care of the rest. Visit our Salem studio near Paddock Lake and Bristol, with one convenient location for guests from Kenosha County and nearby Antioch.","close.button":"Text Matrix · 262-939-9325","close.button.url":"sms:+12629399325","close.address":"Matrix Massage & Bodywork\n24804 75th St · Salem, WI 53168","close.nav1":"Massage in Salem","close.nav1.url":"https://www.matrixmassage.net/massage-therapy-services-salem-wi","close.nav2":"Massage & spa gift cards","close.nav2.url":"https://www.matrixmassage.net/massage-spa-gift-cards-salem-wi","close.nav3":"Explore Matrix","close.nav3.url":"https://www.matrixmassage.net/","closed.heading":"Black Friday Spa Deals in Salem, WI","closed.intro":"There are no Black Friday offers available right now. Explore our year-round massage, Head Spa and spa services, or choose a Matrix eGift card.","closed.button":"Explore spa and beauty services","closed.button.url":"https://www.matrixmassage.net/spa-and-beauty-services-salem-wi"},"cyberPage":{"hero.eyebrow":"Salem, Wisconsin · Near Paddock Lake","hero.heading":"Cyber Monday Spa Deals\nin Salem, WI","hero.intro":"Give your shoulders some attention, your skin a fresh start, or yourself an evening with nowhere else to be.","hero.button":"Explore the offers","offers.eyebrow":"At the Salem studio","offers.heading":"Choose your spa experience","empty.intro":"There are no Cyber Monday offers available right now.","empty.button":"Explore spa and beauty services","empty.button.url":"https://www.matrixmassage.net/spa-and-beauty-services-salem-wi","visit.heading":"Visit Matrix in Salem","visit.intro":"Find us at 24804 75th St, Salem, WI 53168, near Paddock Lake. The studio welcomes guests from Bristol, Trevor, Twin Lakes and Pleasant Prairie, and from just across the state line in Antioch, Illinois.","visit.question":"Questions about an offer?","visit.text":"Text the name of the experience and your preferred time. The studio will reply with availability.","visit.button":"Text 262-939-9325","visit.button.url":"sms:+12629399325","nav.1":"Massage therapy","nav.1.url":"https://www.matrixmassage.net/massage-therapy-services-salem-wi","nav.2":"Japanese Head Spa","nav.2.url":"https://www.matrixmassage.net/japanese-head-spa-salem-wi","nav.3":"Custom facials","nav.3.url":"https://www.matrixmassage.net/spa-and-beauty-services-salem-wi/facials-salem-wi"}};
const MC_OFFER_KEYS={"blackFriday":["name","description","duration","eyebrow","breakdown","savings","comparison"],"cyberPage":["name","description","duration","terms"]};
const MC_WATER="https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg";
const MC_LOGO="https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg";
function mcSafeImageUrl(value){
 if(typeof value!=='string'||!value||value.length>2048||value.trim()!==value||/[\u0000-\u0020\u007f\\<>"'`]/.test(value)||/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(value))return false;
 const match=/^https:\/\/([^/?#]+)(?:[/?#][^\s]*)?$/i.exec(value);if(!match)return false;
 const host=match[1].toLowerCase(),labels=host.split('.');
 if(host.length>253||labels.length<2||labels.some(x=>x.length>63||!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(x))||!/^[a-z]{2,63}$/.test(labels[labels.length-1]))return false;
 if(/(?:^|\.)(?:localhost|local|internal|invalid|test|example|home|lan|onion)$/.test(host))return false;
 let decoded;try{decoded=decodeURIComponent(value);}catch(_){return false;}
 return !/(?:e4cc43_4fd8d4df341349cf94f36d8937577367|e4cc43_ea6d3a31a61644a185ee752ab2c42716|e4cc43_51e016a7dec74483b77b2a66a6c3a108|1YLL2SxXPpyzFAEYSWMdEtFmFGjVpzxR_|\/pages\/spa-beauty\/facials\/assets\/review-2\/facial-treatment(?:-original)?\.(?:webp|jpg)(?:[/?#]|$)|\/pages\/home\/performance-2026-11-09\/facial-(?:480|720|960)\.webp(?:[/?#]|$))/i.test(decoded);
}

function mcUrlChars(v){return typeof v==="string"&&v.length>0&&v.length<=600&&v===v.trim()&&!/[\s\u0000-\u001f\u007f\\<>"'`]/.test(v)&&!/%(?:0[0-9a-f]|1[0-9a-f]|7f|5c)/i.test(v);}

function mcLinkUrl(v){return mcUrlChars(v)&&/^https:\/\/(?:www\.)?matrixmassage\.net(?:[/?#][^\s]*)?$/i.test(v);}

function mcCtaUrl(v){return mcLinkUrl(v)||v==="sms:+12629399325"||["#pairings","#lashes","#gifts","#cm-offers"].includes(v)||(mcUrlChars(v)&&(/^https:\/\/(?:book\.squareup\.com|checkout\.square\.site|square\.link)(?:[/?#][^\s]*)?$/i.test(v)||v==="https://app.squareup.com/gift/MLJ7B3VJVPBSS/order"));}

function mcText(v,max=1500,required=false){if(typeof v!=="string"||/[\u0000-\u0009\u000b-\u001f\u007f]/.test(v)||v.length>max||(required&&!v.trim()))throw Error("Check text (maximum "+max+" characters).");return v.trim();}

function mcImage(v){if(!v||!mcSafeImageUrl(v.src)||typeof v.alt!=="string"||[...v.alt].length>160||/[<>\u0000-\u001f\u007f]/.test(v.alt))throw Error("Check photo URL or alternative text.");return {src:v.src,alt:v.alt.trim()};}

function mcDefaults(page){if(!Object.prototype.hasOwnProperty.call(MC_SCHEMAS,page))throw Error("Unknown campaign page.");return JSON.parse(JSON.stringify(MC_DEFAULTS[page]));}

function mcCleanFields(page,raw){
 const schema=MC_SCHEMAS[page];if(!schema||!raw||typeof raw!=="object"||Array.isArray(raw)||Object.keys(raw).length!==Object.keys(schema).length)throw Error("Page content fields changed.");
 const result={};
 for(const [key,kind] of Object.entries(schema)){
 if(!Object.prototype.hasOwnProperty.call(raw,key))throw Error("Missing page field "+key+".");
 try{
 const v=raw[key];
 if(kind==="Photo"){const image=mcImage(v);if(key==="hero.background")image.alt="";result[key]=image;}
 else if(kind==="Destination"){if(!mcCtaUrl(v))throw Error("Use an approved page, booking or text link.");result[key]=v;}
 else result[key]=mcText(v,kind==="Button"?100:kind==="Question"?220:1500,kind!=="Text"||key.endsWith(".heading")||key==="closed.intro");
 }catch(error){throw Error(key+": "+error.message);}
 }return result;
}

function mcDate(v){return typeof v==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.000Z$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString()===v;}

function mcCleanOffer(raw){
 if(!raw||!["Spa pairing","Lashes"].includes(raw.group))throw Error("Choose Spa pairing or Lashes.");
 const o={group:raw.group};
 for(const [key,max,required] of [["name",100,true],["price",40,true],["duration",120,true],["eyebrow",160,false],["breakdown",380,false],["description",750,true],["savings",120,false],["comparison",380,false],["label",100,true]])o[key]=mcText(raw[key],max,required);
 o.image=mcImage(raw.image);if(!o.image.alt)o.image.alt=o.name;
 if(!mcCtaUrl(raw.href)||raw.href.startsWith("#"))throw Error("Use an approved booking destination.");
 o.href=raw.href;
 if(!mcDate(raw.startAt)||!mcDate(raw.endAt)||raw.startAt>=raw.endAt)throw Error("Use valid start and last-day dates.");
 o.startAt=raw.startAt;o.endAt=raw.endAt;return o;
}

function mcRange(text,words){if(typeof text!=="string"||typeof words!=="string"||!words)return null;const i=text.indexOf(words);return i<0||text.indexOf(words,i+1)!==-1?null:{start:i,end:i+words.length};}

function mcTargetAllowed(page,field,offer){if(offer)return typeof field==="string"&&field.startsWith("offer.")&&MC_OFFER_KEYS[page]?.includes(field.slice(6));return MC_SCHEMAS[page]?.[field]==="Text"&&!["hero.heading","closed.heading"].includes(field);}

function mcCleanLinks(page,rows,fields,offers){
 if(!Array.isArray(rows)||rows.length>100)throw Error("Use up to 100 promotion links.");
 const plan=new Map(),out=[];
 for(const raw of rows){
 if(!raw||typeof raw!=="object")throw Error("Invalid link row.");
 const field=mcText(raw.field,80,true),offer=mcText(raw.offer,100),words=mcText(raw.words,200,true),href=raw.href;
 if(words.includes("\n")||!mcLinkUrl(href)||!mcTargetAllowed(page,field,offer))throw Error("Check link field, words or Matrix destination: "+field+".");
 let text;
 if(offer){if(offers!==null){const matched=offers.filter(o=>o.name===offer);if(matched.length!==1)throw Error("Link package name must match exactly one offer: "+offer+".");text=matched[0][field.slice(6)];}}
 else text=fields[field];
 if(text!==undefined){
 const interval=mcRange(text,words);if(!interval)throw Error("Linked words must occur exactly once: "+field+" / "+words+".");
 const key=JSON.stringify([field,offer]),used=plan.get(key)||[];
 if(used.some(x=>interval.start<x.end&&x.start<interval.end))throw Error("Overlapping linked words: "+field+".");
 used.push(interval);plan.set(key,used);
 }
 out.push({field,offer,words,href});
 }return out;
}

function mcCleanSnapshot(page,input){
 if(!input||input.version!==1||!Array.isArray(input.offers)||input.offers.length>50)throw Error("Invalid campaign snapshot.");
 const fields=mcCleanFields(page,input.fields),offers=page==="blackFriday"?input.offers.map(mcCleanOffer):[];
 if(page==="cyberPage"&&input.offers.length)throw Error("Cyber offer records stay separate.");
 if(new Set(offers.map(o=>o.name)).size!==offers.length)throw Error("Included Black Friday package names must be unique.");
 const links=mcCleanLinks(page,input.links,fields,page==="blackFriday"?offers:null);
 return {version:1,fields,offers,links};
}

function mcEsc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);}

function mcPlain(s){return mcEsc(s).replace(/\n/g,"<br>");}

function mcInline(text,links,field,offer=""){
 text=String(text??"");const accepted=[];
 for(const l of (Array.isArray(links)?links.slice(0,100):[])){
 if(!l||l.field!==field||l.offer!==offer||!mcLinkUrl(l.href)||typeof l.words!=="string"||!l.words||l.words.includes("\n"))continue;
 const p=mcRange(text,l.words);
 if(p&&!accepted.some(a=>p.start<a.end&&a.start<p.end))accepted.push({...p,href:l.href});
 }
 accepted.sort((a,b)=>a.start-b.start);let result="",offset=0;
 for(const p of accepted){result+=mcPlain(text.slice(offset,p.start))+'<a class="mc-inline" href="'+mcEsc(p.href)+'">'+mcPlain(text.slice(p.start,p.end))+'</a>';offset=p.end;}
 return result+mcPlain(text.slice(offset));
}

function mcActive(offers,now=Date.now()){return (Array.isArray(offers)?offers:[]).filter(o=>o&&mcDate(o.startAt)&&mcDate(o.endAt)&&Date.parse(o.startAt)<=now&&now<Date.parse(o.endAt));}

function mcPublicLinks(links,offers){const names=new Set(offers.map(o=>o.name));return links.filter(l=>!l.offer||names.has(l.offer));}

const MC_HEADERS={"offers":["Include","Offer group","Package name","Price or deal","Duration / inclusion","Eyebrow","Breakdown / fill note","Description","Savings","Regular-price comparison","Photo","Photo alt text","Start date (CT)","Last day (CT)","Button label","Booking destination"],"fields":["Field key (keep)","Section","Editable field","Value","Field type (keep)","Photo alt text"],"links":["Enabled","Page","Field key","Offer name (offer fields only)","Exact words to link","Destination page URL"]};
function matrixCampaignEnabled_(){return ['preview','live'].includes(PropertiesService.getScriptProperties().getProperty('MATRIX_CAMPAIGN_PAGES_MODE'));}
function matrixCampaignStatus_(ss,page,message){
 const name=MC_PAGE_NAMES[page];ss.getSheetByName(name+' Page').getRange('B3').setValue(message);
 if(page==='blackFriday')ss.getSheetByName('Black Friday Offers').getRange('B3').setValue(message);
 const bf=ss.getSheetByName('Black Friday Page').getRange('B3').getDisplayValue(),cy=ss.getSheetByName('Cyber Monday Page').getRange('B3').getDisplayValue();
 ss.getSheetByName('Promotion Links').getRange('B3').setValue('Black Friday: '+bf+' | Cyber Monday: '+cy);
}
function matrixCampaignTable_(ss,name,header,last){
 const tab=ss.getSheetByName(name);if(!tab||tab.getLastRow()>last||JSON.stringify(tab.getRange(4,1,1,header.length).getValues()[0])!==JSON.stringify(header))throw Error('Keep the original '+name+' headers and row bounds.');
 const range=tab.getRange(5,1,last-4,header.length);return {values:range.getValues(),display:range.getDisplayValues()};
}
function matrixCampaignFields_(ss,page,catalog){
 const keys=Object.keys(MC_SCHEMAS[page]),rows=matrixCampaignTable_(ss,MC_PAGE_NAMES[page]+' Page',MC_HEADERS.fields,4+keys.length).display,fields={};
 rows.forEach((r,i)=>{const key=keys[i],kind=MC_SCHEMAS[page][key];if(r[0]!==key||r[4]!==kind)throw Error('Keep page field keys and types in their original rows.');fields[key]=kind==='Photo'?catalog.resolve(r[3].trim(),key==='hero.background'?'':r[5].trim(),true):r[3];});
 return mcCleanFields(page,fields);
}
function matrixCampaignOffers_(ss,page,catalog){
 const bf=page==='blackFriday',header=bf?MC_HEADERS.offers:['Include','Offer name','Price or deal','Duration','Description','Terms','Photo','Start date (CT)','Last day (CT)','Button label','Booking destination','Photo alt text'];
 const {values,display}=matrixCampaignTable_(ss,bf?'Black Friday Offers':'Cyber Monday Offers',header,54),all=[],included=[];
 display.forEach((r,i)=>{
 const checked=values[i][0]===true;if(![true,false,''].includes(values[i][0]))throw Error('Offer row '+(i+5)+': use Include checkbox.');
 const s=r.map(x=>String(x).trim());
 const o=bf?{group:s[1],name:s[2],price:s[3],duration:s[4],eyebrow:s[5],breakdown:s[6],description:s[7],savings:s[8],comparison:s[9],label:s[14],href:s[15]}:{name:s[1],price:s[2],duration:s[3],description:s[4],terms:s[5]};
 if(checked&&!o.name)throw Error('Included offer row '+(i+5)+' needs a package name.');
 if(o.name)all.push({...o,included:checked});
 if(bf&&checked){try{o.image=catalog.resolve(s[10],s[11],true);o.startAt=matrixPromoDate_(values[i][12],false);o.endAt=matrixPromoDate_(values[i][13],true);included.push(mcCleanOffer(o));}catch(error){throw Error('Black Friday offer row '+(i+5)+': '+error.message);}}
 });
 return {all,included};
}
function matrixCampaignLinks_(ss,page,fields,all){
 const {values,display}=matrixCampaignTable_(ss,'Promotion Links',MC_HEADERS.links,104),rows=[];
 display.forEach((r,i)=>{if(![true,false,''].includes(values[i][0]))throw Error('Promotion Links row '+(i+5)+': use Enabled checkbox.');if(values[i][0]!==true)return;
 if(!Object.values(MC_PAGE_NAMES).includes(r[1]))throw Error('Promotion Links row '+(i+5)+': select a page.');if(r[1]!==MC_PAGE_NAMES[page])return;
 rows.push({field:r[2].trim(),offer:r[3].trim(),words:r[4].trim(),href:r[5].trim()});});
 const links=mcCleanLinks(page,rows,fields,all),names=new Set(all.filter(o=>o.included).map(o=>o.name));
 return links.filter(l=>!l.offer||names.has(l.offer));
}
function matrixCampaignAllOff_(ss){const tab=ss.getSheetByName('Black Friday Offers');return tab&&tab.getLastRow()<=54&&tab.getRange('A5:A54').getValues().every(r=>r[0]===false||r[0]==='');}
function matrixCampaignUpdateLocked_(page,ss){
 if(!ss||ss.getId()!==MATRIX_PROMO_SHEET||ss.getSpreadsheetTimeZone()!==MATRIX_PROMO_TZ)throw Error('Wrong promotions workbook.');
 let attempted=false;
 try{
 const props=PropertiesService.getScriptProperties(),mode=props.getProperty('MATRIX_CAMPAIGN_PAGES_MODE'),key=props.getProperty('MATRIX_PROMOTION_SYNC_V1');
 if(!['preview','live'].includes(mode)||!key||!/^[0-9a-f]{64}$/i.test(key))throw Error('Campaign connection is not ready.');
 let snapshot,offReason='',action='apply';
 try{const catalog=matrixWebsiteImages_(ss),fields=matrixCampaignFields_(ss,page,catalog),offers=matrixCampaignOffers_(ss,page,catalog),links=matrixCampaignLinks_(ss,page,fields,offers.all);
 snapshot=mcCleanSnapshot(page,{version:1,fields,offers:offers.included,links});}
 catch(error){if(page==='blackFriday'&&matrixCampaignAllOff_(ss)){action='off';offReason=String(error.message).slice(0,160);}else throw error;}
 const revision=String(Date.now())+'-'+Utilities.getUuid(),url='https://www.matrixmassage.net/'+(mode==='preview'?'_functions-dev':'_functions')+'/matrixCampaignPages';
 function send(body){const payload=JSON.stringify({...body,page,mode});if(payload.length>360000)throw Error('Campaign content too large.');const response=UrlFetchApp.fetch(url,{method:'post',contentType:'application/json',headers:{'X-Matrix-Promotion-Key':key},payload,muteHttpExceptions:true,followRedirects:false,validateHttpsCertificates:true});if(response.getResponseCode()!==200)throw Error('Connection returned '+response.getResponseCode()+'.');return JSON.parse(response.getContentText());}
 matrixCampaignStatus_(ss,page,'UPDATING / VERIFYING');SpreadsheetApp.flush();attempted=true;
 try{send(action==='apply'?{action,revision,snapshot}:{action,revision});}catch(_){}
 const saved=send({action:'read'});
 if(saved.revision!==revision||!saved.snapshot||(action==='apply'&&JSON.stringify(saved.snapshot)!==JSON.stringify(snapshot))||(action==='off'&&saved.snapshot.offers.length!==0))throw Error('Readback did not match. Check before retrying.');
 const status=(mode==='live'?'LIVE VERIFIED':'PRIVATE PREVIEW VERIFIED')+(page==='blackFriday'?' · '+saved.snapshot.offers.length+' included':'')+' · '+Utilities.formatDate(new Date(),MATRIX_PROMO_TZ,'MMM d, h:mm:ss a');
 matrixCampaignStatus_(ss,page,offReason?status+' · OFF; COPY NOT UPDATED: '+offReason:status);return {mode,revision,count:saved.snapshot.offers.length};
 }catch(error){matrixCampaignStatus_(ss,page,(attempted?'SYNC UNCONFIRMED · ':'NOT UPDATED · ')+String(error.message).slice(0,180));throw error;}
}
function matrixSyncCampaignPages(){return matrixWebsiteQueueMany_(SpreadsheetApp.getActiveSpreadsheet(),['blackFriday','cyberPage']);}
