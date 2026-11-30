#!/usr/bin/env python3
"""Moon 12b: build the one-pass LOLA detector-return asset for the Moon tab (MOON-LOLA-RDR-PROPOSAL rev 2, GPT's rev 2 recheck notes 1 and 4).

  python3 -I phase1/moonsci/build_lolapts.py --src DIR [--check] [--negative]

DIR holds the retained 2013 orbit (the Mac's _source-data/moon-lro-science-12b/): lolardr_132161507.dat, lolardr_132161507.lbl,
lolardr.fmt. The comparison grid is the served assets/moon/lola/ldem8-v31-m-R1.i16.gz.

Enforced input pins (the build stops if any differs): source .dat length and sha256, PDS3 label sha256, format sha256, the frozen
usable rule (docs/research/moon-12b/rdr_diag.py) sha256, and the grid's gz and raw sha256 and lengths.

Output: assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz, schema LOLAPTS2 (proposal §3): 'LOLAPTS2', uint32 header length, JSON header,
then 17-byte points (u32 t_ms, u8 det, i32 lat_e6, i32 lon_e6, i16 h_m, i16 cell_m), ordered by detector then time, then u32 segment starts.
gzip level 9, mtime 0, no file name, so the bytes are reproducible with this Python/zlib.

Verification fails closed (GPT note 1): every point is rebuilt by an independent frame-by-frame reference, and EVERY embedded cell must
equal the grid value selected by the STORED coordinates (withheld = -32768); native-coordinate cells are a separate diagnostic only.
--check rebuilds and compares with the committed asset byte for byte. --negative runs the deliberate faults that must be rejected.
"""
import sys, os, json, gzip, hashlib, struct, argparse, platform, zlib, io
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RULE = os.path.join(ROOT, 'docs', 'research', 'moon-12b', 'rdr_diag.py')
sys.path.insert(0, os.path.dirname(RULE))
import numpy as np

PINS = {
    'dat': ('lolardr_132161507.dat', 50971648, '0dc7f7f1a3ad5fdc41fa753e29abdc962a725b09a5e92c81b7cc092832ec5d0b'),
    'lbl': ('lolardr_132161507.lbl', 6242, 'b588175a75e04f12f324e3a9501f37aa985bd1046a77c6cb991f44a4e250a93c'),
    'fmt': ('lolardr.fmt', 26916, '62855a2463d09e53a198cf06ccb22726d20ca5999a872da02bb93e290688505f'),
    'rule': ('rdr_diag.py', None, 'b21bfad047926a82ad949dd2a1353a97e8481799010d15c91f78073d4afc502d'),
}
GRID = ('assets/moon/lola/ldem8-v31-m-R1.i16.gz', 6933600, 'd38d9a9f3d76a7f36f01e70f12089d0adefab1115372e0e736300488598fa38c',
        8294400, '80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce')
OUT = 'assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz'
STEP, MAGIC, WITHHELD = 28, b'LOLAPTS2', -32768
PT = np.dtype([('t_ms', '<u4'), ('det', 'u1'), ('lat_e6', '<i4'), ('lon_e6', '<i4'), ('h_m', '<i2'), ('cell_m', '<i2')])
H_LO, H_HI = -12000, 12000
SOURCES_STATEMENT = 'label stop time is 0.964 s before the last decoded record; endpoint convention unresolved; times shown are decoded record times'

def sha(b): return hashlib.sha256(b).hexdigest()
def die(m): raise SystemExit('STOP: ' + m)

def pinned(path, size, digest, what):
    b = open(path, 'rb').read()
    if size is not None and len(b) != size: die(f'{what}: {len(b)} bytes, expected {size}')
    if sha(b) != digest: die(f'{what}: sha256 {sha(b)} differs from the pin')
    return b

