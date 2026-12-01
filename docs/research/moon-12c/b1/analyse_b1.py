#!/usr/bin/env python3
"""Moon 12c B-1: compare the captures (run_b1.cjs output). Docs-only evidence; reads OUTDIR/caps/*.png and OUTDIR/b1-results.json.

Run:  python3 -I docs/research/moon-12c/b1/analyse_b1.py OUTDIR > docs/research/moon-12c/b1/b1-analysis.json
Also writes OUTDIR/sheets/*.jpg (contact sheets) and OUTDIR/diffs/*.png (difference images, amplified x4, for the sheets).

Metrics per pair (the box's 1 px border excluded):
  changed_px_8 / changed_px_32: pixels whose largest channel difference exceeds 8 / 32 (of 255)
  outline_px: pixels that are Moon in one image and background in the other (background = within 12 of #05070b), i.e. silhouette change
  mean_abs: mean absolute difference over all channels and pixels
Pairs: (1) each displaced capture against the undisplaced control on the SAME mesh (displacement effect);
       (2) each undisplaced mesh control against the 4 deg baseline (tessellation effect);
       (3) rotation pair: (displaced - control) at the 5 deg turn compared with the same at 0 deg is not computed; both pairs are listed.
"""
import json, os, sys
import numpy as np
from PIL import Image

OUT = sys.argv[1]
CAPS = os.path.join(OUT, 'caps')
res = json.load(open(os.path.join(OUT, 'b1-results.json')))
BG = np.array([5, 7, 11])

def load(name):
    a = np.asarray(Image.open(os.path.join(CAPS, name + '.png')).convert('RGB')).astype(np.int16)
    return a[2:-2, 2:-2]

def moon(a):
    return np.abs(a - BG).max(axis=2) > 12

def cmp(x, y):
    a, b = load(x), load(y)
    d = np.abs(a - b).max(axis=2)
    return {'changed_px_8': int((d > 8).sum()), 'changed_px_32': int((d > 32).sum()),
            'outline_px': int((moon(a) ^ moon(b)).sum()), 'mean_abs': round(float(np.abs(a - b).mean()), 3), 'px': int(d.size)}

caps = {(c['vp'], c['pic'], c['cond'], c['view']): c['name'] for c in res['captures']}
ctl_for = {'d1x1': 'ctl1', 'd1x5': 'ctl1', 'd1x10': 'ctl1', 'd05x1': 'ctl05', 'd05x5': 'ctl05', 'd05x10': 'ctl05'}
out = {'displacement_vs_same_mesh_control': {}, 'mesh_control_vs_4deg_baseline': {}}
for (vp, pic, cond, view), name in sorted(caps.items()):
    if cond in ctl_for:
        out['displacement_vs_same_mesh_control'][name] = cmp(name, caps[(vp, pic, ctl_for[cond], view)])
    elif cond in ('ctl1', 'ctl05'):
        out['mesh_control_vs_4deg_baseline'][name] = cmp(name, caps[(vp, pic, 'base4', view)])

# summaries: per condition and view family (median over orientations and pictures)
def summ(table, key):
    rows = {}
    for name, m in table.items():
        vp, pic, cond, view = name.split('_', 3)
        fam = view.split('-')[0] + ('-rot5' if view.endswith('rot5') else '')
        rows.setdefault(f'{vp}:{cond}:{fam}', []).append(m[key])
    return {k: {'median': float(np.median(v)), 'max': int(max(v)), 'n': len(v)} for k, v in sorted(rows.items())}
out['summary_changed_px_8'] = summ(out['displacement_vs_same_mesh_control'], 'changed_px_8')
out['summary_outline_px'] = summ(out['displacement_vs_same_mesh_control'], 'outline_px')
out['summary_mesh_changed_px_8'] = summ(out['mesh_control_vs_4deg_baseline'], 'changed_px_8')
out['summary_mesh_outline_px'] = summ(out['mesh_control_vs_4deg_baseline'], 'outline_px')

# contact sheets: for a few views, a row per picture with base4 | ctl | x1 | x5 | x10 (0.5 deg mesh) and amplified diffs
os.makedirs(os.path.join(OUT, 'sheets'), exist_ok=True)
def sheet(vp, view, mesh='05', title=''):
    ctl = 'ctl05' if mesh == '05' else 'ctl1'
    conds = ['base4', ctl, f'd{mesh}x1', f'd{mesh}x5', f'd{mesh}x10']
    tiles = []
    for pic in ('appearance', 'height'):
        row = [np.asarray(Image.open(os.path.join(CAPS, caps[(vp, pic, c, view)] + '.png')).convert('RGB')) for c in conds]
        c0 = row[1].astype(np.int16)
        diffs = [np.clip(np.abs(r.astype(np.int16) - c0) * 4, 0, 255).astype(np.uint8) for r in row[2:]]
        tiles.append(row + diffs)
    h, w = tiles[0][0].shape[:2]
    canvas = np.zeros((h * 2, w * 8, 3), np.uint8)
    for i, row in enumerate(tiles):
        for j, t in enumerate(row):
            canvas[i * h:(i + 1) * h, j * w:(j + 1) * w] = t[:h, :w]
    im = Image.fromarray(canvas)
    im.thumbnail((w * 8 // 2, h))
    fn = f'{vp}_{view}_mesh{mesh}.jpg'
    im.save(os.path.join(OUT, 'sheets', fn), quality=88)
    return fn
sheets = []
for vp, views in (('desktop', ['default-near', 'intermediate-near', 'intermediate-far', 'intermediate-south', 'intermediate-north', 'closest-near', 'intermediate-near-rot5']),
                  ('phone', ['intermediate-near', 'intermediate-south'])):
    for v in views:
        sheets.append(sheet(vp, v, '05'))
sheets.append(sheet('desktop', 'intermediate-near', '1'))
out['sheets'] = {'files': sheets, 'columns': ['4 deg baseline', 'undisplaced control (same mesh)', 'x1', 'x5', 'x10',
                 'diff x1 vs control (x4)', 'diff x5 vs control (x4)', 'diff x10 vs control (x4)'], 'rows': ['appearance picture', 'height colours']}
json.dump(out, sys.stdout, indent=1)
print()
