"""C7 radar: sign diagnostic of the acquired VV/VH source values (15 Dec 2026), per GPT's science review §1.
Counts positive / exactly zero / negative / nonfinite values by tile, polarisation and MASK class, over r1's read windows
and over source cells whose centre lies inside the crop. Read-only; no network; nothing written but the JSON.
Usage: python3 c7r_sign_diagnostic.py "<path to the Mother Earth folder>" <output json>"""
import json, sys, numpy as np, rasterio
from rasterio.windows import Window
from pyproj import Transformer

ME = sys.argv[1]; OUT = sys.argv[2]
S1 = f"{ME}/_source-data/signals-sentinel1-c7r"
WIN = {"S34E018": (3817, 5000, 1404, 4184, -33.0), "S35E018": (0, 1955, 1404, 4184, -34.0)}   # r1's read windows (half-open)
T = Transformer.from_crs(4326, 32734, always_xy=True)
out = {}
for t, (r0, r1, c0, c1, top) in WIN.items():
    w = Window(c0, r0, c1 - c0, r1 - r0)
    with rasterio.open(f"{S1}/s1_rtc_07C36A_{t}_2025_11_26_MASK.tif") as ds: m = ds.read(1, window=w)
    lon = 18 + 0.0002 * (np.arange(c0, c1) + 0.5); lat = top - 0.0002 * (np.arange(r0, r1) + 0.5)
    X, Y = T.transform(*np.meshgrid(lon, lat)); crop = (X >= 250035) & (X <= 299595) & (Y >= 6192415) & (Y <= 6260695)
    for p in ("VV", "VH"):
        with rasterio.open(f"{S1}/s1_rtc_07C36A_{t}_2025_11_26_{p}.tif") as ds: v = ds.read(1, window=w)
        for region, sel in (("read_window", np.ones_like(crop)), ("crop_centres", crop)):
            for mk in (0, 1, 2):
                s = sel & (m == mk); vv = v[s]; fin = np.isfinite(vv)
                d = {"cells": int(s.sum()), "positive": int((fin & (vv > 0)).sum()), "zero": int((fin & (vv == 0)).sum()),
                     "negative": int((fin & (vv < 0)).sum()), "nonfinite": int((~fin).sum())}
                if d["negative"]: d["negative_min"] = float(vv[fin & (vv < 0)].min()); d["negative_max"] = float(vv[fin & (vv < 0)].max())
                if d["positive"]: d["positive_min"] = float(vv[fin & (vv > 0)].min()); d["positive_p0_1"] = float(np.percentile(vv[fin & (vv > 0)], 0.1))
                if d["zero"]: d["zero_signbit_negative"] = int(np.signbit(vv[fin & (vv == 0)]).sum())
                out[f"{t}|{p}|{region}|MASK{mk}"] = d
json.dump(out, open(OUT, "w"), indent=1, sort_keys=True)
tot = lambda p, k, region="read_window", mk=1: sum(out[f"{t}|{p}|{region}|MASK{mk}"][k] for t in WIN)
print(json.dumps({p: {k: tot(p, k) for k in ("positive", "zero", "negative", "nonfinite")} for p in ("VV", "VH")}))