def load_inputs(src):
    rule = pinned(RULE, None, PINS['rule'][2], 'frozen rule rdr_diag.py')
    import rdr_diag as d
    if d.FMT_SHA256 != PINS['fmt'][2]: die('rule module format pin differs')
    dat = pinned(os.path.join(src, PINS['dat'][0]), PINS['dat'][1], PINS['dat'][2], 'source .dat')
    lbl = pinned(os.path.join(src, PINS['lbl'][0]), PINS['lbl'][1], PINS['lbl'][2], 'PDS3 label')
    fmt = pinned(os.path.join(src, PINS['fmt'][0]), PINS['fmt'][1], PINS['fmt'][2], 'format file')
    rows = int(lbl.decode('latin-1').split('FILE_RECORDS')[1].split('=')[1].split()[0])
    if rows * 256 != len(dat): die('label rows x 256 differ from the data length')
    gz = pinned(os.path.join(ROOT, GRID[0]), GRID[1], GRID[2], 'comparison grid (gz)')
    raw = gzip.decompress(gz)
    if len(raw) != GRID[3] or sha(raw) != GRID[4]: die('comparison grid (raw) differs from the pin')
    grid = np.frombuffer(raw, '<i2').reshape(1440, 2880)
    r = np.frombuffer(dat, dtype=d.DTYPE)
    return d, r, grid

def cell_of(grid, lat_e6, lon_e6):
    """The containing 0.125 deg cell of the STORED coordinates (the page's rule; same indexing as the live height readout)."""
    lat = np.asarray(lat_e6, np.int64) / 1e6; lon = np.asarray(lon_e6, np.int64) / 1e6
    row = np.clip(np.floor((90.0 - lat) * 8).astype(np.int64), 0, 1439)
    col = np.floor(np.mod(lon, 360.0) * 8).astype(np.int64) % 2880
    return grid[row, col].astype(np.int64)

def build(d, r, grid):
    tt = d.tt_seconds(r['TT_SEC'], r['TT_FRAC']); ok = d.continuous(tt); keep = (np.arange(len(r)) % STEP) == 0
    tabs, segs, base = [], [], 0
    for n in range(1, 6):
        use = d.policy_usable(r[f'SHOT_FLAG_{n}']) & d.geometry_valid(r[f'LONGITUDE_{n}'], r[f'LATITUDE_{n}'], r[f'RADIUS_{n}'])
        start = use & ~(np.concatenate([[False], use[:-1]]) & ok)
        sid = np.where(use, np.cumsum(start) - 1, -1)
        idx = np.nonzero(use & keep)[0]
        if not idx.size: continue
        s = sid[idx]; brk = np.concatenate([[True], s[1:] != s[:-1]])
        segs.extend((base + np.nonzero(brk)[0]).tolist())
        t = np.zeros(idx.size, PT)
        t['t_ms'] = np.round((tt[idx] - tt[0]) * 1000).astype(np.uint32); t['det'] = n
        t['lat_e6'] = np.round(r[f'LATITUDE_{n}'][idx].astype(np.int64) / 10).astype(np.int32)
        t['lon_e6'] = np.round(r[f'LONGITUDE_{n}'][idx].astype(np.int64) / 10).astype(np.int32)
        t['h_m'] = np.round(d.height_m(r[f'RADIUS_{n}'][idx])).astype(np.int16)
        tabs.append(t); base += idx.size
    pts = np.concatenate(tabs)
    c = cell_of(grid, pts['lat_e6'], pts['lon_e6'])
    pts['cell_m'] = np.where(c == WITHHELD, WITHHELD, c).astype(np.int16)
    segs = np.array(segs, '<u4')
    header = {
        'schema': 'LOLAPTS2', 'revision': 'lolapts2-132161507-s28-R1', 'step': STEP, 'points': int(pts.size), 'segments': int(segs.size),
        'source_file': PINS['dat'][0], 'source_bytes': PINS['dat'][1], 'source_sha256': PINS['dat'][2],
        'label_sha256': PINS['lbl'][2], 'fmt_sha256': PINS['fmt'][2], 'rule_sha256': PINS['rule'][2],
        'orbit': 18700, 'product_version': 'V1.04', 'data_set': 'LRO-L-LOLA-3-RDR-V1.0',
        't0_tt_s': float(tt[0]), 't0_utc': d.tt_to_utc_iso(tt[0]), 'period_ms': [int(pts['t_ms'].min()), int(pts['t_ms'].max())],
        'height_ref_m': 1737400, 'withheld': WITHHELD,
        'comparison_grid': {'file': os.path.basename(GRID[0]), 'gz_bytes': GRID[1], 'gz_sha256': GRID[2], 'raw_bytes': GRID[3], 'raw_sha256': GRID[4],
                            'name': 'LOLA LDEM_16_FLOAT V3.1 averaged to 0.125 deg (Mother Earth height layer, 29 Nov 2026)'},
        'cell_rule': 'containing 0.125 deg cell of the stored 1e-6 deg coordinates (longitude mod 360); -32768 = withheld',
        'difference_rule': 'h_m - cell_m, whole metres as stored; not defined for a withheld cell',
        'endpoint_note': SOURCES_STATEMENT}
    hb = json.dumps(header, sort_keys=True, separators=(',', ':')).encode()
    return MAGIC + struct.pack('<I', len(hb)) + hb + pts.tobytes() + segs.tobytes(), header

