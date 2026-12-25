#!/usr/bin/env python3
"""Fail if any internal href/src in *.html (or any pages.json href) points to a missing file."""
import glob,os,re,json,sys
from html.parser import HTMLParser


class LinkParser(HTMLParser):
    """Collect actual HTML attributes, not link-like strings inside scripts."""
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        self.links.extend(value for name, value in attrs if name in ("href", "src") and value)


def html_links(path):
    parser = LinkParser()
    with open(path, encoding="utf-8") as file:
        parser.feed(file.read())
    parser.close()
    return parser.links

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));bad=[]
for f in glob.glob('*.html'):
    for u in html_links(f):
        if re.match(r'^(https?:|mailto:|tel:|#|data:|javascript:|blob:|//)',u) or '${' in u:continue
        p=u.split('#')[0].split('?')[0]
        if p and not os.path.exists(os.path.normpath(p.lstrip('/'))):bad.append((f,u))
for p in json.load(open('assets/pages.json',encoding='utf-8'))['pages']:
    if not os.path.exists(p['href'].lstrip('./')):bad.append(('pages.json',p['href']))
for b in bad:print('BROKEN',*b)
print(len(bad),'broken links');sys.exit(1 if bad else 0)
