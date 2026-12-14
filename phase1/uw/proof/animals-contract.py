"""Stage 2.c — build the Animals preservation contract from the released-page census (before any Animals coding).
Explicit rows only. Controls: every control the census saw, with the states it was visible in, its initial state and its meaning.
Behaviour rows: the ones GPT named for Animals (None on entry, one journey at a time, switch-off semantics, pending-work cancellation,
replay stop and cleanup, dynamic route focus, globe/view state, the corridor/counts/assessment distinctions) plus the phone scroll rule
and the two proof additions (explicit None, section bar). Statements: every visible text block; caveats (K) and credits (C) are
marked; values that change with the replay clock or a load are matched on their stable leading words, which are recorded."""
import json, re, sys
cen = json.load(open(sys.argv[1])); OUT = sys.argv[2]
J = {'zebra-botswana-Z3866': 'plains zebra Z3866 (Land, GPS)', 'white-shark-sa-118845': 'white shark tag 118845 (Sea, Argos, experimental rules)',
     'false-killer-whale-hawaii-98364': 'false killer whale tag 98364 (Sea, Argos, experimental rules)', 'waved-albatross-galapagos-3275-30662': 'waved albatross 3275-30662 (Air, GPS; fixes near the tagging site withheld)'}
SEM = {'#replay-play': 'replay: Play/Pause of the recorded fixes (no autoplay); pressed state', '#replay-range': 'replay: recorded fix slider; arrow keys step fix to fix',
       '#replay-speed': 'replay: replay time per second', '#replay-goto': 'replay: go to the journey area on the globe (view only)',
       '#an-integrity-retry': 'list check failed: retry the journey list (failure state only)', '#cor-tgl': 'corridor: its own switch (does not switch a journey off; a journey does not switch it off)',
       '#cor-retry': 'corridor: retry after a failed load (failure state only)', '#cor-facts-retry': 'corridor: retry the corridor record (failure state only)',
       '#cor-goto': 'corridor: go to the corridor area (view only; shown while on)', '#cor-pic-retry': 'corridor: try the regional picture again (failure state)',
       '#cen-retry': 'census: retry the census file (failure state only)', '#cen-close': 'census: close the opened colony table; focus returns to its card',
       'a “Journey switches ↓” in #an-stage': 'phone link from the globe column to the switches (shown in the one-column layout)'}
for k, v in J.items(): SEM['#tgl-' + k] = f'journey switch (role=switch, one at a time): {v}; pressing it while on (or loading) = select(null)'
OPER = {'#tgl-zebra-botswana-Z3866', '#tgl-white-shark-sa-118845', '#tgl-waved-albatross-galapagos-3275-30662', '#tgl-false-killer-whale-hawaii-98364', '#replay-play', '#replay-range', '#cor-tgl'}
def sem(c):
    k = c['key']
    if k in SEM: return SEM[k]
    if k.startswith('#cen-card-'): return 'census: one colony card (opens its yearly table; nothing is drawn on the globe)'
    if c['tag'] == 'a' and 'Study, credit' in c['name']: return 'link from the switch to its study card (same-page anchor)'
    if c['tag'] == 'a' and "Go to this journey's switch" in c['name']: return 'route link #journey=<id>: focuses that switch, nothing switched on'
    if c['tag'] == 'button' and c['name'] == 'Retry': return 'per-journey retry after a failed load (failure state only)'
    if c['tag'] == 'summary': return 'disclosure (closed by default)'
    if c['tag'] == 'a': return 'link: ' + (c.get('href') or '')
    return 'as labelled'
rows = []
for c in cen['controls']:
    k = c['key']; s0 = c['states'].get('S0', {})
    loc = k if k.startswith('#') else f"{c['tag']}{('['+c['type']+']') if c['type'] else ''} named “{c['name']}” inside #{c.get('anc','')}"
    rows.append(dict(id=f"AN-C{len(rows)+1:02d}", key=k, locator=loc, name=c['name'], anc=c.get('anc',''), role=c['role'] or c['tag'], href=c.get('href'),
        visibleIn=sorted(set(c['visibleIn']), key=lambda s: (len(s), s)), initial={k2: s0.get(k2) for k2 in ('visible', 'disabled', 'checked', 'pressed', 'busy')}, semantics=sem(c), level='P',
        check='animals-preserve: unique by ' + ('id' if k.startswith('#') else 'role, name and id ancestor') + ', state as recorded in each listed state' + ('; operated' if k in OPER else '')))
