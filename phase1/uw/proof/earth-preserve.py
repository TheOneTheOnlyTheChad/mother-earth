"""Stage 2.d — Earth preservation check: compare a proof-mode census with the released census of the same width and route.
Usage: python3 earth-preserve.py RELEASED.json PROOF.json [CONTRACT.json]
Every released control must exist in the proof with the same visibility and state (disabled, checked, pressed, expanded, busy) in every
state; every released text block (normalised clock values only, keyed by text + nearest id) must be visible in exactly the same states;
per state, the layer switches (on/busy), the Key's drawn list, every card's on/off class and state word, the Layers label and whether
the panel is open must be identical. Nodes the proof host adds (data-uw) are excluded from both censuses and listed, not compared.
With the contract, also checks that every K and C statement of the contract at this width is present in the proof census.
Exit 0 = preserved; 1 = a difference (listed)."""
import json, sys, importlib.util, os
spec = importlib.util.spec_from_file_location('ec', os.path.join(os.path.dirname(__file__), 'earth-contract.py'))
src = open(spec.origin).read(); norm_src = src[src.index('def norm'):src.index('KRE =')]; ns = {}; exec('import re\n' + norm_src, ns); norm = ns['norm']
R = json.load(open(sys.argv[1])); P = json.load(open(sys.argv[2])); C = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else None
bad = []
if R['width'] != P['width'] or R['states'] != P['states']: bad.append(f"census shape differs: width {R['width']} vs {P['width']}; states equal {R['states'] == P['states']}")
if P['errors']: bad.append(f"proof page errors: {P['errors'][:3]}")
rc = {c['key']: c for c in R['controls']}; pc = {c['key']: c for c in P['controls']}
for k, c in rc.items():
    if k not in pc: bad.append(f"control missing in proof: {k}"); continue
    for st, a in c['states'].items():
        b = pc[k]['states'].get(st)
        if b != a: bad.append(f"control {k} in {st}: released {a} vs proof {b}")
for k in pc:
    if k not in rc: bad.append(f"control added outside the host's own nodes: {k}")
def tmap(cen):
    m = {}
    for t in cen['text']: m.setdefault(norm(t['text']) + '\u0000' + t['id'], set()).update(t['visibleIn'])
    return m
rt, pt = tmap(R), tmap(P)
for k, v in rt.items():
    if k not in pt: bad.append(f"text missing in proof: #{k.split(chr(0))[1]} “{k.split(chr(0))[0][:120]}”")
    elif pt[k] != v: bad.append(f"text visible in different states: #{k.split(chr(0))[1]} “{k.split(chr(0))[0][:80]}” released {sorted(v)} proof {sorted(pt[k])}")
for k in pt:
    if k not in rt: bad.append(f"text added outside the host's own nodes: #{k.split(chr(0))[1]} “{k.split(chr(0))[0][:120]}”")
for (s, a), (s2, b) in zip(R['layerAt'], P['layerAt']):
    A = {'sw': a['sw'], 'drawn': a['drawn'], 'cards': a['cards'], 'label': a['panel']['label'], 'open': a['panel']['open'], 'rows': a['panel']['rows'], 'sheet': a.get('sheet')}
    B = {'sw': b['sw'], 'drawn': b['drawn'], 'cards': b['cards'], 'label': b['panel']['label'], 'open': b['panel']['open'], 'rows': b['panel']['rows'], 'sheet': b.get('sheet')}
    for k in A:
        if A[k] != B[k]: bad.append(f"layer state {s} {k}: released {json.dumps(A[k])[:200]} vs proof {json.dumps(B[k])[:200]}")
if C:
    w = str(P['width'])
    for x in C['statements']:
        if not (x['K'] or x['C']): continue
        want = set(x['visibleIn'].get(w, []))
        if not want: continue
        got = pt.get(x['text'] + '\u0000' + x['where'], set())
        if not want <= got: bad.append(f"contract {x['id']} ({'K' if x['K'] else ''}{'C' if x['C'] else ''}) not visible where required at {w} px: want {sorted(want)} got {sorted(got)}: “{x['text'][:100]}”")
added = {s: len(a) for s, a in P.get('added', [])}
print(f"earth-preserve {P['mode']} vs {R['mode']} at {P['width']} px {P['path']}: {len(rc)} controls, {len(rt)} text blocks, {len(R['states'])} states compared; host nodes per state {added}")
for b in bad[:60]: print('DIFF ', b)
print('PRESERVED' if not bad else f'NOT PRESERVED: {len(bad)} difference(s)'); sys.exit(1 if bad else 0)
