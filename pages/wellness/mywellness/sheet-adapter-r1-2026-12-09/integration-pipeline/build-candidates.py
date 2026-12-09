"""Build only the reviewed current-release4 adapter; no live calls or writes."""
from pathlib import Path
import hashlib
import json
import difflib

HERE=Path(__file__).resolve().parent
ROOT=HERE.parent
INTEGRATION=ROOT/'integration'
sha=lambda data: hashlib.sha256(data).hexdigest()

def put(path,text):
    file=HERE/path;file.parent.mkdir(parents=True,exist_ok=True);file.write_text(text,encoding='utf-8')

archived=json.loads((HERE/'ARCHIVED_BASELINE_MANIFEST.json').read_text())
for name,entry in archived['files'].items():
    if sha((HERE/'baseline'/name).read_bytes())!=entry['sha256']:
        raise SystemExit('Archived baseline hash mismatch: '+name)

manifest=json.loads((INTEGRATION/'field-manifest.json').read_text())
if isinstance(manifest,dict):manifest=manifest['fields']
known_kinds={'bool','checkout','cta','font','group','id','lines','money','order','period','photo','photoRequired','required','sectionType','slug','text','color','opacity'}
fields={}
for item in manifest:
    if item['field'] in fields:raise SystemExit('Duplicate source field.')
    if item['kind'] not in known_kinds:raise SystemExit('Unreviewed source kind: '+str(item['kind']))
    definition={k:item[k] for k in ['type','kind','required','status','min','max','enum','maxLength'] if k in item}
    if 'allowedValues' in item:definition['enum']=item['allowedValues']
    if 'allowed' in item:definition['enum']=item['allowed']
    fields[item['field']]=definition
if not fields or 'copy.seoTitle' not in fields:raise SystemExit('Missing source field definitions.')
defaults=json.loads((INTEGRATION/'compiled-content.json').read_text())
if defaults.get('schemaVersion')!=2 or not isinstance(defaults.get('fields'),dict):raise SystemExit('Expected flat schemaVersion2 source.')

approved_logo='https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@081916e87081c01eb5a6a90764a70fa856d14eae/pages/wellness/mywellness-public/review-3-turquoise-2026-12-09/assets/matrix-wellness-gold-original.png'
approved_room='https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@6707c3cadc068d9c4bd20d34fb83a23dfb1c288a/pages/home/performance-2026-11-09/room-1200.webp'
approved_assets={}
for field,definition in fields.items():
    value=defaults['fields'].get(field,'')
    if definition['type']=='PHOTO' and value and not value.startswith('https://static.wixstatic.com/media/'):
        if value not in [approved_logo,approved_room]:raise SystemExit('Unreviewed non-Wix image asset: '+field)
        approved_assets[field]=[value]
helper=(HERE/'MyWellnessPages.template.gs').read_text()
for marker,data in [('__FIELD_MANIFEST__',fields),('__APPROVED_ASSETS__',approved_assets)]:
    if helper.count(marker)!=1:raise SystemExit('Template marker mismatch: '+marker)
    helper=helper.replace(marker,json.dumps(data,separators=(',',':')))
put(Path('candidate/google/MyWellnessPages.gs'),helper)

changes=[]
def record(name,target,states):
    put(Path('candidate')/name,target)
    acceptable=[]
    for label,before,replacements in states:
        derived=before
        for old,new in replacements:
            if derived.count(old)!=1:raise SystemExit('Exact patch is not unique: '+name+'/'+label)
            derived=derived.replace(old,new,1)
        if derived!=target:raise SystemExit('Patch output does not match reviewed target: '+name+'/'+label)
        acceptable.append({'label':label,'sha256':sha(before.encode()),'bytes':len(before.encode()),
            'action':'ALREADY_MATCHES_TARGET' if before==target else 'APPLY_EXACT_REPLACEMENTS',
            'replacements':[{'before':a,'after':b} for a,b in replacements]})
        patch=''.join(difflib.unified_diff(before.splitlines(True),target.splitlines(True),fromfile=label+'/'+name,tofile='candidate/'+name))
        if patch:put(Path('patches')/(label+'__'+name.replace('/','__')+'.patch'),patch)
    changes.append({'path':name,'candidateSha256':sha(target.encode()),'candidateBytes':len(target.encode()),'acceptedCurrentStates':acceptable})

