#!/usr/bin/env python3
"""SIGNALS section 7 (Infrasound) assessment: read one BGR maw product file and check it.

Docs-only assessment evidence (4 Dec 2026). Not a build. Reads the retained
IS26 2013 maw netCDF file, checks its identity against the provider's ZIP
index (CRC-32, size), dumps its metadata, compares the 15 Feb 2013 07:30 UTC
entry with the values published in Hupe et al. (2022, ESSD 14, 4201, sect. 5.2),
tests the num column order, flag behaviour and value ranges, flags implausible
peak-to-peak amplitudes, and sizes a candidate display derivative in memory
(never written to the site).

Rev 2 (4 Dec 2026, GPT review R2 and clerical corrections): the sizing
derivative now rounds each field once, from the source value, to the proposed
display precision (round half away from zero, decimal arithmetic on the
float's shortest repr); spreads are null when the window holds one detection
(n_all == 1); a premature-rounding control compares single rounding with
0.1-step pre-rounding followed by JavaScript-style Math.round; gzip size is
measured with gzip (mtime 0) beside the zlib figure rev 1 reported.

Usage: SIGNALS_INFRASOUND_SRC=<dir with IS26_2013_maw_20-70mHz_30min.nc> \
       python3 analyse_infrasound.py > infrasound-assessment-results.json
Needs netCDF4 and numpy.
"""
import datetime as dt
import gzip
import math
from decimal import Decimal, ROUND_HALF_UP
import hashlib
import json
import os
import sys
import zlib

import netCDF4
import numpy as np

SRC = os.environ.get("SIGNALS_INFRASOUND_SRC")
if not SRC:
    sys.exit("set SIGNALS_INFRASOUND_SRC")
NAME = "IS26_2013_maw_20-70mHz_30min.nc"
# From the provider's ZIP central directory (BGR_infrasound_maw_product.zip,
# 135,729,707 B, Last-Modified 24 Nov 2025 11:54:28 GMT), member 2013/<NAME>.
INDEX = {"crc32": "f554a88d", "size": 997890, "compressed": 117621}
# Hupe et al. (2022) sect. 5.2, IS26 maw entry at 07:30 UTC on 15 Feb 2013.
PUBLISHED = {"label": "20130215T073000", "back_azimuth_deg": 54.8, "back_azimuth_sd_deg": 1.7,
             "duration_sum_s": 585, "detections": 5, "Q": 0.94,
             "p_max_min_s": 18.6, "p_max_max_s": 30.0, "p_max_mean_s": 24.8}
WINDOW = ("20130214T000000", "20130217T000000")  # labels > start and <= end

path = os.path.join(SRC, NAME)
raw = open(path, "rb").read()
out = {"file": NAME, "bytes": len(raw), "sha256": hashlib.sha256(raw).hexdigest(),
       "crc32": "%08x" % (zlib.crc32(raw) & 0xFFFFFFFF), "magic": raw[:4].hex()}
out["index_match"] = out["crc32"] == INDEX["crc32"] and out["bytes"] == INDEX["size"]

ds = netCDF4.Dataset(path)
ds.set_auto_mask(False)
out["data_model"] = ds.data_model
out["global_attributes"] = {k: str(ds.getncattr(k)) for k in ds.ncattrs()}
out["dimensions"] = {k: len(v) for k, v in ds.dimensions.items()}
out["variables"] = {n: {"dtype": str(v.dtype), "dims": list(v.dimensions), "shape": list(v.shape),
                        "attrs": {k: str(v.getncattr(k)) for k in v.ncattrs()}}
                    for n, v in ds.variables.items()}


def labels(var):
    a = ds[var][:]
    return [b"".join(a[:, i]).decode() for i in range(a.shape[1])]


T, TP = labels("time"), labels("time_p")
secs = [dt.datetime.strptime(t, "%Y%m%dT%H%M%S").replace(tzinfo=dt.timezone.utc).timestamp() for t in T]
out["time"] = {"n_time": len(T), "first": T[0], "last": T[-1], "n_avail": len(TP),
               "avail_first": TP[0], "avail_last": TP[-1],
               "step_seconds": sorted(set(int(x) for x in np.diff(secs)))}
P = {n: ds[n][:] for n in ["t_dur", "azim", "vapp", "a_rms", "freq", "f_size", "corr", "fish",
                           "a_p2p", "p_max", "Q", "sens"]}
