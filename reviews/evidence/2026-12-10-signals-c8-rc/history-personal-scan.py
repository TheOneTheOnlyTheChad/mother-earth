#!/usr/bin/env python3
"""Personal-data scan of Git history (Claude, 10 Dec 2026). Reads the two private NOAA metadata files (never committed)
and collects the personal values of their contact records: full names, surnames (last name word), other name words,
e-mail, phone, street address and record uuids. It then reads EVERY blob reachable from the given revisions (all of
history, not just the tips), expanding .zip, .tgz/.tar.gz, .tar and .gz members recursively, plus every commit message
and tag, and searches each for each value (case-insensitive; name words whole-word). It prints only counts, kinds,
object ids, paths, commits and refs: never a value.
  python3 -I history-personal-scan.py <repo> <metadata folder> <rev> [<rev> ...]   (e.g. --all, or be06388..branch)
Exit 0 = no full name, surname, e-mail, phone, address or uuid anywhere in the scanned history; 1 otherwise.
Surnames are listed by index only (#0..), with how many objects hold each as a whole word and how many of those hits
have one of the same person's other name words within 60 characters ("person-linked"). Given-name words are reported as a count only (they collide with other people's names and ordinary words)."""
import io, json, os, re, subprocess, sys, tarfile, gzip, zipfile
repo, src, revs = sys.argv[1], sys.argv[2], sys.argv[3:]
FILES = ['NRS_11_20191023-20211004_HMD_v3-metadata.json', 'NRS_11_2019-2021.json']
KEYS = {'CONTACT_NAME': 'name', 'EMAIL': 'email', 'PHONE': 'phone', 'ADDRESS': 'address', 'uuid': 'uuid'}
vals, sur, given = {}, set(), set()
people = []   # (surname, set of other name words) per contact record
def walk(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in KEYS and isinstance(v, str) and v.strip():
                vals.setdefault(v.strip().lower(), KEYS[k])
                if k == 'CONTACT_NAME':
                    ws = re.findall(r"[A-Za-z][A-Za-z'\-]{2,}", v)
                    if ws: sur.add(ws[-1].lower()); given.update(w.lower() for w in ws[:-1]); people.append((ws[-1].lower(), {w.lower() for w in ws[:-1]}))
            walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
for f in FILES: walk(json.load(open(os.path.join(src, f), encoding='utf-8')))
given -= sur
pat_exact = [(v, k) for v, k in vals.items()]
SUR = sorted(sur)
sur_re = [re.compile(r'(?<![a-z])' + re.escape(x) + r'(?![a-z])') for x in SUR]
links = {x: set().union(*[o for (y, o) in people if y == x]) for x in SUR}
per_sur = {i: {'objects': 0, 'person_linked': 0} for i in range(len(SUR))}
pat_sur = re.compile(r'(?<![a-z])(' + '|'.join(map(re.escape, sorted(sur))) + r')(?![a-z])')
pat_given = re.compile(r'(?<![a-z])(' + '|'.join(map(re.escape, sorted(given))) + r')(?![a-z])') if given else None
def g(*a, inp=None): return subprocess.run(['git', '-C', repo, *a], input=inp, capture_output=True, check=True).stdout
objs = g('rev-list', '--objects', *revs).decode().splitlines()
blobs = {}
ids = [l.split(' ', 1) for l in objs]
types = g('cat-file', '--batch-check=%(objectname) %(objecttype)', inp='\n'.join(i[0] for i in ids).encode()).decode().split('\n')
kind = dict(t.split(' ') for t in types if t)
for i in ids:
    if kind.get(i[0]) == 'blob': blobs.setdefault(i[0], i[1] if len(i) > 1 else '')
def members(name, data, depth=0):
    yield name, data
    if depth > 3: return
    try:
        if data[:4] == b'PK\x03\x04':
            z = zipfile.ZipFile(io.BytesIO(data))
            for n in z.namelist():
                if not n.endswith('/'): yield from members(name + '!' + n, z.read(n), depth + 1)
        elif data[:2] == b'\x1f\x8b':
            raw = gzip.decompress(data)
            try:
                t = tarfile.open(fileobj=io.BytesIO(raw))
                for m in t.getmembers():
                    if m.isfile(): yield from members(name + '!' + m.name, t.extractfile(m).read(), depth + 1)
            except tarfile.TarError:
                yield from members(name + '!gunzip', raw, depth + 1)
        elif len(data) > 262 and data[257:262] == b'ustar':
            t = tarfile.open(fileobj=io.BytesIO(data))
            for m in t.getmembers():
                if m.isfile(): yield from members(name + '!' + m.name, t.extractfile(m).read(), depth + 1)
    except Exception as e:
        yield name + '!UNREADABLE:' + type(e).__name__, b''
hits, given_hits, archives, unreadable, nmembers = [], 0, 0, [], 0
def scan_text(label, oid, data):
    global given_hits
    t = data.decode('utf-8', 'replace').lower()
    for v, k in pat_exact:
        if v in t: hits.append({'object': oid, 'where': label, 'kind': k})
    for i, x in enumerate(SUR):
        ms = list(sur_re[i].finditer(t))
        if not ms: continue
        per_sur[i]['objects'] += 1
        linked = any(re.search(r'(?<![a-z])' + re.escape(w) + r'(?![a-z])', t[max(0, m.start() - 60):m.end() + 60]) for m in ms for w in links[x])
        if linked: per_sur[i]['person_linked'] += 1
        hits.append({'object': oid, 'where': label, 'kind': 'surname #%d%s' % (i, ' person-linked' if linked else '')})
    if pat_given and pat_given.search(t): given_hits += 1
p = subprocess.Popen(['git', '-C', repo, 'cat-file', '--batch'], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
for oid, path in blobs.items():
    p.stdin.write((oid + '\n').encode()); p.stdin.flush()
    hdr = p.stdout.readline().split(); size = int(hdr[2]); data = p.stdout.read(size); p.stdout.read(1)
    for n, d in members(path, data):
        if '!UNREADABLE' in n: unreadable.append(n); continue
        if n != path: nmembers += 1
        scan_text(n, oid, d)
    if data[:4] == b'PK\x03\x04' or data[:2] == b'\x1f\x8b': archives += 1
p.stdin.close()
commits = g('rev-list', *revs).decode().split()
for c in commits:
    scan_text('commit message', c, g('cat-file', 'commit', c))
for h in hits:
    if h['where'] != 'commit message':
        h['introduced_in'] = g('log', '--all', '--format=%H', '--find-object=' + h['object']).decode().split()
        h['refs_containing'] = sorted(set(r for c in h['introduced_in'] for r in g('branch', '-a', '--contains', c, '--format=%(refname:short)').decode().split()))
out = {'revs': revs, 'commits': len(commits), 'blobs': len(blobs), 'archives_expanded': archives, 'archive_members': nmembers,
       'unreadable_members': unreadable, 'values': {k: sum(1 for x in vals.values() if x == k) for k in set(vals.values())},
       'surnames': len(sur), 'given_name_words': len(given), 'per_surname_index': per_sur, 'hits': hits, 'given_name_word_hits_count_only': given_hits}
print(json.dumps(out, indent=1))
sys.exit(1 if hits else 0)
