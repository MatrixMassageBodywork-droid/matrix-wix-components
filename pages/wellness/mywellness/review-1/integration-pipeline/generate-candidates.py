"""Generate additive, disabled candidates from hash-verified saved source.

This only reads/writes local package files. It never connects to an application.
Run after the adjacent integration/field-manifest.json is frozen.
"""
from pathlib import Path
import hashlib
import json
import difflib
import shutil

HERE = Path(__file__).resolve().parent
REVIEW = HERE.parent
AUDIT = Path('/workspace/scratch/824c953c8bd9/sheet-integration-audit')
R1476 = AUDIT / 'current-verified/release1476/coverage/installed'
R1485 = AUDIT / 'current-verified/release1485/luxe-schedule'
SOURCES = {
    'google/MatrixPromotions.gs': (R1476 / 'google/MatrixPromotions.gs', '99d6357b22d6be0757a693e79bce7c1e865d8048ea2fadb43c0b1e771971cd95', '1476 installed/native-readback receipt'),
    'google/LandingPages.gs': (R1476 / 'google/LandingPages.gs', 'fd0659139667be93657cd6a6dc5a6ff4d8f6f1208f61fe782ee455e0dc014818', '1476 installed/native-readback receipt'),
    'google/LandingPageCore.gs': (R1485 / 'candidate-google/LandingPageCore.gs', 'a1583da7096f847dd3f535fe523ecef4290a61a80a13a4bc1caf2d46d6cdfb75', '1485 Google core correction/native-readback receipt'),
    'wix/backend/matrixLandingProtocol.js': (R1476 / 'wix/backend/matrixLandingProtocol.js', '8feecc11ab455abc96eb23dc22283477d60bc8bf9536080bf96a6bf404363a36', '1476 installed/native-readback; preserved in1485'),
    'wix/backend/matrixLandingPages.js': (R1476 / 'wix/backend/matrixLandingPages.js', '5994a1d0f050d2c58190fc6b8920909e5997330ec89db0674c8c0134d892efc9', '1476 installed/native-readback receipt'),
    'wix/backend/matrixLandingCore.js': (R1485 / 'candidate-wix/backend/matrixLandingCore.js', '898ddf1b268ee78b5d9d17f614a4a11b21e1334c3322ef7b061e8870af9787d9', '1485 installed/native-readback and final release receipt'),
    'wix/backend/matrixLandingPages.web.js': (AUDIT / 'wix/backend/matrixLandingPages.web.js', 'f920b7990075d9be5978a0260d278b92b3d0b621c40757250765aeb5842226fe', '1462 saved source; later1476/1485 packages do not replace it; fresh capture REQUIRED'),
}

def digest(data):
    return hashlib.sha256(data).hexdigest()

def save(name, text):
    target = HERE / name
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(text, encoding='utf-8')

baseline = {}
for name, (source, expected, authority) in SOURCES.items():
    local = HERE / 'baseline' / name
    data = local.read_bytes() if local.exists() else source.read_bytes()
    if digest(data) != expected:
        raise SystemExit('Baseline drift: ' + name)
    local.parent.mkdir(parents=True, exist_ok=True)
    local.write_bytes(data)
    baseline[name] = {'sha256': expected, 'bytes': len(data), 'authority': authority}

field_input = (REVIEW / 'integration/field-manifest.json').read_bytes()
field_list = json.loads(field_input)
fields = {f['field']: {'type': f['type'], 'kind': f['kind']} for f in field_list}
if len(fields) != len(field_list) or not fields:
    raise SystemExit('Duplicate/missing MyWellness field manifest.')
if 'copy.seoTitle' not in fields or 'copy.seoDescription' not in fields:
    raise SystemExit('Missing required MyWellness SEO fields.')
helper = (HERE / 'MyWellnessPages.template.gs').read_text()
if helper.count('__FIELD_MANIFEST__') != 1:
    raise SystemExit('Unexpected helper template.')
helper = helper.replace('__FIELD_MANIFEST__', json.dumps(fields, separators=(',', ':')))
save('candidate/google/MyWellnessPages.gs', helper)

