#!/usr/bin/env python3
"""Tests for phase1/signals/build_soundscape.py (SIGNALS C8). Python standard library only.

    python3 -I phase1/signals/test_build_soundscape.py "<path to _source-data/signals-sound>"

Expectations are recomputed here independently of the builder (edges, weights, codec, percentiles) from the pinned CSV,
and checked against the committed assets. Each control feeds a deliberately wrong input or rule and must be caught.
"""
import csv, datetime as dt, decimal, hashlib, importlib.util, json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
spec = importlib.util.spec_from_file_location('bs', os.path.join(HERE, 'build_soundscape.py'))
bs = importlib.util.module_from_spec(spec); spec.loader.exec_module(bs)
F = P = 0


def ok(name, cond, info=''):
    global F, P
    if cond:
        P += 1
    else:
        F += 1; print('FAIL', name, str(info)[:300])


def raises(fn):
    try:
        fn()
    except bs.BuildError:
        return True
    return False


folder = sys.argv[1]
text = bs.verify_pins(folder)
ok('0a both input pins pass', True)
import shutil, tempfile
with tempfile.TemporaryDirectory() as td:
    raw = bytearray(open(os.path.join(folder, bs.CSV_NAME), 'rb').read()); raw[-5] ^= 1
    open(os.path.join(td, bs.CSV_NAME), 'wb').write(raw); shutil.copy(os.path.join(folder, bs.META_NAME), td)
    ok('0b control: a one-byte change to the CSV is refused by the pin', raises(lambda: bs.verify_pins(td)))
rows = list(csv.reader(text.splitlines())); header, body = rows[0], rows[1:]

# ---------- header, rows, NaN column
ok('1a raw header: cells 1 and 2 are both "0"', header[1] == '0' and header[2] == '0', header[:4])
lines = text.split('\r\n') if '\r\n' in text else text.split('\n')
bad_hdr = '\r\n'.join([lines[0].replace(',0,0,1,', ',0,0.1,1,', 1)] + lines[1:])
ok('1b control: a pandas-style "0.1" rename of the 0 Hz header is refused', raises(lambda: bs.parse(bad_hdr)))
p = bs.parse(text)
ok('1c 1,440 rows, one per minute after dropping seconds', len(p[2]) == 1440)
ok('1d the row printed 03:15:06 is kept as printed', p[2][195] == '15-Nov-2020 03:15:06')
ok('1e the 2,497.5 Hz column is NaN in every row and outside the display', all(r[-1] == 'NaN' for r in body) and header[-1] == '2497.5' and max(p[1][j] for j in p[5]) == 1997.6)
row9 = body[9][:]; row9[2 + p[1].index(500.0 if 500.0 in p[1] else 100.0)] = 'NaN'
bad_nan = '\r\n'.join(lines[:10] + [','.join(row9)] + lines[11:])
ok('1f control: a NaN inside 10-2,000 Hz is refused', raises(lambda: bs.parse(bad_nan)))

# ---------- reference edges (independent)
freqs = [float(c) for c in header[2:]]
disp = [f for f in freqs if 10 <= f <= 2000]
md = [f for f in disp if f >= 435]
ks = [round(1000 * math.log10(f) + 0.5) for f in md]
ok('2a millidecade labels equal round(10^((k-0.5)/1000), 1) for consecutive k from 2,639', ks[0] == 2639 and all(b - a == 1 for a, b in zip(ks, ks[1:]))
   and all(abs(f - round(10 ** ((k - 0.5) / 1000), 1)) < 1e-9 for f, k in zip(md, ks)), ks[:3])
def ref_edges(f):
    if f >= 435:
        k = round(1000 * math.log10(f) + 0.5); return 10 ** ((k - 1) / 1000), 10 ** (k / 1000)
    return (433.5, 10 ** 2.638) if f == 434 else (f - 0.5, f + 0.5)
E = [ref_edges(f) for f in disp]
gaps = [abs(E[i + 1][0] - E[i][1]) for i in range(len(E) - 1)]
ok('2b reference edges contiguous within 1e-9 Hz', max(gaps) < 1e-9, max(gaps))
ok('2c band 434 ends at 10^2.638 Hz; band 435 is k=2639 (434.51-435.51 Hz)', abs(E[disp.index(434.0)][1] - 10 ** 2.638) < 1e-12
   and abs(E[disp.index(435.0)][0] - 434.51022) < 1e-5 and abs(E[disp.index(435.0)][1] - 435.51187) < 1e-5)
