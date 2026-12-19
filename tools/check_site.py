#!/usr/bin/env python3
"""Optional static integrity check; no packages or build required."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import csv
import hashlib
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
errors = []
class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path, self.ids, self.refs = path, set(), []
        self.main = 0
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if any(k.startswith('data-i18n') for k in attrs) or attrs.get('id') == 'language':
            errors.append(f'{self.path}: obsolete language control or translation binding')
        if tag == 'html' and attrs.get('lang') != 'vi':
            errors.append(f'{self.path}: expected Vietnamese document language')
        if tag == 'main': self.main += 1
        if 'id' in attrs:
            if attrs['id'] in self.ids: errors.append(f'{self.path}: duplicate ID {attrs["id"]}')
            self.ids.add(attrs['id'])
        if any(k.startswith('on') for k in attrs): errors.append(f'{self.path}: inline event handler')
        for attr in ['src', 'href', 'poster']:
            ref = attrs.get(attr, '')
            parsed = urlsplit(ref)
            if ref and not parsed.scheme and not parsed.netloc:
                dest = (self.path.parent / unquote(parsed.path)).resolve() if parsed.path else self.path
                if not dest.exists(): errors.append(f'{self.path}: missing {ref}')
                self.refs.append((dest, parsed.fragment))
        if tag == 'iframe' and not urlsplit(attrs.get('src', '')).scheme:
            errors.append(f'{self.path}: local whole-page iframe')

files = [ROOT / 'index.html', *sorted((ROOT / 'pages').rglob('*.html'))]
redirects = [ROOT / 'about.html', ROOT / 'hoang-mon.html']
docs = {}
for path in files + redirects:
    doc = Document(path)
    text = path.read_text()
    doc.feed(text)
    if path in files and doc.main != 1: errors.append(f'{path}: expected one main, got {doc.main}')
    if 'base64,' in text: errors.append(f'{path}: embedded Base64 media')
    docs[path.resolve()] = doc
for doc in docs.values():
    for dest, anchor in doc.refs:
        if anchor and dest in docs and anchor not in docs[dest].ids:
            errors.append(f'{doc.path}: missing anchor {dest.name}#{anchor}')
for manifest in ['asset-paths.csv', 'extracted-media.csv']:
    for row in csv.DictReader((ROOT / 'docs/audit' / manifest).open()):
        target = row.get('new_path') or row.get('target_path') or row.get('path')
        if not target: continue
        path = ROOT / target
        if not path.exists(): errors.append(f'Missing manifest media {target}')
        elif hashlib.sha256(path.read_bytes()).hexdigest() != row['sha256']:
            errors.append(f'Changed media bytes: {target}')
for path in (ROOT / 'css').rglob('*.css'):
    for ref in re.findall(r'url\([\"\']?([^\)\"\']+)', path.read_text()):
        if not urlsplit(ref).scheme and not (path.parent / ref).exists(): errors.append(f'{path}: missing CSS URL {ref}')
if errors:
    print('\n'.join(errors)); sys.exit(1)
print(f'PASS: {len(files)} pages, {len(redirects)} legacy entries, local references/anchors, IDs, media checksums and CSS URLs.')
