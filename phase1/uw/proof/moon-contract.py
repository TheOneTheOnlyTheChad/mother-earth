"""Stage 2.b — build the Moon preservation contract from the released-page census (before any Moon coding).
Explicit rows only. Controls: every control the census saw, with the states it was visible in, its initial state and its meaning.
Behaviour rows: the seven GPT named plus dated-link and focus rows. Statements: every visible sentence; caveats (K) and credits (C)
are marked; values that change with the clock or the view are matched on their stable leading words, which are recorded."""
import json, re, sys
cen = json.load(open(sys.argv[1])); OUT = sys.argv[2]
SEM = {
 '#craft-back': 'Back to Earth: history.back() only when me.sky.out is set and the referrer is same-origin, else a link to Earth now (craft.js:49–55)',
 '#mg-near': 'turn to the near side', '#mg-far': 'turn to the far side', '#mg-west': 'turn the view 15° west', '#mg-east': 'turn the view 15° east',
 '#mg-north': 'turn the view 15° north', '#mg-south': 'turn the view 15° south', '#mg-zin': 'zoom in (the Moon grows inside its box)', '#mg-zout': 'zoom out',
 '#mg-lro': 'overlay: LRO dated path on the globe (dated example 10–11 Jun 2026), toggle, pressed state',
 '#mg-lit': 'lighting: Lit as now (calculated Sun direction, current UTC minute), toggle; disabled and off while a measured map is shown, restored after',
 '#mg-earth': 'lighting: As seen from Earth now; present only while lit; not reopened when a measured map closes',
 '#mg-height': 'measured map (exclusive): LOLA height', '#mg-temp': 'measured map (exclusive): Diviner temperature', '#mg-lend': 'measured map (exclusive): LEND south-polar neutron record',
 '#mg-lamp': 'measured map (exclusive): LAMP south-polar far-UV albedo', '#mg-minirf': 'measured map (exclusive): Mini-RF south-polar radar CPR',
 '#mg-height-centre': 'read height at the centre of view (only while height is shown)', '#mg-temp-centre': 'read temperature at the centre (only while temperature is shown)',
 'input[radio] “around local noon”': 'temperature map variant (enabled only while temperature is shown)', 'input[radio] “around local midnight”': 'temperature map variant (enabled only while temperature is shown)',
 '#mg-lend-pole': 'turn to the south pole (LEND shown)', '#mg-lend-centre': 'read the neutron record at the centre (LEND shown)',
 '#mg-lamp-pole': 'turn to the south pole (LAMP shown)', '#mg-lamp-centre': 'read far-UV albedo at the centre (LAMP shown)',
 '#mg-minirf-pole': 'turn to the south pole (Mini-RF shown)', '#mg-minirf-centre': 'read radar CPR at the centre (Mini-RF shown)',
 '#mg-lroc': 'site: Apollo 11 detailed image panel (LROC), turns the globe to the site and marks it', 'input[radio] “Area, about 4.2 km across (4 m a pixel)”': 'Apollo 11 panel view: area',
 'input[radio] “Site, 512 m across (0.5 m a pixel)”': 'Apollo 11 panel view: site', '#mg-lroc-ptr': 'Apollo 11 panel: descent-stage pointer (site view)', '#mg-lroc-retry': 'Apollo 11 panel: retry after a failed image load (failure state only)',
 '#mg-pts': 'pass: one LOLA laser pass (4 Aug 2013), toggle', '#mg-pts-prev': 'laser pass: previous frame', '#mg-pts-next': 'laser pass: next frame', '#mg-pts-ret': 'laser pass: next return in this frame',
 '#mg-pts-centre': 'laser pass: read the return nearest the centre', '#mg-pts-turn': 'laser pass: turn to the 2013 pass',
 '#craft-prev': 'trajectory: earlier sample (rewrites ?t in place, replaceState)', '#craft-range': 'trajectory: time of the position shown (slider)', '#craft-next': 'trajectory: later sample',
 '#cr-toggle': 'record: CRaTER event counts panel (dated record), toggle', '#cr-retry': 'CRaTER: retry after a failed load (failure state only)',
 'summary “All 145 groups as a table”': 'CRaTER: disclosure with the full table (closed by default)', '#craft-mission-0': 'mission: LRO description disclosure button',
 '#mg-lro-time': 'link in the LRO path reading: focuses and scrolls to #craft-range (moonglobe.js:143), no navigation',
}
def lvl(k): return 'P'
rows = []
for c in cen['controls']:
    k = c['key']; first = cen['states'][0].split(' ')[0]; s0 = c['states'].get(first, {})
    loc = k if k.startswith('#') else f"{c['tag']}{('['+c['type']+']') if c['type'] else ''} named “{c['name']}” inside #{c.get('anc','')}"
    sem = SEM.get(k) or SEM.get(k.split(' in #')[0]) or (('link: ' + (c.get('href') or '')) if c['tag'] == 'a' else 'as labelled')
    rows.append(dict(id=f"MO-C{len(rows)+1:02d}", key=k, locator=loc, name=c['name'], anc=c.get('anc',''), role=c['role'] or c['tag'], href=c.get('href'), visibleIn=sorted(set(c['visibleIn'])),
        initial={'visible': s0.get('visible'), 'disabled': s0.get('disabled'), 'pressed': s0.get('pressed'), 'checked': s0.get('checked')}, semantics=sem, level='P',
        check='moon-preserve: unique by ' + ('id' if k.startswith('#') else 'role and name') + ', state as recorded in each listed state' + ('; operated' if k in ('#mg-lit','#mg-earth','#mg-height','#mg-temp','#mg-lroc','#mg-pts-next','#craft-next','#mg-lro-time','#craft-back','#mg-lro') else '')))
