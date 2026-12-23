#!/usr/bin/env python3
"""ME-002 dated preview: build the one pinned 0.5-degree precipitation frame and its manifest from the preserved IMERG Early file (private, never committed).
Usage: build_precip_frame.py GRANULE.HDF5 OUT_DIR. Uses the assessed reader, aggregation and encoder unchanged. Any failed check stops before anything is written.
Frame: 259,200 x uint16 LE rate code, then 259,200 x uint8 state; row by row, south first, then west first. No header inside the frame."""
import hashlib, json, os, sys, tempfile
import h5py, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import imerg_measure as M, imerg_proof as T
SRC, FRAME, STEM = '003149e2bdf34d3dc9fd83bf57f49b1a6350b6e3de8c4ada6c71dc73b0d69735', '6f8662e13ddda1e2e4c5fef32876f1e774a4615c0c500a4940e8762c8a7dcead', 'imerg-early-20261221T2330Z'
def build(path):
    d = T.read(path); T.need(d['sha256'] == SRC, 'not the preserved, reviewed source file'); r, s = T.aggregate(d['p'], d['valid'], 5); b = M.encode(r, s)
    T.need(hashlib.sha256(b).hexdigest() == FRAME, 'frame is not byte-identical to the one GPT rechecked')
    c, st = np.frombuffer(b, '<u2', 259200), np.frombuffer(b, 'u1', 259200, 518400); u = st > 0; h = T.contract(d['name'], d['header'])
    man = {'schema': 'me-precip-frame-1', 'product': 'NASA GPM IMERG Early Run, half-hourly, version 07', 'classification': 'Satellite-based estimate', 'doi': '10.5067/GPM/IMERG/3B-HH-E/07',
        'source': {'file': d['name'], 'bytes': d['bytes'], 'sha256': d['sha256'], 'file_version': 'V07C', 'header_product_version': h['ProductVersion'], 'produced': h['GenerationDateTime'], 'retrieved_at': '2026-12-23T10:25:31Z', 'variable': 'Grid/precipitation'},
        'slot': {'start': '2026-12-21T23:30:00Z', 'end': '2026-12-22T00:00:00Z', 'meaning': 'the product\'s half-hour slot; the value is a snapshot precipitation rate, not a total or a time average'},
        'grid': {'rows': 360, 'cols': 720, 'step': 0.5, 'south': -90, 'west': -180, 'order': 'south first, then west first', 'method': 'Mother Earth spatial area-weighted mean over valid 0.1-degree source cells', 'cutoff': 0.75},
        'layout': {'rate': {'dtype': 'uint16', 'endian': 'little', 'offset': 0, 'unit_mm_h': 0.004, 'note': '0 = zero, or no value when the state is 0; every positive mean is at least 1'},
                   'state': {'dtype': 'uint8', 'offset': 518400, 'note': '0 = no usable estimate; 75-99 = valid-area share in %, rounded down; 100 = complete'}, 'decoded_bytes': len(b), 'ceiling_bytes': M.FRAME_MAX},
        'stats': {'no_estimate': int((~u).sum()), 'zero': int((u & (c == 0)).sum()), 'trace': int((u & (c > 0) & (c < 8)).sum()), 'rate': int((u & (c >= 8)).sum()), 'partly_sampled': int((u & (st < 100)).sum()), 'max_code': int(c.max())},
        'asset': {'file': STEM + '.bin', 'bytes': len(b), 'sha256': FRAME}, 'built_by': 'phase1/precip/build_precip_frame.py'}
    return b, (json.dumps(man, indent=1) + '\n').encode()
if __name__ == '__main__':
    try: b, m = build(sys.argv[1])
    except (T.Refused, OSError) as e: print('REFUSED:', e); sys.exit(2)
    os.makedirs(sys.argv[2], exist_ok=True)
    for name, data in ((STEM + '.bin', b), (STEM + '.json', m)):
        with tempfile.NamedTemporaryFile(dir=sys.argv[2], delete=False) as t: t.write(data)
        os.chmod(t.name, 0o644); os.replace(t.name, os.path.join(sys.argv[2], name)); print(name, len(data), hashlib.sha256(data).hexdigest())
