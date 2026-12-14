"""CP2 corrections R4 — credit map rebuilt from REGISTER.md terms and the served page/script text.
Separates: current uses (served-file occurrences, file:line), current visible credit wording (credit-like lines at those uses),
required wording / citation as REGISTER records it (full text, no truncation), placement determinations (none: REGISTER line 6
is an open question from 4 Nov 2026, not a determination), and open questions. Status is derived from the served files,
not copied from REGISTER headings. Rows with no served occurrence are 'no served use found (unknown — review)', never 'not on a page'."""
import re, json, sys, glob, os
ROOT = sys.argv[1]; OUT = sys.argv[2]
reg = open(os.path.join(ROOT, 'REGISTER.md'), encoding='utf-8').read()
secs = re.split(r'\n(?=## )', reg)[1:]
served = sorted(glob.glob(os.path.join(ROOT, '*.html')) + glob.glob(os.path.join(ROOT, '*.js')))
files = {os.path.basename(f): open(f, encoding='utf-8', errors='replace').read().split('\n') for f in served}
REQ = re.compile(r'^- \*\*(Attribution[^*]*|Credit[^*]*|Citation[^*]*|Licence and credit|Terms \(verbatim\)|Reuse terms|Rights|Licence[^*]*|Commercial use)\*\*:?\s*(.*)$', re.M)
CRED = re.compile(r'(Credit|Courtesy|©|Contains modified|Imagery:|Data:|Source:|Citation|cite|DOI|doi\.org|licen[cs]e|CC BY|public domain)', re.I)
# Hand-reviewed tokens for sources whose heading names are too generic to match; every other row uses its own identifiers.
MANUAL = {
 'NSIDC': ['NSIDC', 'Sea Ice Index', 'G02135'], 'Big Five': ['Big Five'], 'Chronostratigraphic': ['Chronostratigraphic', 'chart.ttl', 'ICS chart', 'International Commission on Stratigraphy'],
 'Dust RGB': ['Dust RGB', 'Contains modified EUMETSAT'], 'Ocean heat': ['ocean heat', 'oceanheat', 'OHC'], 'Scientific Visualization Studio': ['Scientific Visualization Studio', 'SVS'],
 'Argo GDAC': ['Argo'], 'CNEOS': ['CNEOS', 'fireball'], 'Global Forecast System': ['GFS', 'Global Forecast System'], 'Animal Telemetry Network': ['Animal Telemetry', 'ATN', '98364'], 'Ozone Watch': ['Ozone Watch', 'ozone hole'], 'GeoColour': ['GeoColour', 'GeoColor', 'EO:EUM:DAT:0913'],
 'Solar Dynamics Observatory': ['Solar Dynamics Observatory', 'NASA/SDO', 'SDO/HMI', 'HMIIC'], 'SDO/AIA': ['SDO/AIA', 'AIA 193', 'AIA20120601'],
}
BROAD = set()
def tokens(h):
    t = set(re.findall(r'`([^`]{4,})`', h)) | set(re.findall(r'10\.\d{4,}/[^\s`),]+', h))
    org = re.split(r' — | \(', h)[0].strip()
    if len(org) >= 4: t.add(org); BROAD.add(org)
    for k, v in MANUAL.items():
        if k.lower() in h.lower(): t |= set(v)
    return sorted(t, key=len, reverse=True)
rows = []
for s in secs:
    h = s.split('\n')[0][3:].strip()
    req = [{'label': m.group(1), 'text': m.group(2).strip()} for m in REQ.finditer(s)]
    toks = tokens(h); uses = []
    for fn, lines in files.items():
        for i, L in enumerate(lines):
            hit = next((k for k in toks if (k.lower() in L.lower() if k.isupper() is False else re.search(r'\b' + re.escape(k) + r'\b', L))), None)
            if hit:
                j = L.lower().find(hit.lower()); snip = L[max(0, j - 120): j + 220].strip()
                uses.append({'broad': hit in BROAD, 'file': fn, 'line': i + 1, 'token': hit, 'credit_like': bool(CRED.search(snip)), 'snippet': snip})
    heading_says_not_on_page = bool(re.search(r'not on (a|the) page', h, re.I))
    spec = [u for u in uses if u['token'] not in BROAD]
    status = 'served use found (specific identifier)' if spec else ('organisation named only — review (may be another product)' if uses else 'no served use found (unknown — review)')
    flag = 'REGISTER heading says not on a page, but served files use it by a specific identifier — heading label stale' if heading_says_not_on_page and spec else ''
    rows.append({'entry': h, 'tokens': toks, 'status': status, 'flag': flag, 'pages': sorted({u['file'] for u in uses}),
                 'credit_lines': [u for u in uses if u['credit_like']][:12], 'use_count': len(uses),
                 'required': req, 'placement_determination': 'none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept',
                 'open_questions': ['placement (REGISTER line 6)'] + (['source states required wording — confirm the visible credit carries it verbatim'] if any('verbatim' in r['label'].lower() or 'required' in r['text'].lower() for r in req) else [])})
json.dump(rows, open(OUT + '.json', 'w'), indent=1, ensure_ascii=False)
with open(OUT + '.md', 'w', encoding='utf-8') as o:
    o.write('# Credit map — corrected (CP2 corrections R4, 14 Dec 2026)\n\nBuilt by `credit_map.py` from REGISTER.md and the served `*.html`/`*.js` at the branch head. Supersedes `CREDIT-MAP.md` (kept, with a dated correction note). '
            'Columns are separated: **current uses** (where served files use the source), **current credit wording** (credit-like lines at those uses, file:line), **required wording / citation** (REGISTER text, full), **placement determination** (none — REGISTER line 6 is an open question), **open questions**. '
            'Status comes from the served files, not from REGISTER headings. A row with no served occurrence is *unknown — review*, never *not on a page*. Matching is by identifiers; every row is open to correction.\n\n')
    o.write(f'Rows: {len(rows)}; served use found: {sum(r["status"].startswith("served use found") for r in rows)}; unknown: {sum(not r["status"].startswith("served use found") for r in rows)}; stale "not on a page" headings: {sum(bool(r["flag"]) for r in rows)}.\n\n')
    for n, r in enumerate(rows, 1):
        o.write(f'## C{n:02d} · {r["entry"]}\n\n- **Status:** {r["status"]}' + (f' — **{r["flag"]}**' if r['flag'] else '') + '\n')
        o.write(f'- **Pages/files using it:** {", ".join(r["pages"]) or "—"} ({r["use_count"]} lines)\n- **Current credit wording (as served):**' + ('' if r['credit_lines'] else ' none found at the matched lines — review') + '\n')
        for u in r['credit_lines'][:6]: o.write(f'  - `{u["file"]}:{u["line"]}` — {u["snippet"].replace("|", "¦")}\n')
        o.write('- **Required wording / citation / terms (REGISTER):**' + ('' if r['required'] else ' none recorded') + '\n')
        for q in r['required']: o.write(f'  - *{q["label"]}:* {q["text"]}\n')
        o.write(f'- **Placement determination:** {r["placement_determination"]}\n- **Open questions:** {"; ".join(r["open_questions"])}\n\n')
print(json.dumps({'rows': len(rows), 'found': sum(r['status'].startswith('served use found') for r in rows), 'stale': [r['entry'][:70] for r in rows if r['flag']], 'unknown': [r['entry'][:70] for r in rows if not r['uses'] if False] if False else [r['entry'][:80] for r in rows if not r['status'].startswith('served use found')]}, indent=1))