BEH = [
 ('MO-B1', 'lighting save → lock → restore', 'Lit on; a measured map on → Lit off and disabled, lit reading hidden; map off → Lit restored on (moonsci.js:661–673)', 'moon-preserve B1'),
 ('MO-B2', 'conditional Earth view', 'As seen from Earth now is present only while lit (moonglobe.js:234); after a map closes it is NOT reopened even if it was on before', 'moon-preserve B2'),
 ('MO-B3', 'measured-map exclusivity', 'turning a second measured map on turns the first off (one pressed at a time); Appearance when none', 'moon-preserve B3'),
 ('MO-B4', 'Apollo 11 image panel', 'its own panel with the dated LROC image, two views, the descent-stage pointer in site view, caption and credit', 'moon-preserve B4'),
 ('MO-B5', 'laser-pass stepping', 'Next frame changes the frame; Next return and Read nearest the centre give a reading', 'moon-preserve B5'),
 ('MO-B6', 'dated links', 'moon.html?t=2026-06-10T12:00:00Z opens that sample; Later sample rewrites ?t in place (no new history entry); the LRO path reading’s “change the time” focuses the slider', 'moon-preserve B6'),
 ('MO-B7', 'contextual Back to Earth and focus', 'from the Sky (me.sky.out set, same-origin referrer) Back to Earth returns by history.back(); otherwise it is a link to Earth now', 'moon-preserve B7'),
 ('MO-B8', 'no history entries from in-page navigation', 'nothing the page adds may push history entries, so Back to Earth’s history.back() still lands on the Sky', 'moon-preserve B8 (proof addition)'),
 ('MO-B9', 'globe failure leaves the page usable', 'when the globe cannot start, its controls hide as a group (#mg-ctl hidden) and the spacecraft view still works (moonglobe.js:19)', 'existing moon-globe suite C'),
]
DYN = [r'^Centre of view: ', r'^Sunlight calculated for ', r'^Historical snapshot — ', r'^Calculated position · ', r'^\d[\d,]* km', r'^Dated LRO example · ', r'^\d+\.\d+°[NS], \d+\.\d+°[EW] \(centre of view\)', r'^▸ Detector ', r'^10 June 2026, \d\d:\d\d–\d\d:\d\d UTC']
KRE = re.compile(r'\b(not|no|only|withheld|calculated|computed|archived|estimate|uncertaint|assum|depends|approximate|enlarged|example|does not|cannot|isn’t|is not|never|nothing|differ|our |spread|benchmark|not observed|tuned for looks)\b', re.I)
CRE = re.compile(r'(NASA|PDS|LROC|LOLA|Diviner|LEND|LAMP|Mini-RF|CRaTER|NAIF|SPICE|Horizons|Scientific Visualization Studio|doi|10\.\d{4,}|Source:|Provider’s words|courtesy|credit)', re.I)
st = []; seen = set()
for t in cen['text']:
    s = t['text']; k = re.sub(r'\s+', ' ', s).strip()
    if k in seen: continue
    seen.add(k); dyn = next((d for d in DYN if re.search(d, k)), None)
    kind = 'fragment' if len(k) < 25 and not dyn else 'statement'
    st.append(dict(id=f"MO-S{len(st)+1:03d}", text=k, where=t['id'], tag=t['tag'], visibleIn=sorted(set(t['visibleIn'])), kind=kind,
        dynamic=bool(dyn), match=('prefix /' + dyn + '/') if dyn else 'exact', K=bool(KRE.search(k)) and kind == 'statement', credit=bool(CRE.search(k)) and kind == 'statement'))
