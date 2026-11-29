#!/usr/bin/env python3
"""Builder for the Moon Mini-RF layer (moon.html; MOON-MINIRF-PROPOSAL rev 2 §9.2-§9.3, Chad's D1-D8, GPT's rev 2 recheck build notes 1-3).

Inputs, ONLY the retained files, each checked against its pinned sha256 before anything is parsed:
  lsz_xxxxx_3cp_pfu_90s000_v1.img      LRO Mini-RF south polar CPR mosaic, 32 ppd (LROMRF_0005, LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0),
                                       1294 x 1294 float32 little-endian (ISIS); null = 0xFF7FFFFB
  minirf-docs-labels-2026-11-28.json   the retained archive documents; the mosaic's PDS3 label and the volume's MD5 list are read from it
Output: assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz (gzip -9, mtime 0; Python zlib, version printed).

Numbers (proposal §9.2, D3). For each archive value x (float32 promoted to float64) the stored integer is h = floor(|x| * 100 + 0.5) * sign(x):
hundredths rounded half away from zero, ONCE. Only the exact ISIS null bit pattern becomes the sentinel 65535. Anything else that is not an
ordinary finite value (NaN, infinities, the other ISIS special codes, negative values, a value that would not fit 0..65534) STOPS the build;
nothing is silently replaced by the sentinel (GPT's build note 2). A value at a pixel whose centre lies north of 70 S also stops the build.
The numeric plane must equal GPT's independently computed plane, sha256 12bda4ca...ebe64 (note 2).

Geometry (DSMAP.CAT rev 1.6, south, adopted as printed; proposal §9.3). Sample S and line L are 1-based; array element (row L - 1, column S - 1);
x = (S - 647.5) * 0.94760470075467 km, y = (647.5 - L) * 0.94760470075467 km; latitude = -90 + 2 atan(rho / (2 * 1737.4 km)),
longitude = atan2(x, y) wrapped to 0..360. A cell is inside the cap when its centre latitude is at or south of -70.0.

File layout, format 1 (little-endian; header 192 bytes, then the plane). Frozen with this builder (GPT's build note 2):
   0 4s  magic b'MRFC'                     4 u16 format version 1             6 u16 header bytes 192
   8 u16 width 1294 (samples)             10 u16 height 1294 (lines)          12 u16 value scale 100 (integer hundredths)
  14 u16 sentinel 65535 (no value)        16 u16 colour low end 25            18 u16 colour high end 85
  20 u16 smallest stored value 2          22 u16 largest stored value 120     24 u32 cells with a value 1,284,859
  28 u32 payload bytes 3,348,872          32 f64 km per pixel 0.94760470075467
  40 f64 S0 647.5                         48 f64 L0 647.5                     56 f64 sphere radius 1737.4 km
  64 f64 cap boundary latitude -70.0      72..95 reserved, zero
  96 32s sha256 of the archive image     128 32s sha256 of the archive label (exact bytes from the documents file)
 160 32s sha256 of the payload (the plane bytes, offsets 192..end)
 192     plane: 1294 x 1294 u16, row r = line L - 1, column c = sample S - 1; 65535 = no value in the archive mosaic.
The header records the expected values for this version; the page does not take them from the file, it checks them (note 2).

Usage: python3 -I phase1/moonsci/build_minirf.py --src <dir with the two retained files> [--out <file>] [--check]
"""
import argparse, base64, gzip, hashlib, json, math, os, re, struct, sys, zlib

