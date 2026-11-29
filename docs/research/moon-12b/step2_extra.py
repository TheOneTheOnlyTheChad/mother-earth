#!/usr/bin/env python3
"""Moon 12b step 2: supplementary measurements beside the frozen rdr_diag.py report.
Does not change the usable rule; imports it. Usage: python3 -I step2_extra.py DAT LBL [DAT LBL ...]"""
import sys, os, re, json, gzip, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, rdr_diag as d

def one(dat, lbl):
    raw = open(dat, "rb").read(); L = open(lbl, "rb").read().decode("latin-1")
    r = np.frombuffer(raw, dtype=d.DTYPE)
    g = lambda k: re.search(k + r"\s*=\s*\"?([^\"\r\n]+)", L).group(1).strip()
    out = {"file": os.path.basename(dat), "sha256": hashlib.sha256(raw).hexdigest(),
           "mode": re.search(r"INSTRUMENT_MODE_ID\s*=\s*\{([^}]*)\}", L).group(1).replace('"', "").split(",")[3].strip()}
    # transmit timing: SUBSECONDS set to T0 (a multiple of 1/28 s) when no fire is detected (lolardr.fmt)
    sub = r["SUBSECONDS"].astype(np.float64) / 2**32
    k = np.round(sub * 28); dev = np.abs(sub - k / 28)
    out["subseconds_at_T0 (|frac-k/28| < 1e-5 s)"] = int((dev < 1e-5).sum())
    out["subseconds_offset_from_T0_ms"] = d._dist(dev[dev >= 1e-5] * 1000)
    out["transmit_width_zero"] = int((r["TRANSMIT_WIDTH"] == 0).sum())
    out["laser_energy_nJ"] = d._dist(r["LASER_ENERGY"], -1)
    lo = d.flag_parts(r["SHOT_FLAG_1"])["low"]
    out["xmt_LE_bit1_set"] = int(((lo >> 1) & 1).sum()); out["xmt_TE_bit2_set"] = int(((lo >> 2) & 1).sum())
    # label end: records after STOP_TIME, and their MET second vs SPACECRAFT_CLOCK_STOP_COUNT
    tt = d.tt_seconds(r["TT_SEC"], r["TT_FRAC"]); stop = d.utc_iso_to_tt(g("STOP_TIME"))
    late = tt > stop + d.LABEL_TOL_S
    out["label_end"] = {"records_after_stop_plus_tol": int(late.sum()),
                        "their_MET_seconds": sorted(set(int(x) for x in r["MET_SECONDS"][late])),
                        "label_SPACECRAFT_CLOCK_STOP_COUNT": int(g("SPACECRAFT_CLOCK_STOP_COUNT")),
                        "records_in_that_MET_second": int((r["MET_SECONDS"] == int(g("SPACECRAFT_CLOCK_STOP_COUNT"))).sum()),
                        "max_after_stop_s": float((tt - stop).max())}
    # sentinel-valid ranges that are not physical (compare with spacecraft altitude)
    alt_km = (r["SC_RADIUS"].astype(np.float64) - d.R_REF_MM) / 1e6
    out["spacecraft_altitude_km"] = d._dist(alt_km)
    rng = {}
    for n in range(1, 6):
        v = d.range_valid(r[f"RANGE_{n}"], n); x = r[f"RANGE_{n}"].astype(np.float64)[v] / 1e6
        rng[str(n)] = d._dist(x)
    out["range_km_where_sentinel_valid"] = rng
    # usable points and payload
    use = {n: d.policy_usable(r[f"SHOT_FLAG_{n}"]) & d.geometry_valid(r[f"LONGITUDE_{n}"], r[f"LATITUDE_{n}"], r[f"RADIUS_{n}"]) for n in range(1, 6)}
    out["usable_mapped_total"] = int(sum(u.sum() for u in use.values()))
    out["frames_with_any_usable"] = int(np.any(np.stack(list(use.values())), axis=0).sum())
    if out["usable_mapped_total"]:
        out["payload"] = {name: payload(r, tt, use, step) for name, step in (("all usable", 1), ("one frame in 28 (about 1.6 km)", 28))}
        lat = np.concatenate([r[f"LATITUDE_{n}"][use[n]] for n in range(1, 6)]) / 1e7
        lon = np.concatenate([d.lon360(r[f"LONGITUDE_{n}"][use[n]]) for n in range(1, 6)])
        out["usable_extent"] = {"lat_min": float(lat.min()), "lat_max": float(lat.max()), "lon360_min": float(lon.min()), "lon360_max": float(lon.max())}
    return out

def payload(r, tt, use, step):
    """Serialised form a page could use: per point time offset (ms, uint32), detector (uint8),
    lat/lon (int32, 1e-6 deg), height (int16, m), plus a uint32 segment-start index list
    (a segment breaks on any non-ordinary time step or unusable frame for that detector)."""
    keep_frames = np.zeros(len(r), bool); keep_frames[::step] = True
    t0 = tt[0]; cols = []; seg_starts = 0; step_ok = d.continuous(tt)
    for n in range(1, 6):
        u = use[n] & keep_frames
        if step > 1:
            prev = np.roll(u, step); cont = np.ones(len(r), bool)
        idx = np.nonzero(u)[0]
        if idx.size:
            if step == 1:
                br = np.concatenate([[True], ~((np.diff(idx) == 1) & step_ok[idx[1:]])])
            else:
                br = np.concatenate([[True], np.diff(idx) != step])
            seg_starts += int(br.sum())
            cols.append(np.rec.fromarrays([((tt[idx] - t0) * 1000).astype(np.uint32), np.full(idx.size, n, np.uint8),
                                           (r[f"LATITUDE_{n}"][idx] // 10).astype(np.int32), (r[f"LONGITUDE_{n}"][idx] // 10).astype(np.int32),
                                           np.round(d.height_m(r[f"RADIUS_{n}"][idx])).astype(np.int16)],
                                          names="t_ms,det,lat_e6,lon_e6,h_m"))
    pts = np.concatenate(cols)
    body = pts.tobytes() + np.zeros(seg_starts, np.uint32).tobytes()
    return {"points": int(pts.size), "segments": seg_starts, "bytes_per_point": pts.dtype.itemsize,
            "raw_bytes": len(body), "gzip9_bytes": len(gzip.compress(body, 9))}

if __name__ == "__main__":
    a = sys.argv[1:]
    print(json.dumps([one(a[i], a[i + 1]) for i in range(0, len(a), 2)], indent=1, default=float))