json.dump({'controls': rows, 'behaviour': [dict(id=a, what=b, rule=c, check=d) for a, b, c, d in BEH], 'statements': st, 'census': {'states': cen['states'], 'errors': cen['errors']}}, open(OUT + '.json', 'w'), indent=1, ensure_ascii=False)
with open(OUT + '.md', 'w', encoding='utf-8') as o:
    o.write('# Moon preservation contract — Stage 2.b (curated before any Moon coding, 14 Dec 2026)\n\n')
    o.write('Built by `phase1/uw/proof/moon-contract.py` from the released-page census `moon-census-released.json` (real `moon.html` and its released modules, globe.gl 2.45.0 local, the hub catalogue answered from the committed R1 fixture, %d states operated in order: %s). Every row is explicit; nothing is assigned by a catch-all. '
            'Level P = preserved as is (identity, state, meaning, placement may change). Caveats (K) must stay **visible** in the states listed; credits (C) must stay visible where listed. Values that change with the clock or the view are matched on their stable leading words (recorded in “match”).\n\n' % (len(cen['states']), '; '.join(cen['states'])))
    o.write(f"Counts: {len(rows)} controls; {len(BEH)} behaviour rows; {len(st)} text blocks ({sum(x['kind']=='statement' for x in st)} statements, {sum(x['K'] for x in st)} caveats K, {sum(x['credit'] for x in st)} credit-bearing C, {sum(x['dynamic'] for x in st)} dynamic).\n\n")
    o.write('## Behaviour rows\n\n| ID | Behaviour | Rule | Check |\n|---|---|---|---|\n')
    for a, b, c, d in BEH: o.write(f'| {a} | {b} | {c} | {d} |\n')
    o.write('\n## Controls\n\n| ID | Locator | Role | Initial (visible/disabled/pressed/checked) | Visible in | Meaning | Level | Check |\n|---|---|---|---|---|---|---|---|\n')
    for r in rows:
        i = r['initial']; o.write(f"| {r['id']} | {r['locator'].replace('|','¦')} | {r['role']} | {i['visible']}/{i['disabled']}/{i['pressed']}/{i['checked']} | {', '.join(r['visibleIn']) or 'failure state only'} | {r['semantics'].replace('|','¦')} | P | {r['check']} |\n")
    o.write('\n## Statements and credits\n\n| ID | Where | K | C | Visible in | Match | Text |\n|---|---|---|---|---|---|---|\n')
    for s in st: o.write(f"| {s['id']} | {s['where']} | {'K' if s['K'] else ''} | {'C' if s['credit'] else ''} | {', '.join(s['visibleIn'])} | {s['match'].replace('|','¦')} | {s['text'].replace('|','¦')} |\n")
print(len(rows), len(st), sum(x['K'] for x in st), sum(x['credit'] for x in st))
