#!/usr/bin/env python3
"""ME-002 source proof: grid, encoding and payload measurements on one real granule. Offline; writes numbers (and optionally a trial frame), nothing served.
Trial frame (a proposal, not an approved schema): per cell, south-west first, row by row: uint16 LE rate code + uint8 state.
 rate code 0 = zero or no value; k >= 1 = k x 0.004 mm/h, where any positive rate gets at least 1, so a positive never becomes zero. 0.004 x 65535 = 262 mm/h, above NASA's 200 mm/h cap.
 state 0 = no usable estimate; 1..100 = usable, valid-area share in % rounded down (100 only when complete, so 'partly sampled' survives)."""
import gzip, io, json, os, resource, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import imerg_proof as T
STEP = .004
FRAME_MAX = 800_000   # Chad, 23 Dec 2026 (P3/P5): 0.5-degree cells; ceiling for the whole DECODED frame, rate + state/coverage + any header. Not a transfer size.
def encode(r, s, ceiling=FRAME_MAX):
    u = np.isfinite(r); T.need(u.any(), 'no data: no cell has a usable estimate, so there is no frame to publish')
    T.need(not (r[u] < 0).any(), 'negative rate'); T.need(ceiling is None or r.size * 3 <= ceiling, f'decoded frame {r.size * 3} B is over the ceiling of {ceiling} B')
    c = np.zeros(r.shape, '<u2'); pos = u & (np.nan_to_num(r) > 0)                       # no positive cell at all is a valid, all-zero frame
    k = np.rint(r[pos] / STEP); T.need(k.max(initial=0) <= 65535, 'rate above the code range'); c[pos] = np.maximum(k, 1)
    st = np.zeros(r.shape, 'u1'); st[u] = np.where(s[u] >= 1, 100, np.minimum(np.floor(s[u] * 100), 99)); return c.tobytes() + st.tobytes()
def decode(b, shape):
    n = shape[0] * shape[1]; c = np.frombuffer(b, '<u2', n).reshape(shape); st = np.frombuffer(b, 'u1', n, 2 * n).reshape(shape)
    return np.where(st > 0, c * STEP, np.nan), st
def main(path, frame=None):
    t = time.perf_counter(); d = T.read(path); out = {'read_and_validate_s': round(time.perf_counter() - t, 3), 'source_bytes': d['bytes'],
        'precipitation_stored_bytes': next(i['stored_bytes'] for i in d['inventory'] if i['name'] == 'Grid/precipitation')}
    for n in (10, 5, 1):
        t = time.perf_counter(); r, s = T.aggregate(d['p'], d['valid'], n); b = encode(r, s, FRAME_MAX if n > 1 else None); q, st = decode(b, r.shape); u = np.isfinite(r)
        T.need(np.array_equal(np.isfinite(q), u), 'usable cells changed'); T.need(np.array_equal(q[u] > 0, r[u] > 0), 'zero and positive swapped'); T.need(np.array_equal(st == 100, u & (s >= 1)), 'partial lost')
        big = u & (np.nan_to_num(r) >= STEP / 2); o = {'cells': r.size, 'bytes': len(b), 'gzip9': len(gzip.compress(b, 9, mtime=0)), 'max_error_mm_h': float(np.abs(q[big] - r[big]).max(initial=0)),
            'positive_cells': int((r > 0).sum()), 'positive_below_half_step_shown_as_0.004': int(((r > 0) & (r < STEP / 2)).sum()), 'max_mm_h': float(np.nanmax(r)), 'aggregate_and_encode_s': round(time.perf_counter() - t, 3)}
        try: import brotli; o['brotli11'] = len(brotli.compress(b, quality=11))
        except ImportError: pass
        out[f'{n / 10:g}deg'] = o
        if n == 5 and frame: open(frame, 'wb').write(b)
    p, v = d['p'], d['valid']; r1, _ = T.aggregate(p, v, 10); r5, _ = T.aggregate(p, v, 5); mx = np.where(v, p, 0).reshape(360, 10, 180, 10).max((1, 3)).T
    heavy = mx >= 10; out['smoothing'] = {'1deg_cells_with_a_native_cell_at_or_above_10': int(heavy.sum()), 'median_1deg_mean_there': float(np.nanmedian(r1[heavy])), 'median_native_max_there': float(np.median(mx[heavy]))}
    out['peak_rss_mb_this_whole_measurement'] = round(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1024); return out
if __name__ == '__main__': print(json.dumps(main(*sys.argv[1:3]), indent=1))
