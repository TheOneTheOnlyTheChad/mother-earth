#!/usr/bin/env python3
"""D-2 preservation map: for every released SIGNALS section, what the tiles preview keeps and how its lifecycle is reached.
Static reading of signals.html and the host's HOSTED table (run from the repo root). Writes preservation-map.json beside it."""
import json, re, hashlib, os
H = open('signals.html', encoding='utf-8').read()
T = open('signals-tiles.js', encoding='utf-8').read()
main = open('/tmp/main-signals.html', encoding='utf-8').read() if os.path.exists('/tmp/main-signals.html') else None
def sections(h):
    secs = [(m.start(), m.group(1)) for m in re.finditer(r'<section[^>]*\sid="([^"]+)"', h)]
    out = {}
    for i, (pos, sid) in enumerate(secs):
        end = h.find('</section>', pos); out[sid] = h[pos:end]
    return out
S = sections(H)
text = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s)).strip()
hosted = re.findall(r"^  ([a-z]+): \{ (?:sec: '([a-z]+)'|secs: \[([^\]]+)\])", T, re.M)
subj = {}
for k, sec, secs in hosted:
    for s in ([sec] if sec else re.findall(r"'([a-z]+)'", secs)): subj[s] = k
loaders = dict(re.findall(r"\(window\.__sgLoaders=window\.__sgLoaders\|\|\{\}\)\.([a-z0-9]+)=", H) and [(k, True) for k in re.findall(r"\(window\.__sgLoaders=window\.__sgLoaders\|\|\{\}\)\.([a-z0-9]+)=", H)])
views = {k: re.findall(r"V(?:C)?\('([^']+)', '([a-z0-9]+)'", T[T.index(f"  {k}: {{"):T.index('\n', T.index(f"  {k}: {{") + 1) + 400]) for k in set(subj.values())}
rows = []
for sid, s in S.items():
    if sid in ('sg-cat',): continue
    where = [text(p) for p in re.findall(r'<p class="sg-where"[^>]*>(.*?)</p>', s, re.S) if text(p).startswith('Where:')]
    credit = [text(p)[:160] for p in re.findall(r'<p class="dim"[^>]*>(.*?)</p>', s, re.S) if text(p).startswith('Credit')]
    tags = [text(p) for p in re.findall(r'<p class="sg-tags"[^>]*>(.*?)</p>', s, re.S)]
    rows.append({ 'section': sid, 'subject': subj.get(sid), 'heading': (re.search(r'<h[23][^>]*id="([^"]+)"', s) or re.search(r'id="(ov-h)"', s)).group(1),
      'ids': len(re.findall(r'\sid="', s)), 'links_in': len(re.findall(r'href="#', s)), 'controls': re.findall(r'<button[^>]*id="([^"]+)"', s),
      'tags': tags, 'where': where, 'credit': credit,
      'released_bytes_equal_to_main': (main is not None and sid in sections(main) and sections(main)[sid] == s) })
out = { 'note': 'Static map of the released SIGNALS sections in the D-2 preview (branch signals-tiles-d2). Each section moves unchanged into the viewer under its subject; '
        'only its leading explanatory paragraphs move into "About this signal" when it has a stage. Lifecycle: each view is reached through the module export or released close named in signals-tiles.js HOSTED; code loads through the loader cancel hooks listed.',
        'subjects': sorted(set(subj.values())), 'loader_hooks': sorted(loaders), 'sections': rows, 'catalogue': 'sg-cat stays hidden in the preview (the tiles replace it) and is intact on the released page via "All sections, one page".' }
json.dump(out, open(os.path.join(os.path.dirname(__file__), 'preservation-map.json'), 'w'), indent=1, ensure_ascii=False)
for r in rows: print(f"{r['section']:12} {str(r['subject']):11} {r['heading']:6} ids={r['ids']:3} links={r['links_in']:2} where={len(r['where'])} credit={len(r['credit'])} same={r['released_bytes_equal_to_main']} ctl={r['controls']}")
print('loader hooks', len(loaders), sorted(loaders))