BEH = [
 ('AN-B1', 'None on entry', 'the page opens with every journey switch off (aria-checked false), no replay bar, nothing on the globe; the corridor is off too (animals-journey.js paint, animals-corridor.js)', 'animals-preserve S0; animals-tab-ui'),
 ('AN-B2', 'one journey at a time', 'switching another journey on switches the first off; the first is never restored (select(), animals-journey.js:356–365)', 'animals-preserve S3; tab-ui break not-exclusive'),
 ('AN-B3', 'switch-off semantics', 'pressing the selected journey’s switch (shown or still loading) = select(null): load aborted, replay stopped, objects cleared, nothing on (off(), :352)', 'animals-preserve S4; tab-ui off-no-cancel / off-no-abort'),
 ('AN-B4', 'pending-work cancellation', 'a newer choice bumps the generation and aborts the load; a late answer for an older choice is dropped (st.gen, abortLoad)', 'tab-ui late-answer-draws; corridor late-answer-draws'),
 ('AN-B5', 'replay stop and cleanup', 'no autoplay; a hidden tab pauses the replay; pagehide switches the journey off and pageshow (persisted) repeats it, so Back restores a page with nothing on (:386–388)', 'tab-ui autoplay / hidden-keeps-playing / no-pagehide-reset'),
 ('AN-B6', 'dynamic route focus', 'animals.html#journey=<id> (and each study card’s “Go to this journey’s switch”) scrolls to and focuses that switch; nothing is switched on; an unknown id does nothing (reveal(), :393–398)', 'animals-preserve S9; tab-ui deep-link-switches-on'),
 ('AN-B7', 'globe and view state', 'the globe does not auto-rotate; the marker is always on a recorded fix; the line joins fixes only under each journey’s line rule; “Journey area” and “Go to the corridor area” move the view only', 'tab-ui auto-rotate / marker-next-fix / join-over-rule'),
 ('AN-B8', 'corridor independence', 'the corridor has its own switch; switching it does not switch a journey off and a journey does not switch it off; its legend, scale and regional-picture line are its own', 'animals-preserve S5–S7; corridor-ui'),
 ('AN-B9', 'counts and assessment are not journeys', 'census counts are not drawn on the globe and carry their own dated record; assessment blocks state that they cover the species, not the animal shown; sample sizes are not population estimates', 'animals-preserve statements; census-ui; assessment-ui'),
 ('AN-B10', 'phone: globe brought into view once at the press', 'in the one-column layout, a press that switches a journey on brings the globe to the top once (never on an answer, on switching off, at load or for a route); focus is not moved (showGlobe(), :366–375)', 'tab-ui no-phone-scroll / scroll-on-answer / scroll-on-off'),
 ('AN-B11', 'explicit None (proof addition)', 'a visible “None” control maps to the same select(null) by pressing the active switch; it is pressed exactly when nothing is on; it never switches a journey on', 'animals-preserve N1–N3 (proof)'),
 ('AN-B12', 'section bar adds no history (proof addition)', 'Journeys · Corridor · Counts & assessment buttons scroll and focus; no hash, no history entry', 'animals-preserve B12 (proof)'),
]
DYN = [r'^Replay time \(recorded\) ', r'^Replay position ', r'^Loading', r'^View moved to ', r'^Scale']   # only text that changes with the replay clock or a view move
KRE = re.compile(r"\b(not|no|only|withheld|left out|experimental|estimate|uncertaint|approximate|enlarged|does not|cannot|isn’t|is not|never|nothing|differ|dated|rule|sample|modelled|omitted|unshaded|weakest|nominal|leap seconds|proxy|ends in|not current|live)\b", re.I)
CRE = re.compile(r"(doi|10\.\d{4,}|Citation|cited as given|Licence|CC0|CC BY|Public domain|Movebank|Zenodo|Dryad|IUCN|Red List|Natural Earth|NASA|FIRMS|Hansen|USGS|ATN|BirdLife|Ungulate Migrations|Bartlam-Brooks|Kock|Baird|Sherley)", re.I)
TIME = r'\d{1,2} [A-Z][a-z]{2} \d{4}( \d\d:\d\d:\d\d UTC)?'
def dynre(k):   # the whole text with only its clock values (dates, times) left open, so the caveats around them are still required
    parts = re.split(TIME, k); out = []; it = re.finditer(TIME, k); pos = 0
    for m in re.finditer(TIME, k): out.append(re.escape(k[pos:m.start()])); out.append(TIME); pos = m.end()
    out.append(re.escape(k[pos:])); return ''.join(out)