num, flag = ds["num"][:], ds["flag"][:][0]
station = {"lat": float(ds["lat"][:].item()), "lon": float(ds["lon"][:].item()),
           "elev_m": float(ds["elev"][:].item())}
out["station"] = station
idx_T = {t: i for i, t in enumerate(T)}

# num column order: which column is >= the other everywhere, and which marks time_p.
out["num"] = {f"col{c}_positive_steps": int((num[c] > 0).sum()) for c in (0, 1)}
out["num"].update({f"col{c}_positive_equals_time_p": set(np.array(T)[num[c] > 0]) == set(TP) for c in (0, 1)},
                  col0_ge_col1_everywhere=bool((num[0] >= num[1]).all()),
                  col1_ge_col0_everywhere=bool((num[1] >= num[0]).all()))

days = np.array([t[:8] for t in T])
out["flag"] = {"counts": {str(int(v)): int((flag == v).sum()) for v in np.unique(flag)},
               "days_with_flag_changing_within_day": [str(d) for d in np.unique(days)
                                                      if len(np.unique(flag[days == d])) > 1],
               "flag3_steps_with_num_positive": int(((flag == 3) & (num[1] > 0)).sum())}
out["ranges"] = {n: {"nan": int(np.isnan(a).sum()), "min": np.nanmin(a, axis=1).round(6).tolist(),
                     "max": np.nanmax(a, axis=1).round(6).tolist()} for n, a in P.items()}

# Published-value comparison.
k = TP.index(PUBLISHED["label"])
row = {n: P[n][:, k].tolist() for n in P}
mine = {"back_azimuth_deg": row["azim"][0], "back_azimuth_sd_deg": row["azim"][1],
        "duration_sum_s": row["t_dur"][0], "detections": num[:, idx_T[PUBLISHED["label"]]].tolist(),
        "Q": row["Q"][0], "p_max_mean_s": row["p_max"][0], "p_max_min_s": row["p_max"][1],
        "p_max_max_s": row["p_max"][2]}
out["published_check"] = {"published": PUBLISHED, "file": mine, "row": row,
                          "matches_at_published_precision": {
                              "back_azimuth_deg": round(mine["back_azimuth_deg"], 1) == 54.8,
                              "back_azimuth_sd_deg": round(mine["back_azimuth_sd_deg"], 1) == 1.7,
                              "duration_sum_s": round(mine["duration_sum_s"]) == 585,
                              "detections": mine["detections"] == [5.0, 5.0],
                              "Q": round(mine["Q"], 2) == 0.94,
                              "p_max_min_s": round(mine["p_max_min_s"], 1) == 18.6,
                              "p_max_max_s": round(mine["p_max_max_s"], 1) == 30.0,
                              "p_max_mean_s_truncated": int(mine["p_max_mean_s"] * 10) / 10 == 24.8,
                              "p_max_mean_s_rounded": round(mine["p_max_mean_s"], 1)}}

# Peak-to-peak amplitude plausibility: ratio to the window's maximum RMS amplitude.
ap, ar, pm = P["a_p2p"][0], P["a_rms"][2], P["p_max"]
ratio = ap / ar
sus = ratio > 50
hist = np.histogram(ratio, [0, 2, 5, 10, 50, 1e12])[0].tolist()
out["a_p2p_check"] = {"ratio_to_a_rms_max_histogram": dict(zip(["0-2", "2-5", "5-10", "10-50", ">50"], hist)),
                      "suspect_rows_ratio_gt_50": int(sus.sum()), "rows": len(ap),
                      "suspect_values_in_13_to_110": int((sus & (ap >= 13) & (ap <= 110)).sum()),
                      "suspect_equal_to_a_p_max_value": int((sus & (np.isclose(ap, pm[0]) | np.isclose(ap, pm[1])
                                                                     | np.isclose(ap, pm[2]))).sum()),
                      "non_suspect_range_pa": [float(ap[~sus].min()), float(ap[~sus].max())],
                      "published_entry_ratio": float(ratio[k])}

# Candidate window and in-memory derivative (sizing only; not written to the site).
# Rev 2: one rounding step from the source value to the display precision.
STEP = {"baz": "0.1", "baz_sd": "0.1", "f": "0.001", "f_sd": "0.001", "v": "1", "v_sd": "1",
        "dur": "1", "q": "0.01", "period_s": "1"}