name='google/LandingPages.gs'
baseline=(HERE/'baseline'/name).read_text()
hooks=[("function matrixLandingEdit_(e){\n  const name=e.range.getSheet().getName();",
        "function matrixLandingEdit_(e){\n  if(typeof matrixMyWellnessEditV1_==='function'&&matrixMyWellnessEditV1_(e))return true;\n  const name=e.range.getSheet().getName();"),
       ('  return MATRIX_LANDING_CORE_V1.cleanSnapshot(s);',
        "  if(typeof matrixMyWellnessAppendV1_==='function')matrixMyWellnessAppendV1_(ss,s);\n  return MATRIX_LANDING_CORE_V1.cleanSnapshot(s);")]
target=baseline
for old,new in hooks:target=target.replace(old,new,1)
known=(HERE/'known-previous-candidates'/name).read_text()
if known!=target:raise SystemExit('Previous landing hooks differ from the reviewed unchanged hooks.')
record(name,target,[('archived-installed',baseline,hooks),('previous-known-hooks',known,[])])

name='wix/backend/matrixLandingProtocol.js'
baseline=(HERE/'baseline'/name).read_text();known=(HERE/'known-previous-candidates'/name).read_text()
old="const REGISTRY = Object.freeze({'holiday-gifts':'https://www.matrixmassage.net/christmas-holiday-gifts-salem-wi','black-friday':'https://www.matrixmassage.net/black-friday-deals-salem-wi','cyber-monday':'https://www.matrixmassage.net/cyber-monday-spa-deals-salem-wi'});"
new=old[:-3]+",'mywellness':'https://www.matrixmassage.net/health-wellness'});"
previous=new.replace('/health-wellness','/mywellness')
target=baseline.replace(old,new,1)
record(name,target,[('archived-installed',baseline,[(old,new)]),('previous-known-route',known,[(previous,new)])])

name='wix/backend/matrixLandingPages.web.js'
baseline=(HERE/'baseline'/name).read_text();known=(HERE/'known-previous-candidates'/name).read_text()
append="""
// Current MyWellness hub uses the same trusted snapshot reader, hardcoded mode
// and page. No caller chooses a private version, future clock or entitlement.
async function readMyWellnessV1(mode){
  const view=await readLandingPage('mywellness',mode);
  if(!view||view.page!=='mywellness'||view.version!=='mywellness-r1'||!view.fields||Array.isArray(view.fields)||typeof view.fields!=='object'||(view.offers&&view.offers.length))return null;
  // The shared reader's historical fallback is Holiday-specific. Its page check
  // above prevents it from entering the public MyWellness response.
  return {page:view.page,version:view.version,fields:view.fields,links:view.links||[],offers:[],seoTitle:view.seoTitle,seoDescription:view.seoDescription,serverNow:view.serverNow};
}
export const activeMyWellness=webMethod(Permissions.Anyone,()=>readMyWellnessV1('live'));
export const previewMyWellness=webMethod(Permissions.Admin,()=>readMyWellnessV1('preview'));
"""
target=baseline+append
record(name,target,[('archived-saved-web-module',baseline,[(baseline,target)]),('previous-known-web-module',known,[(known,target)])])

