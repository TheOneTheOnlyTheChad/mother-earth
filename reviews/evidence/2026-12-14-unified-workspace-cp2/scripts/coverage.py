# Child-control coverage: every recorded control (census, desktop) is assigned to an inventory entry by an explicit rule.
# Output: control-coverage.json/.md with unassigned controls listed (must be zero before the build go).
import json, re, collections, sys
c = json.load(open('/home/claude/uw/baseline/census.json'))
inv = {x['id'] for x in json.load(open('/home/claude/uw/inventory.json'))}
RULES = [  # (page or '*', predicate on control, inventory id)
 ('*', lambda x: x['tag']=='a' and x['href'] in ('index.html','timeline.html','moon.html','sun.html','tides.html','animals.html','signals.html','sources.html') and x['role']!='menuitem' and x['id']!='craft-back', 'SH-01'),
 ('*', lambda x: x['id']=='menu-btn' or x['role']=='menuitem', 'SH-02'),
 ('*', lambda x: x['tag']=='a' and (x['href'] or '').startswith('http'), 'SH-05'),
 ('index.html', lambda x: x['id'] in ('layers-btn','layers-open-hint','layers-off') or (x['role']=='switch' and not x['id'] and x['visible'] is False), 'EN-02'),
 ('index.html', lambda x: x['id'] in ('tgl-usgs','tgl-firms','tgl-ships','tgl-forest'), 'EN-03'),
 ('index.html', lambda x: x['id'].startswith('tgl-') and x['id'] not in ('tgl-usgs','tgl-firms','tgl-ships','tgl-forest','tgl-sky','tgl-zoom'), 'EN-05'),
 ('index.html', lambda x: x['role']=='radio' or x['id'].startswith(('wind-','nl-')) or (x['role']=='switch' and not x['id'] and x['visible']), 'EN-05'),
 ('index.html', lambda x: x['id'] in ('key-btn',) or x['label'].startswith(('Cell outlines','Dated samples')), 'EN-08'),
 ('index.html', lambda x: x['id'] in ('insp-x',), 'EN-09'),
 ('index.html', lambda x: x['id'] in ('exp-btn','search-q','find-usgs','find-firms') or x['label'].startswith(('Search scope','Search')) and x['tag'] in ('summary','button'), 'EN-10'),
 ('index.html', lambda x: x['id'].startswith('zoom-') or x['label']=='How this is drawn', 'EN-11'),
 ('index.html', lambda x: x['id'] in ('tgl-sky','sky-tab-now','sky-tab-deep','tgl-zoom'), 'EN-12'),
 ('index.html', lambda x: x['id']=='sheet-btn', 'EN-15'),
 ('index.html', lambda x: x['tag']=='a' and 'sources.html' in (x['href'] or ''), 'EN-16'),
 ('index.html', lambda x: x['tag']=='summary', 'EN-04'),
 ('index.html', lambda x: x['id']=='layers-close', 'EN-02'),
 ('timeline.html', lambda x: x['id']=='d-close', 'TL-03'),
 ('moon.html', lambda x: x['id'] in ('mg-lamp-pole','mg-minirf-pole'), 'MO-02'),
 ('moon.html', lambda x: x['id']=='cr-retry', 'MO-07'),
 ('animals.html', lambda x: x['id']=='cen-retry', 'AN-08'),
 ('animals.html', lambda x: x['label']=='Retry' and not x['id'], 'AN-03'),
 ('timeline.html', lambda x: x['id'] in ('d-handle','d-older','d-newer','d-wide'), 'TL-01'),
 ('timeline.html', lambda x: x['tag']=='a' and re.match(r'#(e-|f-)', x['href'] or '') and 'conv' not in x['href'] and 'debate' not in x['href'], 'TL-04'),
 ('timeline.html', lambda x: x['tag']=='a' and (x['href'] or '') in ('#dated','#finds','#shelf'), 'TL-04'),
 ('timeline.html', lambda x: 'conv' in (x['href'] or '') or 'debate' in (x['href'] or '') or x['label'] in ('How we converted','Scholarly note on the date (separate, attributed)'), 'TL-06'),
 ('timeline.html', lambda x: 'change' in (x['href'] or '') or x['id'].startswith(('tl-changes','change-')) or x['label'].startswith(('wording clarified','account and image','Open the entry')), 'TL-07'),
 ('timeline.html', lambda x: x['tag']=='summary', 'TL-08'),
 ('moon.html', lambda x: x['id'] in ('mg-near','mg-far','mg-west','mg-east','mg-north','mg-south','mg-zin','mg-zout'), 'MO-01'),
 ('moon.html', lambda x: x['id'] in ('mg-height','mg-temp','mg-lend','mg-lamp','mg-minirf','mg-lend-pole') or (x['type']=='radio' and x['label'] in ('noon','midnight')), 'MO-02'),
 ('moon.html', lambda x: x['id'] in ('mg-lit','mg-earth'), 'MO-03'),
 ('moon.html', lambda x: x['id']=='mg-lro', 'MO-03b'),
 ('moon.html', lambda x: x['id'].startswith('mg-lroc') or (x['type']=='radio' and x['label'] in ('area','site')), 'MO-03c'),
 ('moon.html', lambda x: x['id'].startswith('mg-pts'), 'MO-03d'),
 ('moon.html', lambda x: x['id'].endswith('-centre'), 'MO-04'),
 ('moon.html', lambda x: x['id'] in ('craft-prev','craft-next','craft-range','craft-mission-0'), 'MO-06'),
 ('moon.html', lambda x: x['id']=='cr-toggle' or x['label'].startswith('All 145'), 'MO-07'),
 ('moon.html', lambda x: x['tag']=='a' and (x['href'] or '').startswith(('#craft','sources.html')), 'MO-08'),
 ('moon.html', lambda x: x['id']=='craft-back', 'MO-09'),
 ('sun.html', lambda x: x['id'].startswith('sg-') and x['id']!='sg-craft', 'SU-01'),
 ('sun.html', lambda x: x['id']=='sg-craft' or (x['type']=='radio' and x['label'] in ('reference','recent')), 'SU-02'),
 ('sun.html', lambda x: x['id'] in ('craft-prev','craft-next','craft-range','craft-mission-0'), 'SU-04'),
 ('sun.html', lambda x: x['id']=='craft-back' or 'sources.html' in (x['href'] or ''), 'SU-07'),
 ('tides.html', lambda x: x['id'] in ('td-handle',), 'TD-01'),
 ('tides.html', lambda x: x['id'] in ('td-slider','td-play','td-view-over','td-view-ang','td-reset') or x['type']=='radio' or x['label'] in ('NEW MOON','FIRST QUARTER','FULL MOON','LAST QUARTER'), 'TD-02'),
 ('tides.html', lambda x: x['tag']=='summary' or x['tag']=='a', 'TD-05'),
 ('animals.html', lambda x: x['id'].startswith('tgl-') or x['id']=='an-integrity-retry' or (x['href'] or '')=='#an-panel', 'AN-03'),
 ('animals.html', lambda x: x['id'].startswith('replay-'), 'AN-04'),
 ('animals.html', lambda x: x['id'].startswith('cor-') or x['label'].startswith('Areas in words'), 'AN-07'),
 ('animals.html', lambda x: x['id'].startswith('cen-card-'), 'AN-08'),
 ('animals.html', lambda x: x['tag']=='a' and ((x['href'] or '').startswith('#') ), 'AN-10'),
 ('animals.html', lambda x: x['tag']=='summary', 'AN-10'),
 ('signals.html', lambda x: x['tag']=='a' and re.match(r'#[a-z]+$', x['href'] or '') and x['href']!='#overview', 'SG-02'),
 ('signals.html', lambda x: x['id']=='ov-open' or x['label'].startswith('Timescales'), 'SG-03'),
 ('signals.html', lambda x: x['id'] in ('em-open','s2-open'), 'SG-04'),
 ('signals.html', lambda x: x['id']=='sf-open', 'SG-05'),
 ('signals.html', lambda x: x['id'] in ('sw-open','swd-open') or (x['type']=='radio' and x['label'] in ('f','T')), 'SG-06'),
 ('signals.html', lambda x: x['id'] in ('sd-v1','sd-v2','sd-open','sdd-retry'), 'SG-07'),
 ('signals.html', lambda x: x['label'].split(' · ')[0] in ('BLUE WHALE','HUMPBACK SONG','MIDSHIPMAN FISH','DOLPHINS'), 'SG-08'),
 ('signals.html', lambda x: x['id'] in ('ss-open','sc-open','nm-open'), 'SG-09'),
 ('signals.html', lambda x: x['id']=='si-open', 'SG-10'),
 ('signals.html', lambda x: x['id'] in ('sr-v1','sr-v2','sr-open','sl-retry'), 'SG-11'),
 ('signals.html', lambda x: x['id']=='sm-open', 'SG-12'),
 ('signals.html', lambda x: x['id']=='io-open', 'SG-13'),
 ('signals.html', lambda x: x['id']=='sx-open', 'SG-14'),
 ('signals.html', lambda x: x['id'] in ('ra-open','bp-open'), 'SG-15'),
 ('signals.html', lambda x: x['id']=='mk-open', 'SG-16'),
 ('signals.html', lambda x: x['id']=='gw-open', 'SG-17'),
 ('signals.html', lambda x: x['tag']=='summary', 'SG-19'),
 ('signals.html', lambda x: x['tag']=='a' and ((x['href'] or '').startswith(('#','sources.html'))), 'SG-20'),
 ('signals.html', lambda x: x['tag'] in ('button','input') , 'SG-19'),
 ('sources.html', lambda x: x['tag']=='a' and (x['href'] or '').startswith('#'), 'SD-02'),
 ('sources.html', lambda x: x['tag']=='a', 'SD-04'),
]
out = []; un = collections.Counter(); byinv = collections.Counter()
for p, d in c.items():
    for x in d['controls']:
        hit = None
        for pg, f, iid in RULES:
            if pg in ('*', p):
                try:
                    if f(x): hit = iid; break
                except Exception: pass
        out.append(dict(page=p, tag=x['tag'], id=x['id'], label=x['label'][:60], href=x['href'], visible=x['visible'], inv=hit))
        if hit: byinv[hit] += 1
        else: un[p] += 1