import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT_DEFAULT = os.path.join(ROOT, 'assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz')
IMG = 'lsz_xxxxx_3cp_pfu_90s000_v1.img'
SRC = {
    'img': (IMG, 'bacf596e90c1cd9ede8f0fc78003189336738a09f7cb28b793fba54840897131'),
    'docs': ('minirf-docs-labels-2026-11-28.json', 'e769bfb340fb5e6d0423cea330ffaf894bc57db2f7a43cc3229adabd6ee2d24b'),
}
VOL = 'https://pds-geosciences.wustl.edu/lro/lro-l-mrflro-4-cdr-v1/lromrf_0005/'
LABEL_URL = VOL + 'data/sar/mosaics/lsz_xxxxx_3cp_pfu_90s000_v1.lbl'
MD5_URL = VOL + 'index/lromrf_0005_md5.txt'
PLANE_SHA = '12bda4ca6e9f065b9a514a07824f62d7a3a1a2430e0c3aeb8940ad03252ebe64'   # GPT's independent full-plane result (rev 2 recheck)
NP = 1294
SCALE_KM, S0, L0, R_KM, CAPLAT = 0.94760470075467, 647.5, 647.5, 1737.4, -70.0
HDR, MAGIC, VERSION = 192, b'MRFC', 1
SENT, VSCALE, CLO, CHI = 65535, 100, 25, 85
NULL = 0xFF7FFFFB
EXPECT = {'n': 1284859, 'min': 2, 'max': 120}   # proposal §9.2; a different source stops the build


def sha(b):
    return hashlib.sha256(b).hexdigest()


def stop(msg):
    raise SystemExit('STOP: ' + msg)


def make_plane(img):
    """The numeric plane from the archive image bytes (separate from the pins so the tests can feed it altered pixels)."""
    if len(img) != NP * NP * 4:
        stop('image size does not match its label')
    u = np.frombuffer(img, '<u4').reshape(NP, NP)
    x = np.frombuffer(img, '<f4').reshape(NP, NP).astype(np.float64)
    null = u == NULL
    # every other pixel must be an ordinary finite non-negative number; the other ISIS special codes are named first so a stop says what it found
    for code in (0xFF7FFFFC, 0xFF7FFFFD, 0xFF7FFFFE, 0xFF7FFFFF):
        if (u == code).any():
            stop(f'ISIS special pixel 0x{code:08X} present ({int((u == code).sum())})')
    v = x[~null]
    if not np.isfinite(v).all():
        stop('a non-finite archive value')
    if (v < 0).any():
        stop('a negative archive value (would not be shown as a ratio; not replaced by the sentinel)')
    idx = np.arange(1, NP + 1, dtype=np.float64)
    XX, YY = np.meshgrid((idx - S0) * SCALE_KM, (L0 - idx) * SCALE_KM)      # rows = lines, columns = samples
    LAT = -90 + np.degrees(2 * np.arctan(np.hypot(XX, YY) / (2 * R_KM)))
    inside = LAT <= CAPLAT
    shown = ~null
    if (shown & ~inside).any():
        stop('an archive value at a pixel centred north of 70 S')
    h = np.floor(np.abs(x) * 100 + 0.5) * np.sign(x)                          # one rounding, half away from zero
    hv = h[shown]
    if hv.size == 0 or hv.min() < 0 or hv.max() > SENT - 1:
        stop('a stored value outside 0..65534')
    plane = np.where(shown, h, SENT).astype('<u2')
    st = {'n': int(shown.sum()), 'min': int(hv.min()), 'max': int(hv.max())}
    return plane, plane.tobytes(), st, inside, null, hv, v


