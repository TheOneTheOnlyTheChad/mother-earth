#!/usr/bin/env python3
"""GloTEC Chunk A: decode and check the bounded sample (assessment only; no build).

Usage: python3 glotec_chunk_a_check.py <folder holding the two sample files>
Inputs (private, Mac only, never committed): GloTEC_TEC_2026_12_15.nc and
glotec_icao_20261215T120500Z.geojson, retrieved 2026-12-16 from services.swpc.noaa.gov.
Needs numpy and netCDF4. Prints JSON facts; writes nothing.
"""
import datetime as dt
import gzip
import hashlib
import json
import sys
import time
import zlib

import netCDF4
import numpy as np

EXPECT = {
    "GloTEC_TEC_2026_12_15.nc": "5e7dc60ea63a2b8955e27634ad773e25a42776b9e10b908a52713faf8cb4434d",
    "glotec_icao_20261215T120500Z.geojson": "2f66bdeea43a178df5e19d7582f5aa65ff03db032d80c3d5bfb5e29089b60527",
}
VARS = ["TEC", "anomaly", "quality_flag", "NmF2", "hmF2"]
GJ_KEYS = {"TEC": "tec", "anomaly": "anomaly", "quality_flag": "quality_flag", "NmF2": "NmF2", "hmF2": "hmF2"}


def main(folder):
    out = {"files": {}}
    for name, want in EXPECT.items():
        b = open(f"{folder}/{name}", "rb").read()
        got = hashlib.sha256(b).hexdigest()
        if got != want:
            raise SystemExit(f"{name}: sha256 {got} != expected {want}")
        out["files"][name] = {"bytes": len(b), "sha256": got}

    t0 = time.perf_counter()
    ds = netCDF4.Dataset(f"{folder}/GloTEC_TEC_2026_12_15.nc")
    out["format"] = ds.file_format
    out["global_attrs"] = {k: str(ds.getncattr(k)) for k in ds.ncattrs()}
    out["dims"] = {k: len(v) for k, v in ds.dimensions.items()}
    out["vars"] = {n: {"dims": list(v.dimensions), "dtype": str(v.dtype),
                       "attrs": {a: str(v.getncattr(a)) for a in v.ncattrs()}}
                   for n, v in ds.variables.items()}
    lat = np.asarray(ds["latitude"][:], dtype="f8")
    lon = np.asarray(ds["longitude"][:], dtype="f8")
    tt = np.asarray(ds["time"][:], dtype="i8")
    data = {k: ds[k][:] for k in VARS}
    out["decode_seconds"] = round(time.perf_counter() - t0, 3)

    out["grid"] = {
        "lat_first_last": [lat[0], lat[-1]], "lat_steps": sorted(set(np.round(np.diff(lat), 4).tolist())),
        "lon_first_last": [lon[0], lon[-1]], "lon_steps": sorted(set(np.round(np.diff(lon), 4).tolist())),
        "lat_ascending": bool(np.all(np.diff(lat) > 0)),
        "seam_duplicate": bool(np.isclose((lon[-1] - lon[0]) % 360, 0)),
    }
    times = [dt.datetime.fromtimestamp(int(x), dt.timezone.utc) for x in tt]
    steps, counts = np.unique(np.diff(tt), return_counts=True)
    out["time"] = {"n": len(tt), "first": times[0].isoformat(), "last": times[-1].isoformat(),
                   "steps_s": {int(s): int(c) for s, c in zip(steps, counts)}}

    out["values"] = {}
    for k, v in data.items():
        a = np.ma.getdata(v).astype("f8")
        m = np.ma.getmaskarray(v)
        out["values"][k] = {"masked": int(m.sum()), "nan": int(np.isnan(a).sum()), "inf": int(np.isinf(a).sum()),
                            "min": float(np.nanmin(a)), "max": float(np.nanmax(a)),
                            "zeros": int((a == 0).sum()), "negative": int((a < 0).sum())}
    nm = np.ma.getdata(data["NmF2"])
    out["nmf2_nan_cells"] = [[times[a].strftime("%H:%M"), float(lat[b]), float(lon[c])]
                             for a, b, c in np.argwhere(np.isnan(nm))]
    q = np.ma.getdata(data["quality_flag"]).astype("i8")
    vals, cnt = np.unique(q, return_counts=True)
    out["quality_flag_day_counts"] = {int(a): int(b) for a, b in zip(vals, cnt)}
    share0 = (q == 0).reshape(len(tt), -1).mean(1)
    out["quality_flag_zero_share_per_frame_min_median_max"] = np.round(np.percentile(share0, [0, 50, 100]), 3).tolist()

    # cross-check: the GeoJSON 12:05 frame against the NetCDF frame with the same time value
    gj = json.load(open(f"{folder}/glotec_icao_20261215T120500Z.geojson"))
    target = int(dt.datetime.fromisoformat(gj["time_tag"].replace("Z", "+00:00")).timestamp())
    i = int(np.where(tt == target)[0][0])
    li = {round(float(x), 3): j for j, x in enumerate(lat)}
    lo = {round(float(x), 3): j for j, x in enumerate(lon)}
    worst = {k: 0.0 for k in VARS}
    unmatched = 0
    for f in gj["features"]:
        x, y = f["geometry"]["coordinates"]
        r, c = li.get(round(y, 3)), lo.get(round(x, 3))
        if r is None or c is None:
            unmatched += 1
            continue
        for k in VARS:
            nc = float(np.ma.getdata(data[k])[i, r, c])
            g = float(f["properties"][GJ_KEYS[k]])
            d = abs(g - nc) if k == "quality_flag" else abs(g - nc) / max(1e-30, abs(nc))
            worst[k] = max(worst[k], d)
    out["geojson_check"] = {"time_tag": gj["time_tag"], "netcdf_index": i, "features": len(gj["features"]),
                            "unmatched": unmatched, "worst_rel_diff_or_abs_for_flag": worst,
                            "top_level": {k: v for k, v in gj.items() if k != "features"}}

    # compact TEC (0.01 TECU, uint16) + quality_flag (uint8) payload measurements
    tec = np.ma.getdata(data["TEC"]).astype("f8")
    def payload(frames):
        T = np.round(tec[frames] * 100).astype("<u2")
        Q = q[frames].astype("u1")
        raw = T.tobytes() + Q.tobytes()
        return {"raw": len(raw), "zlib9": len(zlib.compress(raw, 9)), "gzip9": len(gzip.compress(raw, 9)),
                "max_quant_err_tecu": round(float(np.abs(T / 100.0 - tec[frames]).max()), 5)}
    out["payload"] = {"one_frame": payload([i]), "six_frames": payload(list(range(i, i + 6))),
                      "whole_day": payload(list(range(len(tt))))}
    print(json.dumps(out, indent=1, default=float))


if __name__ == "__main__":
    main(sys.argv[1])
