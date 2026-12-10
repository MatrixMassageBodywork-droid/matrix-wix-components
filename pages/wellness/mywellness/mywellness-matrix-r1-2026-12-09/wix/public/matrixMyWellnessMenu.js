// Pure adapter for the existing release1688 Health & Wellness children.
// All IDs and destinations are fixed. Distinct legacy aliases remain distinct.
const FIXED_ITEMS=Object.freeze([{"id":"primary-care","label":"Primary Care","link":"https://www.matrixmassage.net/health-wellness#mw-primary-care","target":"_self"},{"id":"hormones","label":"Hormones · Testosterone Care","link":"https://www.matrixmassage.net/health-wellness#mw-mens-hormones","target":"_self"},{"id":"peptides","label":"Peptides & Wellness","link":"https://www.matrixmassage.net/health-wellness#mw-peptides","target":"_self"},{"id":"weight-loss","label":"Weight Loss","link":"https://www.matrixmassage.net/health-wellness#mw-weight-loss","target":"_self"},{"id":"mens-health","label":"Men’s Health","link":"https://www.matrixmassage.net/health-wellness#mw-mens-hormones","target":"_self"},{"id":"womens-health","label":"Women’s Health","link":"https://www.matrixmassage.net/health-wellness#mw-womens-health","target":"_self"},{"id":"womens-hormones","label":"Women’s Hormones","link":"https://www.matrixmassage.net/health-wellness#mw-womens-health","target":"_self"},{"id":"hair-loss","label":"Hair Loss","link":"https://www.matrixmassage.net/health-wellness#mw-hair-scalp","target":"_self"},{"id":"dna-testing","label":"DNA Testing","link":"https://www.matrixmassage.net/health-wellness#mw-labs","target":"_self"},{"id":"urgent-care","label":"Urgent Care","link":"https://www.matrixmassage.net/health-wellness#mw-urgent-care","target":"_self"},{"id":"behavioral-health","label":"Behavioral Health","link":"https://www.matrixmassage.net/health-wellness#mw-mental-health","target":"_self"},{"id":"counseling","label":"Counseling","link":"https://www.matrixmassage.net/health-wellness#mw-counseling","target":"_self"},{"id":"dermatology","label":"Dermatology","link":"https://www.matrixmassage.net/health-wellness#mw-dermatology","target":"_self"},{"id":"veterinary-care","label":"Veterinary Care","link":"https://www.matrixmassage.net/health-wellness#mw-veterinary-care","target":"_self"},{"id":"all-medications","label":"All MyWellness Matrix Options","link":"https://www.matrixmassage.net/health-wellness","target":"_self"}]);
const byId=new Map(FIXED_ITEMS.map(item=>[item.id,item]));
const SERVICE_BY_MENU=Object.freeze({'primary-care':'primary-care',hormones:'mens-hormones',peptides:'wellness-peptides','weight-loss':'weight-loss','mens-health':'mens-hormones','womens-health':'womens-health','womens-hormones':'womens-health','hair-loss':'hair-loss','dna-testing':'dna-testing','urgent-care':'urgent-care','behavioral-health':'mental-health',counseling:'counseling',dermatology:'dermatology','veterinary-care':'veterinary-care'});
function destinationVisible(fields,menuId){
  const service=SERVICE_BY_MENU[menuId];
  if(!service)return true; // The all-options entry always points to the hub itself.
  const visible=fields['services.'+service+'.visible'];
  const group=fields['services.'+service+'.group'];
  if(typeof visible!=='boolean'||!['care','wellness'].includes(group))throw Error('Invalid navigation service visibility or group.');
  const section=group==='care'?'everyday-care':'wellness-care';
  const sectionVisible=fields['sections.'+section+'.visible'];
  if(typeof sectionVisible!=='boolean')throw Error('Invalid navigation section visibility.');
  return visible&&sectionVisible;
}
const allowedFields=new Set(FIXED_ITEMS.flatMap(item=>['label','order','visible'].map(key=>'navigation.'+item.id+'.'+key)));
function plainLabel(value){
  if(typeof value!=='string'||!value.trim()||value.length>160||/[<>\u0000-\u001f\u007f]/.test(value)||/leg\s*up\s*rx|health\.matrixmassage\.net/i.test(value))throw Error('Invalid public navigation label.');
  return value;
}
function safeFixedItem(item){
  const expected=item&&byId.get(item.id);
  if(!expected||item.link!==expected.link||item.target!=='_self'||!/^https:\/\/www\.matrixmassage\.net\/health-wellness(?:#mw-[a-z0-9-]+)?$/.test(item.link))throw Error('Navigation destination must remain on its fixed public MATRIX card.');
  plainLabel(item.label);return item;
}
function buildMyWellnessMenuItems(config){
  if(!config||config.schemaVersion!==2||!config.fields||Array.isArray(config.fields))throw Error('Expected validated current MyWellness fields.');
  const fields=config.fields;
  for(const key of Object.keys(fields))if(key.startsWith('navigation.')&&!allowedFields.has(key))throw Error('Unknown navigation field.');
  const rows=FIXED_ITEMS.map((item,index)=>{
    const base='navigation.'+item.id+'.';
    const rawLabel=fields[base+'label'];
    const portalLabel=item.id==='all-medications'&&typeof rawLabel==='string'?rawLabel.replace(/\bMy Wellness\b/g,'MyWellness Matrix').replace(/\bMyWellness\b(?! Matrix)/g,'MyWellness Matrix'):rawLabel;
    const label=plainLabel(portalLabel),order=fields[base+'order'],visible=fields[base+'visible'];
    if(typeof order!=='number'||!Number.isSafeInteger(order)||order<0||order>100000||typeof visible!=='boolean')throw Error('Invalid navigation order or visibility.');
    return {item:safeFixedItem({...item,label}),order,visible:visible&&destinationVisible(fields,item.id),index};
  });
  return rows.filter(row=>row.visible).sort((a,b)=>a.order-b.order||a.index-b.index).map(row=>row.item);
}
function replaceMyWellnessMenuChildren(menu,children){
  if(!Array.isArray(menu)||!Array.isArray(children)||menu.filter(item=>item.id==='health').length!==1)throw Error('Expected exactly one Health & Wellness root.');
  const ids=new Set();for(const item of children){safeFixedItem(item);if(ids.has(item.id))throw Error('Duplicate navigation ID.');ids.add(item.id);}
  return menu.map(item=>item.id==='health'?{...item,menuItems:children.map(child=>({...child}))}:item);
}
export {buildMyWellnessMenuItems,replaceMyWellnessMenuChildren};
