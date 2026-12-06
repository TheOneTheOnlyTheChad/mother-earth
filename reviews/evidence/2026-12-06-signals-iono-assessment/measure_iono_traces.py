#!/usr/bin/env python3
"""SIGNALS section 9 ionosphere assessment rev 2 (GPT R2): same-frequency comparison
of the main F trace with higher traces in A1, read from the rendered GIRO image.

Reads A1 from $SIGNALS_IONO_SRC (staged read-only; GIRO bytes are not in the repo).
Axis calibration comes from the image's own grid lines (detected, not typed):
vertical lines at 1 MHz steps from 2 to 16 MHz, horizontal lines at 50 km steps
(the 200 km line is the one labelled 200). Writes iono-trace-results.json.

This is a reading of a plot rendering, not of the sounder's numerical record:
one rendered pixel is about 0.023 MHz across and about 2.64 km up. Echo positions
are the drawn marker pixels; marker size and drawing order are GIRO's.
"""
import json, os, statistics, sys
from PIL import Image

SRC = os.environ.get("SIGNALS_IONO_SRC") or sys.exit("set SIGNALS_IONO_SRC")
A1 = "signals-iono-GR13L_20240502_102500.png"
im = Image.open(os.path.join(SRC, A1)).convert("RGB")
px = im.load()
W, H = im.size
GRID = (173, 178, 188)

cols = [x for x in range(W) if sum(px[x, y] == GRID for y in range(H)) > 300]
rows = [y for y in range(H) if sum(px[x, y] == GRID for x in range(W)) > 400]
assert len(cols) == 15, cols                      # 2..16 MHz
step = [b - a for a, b in zip(rows, rows[1:])]
x2, x16 = cols[0], cols[-1]
mhz_per_px = 14 / (x16 - x2)
# the 200 km grid line: the drawn label "200" sits on it; it is the 3rd line above the plot floor rows
y200 = 485
assert y200 in rows, rows
dy = statistics.median([s for s in step if 15 < s < 25])  # px per 50 km
km_per_px = 50 / dy
f = lambda x: 2 + (x - x2) * mhz_per_px
h = lambda y: 200 + (y200 - y) * km_per_px

O_COLS = {(255, 66, 156), (255, 0, 49)}       # legend Vo-, Vo+
X_COLS = {(0, 128, 0), (129, 184, 96)}         # legend X-, X+ (swatch colours read from the legend)
legend = {}
for y in range(45, 200):                       # legend swatches at the right edge
    c = px[870, y]
    if c != (255, 255, 255):
        legend.setdefault(c, y)

def pts(colours):
    out = []
    for x in range(x2 + 1, x16):
        for y in range(46, 530):
            if px[x, y] in colours:
                out.append((f(x), h(y)))
    return out

O = pts(O_COLS)
ALL = pts({c for c in legend} | O_COLS | X_COLS | {(214, 216, 6)})

def band(points, lo, hi, f0, f1):
    v = [hh for ff, hh in points if f0 <= ff < f1 and lo <= hh < hi]
    return (round(statistics.median(v), 1), len(v)) if v else (None, 0)

res = {"image": A1, "grid_cols_px": cols, "grid_rows_px": rows,
       "mhz_per_px": round(mhz_per_px, 4), "km_per_px": round(km_per_px, 3),
       "legend_swatch_colours": {str(k): v for k, v in legend.items()},
       "bins": []}
for f0 in [6.5 + 0.5 * i for i in range(8)]:   # 6.5 .. 10.5 MHz
    f1 = f0 + 0.5
    main = band(O, 180, 420, f0, f1)
    hop2 = band(ALL, 500, 700, f0, f1)
    hop3 = band(ALL, 840, 1000, f0, f1)
    arc = band(ALL, 425, 500, f0, f1)
    row = {"f_MHz": [f0, f1], "main_O_median_km": main[0], "main_O_px": main[1],
           "trace_500_700_median_km": hop2[0], "trace_500_700_px": hop2[1],
           "trace_840_1000_median_km": hop3[0], "trace_840_1000_px": hop3[1],
           "arc_425_500_median_km": arc[0], "arc_425_500_px": arc[1]}
    for k, lab in (("trace_500_700_median_km", "ratio_500_700"),
                   ("trace_840_1000_median_km", "ratio_840_1000"),
                   ("arc_425_500_median_km", "ratio_arc")):
        if row[k] and main[0]:
            row[lab] = round(row[k] / main[0], 2)
    res["bins"].append(row)

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "iono-trace-results.json")
open(out, "w").write(json.dumps(res, indent=1) + "\n")
for b in res["bins"]:
    print(b["f_MHz"], b["main_O_median_km"], b.get("trace_500_700_median_km"), b.get("ratio_500_700"),
          b.get("trace_840_1000_median_km"), b.get("ratio_840_1000"), b.get("arc_425_500_median_km"), b.get("ratio_arc"))
print("legend", res["legend_swatch_colours"], "MHz/px", res["mhz_per_px"], "km/px", res["km_per_px"])
