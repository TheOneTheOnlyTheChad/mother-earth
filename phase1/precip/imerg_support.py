#!/usr/bin/env python3
"""ME-002 source proof: what stood behind each value in this half hour (infrared, microwave, neither) and NASA's quality index, by latitude band."""
import json, os, sys
import h5py, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import imerg_proof as T
d = T.read(sys.argv[1]); p, v, q, liq, lat = d['p'], d['valid'], d['q'], d['liq'], d['lat']
with h5py.File(sys.argv[1]) as f: ir, mw = (f['Grid/Intermediate/' + k][0] > -9999 for k in ('IRprecipitation', 'MWprecipitation'))
none = v & ~ir & ~mw; z = v & (p == 0); pos = v & (p > 0); q0 = v & (q == 0)
out = {'cells_with_a_value_but_no_IR_or_MW_this_half_hour_pct': round(none.sum() / p.size * 100, 1), 'of_those_zero_pct': round((none & z).sum() / none.sum() * 100, 1),
       'quality_index_0': {'cells': int(q0.sum()), 'zero_rate': int((q0 & z).sum()), 'northernmost_lat': float(lat[np.where(q0.any(0))[0].max()])},
       'positive_cells_below_50pct_liquid_pct': round((pos & (liq < 50)).sum() / pos.sum() * 100, 1), 'missing_lat_range': [float(x) for x in lat[np.where((~v).any(0))[0][[0, -1]]]], 'bands': {}}
for a, b in ((-90, -60), (-60, -30), (-30, 30), (30, 60), (60, 90)):
    m = (lat > a) & (lat < b); V = v[:, m]; out['bands'][f'{a}..{b}'] = {'IR': round(float(ir[:, m].mean()), 3), 'MW': round(float(mw[:, m].mean()), 3), 'zero': round(float(z[:, m].sum() / V.sum()), 3), 'median_QI': round(float(np.median(q[:, m][V])), 2)}
print(json.dumps(out, indent=1))
