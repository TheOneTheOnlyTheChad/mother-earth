# ME-015 revision: recomputes the Fires recovery (R1) and Kp run-status (R2) statements from the captured rows. Run: python3 r1-r2-check.py
import json, os, re, collections
from datetime import datetime as D, timedelta as T
H = os.path.dirname(os.path.abspath(__file__)); L = lambda n: json.load(open(os.path.join(H, n)))['results']; P = lambda s: D.fromisoformat(s.replace('Z', '+00:00'))
f = L('d1-r1-firms-runs.json'); st = [P(r['started_at']) for r in f]
print('R1 FIRES rows', len(f), f[0]['started_at'], '->', f[-1]['started_at'])
print(' spacing (min):', dict(collections.Counter(round((b - a).total_seconds() / 60) for a, b in zip(st, st[1:]))))
down = [r for r in f if r['status'] != 'ok' and r['started_at'] < '2026-12-21T13:30']
last = [r for r in f if r['status'] == 'ok' and r['started_at'] < '2026-12-20'][-1]; first = [r for r in f if r['status'] == 'ok' and r['started_at'] > '2026-12-20'][0]
between = [r for r in f if last['started_at'] < r['started_at'] < first['started_at']]
print(' last ok finished', last['finished_at'], last['records'], 'records'); print(' first ok finished', first['finished_at'], first['records'], 'records')
print(' runs between:', len(between), dict(collections.Counter((r['status'], r['http_status']) for r in between)), 'by day', dict(collections.Counter(r['started_at'][:10] for r in between)))
print(' of which normal early-day note / empty-later-in-day note:', sum(r['note'].startswith('no detections processed yet') for r in between), '/', sum(r['note'].startswith('empty response (header only)') for r in between))
print(' time between successful finishes:', P(first['finished_at']) - P(last['finished_at']))
after = [r for r in f if r['started_at'] > first['started_at']]
print(' after recovery:', dict(collections.Counter((r['status'], r['note'][:29] if r['status'] != 'ok' else '') for r in after)), 'not-ok span', [r['started_at'] for r in after if r['status'] != 'ok'][:1], [r['started_at'] for r in after if r['status'] != 'ok'][-1:])
k = L('d1-r2-swpc-runs.json'); kt = [P(r['started_at']) for r in k]; bad = [r for r in k if r['status'] != 'ok']
print('R2 KP rows', len(k), k[0]['started_at'], '->', k[-1]['started_at']); print(' status', dict(collections.Counter(r['status'] for r in k)))
print(' gaps over 61 min between runs:', sum(b - a > T(minutes=61) for a, b in zip(kt, kt[1:]))); print(' not ok:', [(r['started_at'], r['note']) for r in bad])
aft = [r for r in k if r['started_at'] > bad[-1]['started_at']]; print(' runs after the last not-ok run:', len(aft), dict(collections.Counter(r['status'] for r in aft)))
d = [r for r in k if r['started_at'] >= '2026-12-12']; print(' runs since 12 Dec:', len(d), dict(collections.Counter(r['status'] for r in d)))
a = [(int(re.search(r'age_s=(\d+)', r['note'])[1]), r['started_at']) for r in aft]; print(' oldest value age since then:', max(a), round(max(a)[0] / 3600, 2), 'h against the 7.5 h limit')
