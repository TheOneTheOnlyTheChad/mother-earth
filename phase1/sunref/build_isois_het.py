"""Sun additions B (IS☉IS), PRIVATE prototype builder: energetic protons 11.3–13.5 MeV, EPI-Hi HET side A (sunward), hourly, v27.
Proposal: docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md (with GPT's B/P1, B/P2). This CODE is public; its INPUTS (the CDFs,
"do not distribute") and its OUTPUT (measured values) are private: the output path assets/sun/isois/ is git-ignored, and nothing numeric
from IS☉IS is committed until the use question (Chad's note to the IS☉IS team, 30 Nov 2026; reply pending) is resolved and a release is approved.
Public constants here are product metadata only (bin index, edges, flag categories), not measured values.
Inputs: psp_isois-epihi_l2-het-rates3600_YYYYMMDD_v27.cdf, each pinned in PINS (filled in as each file is checkpointed on the Mac).
Per record: Epoch (midpoint) and Epoch_DELTA (half-width), A_H_Flux / A_H_Uncertainty_Plus / _Minus / A_H counts at bin 3, Quality_Flag[0:4].
Matching: a record belongs to COHO hour H (start of hour, 22 Dec 00:00 .. 26 Dec 23:00 UTC) when its interval overlaps [H, H+1h) by MORE than
half an hour; equal or no majority is refused. Records whose interval is not wholly inside [22 Dec 00:00, 27 Dec 01:00) are not used.
Status (Mother Earth's display policy, not the provider's validity rule): 'u' fill or relevant flag >= 64 | 'c' relevant flag 32-63 (caution) |
'i' relevant flag 1-31 (informational) | 'v' value | 'z' a valid zero with zero counts | 'n' a valid nonpositive value with nonzero counts.
Relevant categories for unsectored flux: 0 Warmup, 1 Livetime, 3 Testing; 2 (pitch angle or pointing) is not applied; 4-9 unused.
Usage: python3 build_isois_het.py OUT_JSON CDF... [--check]
"""
import hashlib, json, math, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

PINS = {  # filled in from _source-data/sun-additions-b/CHECKPOINTS.md as each file passes its checkpoint
    'psp_isois-epihi_l2-het-rates3600_20241222_v27.cdf': '8c7a58da6999cc8b7e537cee194d767bd4501ecfc29f01f46c652024930ea8b1',
    'psp_isois-epihi_l2-het-rates3600_20241223_v27.cdf': 'd9567facc45b53a57e9581f3db7bde259ea49bf1cc874c709528ef09a28dc5cc',
    'psp_isois-epihi_l2-het-rates3600_20241224_v27.cdf': '798fb161084bc750275e8e16a588762cef26f36933c6ceb298be93d18d435496',
    'psp_isois-epihi_l2-het-rates3600_20241225_v27.cdf': 'b0959826bad0345402cd952facb39e818fc6c60c7344acca0e4347be4f7f1fd5',
    'psp_isois-epihi_l2-het-rates3600_20241226_v27.cdf': '48a556d5da97872b8a45a2f43b4a369365e0c6c1fa8cc8706d93acdaac8a3075',
}
BIN, EDGES = 3, (11.3137, 13.4544)                 # product metadata (H_ENERGY ± deltas), MeV
T0 = datetime(2024, 12, 22, tzinfo=timezone.utc)   # first COHO hour
NH = 120                                           # COHO hours 22 Dec 00:00 .. 26 Dec 23:00 that IS☉IS can fill; row 120 (27 Dec 00:00) has none
WIN = (T0, T0 + timedelta(hours=121))              # records wholly inside [22 Dec 00:00, 27 Dec 01:00)
REL_CATS = (0, 1, 3)
FILL = -1e30


def refuse(msg):
    sys.exit('refused: ' + msg)


def read(path, pins):
    import cdflib, numpy as np
    raw = Path(path).read_bytes(); name = Path(path).name
    if name not in pins:
        refuse(f'{name} is not a pinned input')
    if hashlib.sha256(raw).hexdigest() != pins[name]:
        refuse(f'{name} sha256 is not the pinned value')
    c = cdflib.CDF(path); g = c.globalattsget()
    one = lambda v: v[0] if isinstance(v, (list, tuple)) and len(v) == 1 else v   # cdflib returns global attributes as one-element lists
    if one(g.get('Logical_source')) != 'psp_isois-epihi_l2-het-rates3600' or str(one(g.get('Data_version'))) != '27':
        refuse(f'{name}: not v27 HET rates3600 ({g.get("Logical_source")}, {g.get("Data_version")})')
    a = c.varattsget('A_H_Flux')
    if a.get('UNITS') != 'cm!E-2!Nsr!E-1!Nsec!E-1!NMeV!E-1!N' or a.get('DEPEND_0') != 'Epoch':
        refuse(f'{name}: A_H_Flux units or time base changed')
    e = c.varget('H_ENERGY'); lo, hi = e[BIN] - c.varget('H_ENERGY_DELTAMINUS')[BIN], e[BIN] + c.varget('H_ENERGY_DELTAPLUS')[BIN]
    if abs(lo - EDGES[0]) > 1e-4 or abs(hi - EDGES[1]) > 1e-4:
        refuse(f'{name}: bin {BIN} edges {lo:.4f}-{hi:.4f} MeV are not {EDGES}')
    lab = [str(x).strip() for x in c.varget('Quality_Flag_LABL')]
    if lab[:4] != ['Warmup', 'Livetime', 'Pitch angle or pointing', 'Testing periods']:
        refuse(f'{name}: quality categories changed: {lab[:4]}')
    ep = cdflib.cdfepoch.to_datetime(c.varget('Epoch'))
    dl = np.atleast_1d(np.asarray(c.varget('Epoch_DELTA'), dtype=np.int64))   # one value (not record-varying) or one per record
    F, UP, DN = c.varget('A_H_Flux'), c.varget('A_H_Uncertainty_Plus'), c.varget('A_H_Uncertainty_Minus')
    N, Q = c.varget('A_H'), c.varget('Quality_Flag')
    if not (len(F) == len(UP) == len(DN) == len(N) == len(Q) == len(ep)) or len(dl) not in (1, len(ep)):
        refuse(f'{name}: variable lengths differ')
    out = []
    for i, t in enumerate(ep):
        mid = datetime.fromisoformat(str(np.datetime_as_string(t, unit='us'))).replace(tzinfo=timezone.utc)
        out.append(dict(file=name, rec=i, mid=mid, half=int(dl[0 if len(dl) == 1 else i]) / 1e9,
                        flux=float(F[i][BIN]), up=float(UP[i][BIN]), dn=float(DN[i][BIN]), counts=int(N[i][BIN]),
                        flags=[int(x) for x in Q[i][:10]]))
    return out


