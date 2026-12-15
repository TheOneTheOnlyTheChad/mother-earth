"""Stage 2.d — build the Earth preservation contract from the released-page censuses at 1280, 1000 and 390 px (before any Earth coding).
Usage: python3 earth-contract.py OUT_BASENAME census-1280.json census-1000.json census-390.json [census-root-1280.json]
Rows are explicit. Controls: every control the censuses saw, keyed by id (or role + name + nearest id ancestor), with the states it was
visible in at each width and its state values. Statements: every visible text block, keyed by its normalised text and nearest id, with
the states it was visible in at each width; caveats (K) and credits (C) marked. Layer state: per state and width, which switches are on
or busy, what the Key says is drawn, each card's state word, the Layers button label. Behaviour rows are written by hand below.
Clock values (times, "N min ago", ISO dates) are normalised in both the contract and the proof check, nothing else."""
import json, re, sys
OUT = sys.argv[1]; cens = [json.load(open(f)) for f in sys.argv[2:5]]; root = json.load(open(sys.argv[5])) if len(sys.argv) > 5 else None
def norm(t):
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'\b\d{4}-\d\d-\d\d(T\d\d:\d\d(:\d\d)?(\.\d+)?Z?)?', '<DATE>', t)
    t = re.sub(r'\b\d{1,2}:\d\d(:\d\d)?', '<TIME>', t)
    t = re.sub(r'\b\d+(\.\d+)? ?(s|sec|min|h|hr|d|days?) (ago|old)\b', '<AGE> \\3', t)
    t = re.sub(r'\b\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{4}\b', '<DAY>', t)
    t = re.sub(r'\b\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b', '<DAY>', t)
    t = re.sub(r'\b(began|retrieved|updated|generated|ended) [\d.]+ ?(s|min|h)\b', '\\1 <AGE>', t)
    return t
KRE = re.compile(r"\b(not|no|only|withheld|unknown|unavailable|estimate|approximate|enlarged|does not|cannot|is not|never|nothing|dated|sample|modelled|analys|computed|preliminary|caveat|coverage|completeness|latency|not live|cause|gaps|tactical|local-scale|endorse|withhold|baseline|ours|subtraction|observed)\b", re.I)
CRE = re.compile(r"(USGS|NASA|FIRMS|GIBS|LANCE|NOAA|SWPC|GML|NSIDC|Sea Ice Index|aisstream|Space-Track|OSMC|Global Nature Watch|Resource Watch|GLAD|WUR|CC BY|CC0|Metropolitan Museum|Met Open Access|EUMETSAT|Coral Reef Watch|Horizons|Natural Earth|Oceaneye|NCEI|Credit|credit|Source|Data:)")
W = [c['width'] for c in cens]
ctl = {}; txt = {}
for c in cens:
    w = c['width']
    for k in c['controls']:
        e = ctl.setdefault(k['key'], {'key': k['key'], 'tag': k['tag'], 'role': k['role'] or k['tag'], 'name': norm(k['name']), 'anc': k.get('anc', ''), 'href': k.get('href'), 'visibleIn': {}, 'states': {}})
        e['visibleIn'][str(w)] = sorted(set(k['visibleIn'])); e['states'][str(w)] = k['states']
    for t in c['text']:
        n = norm(t['text']); key = n + '\u0000' + t['id']
        e = txt.setdefault(key, {'text': n, 'where': t['id'], 'tag': t['tag'], 'visibleIn': {}})
        e['visibleIn'].setdefault(str(w), []); e['visibleIn'][str(w)] = sorted(set(e['visibleIn'][str(w)]) | set(t['visibleIn']))
rows = []
for i, (k, e) in enumerate(sorted(ctl.items())):
    rows.append(dict(id=f'EA-C{i+1:03d}', **e))
st = []
for i, (k, e) in enumerate(sorted(txt.items(), key=lambda kv: (kv[1]['where'], kv[1]['text']))):
    st.append(dict(id=f'EA-S{i+1:03d}', **e, K=bool(KRE.search(e['text'])) and len(e['text']) > 20, C=bool(CRE.search(e['text']))))
