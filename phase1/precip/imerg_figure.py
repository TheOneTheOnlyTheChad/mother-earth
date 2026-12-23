#!/usr/bin/env python3
"""ME-002 source proof: one static comparison picture, native 0.1 degree against 0.5 and 1 degree, for the spec's named regions. Evidence only, not served."""
import os, struct, sys, json
import numpy as np, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from matplotlib.colors import ListedColormap, BoundaryNorm
from matplotlib.patches import Patch
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); import imerg_proof as T
d = T.read(sys.argv[1]); p, v = d['p'], d['valid']; grids = {}
for n in (1, 5, 10): grids[n] = T.aggregate(p, v, n)[0]
b = open(os.path.join(HERE, '../../assets/coast-50m.bin'), 'rb').read(); k = struct.unpack_from('<I', b, 8)[0]; c = struct.unpack_from(f'<{k}I', b, 12); xy = np.frombuffer(b, '<i2', offset=12 + 4 * k).reshape(-1, 2) / 100; coast = np.split(xy, np.cumsum(c)[:-1])
EDGE = [.03, .1, .5, 1, 2, 5, 10, 1000]; COL = ['#cde2fb', '#9ec5f4', '#6da7ec', '#3987e5', '#256abf', '#184f95', '#0d366b']   # one blue ramp, light to dark
ZERO, TRACE, MISS = '#f4f3f0', '#e6dcc3', '#ffffff'; cm = ListedColormap(COL); nm = BoundaryNorm(EDGE, len(COL))
REG = [('Southern Africa and Mozambique Channel', 10, 55, -37, -10), ('Florida', 268, 290, 20, 34), ('Open Pacific', 200, 245, -12, 15), ('Across the dateline', 160, 205, -27, 0), ('High north, Greenland to Siberia', -60, 90, 60, 90), ('High south, East Antarctica', -30, 120, -90, -60)]
fig, ax = plt.subplots(len(REG), 3, figsize=(13, 17.5), dpi=110); out = {}
for a, (name, w, e, s, nn) in enumerate(REG):
    for q, n in enumerate((1, 5, 10)):
        g = grids[n]; D = n / 10; lon = np.arange(w * 10 // n, e * 10 // n); la = np.arange((s + 90) * 10 // n, (nn + 90) * 10 // n)
        z = g[np.ix_(la, (lon + 180 * 10 // n) % (3600 // n))]; A = ax[a, q]; X = np.arange(w, e + D / 2, D); Y = np.arange(s, nn + D / 2, D); A.set_facecolor(MISS)
        A.add_patch(plt.Rectangle((w, s), e - w, nn - s, fc=MISS, ec='#8a8a85', hatch='xxxx', lw=0, zorder=0))
        A.pcolormesh(X, Y, np.where(np.isfinite(z) & (z < .03), np.where(z > 0, 1., 0.), np.nan), cmap=ListedColormap([ZERO, TRACE]), vmin=0, vmax=1, zorder=1); A.pcolormesh(X, Y, np.where(z >= .03, z, np.nan), cmap=cm, norm=nm, zorder=2)
        for l in coast:
            for o in (0, 360): A.plot(l[:, 0] + o, l[:, 1], color='#33322e', lw=.6, zorder=3)
        A.set_xlim(w, e); A.set_ylim(s, nn); A.set_aspect(1 / max(.35, np.cos(np.radians((s + nn) / 2)))); A.tick_params(labelsize=8, colors='#52514e', length=2)
        A.xaxis.set_major_locator(matplotlib.ticker.MaxNLocator(5)); A.xaxis.set_major_formatter(lambda x, _: f'{abs((x + 180) % 360 - 180):g}°' + ('' if (x % 180) == 0 else 'E' if (x % 360) < 180 else 'W')); A.yaxis.set_major_formatter(lambda y, _: f'{abs(y):g}°' + ('' if y == 0 else 'N' if y > 0 else 'S'))
        wt = np.repeat(np.diff(np.sin(np.radians(Y)))[:, None], len(lon), 1); u = np.isfinite(z); f = lambda t: round(float((wt * (np.nan_to_num(z) >= t))[u].sum() / wt[u].sum()) * 100, 1)
        out.setdefault(name, {})[f'{D:g}'] = {'max': round(float(np.nanmax(z)), 2), 'area_pct_at_or_above_0.1': f(.1), 'area_pct_at_or_above_1': f(1), 'mean': round(float((wt * np.nan_to_num(z))[u].sum() / wt[u].sum()), 4)}
        A.set_title(f'{name}\n{D:g}° cells, highest {np.nanmax(z):.1f} mm/h', fontsize=9.5, loc='left', color='#1f1e1b')
        for sp in A.spines.values(): sp.set_color('#c9c7c0')
lab = ['0.03–0.1', '0.1–0.5', '0.5–1', '1–2', '2–5', '5–10', '10 and above']
fig.legend(handles=[Patch(fc=MISS, ec='#8a8a85', hatch='xxxx', label='No usable estimate'), Patch(fc=ZERO, ec='#c9c7c0', label='Zero estimated'), Patch(fc=TRACE, ec='#c9c7c0', label='Above zero, below 0.03')] + [Patch(fc=x, label=l) for x, l in zip(COL, lab)], ncol=5, loc='lower center', fontsize=9.5, frameon=False, title='Estimated rate, mm/h, averaged over each cell')
fig.suptitle('One satellite rain estimate at three cell sizes: 21 Dec 2026, 23:30 to 24:00 UTC', fontsize=14, x=.02, y=.992, ha='left', color='#1f1e1b'); fig.text(.02, .968, 'NASA IMERG Early V07C, Grid/precipitation. 0.5° and 1° are Mother Earth area-weighted averages. A dated test picture, not live.', fontsize=10, color='#52514e')
fig.tight_layout(rect=(0, .055, 1, .963)); fig.savefig(sys.argv[2]); print(json.dumps(out, indent=1))
