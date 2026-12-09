from html.parser import HTMLParser
from pathlib import Path
import hashlib
import json
import sys


class Node:
    def __init__(self, tag='', attrs=(), parent=None):
        self.tag = tag
        self.attrs = dict(attrs)
        self.parent = parent
        self.children = []

    def text(self):
        if self.tag in ('script', 'style'):
            return ''
        return ' '.join(' '.join(x.text() if isinstance(x, Node) else x for x in self.children).split())

    def find(self, predicate):
        found = [self] if predicate(self) else []
        for child in self.children:
            if isinstance(child, Node):
                found.extend(child.find(predicate))
        return found

    def has(self, cls):
        return cls in self.attrs.get('class', '').split()


class Tree(HTMLParser):
    voids = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}

    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.root = self.current = Node()
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.current)
        self.current.children.append(node)
        if tag not in self.voids:
            self.current = node

    def handle_startendtag(self, tag, attrs):
        self.current.children.append(Node(tag, attrs, self.current))

    def handle_endtag(self, tag):
        node = self.current
        while node.parent is not None:
            if node.tag == tag:
                self.current = node.parent
                return
            node = node.parent

    def handle_data(self, data):
        self.current.children.append(data)


def snapshot(path):
    root = Tree(Path(path).read_text()).root
    select = root.find
    cards = select(lambda e:e.has('mw-card'))
    plans = select(lambda e:e.has('mw-plan'))
    faq_sections = select(lambda e:e.has('mw-faq'))
    faqs = faq_sections[0].find(lambda e:e.tag=='details') if faq_sections else []
    return {
        'bodySha256': hashlib.sha256(Path(path).read_bytes()).hexdigest(),
        'headings': [e.text() for e in select(lambda e:e.tag in ('h1','h2','h3'))],
        'cardIds': [e.attrs.get('id') for e in cards],
        'sections': [{'id':e.attrs.get('id'), 'class':e.attrs.get('class')} for e in select(lambda e:e.tag=='section')],
        'links': [{'text':e.text(),'href':e.attrs.get('href')} for e in select(lambda e:e.tag=='a')],
        'images': [{'src':e.attrs.get('src'),'alt':e.attrs.get('alt')} for e in select(lambda e:e.tag=='img')],
        'faqs': [{'question':e.find(lambda n:n.tag=='summary')[0].text(),'answer':e.find(lambda n:n.tag=='p')[0].text()} for e in faqs],
        'planNames': [e.find(lambda n:n.tag=='h3')[0].text() for e in plans],
        'planBenefitLists': [[b.text() for b in e.find(lambda n:n.tag=='li')] for e in plans],
        'text': root.text(),
    }


if __name__ == '__main__':
    directory = Path(__file__).parent
    baseline = snapshot(directory.parent / 'reference/release4/body.html')
    (directory/'source-baseline.json').write_text(json.dumps(baseline, indent=2,ensure_ascii=False)+'\n')
    if len(sys.argv)>1:
        candidate = snapshot(sys.argv[1])
        keys = ['headings','cardIds','sections','links','images','faqs','planNames','planBenefitLists','text']
        differences = {key:{'baseline':baseline[key],'candidate':candidate[key]} for key in keys if baseline[key]!=candidate[key]}
        receipt = {'scope':'Parsed local markup, not a rendered-browser test','passed':not differences,'differences':differences}
        (directory/'source-comparison.json').write_text(json.dumps(receipt,indent=2,ensure_ascii=False)+'\n')
        print(json.dumps({'passed':not differences,'differenceKeys':list(differences),'cards':len(candidate['cardIds']),'faq':len(candidate['faqs'])}))
    else:
        print(json.dumps({'baselineSaved':True,'cards':len(baseline['cardIds']),'faq':len(baseline['faqs'])}))