known_helper=(HERE/'known-previous-candidates/google/MyWellnessPages.gs').read_bytes()
put(Path('PATCH_MANIFEST.json'),json.dumps({'state':'PREPARED_INACTIVE_CURRENT_RELEASE4_NOT_INSTALLED',
    'sourceDesignCommit':'a4a165837b4cda20bbf901f02e5acb9564b1c89e',
    'latestPublishedRelease':1688,'currentRendererCommit':'338325d5497821203e93beb319b51d73081c4e09',
    'currentRendererSha256':'10a266de6fd87a6dd781db53413390f576cdda175fe3d3071c5ece92d088908c',
    'page':'mywellness','version':'mywellness-r1','canonical':'https://www.matrixmassage.net/health-wellness',
    'schemaVersion':2,'fieldCount':len(fields),'requiredFields':sum(f.get('required',True) for f in fields.values()),
    'fieldManifestSha256':sha((INTEGRATION/'field-manifest.json').read_bytes()),
    'helper':{'path':'google/MyWellnessPages.gs','candidateSha256':sha(helper.encode()),'candidateBytes':len(helper.encode()),'sourceEnabled':False,'enabledOnlySha256':sha(helper.replace('sourceEnabled:false,','sourceEnabled:true,',1).encode()),
        'knownPreviousSavedSha256':sha(known_helper),'knownPreviousSavedBytes':len(known_helper),
        'installationRule':'Fresh-read exact existing file; replace only recognized saved source, create only if verified absent; stop on any other source. Never add a duplicate helper.'},
    'existingFileChanges':changes,
    'freshReadsRequired':['google/MatrixPromotions.gs','google/LandingPages.gs','google/LandingPageCore.gs','google/MyWellnessPages.gs (or observed absent)','wix/backend/matrixLandingProtocol.js','wix/backend/matrixLandingPages.js','wix/backend/matrixLandingPages.web.js'],
    'preserved':['Existing snapshot namespaces and collection','Current modes, Control gates, triggers and OAuth scopes','Existing legacy source rows and order','Square receipts, price authority and DISABLE_BOOKING','Current release4 thirteen-card design and opening-soon SMS launch state'],
    'activation':'Not performed. sourceEnabled:false remains until matching backend, current page and release ordering are verified.'},indent=2)+'\n')

modules={}
for source,target in [(INTEGRATION/'row-compiler.mjs','matrixMyWellnessContentCompiler.js'),(ROOT/'matrixMyWellnessTemplates.js','matrixMyWellnessTemplates.js'),(HERE/'matrixMyWellnessData.js','matrixMyWellnessData.js'),(HERE/'matrixMyWellnessMenu.js','matrixMyWellnessMenu.js')]:
    text=source.read_text();put(Path('candidate/wix/public')/target,text);modules[target]={'sha256':sha(text.encode()),'bytes':len(text.encode()),'source':str(source.relative_to(ROOT))}
fallback='// Reviewed current master fields and release4 additions; initial outage only.\nexport const myWellnessFallback=Object.freeze('+json.dumps(defaults,separators=(',',':'),ensure_ascii=False)+');\n'
put(Path('candidate/wix/public/matrixMyWellnessFallback.js'),fallback)
modules['matrixMyWellnessFallback.js']={'sha256':sha(fallback.encode()),'bytes':len(fallback.encode()),'source':'integration/compiled-content.json'}
page=(HERE/'WIX_PAGE_CODE.js').read_text();put(Path('candidate/wix/page/WIX_PAGE_CODE.js'),page)
# The current released masterPage remains the exact native fallback. Only
# imports, the async onReady marker and one bounded refresh block are additive.
master=(HERE/'baseline/wix/masterPage.js').read_text()
if sha(master.encode())!='538e05928ecdf78b2d6bb00c8e837f0dc0cbbccefce66bf1fa5c37c4652b7d72':raise SystemExit('Current R4 masterPage hash mismatch.')
nav_imports="import {loadMyWellnessConfig} from 'public/matrixMyWellnessData';\nimport {buildMyWellnessMenuItems,replaceMyWellnessMenuChildren} from 'public/matrixMyWellnessMenu';\n"
nav_hook='  } catch (error) { console.error("Navigation menu setup failed", error); }\n});'
nav_updates=[("import wixWindowFrontend from 'wix-window-frontend';\n", "import wixWindowFrontend from 'wix-window-frontend';\n"+nav_imports),("$w.onReady(function () {","$w.onReady(async function () {"),(nav_hook,nav_hook[:-4]+(HERE/'NAVIGATION_REFRESH.fragment.js').read_text()+"});")]
nav=master
for before,after in nav_updates:
    if nav.count(before)!=1:raise SystemExit('Native menu patch is not unique.')
    nav=nav.replace(before,after,1)