bad = [i for i in byinv if i not in inv]
vis = [o for o in out if o['visible']]
json.dump(out, open('/home/claude/uw/control-coverage.json','w'), indent=0)
L = ['# Control coverage (census desktop, %d recorded controls, %d visible)' % (len(out), len(vis)), '',
     'Each recorded control is assigned to an inventory entry by an explicit rule (`coverage.py`). Unassigned controls are listed; the target before a build go is zero.', '',
     '| Page | Recorded | Visible | Assigned | Unassigned |', '|---|---|---|---|---|']
for p in c:
    o = [x for x in out if x['page']==p]
    L.append(f"| {p} | {len(o)} | {sum(1 for x in o if x['visible'])} | {sum(1 for x in o if x['inv'])} | {sum(1 for x in o if not x['inv'])} |")
L += ['', '## Unassigned', '']
for o in out:
    if not o['inv']: L.append(f"- {o['page']} `{o['tag']}` #{o['id']} “{o['label']}” {o['href'] or ''} ({'visible' if o['visible'] else 'not visible'})")
L += ['', '## Controls per inventory entry', '', ', '.join(f'{k} {v}' for k, v in sorted(byinv.items()))]
open('/home/claude/uw/CONTROL-COVERAGE.md','w').write('\n'.join(L)+'\n')
print(len(out), len(vis), sum(un.values()), dict(un), 'bad ids', bad)