def status(r):
    rel = max(r['flags'][k] for k in REL_CATS)
    if r['flux'] <= FILL or not math.isfinite(r['flux']) or rel >= 64:
        return 'u'
    if r['flux'] <= 0:
        return 'z' if r['counts'] == 0 and r['flux'] == 0 else 'n'
    return 'c' if rel >= 32 else 'i' if rel >= 1 else 'v'


def build(paths, pins=PINS):
    recs = [r for p in sorted(paths) for r in read(p, pins)]
    rows = [None] * NH; used = []
    for r in recs:
        a, b = r['mid'] - timedelta(seconds=r['half']), r['mid'] + timedelta(seconds=r['half'])
        if a < WIN[0] or b > WIN[1]:
            continue
        h0 = a.replace(minute=0, second=0, microsecond=0)
        ov = {h: (min(b, h + timedelta(hours=1)) - max(a, h)).total_seconds() for h in (h0, h0 + timedelta(hours=1))}
        best = [h for h, s in ov.items() if s > 1800]
        if len(best) != 1:
            refuse(f'{r["file"]} record {r["rec"]} has no majority hour ({ov})')
        h = best[0]; j = int((h - T0).total_seconds() // 3600)
        if not 0 <= j < NH:
            continue
        if rows[j] is not None:
            refuse(f'two records match COHO hour {h.isoformat()}')
        st = status(r)
        rows[j] = {'mid': r['mid'].isoformat(timespec='microseconds').replace('+00:00', 'Z'), 'half_s': r['half'], 'overlap_s': ov[h],
                   'offset_s': round((r['mid'] - (h + timedelta(minutes=30))).total_seconds(), 6), 'status': st,
                   'flux': None if st == 'u' else r['flux'], 'unc_plus': None if st == 'u' else r['up'], 'unc_minus': None if st == 'u' else r['dn'],
                   'counts': r['counts'], 'flags_0_3': r['flags'][:4], 'source': [r['file'], r['rec']]}
        used.append(r['file'])
    doc = {'schema': 1, 'kind': 'isois-het-a-h-hourly', 'PRIVATE': 'do not commit or serve publicly: IS☉IS use question pending',
           'band_mev': list(EDGES), 'bin': BIN, 'side': 'A (sunward along the nominal Parker spiral)', 'unit': 'cm⁻² sr⁻¹ s⁻¹ MeV⁻¹',
           'uncertainty': 'published counting-statistical ± (A_H_Uncertainty_Plus/Minus)', 'time': {'coho_start': T0.isoformat().replace('+00:00', 'Z'), 'n': NH,
           'match': 'record interval overlaps the COHO hour by more than half', 'no_record_row': '2024-12-27T00:00:00Z'},
           'status_codes': {'v': 'value', 'i': 'value; informational team flag (1-31)', 'c': 'value; caution team flag (32-63)', 'u': 'unavailable (fill, or team flag 64+)',
                            'z': 'valid zero (zero counts)', 'n': 'valid nonpositive value with nonzero counts (not plottable on a log scale)', '-': 'no IS☉IS record in the files used'},
           'rows': rows, 'files': sorted(set(used)), 'input_sha256': {f: pins[f] for f in sorted(set(used))},
           'credit': 'Thanks to the Integrated Science Investigation of the Sun (IS☉IS) Science Team (PI: David McComas, Princeton University).',
           'reference': 'McComas, D. J. et al. (2016), Space Sci. Rev. 204, 187-256, doi:10.1007/s11214-014-0059-1', 'builder': 'phase1/sunref/build_isois_het.py'}
    return (json.dumps(doc, separators=(',', ':'), ensure_ascii=False) + '\n').encode()


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--check']
    if len(args) < 2:
        sys.exit(__doc__)
    b = build(args[1:])
    if '--check' in sys.argv:
        same = Path(args[0]).read_bytes() == b; print('check: ' + ('OK' if same else 'DIFFERS')); sys.exit(0 if same else 1)
    Path(args[0]).parent.mkdir(parents=True, exist_ok=True); Path(args[0]).write_bytes(b)
    d = json.loads(b); n = sum(r is not None for r in d['rows'])
    print(args[0], len(b), hashlib.sha256(b).hexdigest(), f'{n} of {len(d["rows"])} hours filled from {len(d["files"])} file(s)')
