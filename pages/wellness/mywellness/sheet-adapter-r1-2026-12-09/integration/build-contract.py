from pathlib import Path
import copy, hashlib, json, re

HERE=Path(__file__).resolve().parent
BUILD=HERE.parent
REFERENCE=HERE/'reference'
CURRENT=json.loads((REFERENCE/'observed-content-header.json').read_text())+json.loads((HERE/'baseline-current-433-rows.json').read_text())
SOURCE=json.loads((BUILD/'release4-source-values.json').read_text())
NAV=json.loads((BUILD/'integration-pipeline/navigation-fields.proposed.json').read_text())
NAV_DEFS={d['field']:d for d in NAV['fieldManifest']}
for row in NAV['rows']:SOURCE[row[2]]=row[4]
INITIAL=json.loads((REFERENCE/'initial-433-rows.json').read_text())
OLD_MANIFEST=json.loads((REFERENCE/'initial-field-manifest.json').read_text())

def dump(path,value):path.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n')
def norm_row(row):return [(row[i] if i<len(row) and row[i] is not None else '') for i in range(7)]
def digest(value):return hashlib.sha256(json.dumps(value,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()

current=[norm_row(r) for r in CURRENT[4:]]
assert len(current)==433
initial=[norm_row(r) for r in INITIAL]
assert [r[:4] for r in current]==[r[:4] for r in initial]
lookup={r[2]:(i,r) for i,r in enumerate(current)}
original={r[2]:r for r in initial}
old_defs={d['field']:d for d in OLD_MANIFEST}
proposed=copy.deepcopy(current)
updates=[];conflicts=[]
for source_field,value in SOURCE.items():
    field=source_field[:-4] if source_field.endswith('.alt') else source_field
    col=5 if source_field.endswith('.alt') else 4
    if field not in lookup:continue
    idx,row=lookup[field]
    if row[col]==value:continue
    if row[col]==original[field][col]:
        updates.append({'row':idx+5,'column':col+1,'field':field,'before':row[col],'after':value,'reason':'Current cell still equals the initial R1 seed; reconcile to exact approved release-4 source.'})
        proposed[idx][col]=value
    else:
        conflicts.append({'row':idx+5,'column':col+1,'field':field,'current':row[col],'sourceValue':value,'action':'PRESERVE CONCURRENT EDIT; no update generated'})

icon_values=sorted({v for k,v in SOURCE.items() if k.startswith('services.') and k.endswith('.icon')})
def kind_for_new(field,value):
    if field in NAV_DEFS:return NAV_DEFS[field]['kind']
    if field.startswith('theme.'):return 'color'
    if field.endswith('.visible'):return 'bool'
    if field.endswith('.order'):return 'order'
    if field.endswith('.imageUrl'):return 'photo'
    if field=='assets.room':return 'photoRequired'
    if field.endswith('.icon'):return 'id'
    if field.endswith('.group'):return 'group'
    if field.endswith('Href'):return 'cta'
    return 'text'
def cell_type(kind):return {'bool':'BOOLEAN','photo':'PHOTO','photoRequired':'PHOTO','cta':'URL'}.get(kind,'TEXT')

additions=[]
for field,value in SOURCE.items():
    if field in lookup or field.endswith('.alt'):continue
    kind=kind_for_new(field,value)
    note='Current release-4 control. Edit Value; keep Page, Version, Field and Type stable.'
    if kind=='photo':note='Optional image. Leave blank for the original release-4 illustration/text; provide Photo alt when adding a Wix image.'
    if kind=='color':note='Appearance control: six-digit #RRGGBB color only; no CSS or scripts.'
    if kind=='photoRequired':note='Approved decorative background image. Keep the verified media URL or use approved Wix media.'
    if field.endswith('.contactHref'):note='Public membership inquiry link only. Does not enable checkout, grant access or change Wix billing.'
    additions.append(['mywellness','mywellness-r1',field,cell_type(kind),value,SOURCE.get(field+'.alt',''),note])
assert len(additions)==109
proposed+=additions

pricing_fields={'memberships.'+x+'.price' for x in ['metabolic','skin','scalp','annual']}
pricing_fields|={'commitments.'+term+'.'+name for term in ['12','6','3','monthly'] for name in ['fee','recapture']}
active={k for k in SOURCE if not k.endswith('.alt')}|pricing_fields
active.add('copy.logoAlt') # fallback only when the PHOTO alt cell is empty
manifest=[]
for row in proposed:
    field=row[2];is_old=field in old_defs
    kind=old_defs[field]['kind'] if is_old else kind_for_new(field,row[4])
    status='active' if field in active else 'reserved'
    d={'field':field,'type':row[3],'kind':kind,'status':status,'required':status=='active','preserveExisting':is_old,'maxLength':5000,
       'nonempty':status=='active' and kind in ['required','lines'],
       'allowEmpty':kind in ['photo','checkout'] or status=='reserved'}
    if kind in ['order','money']:
        d.update({'number':True,'integer':kind=='order','min':0,'max':100000})
    if kind=='color':d.update({'pattern':'^#[0-9A-Fa-f]{6}$','nonempty':True})
    if kind=='group':d['allowed']=['care','wellness'] if status=='active' else ['care','wellness','more']
    if kind=='sectionType':d['allowed']=['carousel','how','memberships','directory','faq','close']
    if kind=='period':d['allowed']=['monthly','annual']
    if kind=='id' and status=='active':d['allowed']=icon_values
    if field in NAV_DEFS:
        d.update(NAV_DEFS[field]);d['nonempty']=kind=='required'
    if row[3]=='PHOTO':d['photoAltTarget']=field+'.alt'
    if field=='copy.logoAlt':d['usage']='Fallback only when assets.logo Photo alt is empty.'
    elif field in pricing_fields:d['usage']='Approved R4 numeric contract; never changes real plan charges.'
    elif status=='reserved':d['usage']='Retained current record; not rendered by the release-4 public hub. No native page or checkout is created.'
    elif kind=='group' and status=='active':d['usage']='Move this actual program card between the care and wellness rails; stable service ID/anchor preserved.'
    elif field.startswith('navigation.'):d['usage']='Existing Health & Wellness menu child label/order/visibility only; ID and destination fixed by the native adapter.'
    else:d['usage']='Bound to the current release-4 public hub.'
    manifest.append(d)

assets={k:SOURCE[k] for k in ['assets.logo','assets.room','assets.font']}
source=(HERE/'compiler-source-template.txt').read_text().replace('__FIELD_MANIFEST__',json.dumps(manifest,ensure_ascii=False,separators=(',',':'))).replace('__APPROVED_ASSETS__',json.dumps(assets,separators=(',',':')))
exports='PAGE,VERSION,CONTENT_HEADERS,LINK_HEADERS,FIELD_MANIFEST,APPROVED_ASSETS,normalizeRows,compileRows,compilePublicView,compileLinks,validateInlineLinks,validatePricing'
(HERE/'row-compiler.cjs').write_text(source.replace('__EXPORTS__','module.exports={'+exports+'};'))
(HERE/'row-compiler.mjs').write_text(source.replace('__EXPORTS__','export {'+exports+'};'))

faq_link=[True,'mywellness','mywellness-r1','faqs.faq-5.answer','','Studio details and directions','https://www.matrixmassage.net/about-5#ma-visit','Existing release-4 FAQ visit link. Manual input remains inert until the adapter is connected.']
delta={'status':'PREPARED / ROOT REVIEW AND FRESH PRECONDITION READ REQUIRED / NO REMOTE WRITES',
 'spreadsheetId':'1-DYTaszxSVyB5q4cCQxQaDNeEVuVkEa3bmxyhpVzoUg','sheetId':731260609,'rangeStartRow':438,
 'existingRecordCount':433,'expectedOriginalKeysSha256':digest([r[:4] for r in current]),'expectedOriginalKeysHashMethod':'SHA-256 of UTF-8 JSON.stringify(normalized current433 rows mapped to columns A:D); no whitespace',
 'expectedOriginalKeys':[r[:4] for r in current],'additionsRows':additions,'updates':updates,'newTotalRecords':len(proposed),'appendEndRow':437+len(additions),
 'preserveConcurrentValueEdits':147,'preserveAllNotes':True,'sourceConflictsPreserved':conflicts,
 'linksState':{'sheetId':731260610,'status':'PRESERVE EXISTING DISABLED ROW5; DO NOT APPEND OR ENABLE DURING CONTENT UPDATE','existingRow5':[False,'mywellness','mywellness-r1','faqs.faq-5.answer','','Studio details and directions','https://www.matrixmassage.net/about-5#ma-visit','Reference for the published-page source. Remains disabled; no Sheet link adapter is connected.'],
  'laterConnectionStep':{'range':"'MyWellness Links'!A5",'before':False,'after':True,'precondition':'Only at the separately verified native/pipeline connection checkpoint: reread the complete logical row, preserve Notes, require the exact intended field/phrase/destination, verify all installed dependencies, then apply this single enable cell and read back. If it is already TRUE, verify instead of repeating. Do not enable as part of the content import.'},
  'staticDefault':'The local static candidate retains the source FAQ link for parity. Live compilePublicView honors the actual view.links and supplies no hidden fallback link.'},
 'metadataUpdateProposal':{'row':3,'column':1,'before':CURRENT[2][0],'after':'Edit Value (E) and Photo alt (F); keep Page, Version, Field and Type stable. 542 fields preserve current records and cover Family Care, ecosystem, images, links, appearance and Health & Wellness menu controls. Manual sync only until the new adapter is connected.','applyOnlyAfter':'All proposed content additions and guarded stale-seed updates are saved and read-back verified.'}}
saved_receipt=HERE/'SAVED-SHEET-READBACK-AUDIT.json'
if saved_receipt.exists():
    saved=json.loads(saved_receipt.read_text())
    if saved.get('status')=='PASS' and saved.get('savedRowsSha256')==digest(proposed):
        delta.update({'status':'SAVED / ALL542ROWSx7COLUMNS READ-BACK VERIFIED / DO NOT REPLAY CONTENT UPDATE','completed':True,'completedEvidence':'SAVED-SHEET-READBACK-AUDIT.json; verified original root readback hash retained'})
dump(HERE/'sheet-import-delta.json',delta)
dump(HERE/'field-manifest.json',manifest)
dump(HERE/'candidate-content-rows.json',proposed)
dump(HERE/'candidate-link-rows.json',[faq_link])
dump(HERE/'source-conflicts.json',conflicts)
dump(HERE/'baseline-current-433-rows.json',current)
dump(HERE/'field-coverage.json',{'sourceCommit':'a4a165837b4cda20bbf901f02e5acb9564b1c89e','rows':len(proposed),'active':sum(d['status']=='active' for d in manifest),'reserved':sum(d['status']=='reserved' for d in manifest),'additions':len(additions),'staleSeedUpdates':len(updates),'concurrentConflictsPreserved':conflicts,'fields':manifest})
print(json.dumps({'records':len(proposed),'additions':len(additions),'updates':len(updates),'conflicts':len(conflicts),'active':sum(d['status']=='active' for d in manifest)}))