layer = {str(c['width']): c['layerAt'] for c in cens}
BEH = [
 ('EA-B1', 'bare-Earth start', 'no layer switch on, nothing drawn (Key: none), "Layers · none on", "Choose layers to explore." shown; nothing saved between visits', 'census S0 at every width; bare-earth-ui'),
 ('EA-B2', 'one authority per layer', 'the card switch is the layer state; a Layers-panel row presses that switch and mirrors its aria-checked/disabled/busy (layers.js); nothing else sets a layer', 'census S2–S3 (panel row and card switch give the same switch state); bare-earth-ui no-mirror/row-direct'),
 ('EA-B3', 'requested ≠ drawn', 'a switch can be on while nothing is drawn (feed unavailable, unknown, withheld, loading); the Key and legend count only what the last render drew (drawnLayers)', 'census S4 (buoys on, unavailable, not drawn) and F1 (earthquakes on, feed failed, not drawn); key-drawn-ui, legend-active-ui'),
 ('EA-B4', 'readings while off', 'reading cards keep their value, state word, observation line and source line while their map layer is off', 'census S0/S7 card state words and values; freshness-wording-ui'),
 ('EA-B5', 'reading-only products stay reading-only', 'Kp, CO₂ and sea ice have no switch and are never drawn; their cards carry the reading, state, source and comparison', 'census controls (no switch for card-swpc/co2/seaice); this contract'),
 ('EA-B6', 'freshness and withholding', 'each card’s state word and reason come from ME.freshness and the page’s own pairing/withholding rules, unchanged; a failed feed reads unknown with its reason', 'census F0/F1; freshness-wording-ui, status-notes-ui, optional-layers-status-ui, quakes-ships-status-ui, fire-status-ui'),
 ('EA-B7', 'switch everything off', 'presses every switch that is on; changes nothing else', 'census S7; bare-earth-ui'),
 ('EA-B8', 'panel keyboard', 'Layers opens a dialog, focus goes to its first row; Escape closes and returns focus to the opener', 'bare-earth-ui; this proof’s own keyboard rows'),
 ('EA-B9', 'lazy optional loads and limits', 'optional layers fetch only when switched on; mutual exclusions and resource limits as released', 'optional-layers-status-ui, night-lights-ui, wind-ui, dustrgb-ui, oceanheat-ui, soil-ui (unchanged modules)'),
 ('EA-B10', 'imagery date and dark-area caveat', 'the image label names its date, NASA GIBS, VIIRS NOAA-21 and "dated, not live", with the dark-area caveat', 'census text (#imgdate) at every width; backdrop-layer'),
 ('EA-B11', 'credits stay with their cards and footer', 'card source lines, Details links, the footer (desktop) and its phone copy in the sheet stay where they are', 'census statements marked C at every width'),
 ('EA-B12', 'selection, search and place', 'map-record inspection, search limitations and place view unchanged', 'search-ui, place-ui (unchanged; the proof adds no record view)'),
 ('EA-B13', 'both routes', '/ and /index.html are the same page; the proof gate and expected-mode check apply to both', 'census at 1280 on / ; expect-mode rev 3 controls'),
]
json.dump({'widths': W, 'controls': rows, 'behaviour': [dict(id=a, what=b, rule=c, check=d) for a, b, c, d in BEH], 'statements': st, 'layerState': layer,
           'census': {str(c['width']): {'when': c['when'], 'states': c['states'], 'errors': c['errors'], 'path': c['path']} for c in cens},
           'rootCensus': ({'when': root['when'], 'path': root['path'], 'controls': len(root['controls']), 'text': len(root['text'])} if root else None)}, open(OUT + '.json', 'w'), indent=1, ensure_ascii=False)
# route equivalence
rootdiff = None
if root:
    a = {norm(t['text']) + '|' + t['id'] for t in cens[0]['text']}; b = {norm(t['text']) + '|' + t['id'] for t in root['text']}
    ca = {k['key'] for k in cens[0]['controls']}; cb = {k['key'] for k in root['controls']}
    rootdiff = (sorted(a - b), sorted(b - a), sorted(ca - cb), sorted(cb - ca))
