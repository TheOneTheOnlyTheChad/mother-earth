#!/usr/bin/env python3
"""SIGNALS section 9 (magnetic field) assessment: parse the four retained
Hermanus (HER) IAGA-2002 one-minute files and write measured facts to JSON.
Usage: python3 analyse_magnetic.py <dir with the four files> <out.json>
Standard library only. Values are read as given (0.01 nT text precision)."""
import hashlib, json, math, sys, os
from datetime import datetime, timedelta

MISSING = (99999.0, 88888.0)

def parse(path):
    raw = open(path, 'rb').read()
    lines = raw.decode('ascii').split('\n')
    hdr, cols, rows = {}, None, []
    for ln in lines:
        if not ln.strip():
            continue
        if ln.startswith(' ') and ln.rstrip().endswith('|') and not ln.startswith(' #'):
            k = ln[1:24].strip(); v = ln[24:69].strip(); hdr[k] = v
        elif ln.startswith(' #'):
            hdr.setdefault('_comments', []).append(ln[2:69].rstrip())
        elif ln.startswith('DATE'):
            cols = ln[:69].split()
        else:
            p = ln.split()
            t = datetime.strptime(p[0] + ' ' + p[1][:8], '%Y-%m-%d %H:%M:%S')
            rows.append((t, int(p[2]), [float(x) for x in p[3:7]]))
    return dict(path=os.path.basename(path), bytes=len(raw), sha256=hashlib.sha256(raw).hexdigest(),
                line_ending='LF' if b'\r\n' not in raw else 'CRLF', header=hdr, columns=cols, rows=rows)

def r2(x): return None if x is None else round(x, 2)

def stats(vals):
    v = [x for x in vals if x is not None]
    if not v: return None
    n = len(v); m = sum(v)/n
    sd = math.sqrt(sum((x-m)**2 for x in v)/(n-1)) if n > 1 else 0.0
    return dict(n=n, min=r2(min(v)), max=r2(max(v)), range=r2(max(v)-min(v)), mean=round(m, 3), sd=round(sd, 3))

def describe(f):
    rows = f['rows']; names = f['columns'][3:7]
    t0, t1 = rows[0][0], rows[-1][0]
    expected = int((t1 - t0).total_seconds() // 60) + 1
    step_ok = all((rows[i+1][0]-rows[i][0]) == timedelta(minutes=1) for i in range(len(rows)-1))
    out = dict(file=f['path'], bytes=f['bytes'], sha256=f['sha256'], line_ending=f['line_ending'],
               header={k: v for k, v in f['header'].items() if k != '_comments'},
               comments=f['header'].get('_comments', []), columns=f['columns'],
               first=t0.isoformat()+'Z', last=t1.isoformat()+'Z', records=len(rows),
               expected_records=expected, regular_1min=step_ok, components={})
    # decimals actually used
    for j, nm in enumerate(names):
        vals = [r[2][j] for r in rows]
        miss = sum(1 for x in vals if x in MISSING)
        good = [None if x in MISSING else x for x in vals]
        st = stats(good)
        # largest 1-minute change
        dmax, at = 0.0, None
        for i in range(1, len(rows)):
            a, b = good[i-1], good[i]
            if a is not None and b is not None and abs(b-a) > dmax:
                dmax, at = abs(b-a), rows[i][0].isoformat()+'Z'
        imin = min((i for i in range(len(rows)) if good[i] is not None), key=lambda i: good[i])
        imax = max((i for i in range(len(rows)) if good[i] is not None), key=lambda i: good[i])
        out['components'][nm] = dict(missing=miss, stats=st, min_at=rows[imin][0].isoformat()+'Z',
                                     max_at=rows[imax][0].isoformat()+'Z', max_1min_change=r2(dmax), max_1min_change_at=at)
    # derived checks for XYZ files: H, D and vector |B| vs 4th column
    if names[:3] in (['HERX', 'HERY', 'HERZ'],):
        H = [math.hypot(r[2][0], r[2][1]) for r in rows]
        Fv = [math.sqrt(r[2][0]**2 + r[2][1]**2 + r[2][2]**2) for r in rows]
        diff = [r[2][3] - fv for r, fv in zip(rows, Fv)]
        imin = min(range(len(H)), key=lambda i: H[i])
        out['derived'] = dict(
            H_from_XY=dict(stats=stats(H), min_at=rows[imin][0].isoformat()+'Z'),
            fourth_minus_vector_F=stats(diff),
            note='H = sqrt(X^2+Y^2); vector F = sqrt(X^2+Y^2+Z^2); 4th column minus vector F tests what the 4th column holds')
    return out

def compare_def_qd(d, q):
    """d: definitive XYZG, q: quasi-definitive HDZF (D in minutes of arc). Same minutes."""
    dm = {r[0]: r[2] for r in d['rows']}
    dh, dd, dz, df = [], [], [], []
    for t, _, v in q['rows']:
        if t not in dm: continue
        X, Y, Z, G = dm[t]
        H = math.hypot(X, Y); Dmin = math.degrees(math.atan2(Y, X))*60
        h, Dq, z, fq = v
        if any(x in MISSING for x in (h, Dq, z, fq, X, Y, Z, G)): continue
        dh.append(H-h); dd.append(Dmin-Dq); dz.append(Z-z); df.append(G-fq)
    return dict(minutes_compared=len(dh),
                H_def_minus_qd_nT=stats(dh), D_def_minus_qd_arcmin=stats(dd),
                Z_def_minus_qd_nT=stats(dz), fourth_def_minus_F_qd_nT=stats(df),
                note='definitive H and D derived from X,Y; QD D given in minutes of arc')

def main():
    src, outp = sys.argv[1], sys.argv[2]
    names = sorted(x for x in os.listdir(src) if x.startswith('HER_') and x.endswith('.txt'))
    files = {n: parse(os.path.join(src, n)) for n in names}
    res = dict(script='analyse_magnetic.py', files=[describe(files[n]) for n in names])
    d = files['HER_20240510_3d_min_definitive.iaga2002.txt']; q = files['HER_20240510_3d_min_quasi-def.iaga2002.txt']
    res['definitive_vs_quasidef_2024_05_10_12'] = compare_def_qd(d, q)
    # hourly-binned H range for the lead candidate (for sizing a display)
    json.dump(res, open(outp, 'w'), indent=1, sort_keys=False)
    print(json.dumps(res['definitive_vs_quasidef_2024_05_10_12'], indent=1))
    for f in res['files']:
        print(f['file'], f['records'], f['expected_records'], f['regular_1min'], {k: (v['missing'], v['stats']['min'], v['stats']['max'], v['stats']['range'], v['min_at'], v['max_1min_change'], v['max_1min_change_at']) for k, v in f['components'].items()})
        if 'derived' in f: print('  derived', json.dumps(f['derived']))
main()
