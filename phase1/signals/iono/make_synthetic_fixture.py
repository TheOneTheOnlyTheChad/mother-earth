#!/usr/bin/env python3
"""Writes phase1/fixtures/signals-iono-synthetic/: a SYNTHETIC test image (drawn here, not from any data source) and a
content.json in the real payload's shape, so the committed tests exercise the ionosphere feature without the pending
provider image or any of its values. Deterministic for a given Pillow version."""
import hashlib, io, json, os
from PIL import Image, ImageDraw
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'fixtures', 'signals-iono-synthetic')
W, H = 900, 600
im = Image.new('RGB', (W, H), (255, 255, 255)); d = ImageDraw.Draw(im)
for x in range(60, W, 60): d.line([(x, 20), (x, H - 40)], fill=(190, 190, 200))
for y in range(20, H - 40, 50): d.line([(60, y), (W - 20, y)], fill=(190, 190, 200))
for i in range(0, 600, 6):   # an invented rising curve and a second one at twice its height, both obviously synthetic
    x = 80 + i; y = 520 - int(60 + (i / 600) ** 3 * 300); d.rectangle([x, y, x + 2, y + 2], fill=(220, 40, 90))
    y2 = 520 - 2 * (520 - y) if 2 * (520 - y) < 500 else None
    if y2 is not None: d.rectangle([x, y2, x + 2, y2 + 2], fill=(40, 120, 220))
d.line([(500, 570), (800, 540)], fill=(0, 0, 0), width=2)   # an invented 'derived' line
d.text((70, 24), 'SYNTHETIC TEST FIXTURE - not data', fill=(0, 0, 0))
b = io.BytesIO(); im.save(b, 'WEBP', lossless=True, method=6); webp = b.getvalue()
os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, 'synthetic.webp'), 'wb').write(webp)
S = 'SYNTHETIC FIXTURE: '
ACK = S + 'acknowledgement.'; URL = 'https://example.invalid/synthetic-source'
c = {'schema': 'me-signals-iono-2', 'image': ['synthetic.webp', len(webp), hashlib.sha256(webp).hexdigest(), 'image/webp', W, H],
     'alt': S + 'an invented chart with a grid and two curves.',
     'calibration': {'note': 'synthetic: x is the frequency axis, height is 520 - y', 'x': [0, 0.0, 900, 900.0], 'y': [520, 0.0, 420, 100.0]},
     'classes': {'echo': [[220, 40, 90], [40, 120, 220]], 'O': [[220, 40, 90]], 'X': [[40, 120, 220]], 'line': [[0, 0, 0]]},
     'marks': [[1, 150, 500, 'obs', S + 'invented echoes', 201, 459, {'class': 'O', 'f': [190, 210], 'h': [50, 70]}],
               [2, 150, 380, 'obs', S + 'invented echoes at twice the height', 201, 397, {'class': 'X', 'f': [190, 210], 'h': [110, 135], 'ratio_to': 'O', 'ratio': [1.8, 2.2], 'df': 6, 'ref_h': [0, 100]}],
               [3, 700, 590, 'der', S + 'an invented derived line', 650, 555, {'class': 'line', 'f': [640, 660], 'h': [-45, -25]}]],
     'intro_html': '    <p class="sg-tags"><span class="ev obs">Observed</span> ' + S + 'tags</p>\n    <p>' + S + 'introduction.</p>\n    <ol class="sg-where" id="io-steps"><li>one</li><li>two</li><li>three</li><li>four</li><li>five</li><li>six</li></ol>',
     'describe_html': '      <p id="io-words">' + S + 'a description in words that is long enough to read as a paragraph.</p>',
     'table_caption': S + 'caption',
     'rows': [['a', '1 MHz', 'scaled from observed traces'], ['b', '2 km', 'derived'], ['c', '3', 'confidence code']],
     'about_items': ['<b>It is</b> ' + S + 'one invented picture.'],
     'credit_html': S + 'credit. ' + ACK + ' <a href="' + URL + '">source</a>.',
     'sources_html': '  <h2 id="signals-ionosphere">' + S + 'sources entry</h2>\n  <p>' + S + 'source. ' + ACK + ' <a href="' + URL + '">source</a>.</p>\n',
     'catalogue_state': 'ionosphere, synthetic fixture',
     'acknowledgement': ACK, 'source_url': URL, 'autoscaled_aliases': [],
     'source': {'note': S + 'provenance', 'image': None, 'acknowledgement': ACK, 'source_url': URL}}
c['source']['image'] = c['image'][:3]
open(os.path.join(OUT, 'content.json'), 'w', encoding='utf-8').write(json.dumps(c, ensure_ascii=False, indent=1) + '\n')
print(json.dumps(c['image']))
