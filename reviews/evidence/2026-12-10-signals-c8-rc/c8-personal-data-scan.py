#!/usr/bin/env python3
"""C8 RC personal-data scan (Claude, 10 Dec 2026). Reads the two private NOAA metadata files on the Mac copy
(never committed), collects the personal values in their contact records (names, e-mail, phone, street address,
postal code, record uuids), and searches every tracked file at a git commit for each value, case-insensitively.
Surnames and given names of 4+ letters are also searched on their own, whole-word. Postal codes are bare
numbers that collide with numeric data, so they are matched as whole numbers and judged only in the files C8 added or changed. Prints counts, field kinds and
file paths only: no personal value is ever printed.
Whole-word name parts, e-mail addresses and phone-number shapes are judged in every line the C8 work added since
be06388 (older files hold unrelated public provider addresses and ordinary words equal to a name part; their whole-repo
name-part count is reported only as a number).
  python3 -I c8-personal-data-scan.py <repo> <commit> <folder with the two metadata json files>
Exit 0 = no exact personal value in any tracked file, and no name part, e-mail or phone shape in C8's added lines."""
import json, os, re, subprocess, sys
repo, commit, src = sys.argv[1:4]
FILES = ['NRS_11_20191023-20211004_HMD_v3-metadata.json', 'NRS_11_2019-2021.json']
KEYS = {'CONTACT_NAME': 'name', 'EMAIL': 'email', 'PHONE': 'phone', 'ADDRESS': 'address', 'POSTAL_CODE': 'postal', 'uuid': 'uuid'}
vals = {}
def walk(o, parent=None):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in KEYS and isinstance(v, str) and v.strip() and parent in ('SCIENTISTS', 'SPONSORS', 'FUNDERS', None):
                vals.setdefault(v.strip(), KEYS[k])
            walk(v, k)
    elif isinstance(o, list):
        for v in o: walk(v, parent)
for f in FILES:
    walk(json.load(open(os.path.join(src, f), encoding='utf-8')))
words = {}
for v, kind in list(vals.items()):
    if kind == 'name':
        for w in re.findall(r"[A-Za-z][A-Za-z'\-]{3,}", v): words.setdefault(w, 'name-part')
git = lambda *a: subprocess.run(['git', '-C', repo, *a], capture_output=True, check=True).stdout
paths = [p for p in git('ls-tree', '-r', '--name-only', commit).decode().splitlines()]
hits, wordhits, posthits = [], [], []
for p in paths:
    b = git('show', f'{commit}:{p}')
    t = b.decode('utf-8', 'replace').lower()
    for v, kind in vals.items():
        if kind == 'postal':   # a bare 5-digit number: whole-number match, reported separately (numeric data collides)
            if re.search(r'(?<![\d.])' + re.escape(v) + r'(?![\d.])', t): posthits.append(p)
        elif v.lower() in t: hits.append((p, kind))
    for w, kind in words.items():
        if re.search(r'(?<![a-z])' + re.escape(w.lower()) + r'(?![a-z])', t): wordhits.append((p, kind))
changed = [p for p in git('diff', '--name-only', '--diff-filter=AM', 'be0638800311fbf7b2ae6178c4caf2913a0878f4', commit).decode().splitlines()]
# Lines the C8 work added (text files only), since the frozen base: name parts, e-mail and phone shapes are judged here,
# because older files hold unrelated public provider addresses and ordinary words that equal a name part.
added = []
for p in changed:
    if p.endswith(('.zip', '.bin', '.png', '.flac', '.webp')): continue
    d = git('diff', '-U0', 'be0638800311fbf7b2ae6178c4caf2913a0878f4', commit, '--', p).decode('utf-8', 'replace')
    added += [(p, l[1:]) for l in d.splitlines() if l.startswith('+') and not l.startswith('+++')]
EMAIL = re.compile(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}')
PHONE = re.compile(r'(?<![\d.])(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\d.])')
shape, added_name = [], []
for p, l in added:
    for m in EMAIL.findall(l):
        if not m.endswith('@anthropic.com'): shape.append((p, 'email-shape'))
    for m in PHONE.findall(l): shape.append((p, 'phone-shape'))
    for i, w in enumerate(sorted(words)):
        if re.search(r'(?<![A-Za-z])' + re.escape(w) + r'(?![A-Za-z])', l, re.I): added_name.append((p, 'name-part #%d' % i))
kinds = {}
for v, k in vals.items(): kinds[k] = kinds.get(k, 0) + 1
out = {'commit': commit, 'tracked_files_scanned': len(paths), 'personal_values': kinds, 'name_parts': len(words),
       'exact_value_hits_all_tracked_files': sorted(set(hits)),
       'name_part_whole_word_hits_all_tracked_files': len(set(wordhits)),
       'c8_added_lines_scanned': len(added), 'name_part_hits_in_c8_added_lines': sorted(set(added_name)),
       'postal_code_number_hits_all_files': len(set(posthits)),
       'postal_code_number_hits_in_c8_changed_files': sorted(set(posthits) & set(changed)),
       'c8_changed_files': len(changed), 'email_or_phone_shapes_in_c8_added_lines': shape}
print(json.dumps(out, indent=1))
sys.exit(0 if not hits and not added_name and not shape and not (set(posthits) & set(changed)) else 1)