r1 = [(f - 0.5, f + 0.5) if f <= 435 else (f * 10 ** -0.0005, f * 10 ** 0.0005) for f in disp]
ok('2d control: rev 1 rounded-centre edges fail the contiguity check', max(abs(r1[i + 1][0] - r1[i][1]) for i in range(len(r1) - 1)) > 1e-3)
as1hz = [(f - 0.5, f + 0.5) if f <= 435 else ref_edges(f) for f in disp]
ok('2e control: treating 435 as a 1 Hz band fails the transition check', abs(as1hz[disp.index(435.0)][1] - as1hz[disp.index(436.0)][0]) > 1e-3
   or abs(as1hz[disp.index(434.0)][1] - 10 ** 2.638) > 1e-3)
ok('2f builder edges equal the independent edges for every band', all(abs(a - c) < 1e-12 and abs(b - d) < 1e-12 for (a, b), (c, d) in zip(E, [bs.band_edges(f) for f in disp])))

# ---------- codec (independent, Decimal round half up)
def enc_ref(L):
    if L < 40: return 0
    if L > 120: return 255
    return 1 + int(((decimal.Decimal(repr(L)) - 40) * 2).quantize(decimal.Decimal(1), rounding=decimal.ROUND_HALF_UP))
def enc_rev1(L):
    c = int(round((L - 40) * 2)); return 0 if c < 1 else 255 if c > 160 else c
probes = {39.9: 0, 39.999999: 0, 40.0: 1, 40.1: 1, 40.2: 1, 40.24: 1, 40.25: 2, 40.26: 2, 40.5: 2, 80.25: 82, 80.75: 83,
          119.74: 160, 119.75: 161, 119.76: 161, 119.9: 161, 120.0: 161, 120.000001: 255, 120.1: 255, 120.3: 255}
ok('3a all 19 boundary probes: builder codec', all(bs.enc(L) == c for L, c in probes.items()), [(L, bs.enc(L), c) for L, c in probes.items() if bs.enc(L) != c])
ok('3b all 19 boundary probes: independent Decimal ROUND_HALF_UP', all(enc_ref(L) == c for L, c in probes.items()))
ok('3c control: the rev 1 codec fails 16 of the 19 probes', sum(enc_rev1(L) != c for L, c in probes.items()) == 16)
ok('3d all 161 in-range codes round-trip', all(bs.enc(40 + 0.5 * (c - 1)) == c for c in range(1, 162)))

# ---------- grid recomputed independently
vals = [[float(r[2 + j]) for j, f in enumerate(freqs) if 10 <= f <= 2000] for r in body]
TOP = 10 ** 3.301; ed = [10 * (TOP / 10) ** (r / 160) for r in range(161)]
W = [[(k, min(ed[r + 1], b) - max(ed[r], a)) for k, (a, b) in enumerate(E) if min(ed[r + 1], b) > max(ed[r], a)] for r in range(160)]
grid = bytes(enc_ref(10 * math.log10(sum(10 ** (vals[i][k] / 10) * w for k, w in ws) / sum(w for _, w in ws))) for i in range(1440) for ws in W)
D = os.path.join(ROOT, 'assets', 'signals', 'soundscape')
G = open(os.path.join(D, bs.BIN_NAME), 'rb').read()
ok('4a committed grid equals the independent recomputation (230,400 B)', G == grid and len(G) == 230400, hashlib.sha256(G).hexdigest())
ok('4b grid sha256 equals the assessment rev 2 value', hashlib.sha256(G).hexdigest() == 'e2884454db4edee2f646e58df4a0260c3847b61c15e7b791692e83c0ec88b426')
ok('4c grid holds only valid codes (0, 1-161, 255); 2 above 120 dB, none below 40', all(c <= 161 or c == 255 for c in G) and G.count(255) == 2 and G.count(0) == 0)
chk = [2 if all(10 <= disp[k] <= 435 for k, _ in ws) else 0 if not any(10 <= disp[k] <= 435 for k, _ in ws) else 1 for ws in W]
J = json.load(open(os.path.join(D, bs.JSON_NAME)))
mod = open(os.path.join(ROOT, 'signals-soundscape.js'), encoding='utf-8').read()
meta = json.loads(mod.split('const META = ', 1)[1].split(';\n', 1)[0])
exp_chk = bs.rle(chk)
ok('4d row check status: 113 checked, 1 partly checked (mixed), 46 not checked; module carries the same', chk.count(2) == 113 and chk.count(1) == 1 and chk.count(0) == 46 and meta['chk'] == exp_chk, exp_chk)
ok('4e partly checked row is the one straddling 435.51 Hz', all((ed[r] < 435.51187 < ed[r + 1]) == (chk[r] == 1) for r in range(160)))
ok('4f module band counts per row match', meta['nb'] == ''.join(chr(48 + len(ws)) for ws in W))

