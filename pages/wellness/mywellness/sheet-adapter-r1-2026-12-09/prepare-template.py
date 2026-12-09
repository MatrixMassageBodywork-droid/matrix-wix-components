"""Extract a lossless, trusted template and typed binding map from pinned release-4.
This does not modify release-4 or write any remote system.
"""
import html, json, pathlib, re
from html.parser import HTMLParser

P=pathlib.Path(__file__).resolve().parent
SOURCE=P/'reference/release4'
body=(SOURCE/'body.html').read_text()
VOID={'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}

class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.root={'tag':'#root','open':'','close':'','attrs':{},'children':[]}
        self.stack=[self.root]
    def handle_starttag(self,tag,attrs):
        node={'tag':tag,'open':self.get_starttag_text(),'close':'','attrs':dict(attrs),'children':[]}
        self.stack[-1]['children'].append(node)
        if tag not in VOID:self.stack.append(node)
    def handle_startendtag(self,tag,attrs):
        node={'tag':tag,'open':self.get_starttag_text(),'close':'','attrs':dict(attrs),'children':[]}
        self.stack[-1]['children'].append(node)
    def handle_endtag(self,tag):
        if self.stack[-1]['tag']!=tag:raise ValueError(('unbalanced trusted source',tag,self.stack[-1]['tag']))
        self.stack[-1]['close']='</'+tag+'>';self.stack.pop()
    def handle_data(self,data):self.stack[-1]['children'].append(data)
    def handle_entityref(self,name):self.handle_data('&'+name+';')
    def handle_charref(self,name):self.handle_data('&#'+name+';')
    def handle_comment(self,data):self.handle_data('<!--'+data+'-->')

parser=Parser();parser.feed(body);root=parser.root
def raw(n):return n if isinstance(n,str) else n['open']+''.join(raw(c) for c in n['children'])+n['close']
assert raw(root)==body,'Lossless parser differs from source'
def nodes(n):
    if isinstance(n,dict):
        yield n
        for c in n['children']:yield from nodes(c)
def matches(n,tag=None,cls=None,id=None,attr=None):
    return isinstance(n,dict) and (not tag or n['tag']==tag) and (not cls or cls in (n['attrs'].get('class') or '').split()) and (not id or n['attrs'].get('id')==id) and (not attr or attr in n['attrs'])
def many(n,**q):return [x for x in nodes(n) if matches(x,**q)]
def one(n,**q):
    found=many(n,**q)
    if len(found)!=1:raise ValueError(('selector not unique',q,len(found)))
    return found[0]
def children(n,**q):return [x for x in n['children'] if matches(x,**q)]
def txt(n):
    if isinstance(n,str):return html.unescape(n)
    if n['tag']=='br':return ' '
    return ''.join(txt(c) for c in n['children'])
def clean(v):return re.sub(r'\s+',' ',str(v)).strip()

values={};bindings=[]
def value(field,val):
    if field in values and values[field]!=val:raise ValueError(('field inconsistent',field,values[field],val))
    values[field]=val
def text(n,field,val=None):
    val=clean(txt(n)) if val is None else val
    n['textField']=field;n['sourceText']=val;value(field,val)
    bindings.append({'field':field,'kind':'text','tag':n['tag']})
def attr(n,key,field,kind='url'):
    n.setdefault('attrFields',{})[key]={'field':field,'kind':kind}
    value(field,n['attrs'].get(key) or '')
    bindings.append({'field':field,'kind':'attribute','attribute':key})
def first_text(n,field,val,suffix=''):
    for i,c in enumerate(n['children']):
        if isinstance(c,str) and clean(c):
            n['children'][i]={'tag':'#binding','open':'','close':'','attrs':{},'children':[], 'textField':field,'sourceText':val,'original':c,'suffix':suffix}
            value(field,val);bindings.append({'field':field,'kind':'text-fragment'});return
    raise ValueError(('no text child',field))
def record(n,prefix,order):
    n['record']=prefix;value(prefix+'.visible',True);value(prefix+'.order',order)
def collection(n):n['collection']=True
def rich_text(n,field):
    text(n,field);n['rich']=True;n['inlineOwned']=bool(many(n,tag='a'))

page=one(root,cls='matrix-mywellness');collection(page)
hero=one(root,cls='mw-hero');record(hero,'sections.hero',0)
hero_inner=one(hero,cls='mw-hero-inner')
text(one(hero,cls='mw-logo-fallback'),'copy.logoFallback')
logo=one(hero,attr='data-approved-logo');attr(logo,'src','assets.logo','asset');attr(logo,'alt','assets.logo.alt','text')
text(one(hero,cls='mw-kicker'),'copy.heroEyebrow')
text(one(hero,tag='h1'),'copy.heroTitle')
rich_text(one(hero,cls='mw-lead'),'copy.heroLead')
intro=[n for n in children(hero_inner,tag='p') if not n['attrs'].get('class')][0]
rich_text(intro,'copy.heroIntro')
for node,prefix in zip(many(hero,tag='a'),['copy.heroPrimary','copy.heroSecondary']):
    text(node,prefix+'Label');attr(node,'href',prefix+'Href')
text(one(hero,attr='data-hero-toggle'),'copy.heroPauseLabel')
value('copy.heroResumeLabel','Resume water');value('copy.playLabel','Play')
strip=one(root,cls='mw-strip');record(strip,'sections.strip',5)
for n,key in zip(children(strip,tag='span'),['One','Two','Three']):text(n,'copy.trust'+key)

SERVICE_IDS={
 'mw-primary-care':'primary-care','mw-urgent-care':'urgent-care','mw-dermatology':'dermatology',
 'mw-mental-health':'mental-health','mw-counseling':'counseling','mw-family-care':'family-care',
 'mw-veterinary-care':'veterinary-care','mw-mens-hormones':'mens-hormones',
 'mw-womens-health':'womens-health','mw-weight-loss':'weight-loss','mw-peptides':'wellness-peptides',
 'mw-hair-scalp':'hair-loss','mw-labs':'dna-testing'}
services={};icons={}
for section_id,section_key,group,order in [('mw-care','everyday-care','care',10),('mw-advanced','wellness-care','wellness',20)]:
    section=one(root,id=section_id);record(section,'sections.'+section_key,order)
    header=one(section,cls='mw-heading');heading_box=children(header,tag='div')[0]
    text(one(heading_box,cls='mw-kicker'),'sections.'+section_key+'.eyebrow')
    text(one(heading_box,tag='h2'),'sections.'+section_key+'.title')
    rich_text([n for n in children(heading_box,tag='p') if not n['attrs'].get('class')][0],'sections.'+section_key+'.intro')
    text(one(header,attr='data-toggle'),'copy.pauseLabel')
    controls=one(header,cls='mw-controls');controls['derivedAria']={'field':'sections.'+section_key+'.title','suffix':' carousel controls'}
    for kind,word in [('data-prev','Previous '),('data-next','Next ')]:one(header,attr=kind)['derivedAria']={'field':'sections.'+section_key+'.title','prefix':word}
    rail=one(section,attr='data-rail');collection(rail);rail['serviceGroup']=group;rail['derivedAria']={'field':'sections.'+section_key+'.title'}
    for i,card in enumerate(children(rail,tag='article')):
        service_id=SERVICE_IDS[card['attrs']['id']];prefix='services.'+service_id
        services[service_id]={'anchor':card['attrs']['id'],'group':group,'section':section_key,'node':card}
        record(card,prefix,(i+1)*10);value(prefix+'.group',group)
        art=one(card,cls='mw-art');art['artPrefix']=prefix
        svg=one(art,tag='svg');icon_key='r4-'+service_id;icons[icon_key]=raw(svg);svg['iconField']=prefix+'.icon';value(prefix+'.icon',icon_key)
        text(one(art,cls='mw-art-label'),'copy.artLabel')
        value(prefix+'.imageUrl','');value(prefix+'.imageUrl.alt','')
        copy=one(card,cls='mw-card-body')
        text(one(copy,cls='mw-kicker'),prefix+'.eyebrow');text(one(copy,tag='h3'),prefix+'.title')
        rich_text([n for n in children(copy,tag='p') if not n['attrs'].get('class')][0],prefix+'.summary')
        detail=one(copy,tag='details');detail['contentKey']=prefix
        first_text(one(detail,tag='summary'),'copy.learnMoreLabel','Explore care',' ')
        rich_text(one(detail,tag='p'),prefix+'.detailBody')
        cta=one(detail,tag='a');text(cta,prefix+'.ctaLabel');attr(cta,'href',prefix+'.ctaHref')

ecosystem=one(root,id='mw-ecosystem');record(ecosystem,'sections.ecosystem',30)
eco_intro=children(one(ecosystem,cls='mw-ecosystem-grid'),tag='div')[0]
text(one(eco_intro,cls='mw-kicker'),'sections.ecosystem.eyebrow')
text(one(eco_intro,tag='h2'),'sections.ecosystem.title')
rich_text([n for n in children(eco_intro,tag='p') if not n['attrs'].get('class')][0],'sections.ecosystem.intro')
cta=one(eco_intro,tag='a');text(cta,'copy.ecosystemCtaLabel');attr(cta,'href','copy.ecosystemCtaHref')
grid=one(ecosystem,cls='mw-pillar-grid');collection(grid)
for i,(card,key) in enumerate(zip(children(grid,tag='article'),['biotech','rituals','dispensary','private-wellness'])):
    prefix='ecosystem.'+key;record(card,prefix,(i+1)*10);card['ecosystemImage']=prefix
    text(one(card,tag='h3'),prefix+'.title');rich_text(one(card,tag='p'),prefix+'.body')
    value(prefix+'.imageUrl','');value(prefix+'.imageUrl.alt','')

memberships=one(root,id='mw-memberships');record(memberships,'sections.memberships',40)
mi=one(memberships,cls='mw-inner')
text(children(mi,tag='p',cls='mw-kicker')[0],'copy.membershipsEyebrow')
text(children(mi,tag='h2')[0],'copy.membershipsTitle')
rich_text([n for n in children(mi,tag='p') if not n['attrs'].get('class')][0],'copy.membershipsIntro')
plans=one(mi,cls='mw-plan-grid');collection(plans)
plan_ids=['metabolic','skin','scalp','annual'];plan_nodes={}
for i,(plan,plan_id) in enumerate(zip(children(plans,tag='article'),plan_ids)):
    prefix='memberships.'+plan_id;record(plan,prefix,(i+1)*10);plan_nodes[plan_id]=plan
    text(one(plan,cls='mw-kicker'),prefix+'.eyebrow');text(one(plan,tag='h3'),prefix+'.title')
    price=one(plan,cls='mw-price');price['priceField']=prefix+'.price';value(prefix+'.price',[99,149,179,99][i])
    text(one(price,tag='span'),'copy.'+('annualSuffix' if plan_id=='annual' else 'monthlySuffix'))
    ul=one(plan,tag='ul');ul['listField']=prefix+'.benefits';value(prefix+'.benefits','\n'.join(clean(txt(n)) for n in children(ul,tag='li')))
    cta=one(plan,tag='a');text(cta,prefix+'.ctaLabel');attr(cta,'href',prefix+'.contactHref')
    total=one(plan,cls='mw-total');first_text(total,'copy.dueTodayLabel','First payment preview',': ')
    strong=one(total,tag='strong');strong['totalFor']=plan_id
    if plan_id=='annual':text(one(plan,cls='mw-note'),'copy.annualTerms')
    else:
        text(one(plan,tag='label'),'copy.commitmentLabel')
        select=one(plan,tag='select');select['monthlyFor']=plan_id
        for option,term in zip(children(select,tag='option'),['12','6','3','monthly']):
            option['feeFor']=term;text(option,'commitments.'+term+'.label');value('commitments.'+term+'.fee',int(option['attrs']['value']))
terms=children(one(mi,cls='mw-membership-terms'),tag='p')
rich_text(terms[0],'copy.commitmentTerms');rich_text(terms[1],'copy.renewalLine')

enrollment=one(root,id='mw-enrollment');record(enrollment,'sections.enrollment',50)
ei=one(enrollment,cls='mw-inner')
text(one(ei,cls='mw-kicker'),'copy.closeEyebrow');text(children(ei,tag='h2')[0],'copy.closeTitle')
rich_text(one(ei,cls='mw-opening'),'copy.closeBody')
rich_text([n for n in children(ei,tag='p') if not n['attrs'].get('class')][0],'copy.enrollmentIntro')
steps=one(ei,cls='mw-steps');steps['visibleField']='sections.how-it-works.visible'
for card,key in zip(children(steps,tag='article'),['One','Two','Three']):
    text(one(card,tag='h3'),'copy.how'+key+'Title');rich_text(one(card,tag='p'),'copy.how'+key+'Body')
cta=children(ei,tag='a')[0];text(cta,'copy.closeCtaLabel');attr(cta,'href','copy.closeCtaHref')
rich_text(one(ei,cls='mw-disclosure'),'copy.clinicalBilling')
note=one(ei,cls='mw-note');first_text(note,'copy.contactPrefix','Questions about Matrix memberships?',' ')
contact=one(note,tag='a');text(contact,'copy.contactLabel');attr(contact,'href','copy.contactHref')

faq=one(root,cls='mw-faq');record(faq,'sections.faq',60);fi=one(faq,cls='mw-inner');collection(fi)
text(one(fi,cls='mw-kicker'),'copy.faqEyebrow');text(one(fi,tag='h2'),'copy.faqTitle')
for i,detail in enumerate(children(fi,tag='details')):
    prefix='faqs.faq-'+str(i+1);record(detail,prefix,(i+1)*10);detail['contentKey']=prefix
    text(one(detail,tag='summary'),prefix+'.question');rich_text(one(detail,tag='p'),prefix+'.answer')

assets=json.loads((SOURCE/'asset-map.json').read_text())
for asset in assets['remoteAssets']:value('assets.'+asset['name'],asset['url'])
value('copy.logoAlt',logo['attrs']['alt'])
theme={'black':'#080B0D','darkCard':'#111719','deepTeal':'#003D50','heroTeal':'#005D73','heroTealDark':'#073B4B','turquoise':'#00A9B8','gold':'#C5A574','ivory':'#F5F2EB','charcoal':'#1D2424'}
for key,val in theme.items():value('theme.'+key,val)
config=json.loads((SOURCE/'page-config.json').read_text())
value('copy.seoTitle',config['seoTitle']);value('copy.seoDescription',config['seoDescription'])
doc={'sourceCommit':'338325d5497821203e93beb319b51d73081c4e09','bodySourceCommit':'a4a165837b4cda20bbf901f02e5acb9564b1c89e','sourceRevision':config['revision'],'tree':root,'services':{k:{a:b for a,b in v.items() if a!='node'} for k,v in services.items()},'icons':icons,'theme':theme,'sourceValues':values}
(P/'release4-template.json').write_text(json.dumps(doc,ensure_ascii=False,separators=(',',':'))+'\n')
(P/'release4-source-values.json').write_text(json.dumps(values,ensure_ascii=False,indent=2)+'\n')
(P/'release4-field-bindings.json').write_text(json.dumps(bindings,ensure_ascii=False,indent=2)+'\n')
(P/'style.css').write_bytes((SOURCE/'published-338325d/style.css').read_bytes())
print(json.dumps({'fields':len(values),'bindings':len(bindings),'services':len(services),'source':'exact lossless AST; default markup retained'}))