def round_once(x, step):
    """Round half away from zero, once, on the float's shortest decimal repr."""
    d = Decimal(repr(float(x)))
    q = Decimal(step)
    r = d.copy_abs().quantize(q, rounding=ROUND_HALF_UP)
    r = -r if d < 0 else r
    return int(r) if q == 1 else float(r)


def is_tie(x, step):
    d = Decimal(repr(float(x))) / Decimal(step)
    return (d - d.to_integral_value(rounding="ROUND_FLOOR")) == Decimal("0.5")


def js_round(x):  # JavaScript Math.round: floor(x + 0.5)
    return math.floor(x + 0.5)


w = [i for i, t in enumerate(T) if WINDOW[0] < t <= WINDOW[1]]
e = [i for i, t in enumerate(TP) if WINDOW[0] < t <= WINDOW[1]]
entries, src_rows, ties = [], [], []
for i in e:
    t = TP[i]
    n_all = int(num[1, idx_T[t]])
    src = {"baz": P["azim"][0, i], "baz_sd": P["azim"][1, i], "f": P["freq"][0, i], "f_sd": P["freq"][1, i],
           "v": P["vapp"][0, i], "v_sd": P["vapp"][1, i], "dur": P["t_dur"][0, i], "q": P["Q"][0, i],
           "period_s": 1.0 / P["freq"][0, i]}
    src_rows.append({"t": t, **{k: float(v) for k, v in src.items()}})
    row = {"t": t}
    for k, v in src.items():
        if k.endswith("_sd") and n_all == 1:
            row[k] = None  # one detection: spread not available
        else:
            row[k] = round_once(v, STEP[k])
            if is_tie(v, STEP[k]):
                ties.append([t, k, float(v)])
    row.update({"n_dom": int(num[0, idx_T[t]]), "n_all": n_all, "sens": [int(x) for x in P["sens"][:, i]],
                "attribution": ("published" if t == PUBLISHED["label"] else "unresolved")})
    entries.append(row)

# Premature-rounding control (GPT R2): 0.1-step pre-rounding then Math.round versus one rounding.
control = []
for r in src_rows:
    for k in ("v", "v_sd", "dur", "period_s"):
        direct = round_once(r[k], "1")
        twice = js_round(round(r[k], 1))
        if direct != twice:
            control.append({"t": r["t"], "field": k, "source": r[k], "pre_rounded_0_1": round(r[k], 1),
                            "direct": direct, "rounded_twice": twice})
deriv = {"schema": "signals-infrasound-candidate (sizing only)", "station": "IS26", **station,
         "product": "maw 0.02-0.07 Hz, 30 min, v1.0", "label_basis": "end of 30-min window, UTC",
         "rounding": "once from source, half away from zero; steps " + json.dumps(STEP, separators=(",", ":")),
         "first_label": T[w[0]], "last_label": T[w[-1]], "steps": len(w),
         "flag": [int(flag[i]) for i in w], "entries": entries}
blob = json.dumps(deriv, separators=(",", ":")).encode()
counts_all = [int(num[1, i]) for i in w]
out["candidate_window"] = {"labels": [T[w[0]], T[w[-1]]], "steps": len(w), "entries": len(e),
                           "windows_without_entry": sum(1 for c in counts_all if c == 0),
                           "windows_without_data_flag3": int((flag[w] == 3).sum()),
                           "flag_counts": {str(int(v)): int((flag[w] == v).sum()) for v in np.unique(flag[w])},
                           "source_values": src_rows, "entries_list": entries,
                           "exact_ties_at_display_precision": ties,
                           "premature_rounding_control": control,
                           "control_case_20130216T203000_speed": next(
                               ({"source": c["source"], "direct": c["direct"], "rounded_twice": c["rounded_twice"]}
                                for c in control if c["t"] == "20130216T203000" and c["field"] == "v"), None),
                           "derivative_bytes_minified": len(blob),
                           "derivative_bytes_zlib9": len(zlib.compress(blob, 9)),
                           "derivative_bytes_gzip9_mtime0": len(gzip.compress(blob, 9, mtime=0)),
                           "derivative_sha256": hashlib.sha256(blob).hexdigest()}
out["per_day_entries_feb_10_18"] = {d: sum(1 for t in TP if t.startswith(d))
                                    for d in [f"201302{x:02d}" for x in range(10, 19)]}
print(json.dumps(out, indent=1, ensure_ascii=False))