with open(OUT + '.md', 'w', encoding='utf-8') as o:
    o.write('# Earth preservation contract — Stage 2.d (runtime, width-matched; curated before any Earth coding, 15 Dec 2026)\n\n')
    o.write('Built by `phase1/uw/proof/earth-contract.py` from the released-page censuses (`phase1/uw/proof/earth-census.cjs`): the real `index.html` and its released modules in Chromium, '
            'globe.gl 2.45.0 and satellite.js 6.0.2 local, fonts blocked, NASA GIBS imagery aborted (the page shows its own imagery failure text), the hub answered by `earth-fixtures.cjs` '
            '(earthquakes, fires, ships, Kp, CO₂, sea ice answer; forest answers empty; every other hub path 404, so those layers show their own unavailable states). '
            f"Widths {', '.join(str(w) + ' px' for w in W)}; the same {len(cens[0]['states'])} states operated in order at each: " + '; '.join(cens[0]['states']) + '.\n\n'
            'Level P = preserved as is: identity, state and meaning in every state and width listed (placement may change). Statements marked **K** (caveat/qualification) and **C** (credit/source) must stay **visible** where listed. '
            'Only clock values are normalised (times, dates, "N min ago"), in the contract and in the proof check alike. '
            'Not exercised by the census (covered by the existing suites in the test matrix): globe-click record inspection, search, place view, Sky zoom-out, orbital browsing, optional-layer loads with data.\n\n')
    o.write(f"Counts: {len(rows)} controls; {len(BEH)} behaviour rows; {len(st)} text blocks ({sum(x['K'] for x in st)} K, {sum(x['C'] for x in st)} C). Census page errors: " + ', '.join(f"{c['width']} px {len(c['errors'])}" for c in cens) + '.\n\n')
    if rootdiff is not None:
        o.write(f"**Route check (1280 px, same states):** `/` vs `/index.html` — text only on /index.html: {len(rootdiff[0])}, only on /: {len(rootdiff[1])}; controls only on /index.html: {len(rootdiff[2])}, only on /: {len(rootdiff[3])}."
                + (' Differences: ' + json.dumps(rootdiff, ensure_ascii=False)[:600] if any(rootdiff) else ' Identical after clock normalisation.') + '\n\n')
    o.write('## Behaviour rows\n\n| ID | Behaviour | Rule | Check |\n|---|---|---|---|\n')
    for a, b, c, d in BEH: o.write(f'| {a} | {b} | {c} | {d} |\n')
    o.write('\n## Layer state per state (1280 px; 1000 and 390 px in the JSON — identical unless noted)\n\n| State | Layers button | switches on (busy) | Key: drawn | card state words (usgs, firms, ships, drifters, swpc, co2, seaice) |\n|---|---|---|---|---|\n')
    L0 = cens[0]['layerAt']
    for (s, l) in L0:
        cw = {c[0]: c[2] for c in l['cards']}
        o.write(f"| {s} | {l['panel']['label']} | {', '.join(x[0] + ('(busy)' if x[2] == 'true' else '') for x in l['sw'] if x[1] == 'true') or '—'} | {', '.join(l['drawn']) or '—'} | "
                + ' · '.join(cw.get('card-' + k, '?') for k in ['usgs', 'firms', 'ships', 'drifters', 'swpc', 'co2', 'seaice']) + ' |\n')
    same = all(json.dumps([[x[0], x[1]['sw'], x[1]['drawn'], x[1]['panel']['label']] for x in c['layerAt']]) == json.dumps([[x[0], x[1]['sw'], x[1]['drawn'], x[1]['panel']['label']] for x in L0]) for c in cens)
    o.write(f"\nSwitch states, drawn list and Layers label identical at all three widths: **{'yes' if same else 'NO — see JSON'}**.\n")
    o.write('\n## Controls\n\n| ID | Control | Role | Name | Visible in (1280 / 1000 / 390) |\n|---|---|---|---|---|\n')
    for r in rows:
        v = ' / '.join(','.join(r['visibleIn'].get(str(w), [])) or '—' for w in W)
        o.write(f"| {r['id']} | `{r['key'][:70]}` | {r['role']} | {r['name'][:70].replace('|', '/')} | {v} |\n")
    o.write('\n## Statements (K = caveat/qualification, C = credit/source)\n\n| ID | Where | K | C | Text | Visible in (1280 / 1000 / 390) |\n|---|---|---|---|---|---|\n')
    for x in st:
        v = ' / '.join(','.join(x['visibleIn'].get(str(w), [])) or '—' for w in W)
        o.write(f"| {x['id']} | #{x['where']} | {'K' if x['K'] else ''} | {'C' if x['C'] else ''} | {x['text'][:160].replace('|', '/')} | {v} |\n")
print(f"controls {len(rows)}; statements {len(st)} (K {sum(x['K'] for x in st)}, C {sum(x['C'] for x in st)}); route diff {None if rootdiff is None else [len(x) for x in rootdiff]}")