put(Path('candidate/wix/masterPage.js'),nav)
nav_diff=''.join(difflib.unified_diff(master.splitlines(True),nav.splitlines(True),fromfile='release1688/masterPage.js',tofile='candidate/masterPage.js'))
put(Path('patches/release1688__wix__masterPage.js.patch'),nav_diff)
put(Path('NAVIGATION_PATCH_MANIFEST.json'),json.dumps({'state':'PREPARED_NOT_INSTALLED','sourceRelease':1688,
    'sourceCommit':'a4a165837b4cda20bbf901f02e5acb9564b1c89e','nativeSourceSha256':sha(master.encode()),
    'candidateSha256':sha(nav.encode()),'candidateBytes':len(nav.encode()),
    'sourcePage':'/health-wellness','sourceEnabled':False,
    'publicModules':['matrixMyWellnessData.js','matrixMyWellnessContentCompiler.js','matrixMyWellnessMenu.js'],
    'replacements':[{'before':a,'after':b} for a,b in nav_updates],
    'preserved':'Original MATRIX_MENU, every initial alias label/order/destination, footer HTML and non-health menu roots byte-for-byte. Defaults match all15children. No public vendor paths.',
    'visibility':'Hide a card alias when its navigation toggle, actual service visibility or current service group section visibility is false. All-options keeps the hub destination.',
    'installationRule':'Fresh-read current masterPage. Apply only if exact released SHA matches, or verify exact candidate is already saved; otherwise STOP. Never replace newer native code with this baseline.'},indent=2)+'\n')
put(Path('PUBLIC_MODULES_MANIFEST.json'),json.dumps({'state':'PREPARED_NOT_INSTALLED','schemaVersion':2,'pageKey':'hub',
    'rendererSourceCommit':'eafdb345401e8ef705fc6a3d1ae968b2d3ddfe0b',
    'rendererSourceUrl':'https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@eafdb345401e8ef705fc6a3d1ae968b2d3ddfe0b/pages/wellness/mywellness/sheet-adapter-r1-2026-12-09/renderer.js',
    'rendererSha256':'1b764b71cc5e18ce76493c46e3d434ce9eb2b8c17e8dce304ac16ad65c00347a','rendererBytes':189735,
    'route':'/health-wellness','nativePageIdentity':'apwgk','publishedBaseline':1688,
    'nativeIdentitySource':'https://docs.google.com/document/d/1rVf3qD4GMxLQms2ShNF4F9bMr0Myb8XQgbwc_Ren6Kw/edit',
    'componentId':'comp-mxg7j9ie','containingSectionId':'comp-mxg7i8b3','elementId':'matrixMyWellnessPage','tagName':'matrix-mywellness-page',
    'createPage':False,'leafPages':'OUT_OF_SCOPE','modules':modules,'pageCodeSha256':sha(page.encode()),
    'pollMilliseconds':30000,'readTimeoutMilliseconds':10000,'sharedReaderCacheMilliseconds':25000,
    'navigationCandidateSha256':sha(nav.encode()),
    'faqParity':'Shared renderFaqSchema from current renderer; old own FAQ IDs removed; unrelated schema preserved',
    'enrollment':'Opening soon; SMS CTAs; no charge or entitlement operation'},indent=2)+'\n')
print(json.dumps({'state':'PREPARED_INACTIVE','fieldCount':len(fields),'helperSha256':sha(helper.encode()),'pageCodeSha256':sha(page.encode())}))