def decode(blob):
    if blob[:8] != MAGIC: raise AssertionError('magic')
    hl = struct.unpack('<I', blob[8:12])[0]; h = json.loads(blob[12:12 + hl]); o = 12 + hl
    if len(blob) != o + PT.itemsize * h['points'] + 4 * h['segments']: raise AssertionError('length')
    pts = np.frombuffer(blob[o:o + PT.itemsize * h['points']], PT); segs = np.frombuffer(blob[o + PT.itemsize * h['points']:], '<u4')
    return h, pts, segs

def verify(d, r, grid, blob):
    """Fail closed: independent frame-by-frame reference for every field, every cell, every segment start."""
    h, pts, segs = decode(blob)
    tt = d.tt_seconds(r['TT_SEC'], r['TT_FRAC']); ok = d.continuous(tt)
    rows, esegs, k = [], [], 0
    for n in range(1, 6):
        use = d.policy_usable(r[f'SHOT_FLAG_{n}']) & d.geometry_valid(r[f'LONGITUDE_{n}'], r[f'LATITUDE_{n}'], r[f'RADIUS_{n}'])
        seg, last = -1, None
        for i in range(len(r)):
            if use[i] and not (i > 0 and use[i - 1] and ok[i]): seg += 1
            if use[i] and i % STEP == 0:
                if last != seg: esegs.append(k)
                last = seg; rows.append((n, i)); k += 1
    if len(rows) != pts.size or h['points'] != pts.size: raise AssertionError('point count')
    if segs.tolist() != esegs or h['segments'] != len(esegs): raise AssertionError('segment starts')
    for j, (n, i) in enumerate(rows):
        p = pts[j]
        if p['det'] != n: raise AssertionError(f'detector at {j}')
        if p['t_ms'] != round((tt[i] - tt[0]) * 1000): raise AssertionError(f'time at {j}')
        if abs(int(p['lat_e6']) * 10 - int(r[f'LATITUDE_{n}'][i])) > 5 or abs(int(p['lon_e6']) * 10 - int(r[f'LONGITUDE_{n}'][i])) > 5: raise AssertionError(f'position at {j}')
        if abs(int(p['h_m']) - (int(r[f'RADIUS_{n}'][i]) - 1737400000) / 1000) > 0.5: raise AssertionError(f'height at {j}')
        lat = int(p['lat_e6']) / 1e6; lon = int(p['lon_e6']) / 1e6          # stored coordinates, scalar arithmetic (independent of cell_of)
        row = min(1439, max(0, int(np.floor((90.0 - lat) * 8)))); col = int(np.floor((lon % 360.0) * 8)) % 2880
        if int(p['cell_m']) != int(grid[row, col]): raise AssertionError(f'cell at {j}: stored {int(p["cell_m"])} != grid {int(grid[row, col])}')
    for s, e in zip(segs.tolist(), segs.tolist()[1:] + [pts.size]):
        dd = pts['det'][s:e]
        if (dd != dd[0]).any(): raise AssertionError('segment spans detectors')
        if e - s > 1 and (np.diff(pts['t_ms'][s:e].astype(np.int64)) <= 0).any(): raise AssertionError('segment time order')
    # diagnostic only (not an assertion): native-coordinate cells
    lat_n = np.array([r[f'LATITUDE_{n}'][i] for n, i in rows]) / 1e7; lon_n = np.array([r[f'LONGITUDE_{n}'][i] for n, i in rows]) / 1e7
    native = grid[np.clip(np.floor((90 - lat_n) * 8).astype(int), 0, 1439), np.floor(np.mod(lon_n, 360) * 8).astype(int) % 2880]
    nat_idx_differs = int(((np.floor((90 - lat_n) * 8) != np.floor((90 - pts['lat_e6'] / 1e6) * 8)) |
                           (np.floor(np.mod(lon_n, 360) * 8) != np.floor(np.mod(pts['lon_e6'] / 1e6, 360) * 8))).sum())
    return {'points': int(pts.size), 'segments': int(segs.size), 'cells_checked': int(pts.size),
            'native_cell_index_differs': nat_idx_differs, 'native_cell_value_differs': int((native != pts['cell_m']).sum()),
            'withheld_cells': int((pts['cell_m'] == WITHHELD).sum())}