changes = []

def change(name, replacements):
    before = (HERE / 'baseline' / name).read_text()
    after = before
    for old, new in replacements:
        if after.count(old) != 1:
            raise SystemExit('Replacement must match exactly once: ' + name)
        after = after.replace(old, new, 1)
    save('candidate/' + name, after)
    patch = ''.join(difflib.unified_diff(before.splitlines(True), after.splitlines(True),
                                      fromfile='baseline/' + name, tofile='candidate/' + name))
    save('patches/' + name.replace('/', '__') + '.patch', patch)
    changes.append({'path': name, 'baselineSha256': digest(before.encode()),
                    'candidateSha256': digest(after.encode()), 'baselineBytes': len(before.encode()),
                    'candidateBytes': len(after.encode()),
                    'replacements': [{'before': a, 'after': b} for a, b in replacements]})

change('google/LandingPages.gs', [
    ("function matrixLandingEdit_(e){\n  const name=e.range.getSheet().getName();",
     "function matrixLandingEdit_(e){\n  if(typeof matrixMyWellnessEditV1_==='function'&&matrixMyWellnessEditV1_(e))return true;\n  const name=e.range.getSheet().getName();"),
    ('  return MATRIX_LANDING_CORE_V1.cleanSnapshot(s);',
     "  if(typeof matrixMyWellnessAppendV1_==='function')matrixMyWellnessAppendV1_(ss,s);\n  return MATRIX_LANDING_CORE_V1.cleanSnapshot(s);")
])

registry_before = "const REGISTRY = Object.freeze({'holiday-gifts':'https://www.matrixmassage.net/christmas-holiday-gifts-salem-wi','black-friday':'https://www.matrixmassage.net/black-friday-deals-salem-wi','cyber-monday':'https://www.matrixmassage.net/cyber-monday-spa-deals-salem-wi'});"
registry_after = registry_before[:-3] + ",'mywellness':'https://www.matrixmassage.net/mywellness'});"
change('wix/backend/matrixLandingProtocol.js', [(registry_before, registry_after)])

web_before = (HERE / 'baseline/wix/backend/matrixLandingPages.web.js').read_text()
web_append = """
// One source record serves the public hub and the reviewed service views.
// No caller-selected mode, private version, clock, receipt or enrollment status.
async function readMyWellnessV1(mode){
  const view=await readLandingPage('mywellness',mode);
  // The shared reader's historical fallback is Holiday-specific. Never expose it
  // as MyWellness content, and never pass commercial offer rows into this page.
  if(!view||view.page!=='mywellness'||view.version!=='mywellness-r1'||!view.fields||Array.isArray(view.fields)||typeof view.fields!=='object'||(view.offers&&view.offers.length))return null;
  return {page:view.page,version:view.version,fields:view.fields,links:view.links||[],offers:[],seoTitle:view.seoTitle,seoDescription:view.seoDescription,serverNow:view.serverNow};
}
export const activeMyWellness=webMethod(Permissions.Anyone,()=>readMyWellnessV1('live'));
export const previewMyWellness=webMethod(Permissions.Admin,()=>readMyWellnessV1('preview'));
"""
change('wix/backend/matrixLandingPages.web.js', [(web_before, web_before + web_append)])

save('BASELINE_MANIFEST.json', json.dumps({'state': 'ARCHIVED_SOURCE_VERIFIED_NOT_FRESH_NATIVE_CAPTURE',
    'asOf': '2026-12-09', 'files': baseline,
    'freshReadBeforeInstall': ['google/MatrixPromotions.gs','google/LandingPages.gs','google/LandingPageCore.gs',
                              'wix/backend/matrixLandingProtocol.js','wix/backend/matrixLandingPages.js',
                              'wix/backend/matrixLandingPages.web.js'],
    'additionalCoreParity': 'Verify matrixLandingCore.js hash898ddf1b268ee78b5d9d17f614a4a11b21e1334c3322ef7b061e8870af9787d9 when existing core parity is not otherwise proven.'}, indent=2) + '\n')