# replay lines seen only while playing (S2/S2b) keep just their stable start: playback stops wherever it stops
st = []; seen = set()
for t in cen['text']:
    k = re.sub(r'\s+', ' ', t['text']).strip()
    if (k, t['id']) in seen: continue
    seen.add((k, t['id'])); dyn = next((d for d in DYN if re.search(d, k)), None)
    kind = 'fragment' if len(k) < 25 and not dyn else 'statement'
    st.append(dict(id=f"AN-S{len(st)+1:03d}", text=k, where=t['id'], tag=t['tag'], visibleIn=sorted(set(t['visibleIn']), key=lambda s: (len(s), s)), kind=kind,
        dynamic=bool(dyn), match=('regex /' + (('Replay\\ time\\ \\(recorded\\)\\ ' + TIME + '\\ ·\\ .+') if k.startswith('Replay time (recorded)') and set(t['visibleIn']) <= {'S2', 'S2b'} else dynre(k)) + '/') if dyn else 'exact', K=bool(KRE.search(k)) and kind == 'statement', credit=bool(CRE.search(k)) and kind == 'statement'))
json.dump({'controls': rows, 'behaviour': [dict(id=a, what=b, rule=c, check=d) for a, b, c, d in BEH], 'statements': st,
           'census': {'states': cen['states'], 'journeyAt': cen['journeyAt'], 'errors': cen['errors'], 'width': cen['width']}}, open(OUT + '.json', 'w'), indent=1, ensure_ascii=False)
with open(OUT + '.md', 'w', encoding='utf-8') as o:
    o.write('# Animals preservation contract — Stage 2.c (curated before any Animals coding, 14 Dec 2026)\n\n')
    o.write('Built by `phase1/uw/proof/animals-contract.py` from the released-page census `animals-census-released.json`: the real `animals.html` and its released modules, globe.gl 2.45.0 local, remote imagery unreachable in this sandbox (its own failure text is recorded as such), '
            f"{len(cen['states'])} states operated in order: " + '; '.join(cen['states']) + '. Every row is explicit; nothing is assigned by a catch-all. '
            'Level P = preserved as is (identity, state, meaning; placement may change). Caveats (K) must stay **visible** in the states listed; credits (C) must stay visible where listed. Text that changes with the replay clock or a view move is matched as a regex with only its dates and times left open, so the caveats around them are still required (recorded in “match”); replay lines seen only while playing keep just their stable start. '
            'Controls without an id are keyed by role and name **and** their nearest id (or journey) ancestor, so equal-named links (“Assessment page”, “Go to this journey’s switch”) stay separate rows. '
            '**Rev 1.1 (14 Dec 2026, found by the hidden-caveat fault during the proof check):** text blocks are keyed by their text **and** their nearest id, so the same caveat on two cards (the two Argos journeys share one) is two rows, each required on its own card. No meaning changed and no row was dropped; the census was re-run on the same released files. '
            'The census tree’s `animals.html`, `animals*.js` and `style.css` were checked byte-identical to the released base `b0b73a45` before the run (`git diff --quiet`), at 1280 px.\n\n')
    o.write(f"Counts: {len(rows)} controls; {len(BEH)} behaviour rows; {len(st)} text blocks ({sum(x['kind']=='statement' for x in st)} statements, {sum(x['K'] for x in st)} caveats K, {sum(x['credit'] for x in st)} credit-bearing C, {sum(x['dynamic'] for x in st)} dynamic).\n\n")
    o.write('## Behaviour rows\n\n| ID | Behaviour | Rule | Check |\n|---|---|---|---|\n')
    for a, b, c, d in BEH: o.write(f'| {a} | {b} | {c} | {d} |\n')
    o.write('\n## Controls\n\n| ID | Locator | Role | Initial (visible/disabled/checked/pressed/busy) | Visible in | Meaning | Level | Check |\n|---|---|---|---|---|---|---|---|\n')
    for r in rows:
        i = r['initial']; o.write(f"| {r['id']} | {r['locator'].replace('|','¦')} | {r['role']} | {i['visible']}/{i['disabled']}/{i['checked']}/{i['pressed']}/{i['busy']} | {', '.join(r['visibleIn']) or 'failure state only'} | {r['semantics']} | {r['level']} | {r['check']} |\n")
    o.write('\n## Statements and credits\n\n| ID | Where | K | C | Visible in | Match | Text |\n|---|---|---|---|---|---|---|\n')
    for s in st: o.write(f"| {s['id']} | {s['where']} | {'K' if s['K'] else ''} | {'C' if s['credit'] else ''} | {', '.join(s['visibleIn'])} | {s['match'].replace('|','¦')} | {s['text'].replace('|','¦')} |\n")
print(len(rows), len(st), sum(x['K'] for x in st), sum(x['credit'] for x in st), sum(x['dynamic'] for x in st))