def gz(blob):
    bio = io.BytesIO()
    with gzip.GzipFile(filename='', mode='wb', compresslevel=9, fileobj=bio, mtime=0) as f: f.write(blob)
    return bio.getvalue()

def negative(d, r, grid, blob):
    """Deliberate faults: each must be rejected by verify()."""
    h, pts, segs = decode(blob); hl = struct.unpack('<I', blob[8:12])[0]; o = 12 + hl
    def with_pts(mod):
        p = pts.copy(); mod(p); return blob[:o] + p.tobytes() + segs.tobytes()
    cases = {
        'cell +1 m at the first point': with_pts(lambda p: p.__setitem__(('cell_m'), np.where(np.arange(p.size) == 0, p['cell_m'] + 1, p['cell_m']).astype('<i2'))),
        'cell set to withheld': with_pts(lambda p: p.__setitem__('cell_m', np.where(np.arange(p.size) == 7, WITHHELD, p['cell_m']).astype('<i2'))),
        'height +1 m': with_pts(lambda p: p.__setitem__('h_m', np.where(np.arange(p.size) == 3, p['h_m'] + 1, p['h_m']).astype('<i2'))),
        'zero-filled segment list': blob[:o] + pts.tobytes() + np.zeros(segs.size, '<u4').tobytes(),
        'segment list from index steps only': None,
        'short by one byte': blob[:-1],
        'one segment start moved by one': blob[:o] + pts.tobytes() + np.where(np.arange(segs.size) == 10, segs + 1, segs).astype('<u4').tobytes(),
    }
    # index-step rule (ignores unusable frames between kept samples): rebuild segment starts from frame-index gaps alone
    tt = d.tt_seconds(r['TT_SEC'], r['TT_FRAC']); fake, base = [], 0
    for n in range(1, 6):
        m = pts['det'] == n; t = pts['t_ms'][m].astype(np.int64)
        fi = np.round(t / (1000 / 28)).astype(np.int64)
        brk = np.concatenate([[True], np.diff(fi) != STEP]); fake.extend((base + np.nonzero(brk)[0]).tolist()); base += m.sum()
    cases['segment list from index steps only'] = blob[:o] + pts.tobytes() + np.array(fake, '<u4').tobytes()
    out = {}
    for k, b in cases.items():
        try: verify(d, r, grid, b); out[k] = 'NOT REJECTED'
        except (AssertionError, KeyError, ValueError, struct.error) as e: out[k] = 'rejected (' + str(e)[:60] + ')'
    return out

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--src', required=True); ap.add_argument('--check', action='store_true'); ap.add_argument('--negative', action='store_true')
    a = ap.parse_args()
    d, r, grid = load_inputs(a.src)
    blob, h = build(d, r, grid); v = verify(d, r, grid, blob); g = gz(blob)
    if gzip.decompress(g) != blob: die('gzip round trip')
    rep = {'environment': {'python': platform.python_version(), 'numpy': np.__version__, 'zlib': zlib.ZLIB_VERSION},
           'verify': v, 'raw_bytes': len(blob), 'raw_sha256': sha(blob), 'gz_bytes': len(g), 'gz_sha256': sha(g), 'header': h}
    path = os.path.join(ROOT, OUT)
    if a.check:
        cur = open(path, 'rb').read()
        if cur != g: die(f'committed asset differs from the rebuild ({len(cur)} vs {len(g)} bytes)')
        rep['check'] = 'committed asset equals the rebuild byte for byte'
    else:
        open(path, 'wb').write(g); rep['wrote'] = OUT
    if a.negative:
        rep['negative'] = negative(d, r, grid, blob)
        if any(v2 == 'NOT REJECTED' for v2 in rep['negative'].values()): print(json.dumps(rep, indent=1)); die('a deliberate fault was not rejected')
    print(json.dumps(rep, indent=1))

if __name__ == '__main__':
    main()