save('PATCH_MANIFEST.json', json.dumps({'state': 'PREPARED_DISABLED_NOT_INSTALLED',
    'fieldManifestSha256': digest(field_input), 'fieldCount': len(fields),
    'newFile': {'path': 'google/MyWellnessPages.gs', 'sha256': digest(helper.encode()), 'bytes': len(helper.encode()), 'sourceEnabled': False},
    'existingFileChanges': changes,
    'preserved': ['Existing routes and snapshot namespaces','Existing endpoint/collection/secrets','All current modes and Control gates','Existing triggers/OAuth scopes/coordinator','Seasonal receipts and DISABLE_BOOKING policy','All legacy source rows and current homepage/header/footer'],
    'activation': {'blockedUntil': 'Matching backend registry/webmethods and native page/access dependencies are installed and verified; public release remains outside this draft-build scope',
        'file': 'google/MyWellnessPages.gs', 'before': 'sourceEnabled:false,', 'after': 'sourceEnabled:true,',
        'expectedOccurrenceCount': 1, 'notPerformed': True}}, indent=2) + '\n')

# New public modules are derived artifacts of the reviewed UI/row compiler.
# They are not a second editorial source; the default object is an outage fallback.
new_public = {}
for source_name, target_name in [
    ('integration/row-compiler.mjs', 'matrixMyWellnessContentCompiler.js'),
    ('matrixMyWellnessTemplates.js', 'matrixMyWellnessTemplates.js')
]:
    source = REVIEW / source_name
    if not source.exists():
        raise SystemExit('Required UI/compiler module is not ready: ' + source_name)
    data = source.read_text()
    save('candidate/wix/public/' + target_name, data)
    new_public[target_name] = {'source': source_name, 'sha256': digest(data.encode())}
defaults = json.loads((REVIEW / 'content.json').read_text())
default_source = '// Reviewed initial-outage fallback; live content comes from the master Sheet.\nexport const myWellnessDefaults=Object.freeze(' + json.dumps(defaults, separators=(',', ':'), ensure_ascii=False) + ');\n'
save('candidate/wix/public/matrixMyWellnessDefaults.js', default_source)
new_public['matrixMyWellnessDefaults.js'] = {'source':'content.json', 'sha256':digest(default_source.encode())}
save('candidate/wix/page/WIX_PAGE_CODE.js', (HERE / 'WIX_PAGE_CODE.js').read_text())
body = (REVIEW / 'body.html').read_text()
faqs = [f for f in defaults['faqs'] if f.get('visible', True)]
faqs.sort(key=lambda x: x['order'])
faq = {'@context':'https://schema.org','@type':'FAQPage','@id':'https://www.matrixmassage.net/mywellness#faq',
       'mainEntity':[{'@type':'Question','name':f['question'],'acceptedAnswer':{'@type':'Answer','text':f['answer']}} for f in faqs]}
meta = [{'name':'description','content':defaults['copy']['seoDescription']},
        {'property':'og:title','content':defaults['copy']['seoTitle']},
        {'property':'og:description','content':defaults['copy']['seoDescription']},
        {'name':'twitter:title','content':defaults['copy']['seoTitle']},
        {'name':'twitter:description','content':defaults['copy']['seoDescription']}]