def build(src):
    raw = {}
    for k, (f, h) in SRC.items():
        b = open(os.path.join(src, f), 'rb').read()
        if sha(b) != h:
            stop(f'{f}: sha256 differs from its pin')
        raw[k] = b
    docs = {}
    for it in json.loads(raw['docs'])['items']:
        b = base64.b64decode(it['base64'])
        if len(b) != it['bytes'] or sha(b) != it['sha256']:
            stop('a document inside the documents file fails its own hash: ' + it['url'])
        docs[it['url']] = b
    lbl_b = docs.get(LABEL_URL)
    if lbl_b is None:
        stop('the mosaic label is not in the retained documents')
    lbl = lbl_b.decode('latin-1')
    g = lambda k: (re.search(r'^\s*' + k + r'\s*=\s*(.+?)\s*$', lbl, re.M) or stop('label field missing: ' + k)).group(1)
    num = lambda k: float(g(k).split()[0])
    want = {'LINES': '1294', 'LINE_SAMPLES': '1294', 'SAMPLE_TYPE': 'PC_REAL', 'SAMPLE_BITS': '32', 'CORE_NULL': '16#FF7FFFFB#',
            'MAP_PROJECTION_TYPE': '"POLAR STEREOGRAPHIC"', 'RECORD_BYTES': '5176', 'FILE_RECORDS': '1294'}
    for k, v in want.items():
        if g(k) != v:
            stop(f'label {k} = {g(k)}, expected {v}')
    for k, v in (('MAP_SCALE', SCALE_KM), ('SAMPLE_PROJECTION_OFFSET', S0), ('LINE_PROJECTION_OFFSET', L0), ('A_AXIS_RADIUS', R_KM),
                 ('CENTER_LATITUDE', -90.0), ('CENTER_LONGITUDE', 0.0), ('MAXIMUM_LATITUDE', CAPLAT), ('MINIMUM_LATITUDE', -90.0)):
        if num(k) != v:
            stop(f'label {k} = {g(k)}, expected {v}')
    if not (g('START_TIME').startswith('2009-07-19T12:27:42') and g('STOP_TIME').startswith('2011-01-11T01:32:1')):
        stop('label dates unexpected')
    md5 = {}
    for line in docs[MD5_URL].decode().splitlines():
        p = line.split(None, 1)
        if len(p) == 2:
            md5[p[1].strip().replace('\\', '/').lower()] = p[0]
    if md5.get('data/sar/mosaics/' + IMG) != hashlib.md5(raw['img']).hexdigest():
        stop('image MD5 does not equal the volume list')

    plane, pb, st, inside, null, hv, v = make_plane(raw['img'])
    if sha(pb) != PLANE_SHA:
        stop('the numeric plane differs from GPT\'s independent plane sha256')
    if {k: st[k] for k in EXPECT} != EXPECT:
        stop(f'source range or count differs from the proposal: {st}')

    hd = bytearray(HDR)
    struct.pack_into('<4sHHHHHHHHHHII', hd, 0, MAGIC, VERSION, HDR, NP, NP, VSCALE, SENT, CLO, CHI, st['min'], st['max'], st['n'], len(pb))
    struct.pack_into('<ddddd', hd, 32, SCALE_KM, S0, L0, R_KM, CAPLAT)
    hd[96:128] = bytes.fromhex(SRC['img'][1])
    hd[128:160] = hashlib.sha256(lbl_b).digest()
    hd[160:192] = hashlib.sha256(pb).digest()
    rawfile = bytes(hd) + pb
    gz = gzip.compress(rawfile, 9, mtime=0)
    st.update({'label_sha256': sha(lbl_b), 'plane_sha256': sha(pb), 'outside_cap_cells': int((~inside).sum()), 'null_inside_cap': int((null & inside).sum()),
               'le25': int((hv <= CLO).sum()), 'ge85': int((hv >= CHI).sum()), 'between': int(((hv > CLO) & (hv < CHI)).sum()), 'above100': int((hv > 100).sum()),
               'archive_above1': int((v > 1).sum())})
    return rawfile, gz, st


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', required=True)
    ap.add_argument('--out', default=OUT_DEFAULT)
    ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    rawfile, gz, st = build(a.src)
    print(f'MRFC: raw {len(rawfile)} B sha256 {sha(rawfile)}; gzip {len(gz)} B sha256 {sha(gz)}; zlib {zlib.ZLIB_VERSION}; {json.dumps(st)}')
    if a.check:
        old = open(a.out, 'rb').read() if os.path.exists(a.out) else b''
        if old != gz:
            print('CHECK FAILED: the committed file differs from a rebuild')
            sys.exit(1)
        print('check: committed file equals the rebuild byte for byte')
    else:
        os.makedirs(os.path.dirname(a.out), exist_ok=True)
        open(a.out, 'wb').write(gz)


if __name__ == '__main__':
    main()