# ---------- clip row and percentiles
ok('5a clip row 726 equals the CSV 12:06 row exactly (1,088 values, tenths)', body[726][0] == '15-Nov-2020 12:06:00' and J['clip'] == [int(round(v * 10)) for v in vals[726]])
pc = lambda s, q: s[max(1, math.ceil(q / 100 * len(s))) - 1]
cols = [sorted(vals[i][k] for i in range(1440)) for k in range(len(disp))]
ok('5b P5/P50/P95 equal independent nearest-rank percentiles', all(J[n] == [int(round(pc(c, q) * 10)) for c in cols] for n, q in (('P5', 5), ('P50', 50), ('P95', 95))))
ok('5c clip above P95 in 173 of 1,088 bands, below P5 in none (assessment §5.4)', sum(vals[726][k] > pc(cols[k], 95) for k in range(len(disp))) == 173
   and sum(vals[726][k] < pc(cols[k], 5) for k in range(len(disp))) == 0)
mid = lambda k: (sum(v < vals[726][k] for v in cols[k]) + 0.5 * sum(v == vals[726][k] for v in cols[k])) / 1440
b3 = sorted(mid(k) for k in range(len(disp)) if 300 <= disp[k] <= 1200 and disp[k] != 300)
ok('5d 300-1,200 Hz median mid-rank 68.8th percentile (assessment §5.4)', round(100 * pc(b3, 50), 1) == 68.8, round(100 * pc(b3, 50), 1))

# ---------- unlabelled column, sizes, determinism
short = [[i, int(r[1]), r[0][12:] if not r[0].endswith(':00') else ''] for i, r in enumerate(body) if r[1] != '60' or not r[0].endswith(':00')]
ok('6a module short-minute list equals the CSV (10 minutes; 03:15 printed 03:15:06)', meta['short'] == short and len(short) == 10 and [195, 54, '03:15:06'] in short, meta['short'])
jb = open(os.path.join(D, bs.JSON_NAME), 'rb').read()
ok('6b raw sizes within caps (grid 230,400; JSON 19,000)', len(G) <= 230400 and len(jb) <= 19000, len(jb))
ok('6c module pins equal the committed files', meta['bin'] == [bs.BIN_NAME, len(G), hashlib.sha256(G).hexdigest()] and meta['json'] == [bs.JSON_NAME, len(jb), hashlib.sha256(jb).hexdigest()])
a1, a2 = bs.build(text), bs.build(text)
ok('6d deterministic: two builds give identical bytes, equal to the committed files', a1[:3] == a2[:3] and a1[0] == G and a1[1] == jb
   and a1[2] == open(os.path.join(D, 'SOURCE.json'), 'rb').read())
# 6e: the personal values are read here from the private metadata (never written into this file): every non-empty contact
# name, surname/given-name part (4+ letters), e-mail, phone and street address of its people and organisations.
def _personal(o, out):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in ('CONTACT_NAME', 'EMAIL', 'PHONE', 'ADDRESS') and isinstance(v, str) and v.strip():
                out.add(v.strip().encode())
                if k == 'CONTACT_NAME': out.update(w.encode() for w in re.findall(r"[A-Za-z][A-Za-z'\-]{3,}", v))
            _personal(v, out)
    elif isinstance(o, list):
        for v in o: _personal(v, out)
    return out
PERSONAL = _personal(json.load(open(os.path.join(folder, bs.META_NAME), encoding='utf-8')), set())
built = G + jb + a1[2] + mod.encode()
ok('6e no personal metadata field or value in any built file (' + str(len(PERSONAL)) + ' values read from the private metadata)',
   len(PERSONAL) >= 20 and not any(w in built for w in [b'@noaa.gov', b'PHONE', b'CONTACT_NAME', *PERSONAL]))
print(f'test_build_soundscape: {P} passed, {F} failed')
sys.exit(1 if F else 0)