static_code = '''// STATIC DRAFT ONLY: reviewed build5 marketing proof; Sheet feed is not connected.
// Install on the newly created hub page only. No backend/public-module imports,
// external fetch, checkout enablement, customer writes or portal entitlement.
import wixSeoFrontend from 'wix-seo-frontend';
const originalMeta=Array.isArray(wixSeoFrontend.metaTags)?wixSeoFrontend.metaTags:[];
const originalStructured=Array.isArray(wixSeoFrontend.structuredData)?wixSeoFrontend.structuredData:[];
const ownMeta=new Set(['description','og:title','og:description','twitter:title','twitter:description']);
const OWN_FAQ_ID='https://www.matrixmassage.net/mywellness#faq';
function preserveUnrelatedSchema(items){
  return items.flatMap(item=>{
    if(item&&item['@id']===OWN_FAQ_ID)return [];
    if(item&&Array.isArray(item['@graph']))return [{...item,'@graph':preserveUnrelatedSchema(item['@graph'])}];
    return [item];
  });
}
const DRAFT_BODY=__BODY__;
const DRAFT_FAQ=__FAQ__;
$w.onReady(async function(){
  const element=$w('#matrixMyWellnessPage');
  element.setAttribute('page-key','hub');
  element.seoMarkup=DRAFT_BODY;
  // Visible markup comes from the matching immutable build5 renderer's embedded
  // reviewed config. Do not attach the future live adapter before its dependencies.
  await Promise.allSettled([
    wixSeoFrontend.setTitle(__TITLE__),
    wixSeoFrontend.setMetaTags([...originalMeta.filter(t=>!ownMeta.has(t.name||t.property)),...__META__]),
    wixSeoFrontend.setStructuredData([...preserveUnrelatedSchema(originalStructured),DRAFT_FAQ])
  ]);
});
'''.replace('__BODY__', json.dumps(body, ensure_ascii=False)).replace('__FAQ__',json.dumps(faq,ensure_ascii=False)).replace('__TITLE__',json.dumps(defaults['copy']['seoTitle'],ensure_ascii=False)).replace('__META__',json.dumps(meta,ensure_ascii=False))
save('WIX_PAGE_CODE_STATIC_DRAFT.js', static_code)
save('candidate/wix/page/WIX_PAGE_CODE_STATIC_DRAFT.js',static_code)
save('STATIC_DRAFT_MANIFEST.json',json.dumps({'state':'STATIC_DRAFT_ONLY_NOT_SHEET_CONNECTED',
    'pageKey':'hub','requiredElementId':'matrixMyWellnessPage','tagName':'matrix-mywellness-page',
    'pageCodeSha256':digest(static_code.encode()),'pageCodeBytes':len(static_code.encode()),
    'bodySha256':digest(body.encode()),'rendererSha256':digest((REVIEW/'renderer.js').read_bytes()),
    'rendererBytes':len((REVIEW/'renderer.js').read_bytes()),'faqQuestions':len(faqs),
    'usesOnlyBuiltInWixImport':True,'externalFetch':False,'noUninstalledImports':True},indent=2)+'\n')
bindings = [{'pageKey':'hub', 'url':'https://www.matrixmassage.net/mywellness'}] + [
    {'pageKey': s['id'], 'url': 'https://www.matrixmassage.net'+s['slug']} for s in defaults['services']
]
save('ROUTE_BINDINGS.json', json.dumps({'state':'PROPOSED_NATIVE_ROUTES_NOT_INSTALLED',
    'elementId':'matrixMyWellnessPage','tagName':'matrix-mywellness-page',
    'contentAttribute':'content','pageAttribute':'page-key','snapshotPage':'mywellness',
    'snapshotVersion':'mywellness-r1','bindings':bindings},indent=2)+'\n')
save('PUBLIC_MODULES_MANIFEST.json',json.dumps({'status':'PREPARED_NOT_INSTALLED',
    'modules':new_public,'pageCodeSha256':digest((HERE/'WIX_PAGE_CODE.js').read_bytes()),
    'browserPollingMilliseconds':30000,'browserReadTimeoutMilliseconds':10000,
    'sheetCannotEnableCheckout':True,'structuredData':'Hub FAQPage derives from the same current visible, ordered config.faqs; hidden FAQ section and service pages omit it. Unrelated existing schema is preserved.',
    'apiReferences':['https://dev.wix.com/docs/velo/apis/wix-seo-frontend/set-structured-data','https://dev.wix.com/docs/velo/apis/wix-seo-frontend/structured-data']},indent=2)+'\n')
print(json.dumps({'status':'PREPARED_DISABLED','fieldCount':len(fields),'patchedExistingFiles':len(changes),
                  'helperSha256':digest(helper.encode())}))
