#!/usr/bin/env python3
"""Moon 12b proposal: a real, round-trippable point payload from the retained 2013 orbit
(GPT's step-2 review §5). Imports the frozen usable rule from rdr_diag.py and does not change it.

Usage
  python3 -I payload_12b.py --selftest
  python3 -I payload_12b.py DAT LBL [--out DIR]

Semantics (declared here, reviewed with the proposal):
- usable point: rdr_diag.policy_usable AND rdr_diag.geometry_valid, per detector (unchanged).
- source segment, per detector: a maximal run of frames in which that detector is usable and every
  step between adjacent frames is an ordinary frame step (rdr_diag.continuous on decoded TT).
  Any unusable frame or time break ends the segment.
- thinning: keep frames whose index i satisfies i % STEP == 0 (anchored at the file's first record).
  Each kept frame contributes up to five points (one per usable detector), roughly once a second.
- a payload segment is a run of kept points of one detector that lie in the SAME source segment.
  Points from different source segments are never joined, even if they are STEP frames apart.
- layout: little-endian. 'LOLAPTS1' magic, uint32 header length, UTF-8 JSON header, then the point
  table (uint32 t_ms from t0, uint8 det, int32 lat 1e-6 deg, int32 lon 1e-6 deg [-180,180), int16 h_m),
  ordered by detector then time, then uint32 segment-start indices into the point table (ascending).
"""
import sys, os, json, gzip, hashlib, struct, platform, zlib, argparse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, rdr_diag as d

MAGIC = b"LOLAPTS1"
PT = np.dtype([("t_ms", "<u4"), ("det", "u1"), ("lat_e6", "<i4"), ("lon_e6", "<i4"), ("h_m", "<i2")])
# rev 2 (GPT proposal review R1): each point also carries its containing cell's height from the pinned
# 8 ppd grid, chosen from the STORED (1e-6 deg) coordinates; difference shown = h_m - cell_m.
MAGIC2 = b"LOLAPTS2"
PT2 = np.dtype([("t_ms", "<u4"), ("det", "u1"), ("lat_e6", "<i4"), ("lon_e6", "<i4"), ("h_m", "<i2"), ("cell_m", "<i2")])
CELL_WITHHELD = -32768

def cell_from_e6(grid, lat_e6, lon_e6):
    lat = np.asarray(lat_e6, np.int64) / 1e6; lon = np.asarray(lon_e6, np.int64) / 1e6
    return d.grid_lookup(grid, lat, np.where(lon < 0, lon + 360.0, lon))

def usable_masks(r):
    return {n: d.policy_usable(r[f"SHOT_FLAG_{n}"]) & d.geometry_valid(r[f"LONGITUDE_{n}"], r[f"LATITUDE_{n}"], r[f"RADIUS_{n}"])
            for n in range(1, 6)}

def source_segment_ids(use, step_ok):
    """Per frame: source segment id (>=0) where usable, -1 elsewhere."""
    start = use & ~(np.concatenate([[False], use[:-1]]) & step_ok)
    ids = np.cumsum(start) - 1
    return np.where(use, ids, -1)

def encode2(r, tt, step, identity, grid, grid_ident):
    blob1, h1 = encode(r, tt, step, identity)
    _, pts1, segs = decode(blob1)
    pts = np.zeros(pts1.size, PT2)
    for k in PT.names: pts[k] = pts1[k]
    c = cell_from_e6(grid, pts["lat_e6"], pts["lon_e6"])
    pts["cell_m"] = np.where(c == np.iinfo(np.int64).min, CELL_WITHHELD, c).astype(np.int16)
    h = dict(h1, schema="LOLAPTS2", comparison_grid=dict(grid_ident, path=os.path.basename(grid_ident["path"])),
             cell_rule="containing 0.125 deg cell of the stored 1e-6 deg coordinates; -32768 = withheld",
             difference_rule="readout difference = h_m - cell_m (both whole metres as stored)")
    hb = json.dumps(h, sort_keys=True).encode()
    return MAGIC2 + struct.pack("<I", len(hb)) + hb + pts.tobytes() + segs.tobytes(), h

def decode2(blob):
    assert blob[:8] == MAGIC2, "magic"
    hl = struct.unpack("<I", blob[8:12])[0]; h = json.loads(blob[12:12 + hl]); o = 12 + hl
    n = h["points"]; pts = np.frombuffer(blob[o:o + n * PT2.itemsize], PT2); o += n * PT2.itemsize
    segs = np.frombuffer(blob[o:o + 4 * h["segments"]], "<u4"); assert o + 4 * h["segments"] == len(blob), "length"
    return h, pts, segs

def verify2(r, tt, step, blob, grid):
    h, pts, segs = decode2(blob)
    # same checks as rev 1 on the shared fields, via a rev-1 view of the bytes
    p1 = np.zeros(pts.size, PT)
    for k in PT.names: p1[k] = pts[k]
    h1 = dict(h, schema="LOLAPTS1"); hb = json.dumps(h1, sort_keys=True).encode()
    verify(r, tt, step, MAGIC + struct.pack("<I", len(hb)) + hb + p1.tobytes() + segs.tobytes())
    rows, _ = expected(r, tt, step)
    lat_n = np.array([r[f"LATITUDE_{a}"][b] for a, b in rows]) / 1e7
    lon_n = np.array([r[f"LONGITUDE_{a}"][b] for a, b in rows]) / 1e7
    native = d.grid_lookup(grid, lat_n, np.where(lon_n < 0, lon_n + 360.0, lon_n))
    native = np.where(native == np.iinfo(np.int64).min, CELL_WITHHELD, native)
    agree = int((native == pts["cell_m"]).sum())
    # reported, not asserted: the stored-coordinate cell is the rule; native disagreements are counted
    return {"points": int(pts.size), "segments": int(segs.size), "round_trip": "ok",
            "cell_native_equals_stored": agree, "cell_native_differs": int(pts.size - agree), "cell_withheld": int((pts["cell_m"] == CELL_WITHHELD).sum()),
            "difference_m": d._dist(pts["h_m"].astype(np.int32) - pts["cell_m"].astype(np.int32))}

def encode(r, tt, step, identity):
    use = usable_masks(r); step_ok = d.continuous(tt); keep = (np.arange(len(r)) % step) == 0
    tables = []; seg = []; base = 0
    for n in range(1, 6):
        sid = source_segment_ids(use[n], step_ok)
        idx = np.nonzero(use[n] & keep)[0]
        if idx.size == 0: continue
        s = sid[idx]
        brk = np.concatenate([[True], s[1:] != s[:-1]])
        seg.extend((base + np.nonzero(brk)[0]).tolist())
        t = np.zeros(idx.size, PT)
        t["t_ms"] = np.round((tt[idx] - tt[0]) * 1000).astype(np.uint32)
        t["det"] = n
        t["lat_e6"] = np.round(r[f"LATITUDE_{n}"][idx].astype(np.int64) / 10).astype(np.int32)
        t["lon_e6"] = np.round(r[f"LONGITUDE_{n}"][idx].astype(np.int64) / 10).astype(np.int32)
        t["h_m"] = np.round(d.height_m(r[f"RADIUS_{n}"][idx])).astype(np.int16)
        tables.append(t); base += idx.size
    pts = np.concatenate(tables); segs = np.array(seg, "<u4")
    header = dict(identity, schema="LOLAPTS1", step=step, t0_tt_s=float(tt[0]),
                  t0_utc_decoded=d.tt_to_utc_iso(tt[0]), points=int(pts.size), segments=int(segs.size),
                  height_ref_m=1737400, lon_convention="-180..180 as archived; normalise to 0..360 for grid lookup",
                  label_end_note="label STOP is 0.964 s before the last decoded record; endpoint convention unresolved")
    hb = json.dumps(header, sort_keys=True).encode()
    blob = MAGIC + struct.pack("<I", len(hb)) + hb + pts.tobytes() + segs.tobytes()
    return blob, header

def decode(blob):
    assert blob[:8] == MAGIC, "magic"
    hl = struct.unpack("<I", blob[8:12])[0]; h = json.loads(blob[12:12 + hl]); o = 12 + hl
    n = h["points"]; pts = np.frombuffer(blob[o:o + n * PT.itemsize], PT); o += n * PT.itemsize
    segs = np.frombuffer(blob[o:o + 4 * h["segments"]], "<u4"); assert o + 4 * h["segments"] == len(blob), "length"
    return h, pts, segs

def expected(r, tt, step):
    """Independent reference: loops frame by frame, not reusing encode()'s vector code."""
    use = usable_masks(r); ok = d.continuous(tt); rows = []; segs = []; k = 0
    for n in range(1, 6):
        u = use[n]; seg_id = -1; last_kept_seg = None
        for i in range(len(r)):
            if u[i] and not (i > 0 and u[i - 1] and ok[i]): seg_id += 1
            if u[i] and i % step == 0:
                if last_kept_seg != seg_id: segs.append(k)
                last_kept_seg = seg_id
                rows.append((n, i)); k += 1
    return rows, segs

def verify(r, tt, step, blob):
    h, pts, segs = decode(blob)
    rows, esegs = expected(r, tt, step)
    assert len(rows) == h["points"] == pts.size, "point count"
    det = np.array([a for a, _ in rows]); fi = np.array([b for _, b in rows])
    assert (pts["det"] == det).all(), "detector order"
    assert (pts["t_ms"] == np.round((tt[fi] - tt[0]) * 1000).astype(np.uint32)).all(), "time"
    for n in range(1, 6):
        m = det == n
        if m.sum() > 1: assert (np.diff(pts["t_ms"][m].astype(np.int64)) > 0).all(), "time order"
    lat = np.array([r[f"LATITUDE_{a}"][b] for a, b in rows], np.int64); lon = np.array([r[f"LONGITUDE_{a}"][b] for a, b in rows], np.int64)
    rad = np.array([r[f"RADIUS_{a}"][b] for a, b in rows], np.int64)
    assert (np.abs(pts["lat_e6"].astype(np.int64) * 10 - lat) <= 5).all(), "latitude"
    assert (np.abs(pts["lon_e6"].astype(np.int64) * 10 - lon) <= 5).all(), "longitude"
    assert (np.abs(pts["h_m"] - (rad - d.R_REF_MM) / 1000.0) <= 0.5 + 1e-9).all(), "height"
    assert segs.tolist() == esegs, "segment boundaries"
    return {"points": int(pts.size), "segments": int(segs.size), "round_trip": "ok"}

def selftest():
    res = []
    def ck(name, cond): res.append((name, bool(cond)))
    # synthetic: 9 frames, detector 1 usable except frame 3; step 2 keeps 0,2,4,6,8
    r = np.zeros(9, dtype=d.DTYPE)
    for n in range(1, 6):
        r[f"LONGITUDE_{n}"] = 200_000_000; r[f"LATITUDE_{n}"] = 100_000_000 + np.arange(9) * 5000
        r[f"RADIUS_{n}"] = d.R_REF_MM; r[f"SHOT_FLAG_{n}"] = 0x1          # unusable by default
    r["SHOT_FLAG_1"] = 0; r["SHOT_FLAG_1"][3] = 0x400                     # invalid source frame between kept 2 and 4
    tt = 834_000_000 + np.arange(9) * d.FRAME_DT
    blob, _ = encode(r, tt, 2, {"file": "synthetic"})
    h, pts, segs = decode(blob)
    ck("01 kept points 0,2,4,6,8 for detector 1", pts.size == 5)
    ck("02 invalid source frame 3 between kept 2 and 4 breaks the segment (segments start at 0 and 2)", segs.tolist() == [0, 2])
    ck("03 independent reference agrees and round-trips", verify(r, tt, 2, blob)["round_trip"] == "ok")
    # the review's two faults must be caught
    brk_zero = blob[:-len(segs) * 4] + np.zeros(len(segs), "<u4").tobytes()
    try: verify(r, tt, 2, brk_zero); ok = False
    except AssertionError: ok = True
    ck("04 placeholder zero segment list is rejected", ok)
    idx = np.array([0, 2, 4, 6, 8]); diff_rule = np.concatenate([[True], np.diff(idx) != 2]); fake = np.nonzero(diff_rule)[0].astype("<u4")
    try: verify(r, tt, 2, blob[:-len(segs) * 4] + fake.tobytes()); ok = False
    except AssertionError: ok = True
    ck("05 the 'diff != step' rule (ignores the invalid frame) is rejected", ok)
    # a time break with all frames usable
    r2 = r.copy(); r2["SHOT_FLAG_1"] = 0; tt2 = tt.copy(); tt2[5:] += 10.0
    blob2, _ = encode(r2, tt2, 2, {"file": "synthetic"}); _, _, s2 = decode(blob2)
    ck("06 a time jump between frames 4 and 5 breaks the segment", s2.tolist() == [0, 3] and verify(r2, tt2, 2, blob2)["round_trip"] == "ok")
    # heights: real zero kept as 0, not dropped
    ck("07 a real zero height is stored as 0", int(pts["h_m"][0]) == 0)
    # corruption of one coordinate is caught
    bad = bytearray(blob); off = 12 + struct.unpack("<I", blob[8:12])[0] + 5; bad[off] ^= 0xFF
    try: verify(r, tt, 2, bytes(bad)); ok = False
    except AssertionError: ok = True
    ck("08 a corrupted latitude byte is caught", ok)
    # rev 2: embedded cell heights
    g = np.zeros((1440, 2880), "<i2"); g[int((90 - 10.0) / 0.125) - 1:int((90 - 10.0) / 0.125) + 1, int(20.0 / 0.125)] = 123
    b2, _ = encode2(r, tt, 2, {"file": "synthetic"}, g, {"path": "synthetic-grid", "raw_sha256": "x"})
    _, p2, _ = decode2(b2)
    ck("09 rev 2 carries each point's containing cell height", int(p2["cell_m"][0]) == int(g[int(np.floor((90 - 10.0) / 0.125)), 160]))
    v2 = verify2(r, tt, 2, b2, g)
    ck("10 rev 2 round-trips and cells from native and stored coordinates agree", v2["round_trip"] == "ok" and v2["cell_native_differs"] == 0)
    gw = g.copy(); gw[:, :] = -32768
    b3, _ = encode2(r, tt, 2, {"file": "synthetic"}, gw, {"path": "w", "raw_sha256": "x"}); _, p3, _ = decode2(b3)
    ck("11 a withheld cell is stored as -32768, not as a height", int(p3["cell_m"][0]) == CELL_WITHHELD)
    for n_, ok in res: print(("PASS  " if ok else "FAIL  ") + n_)
    print(f"{sum(o for _, o in res)}/{len(res)} passed"); return 0 if all(o for _, o in res) else 1

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("dat", nargs="?"); ap.add_argument("lbl", nargs="?")
    ap.add_argument("--out"); ap.add_argument("--grid"); ap.add_argument("--selftest", action="store_true"); a = ap.parse_args()
    if a.selftest: sys.exit(selftest())
    raw = open(a.dat, "rb").read(); r = np.frombuffer(raw, dtype=d.DTYPE); tt = d.tt_seconds(r["TT_SEC"], r["TT_FRAC"])
    ident = {"source_file": os.path.basename(a.dat), "source_sha256": hashlib.sha256(raw).hexdigest(),
             "label_sha256": hashlib.sha256(open(a.lbl, "rb").read()).hexdigest(), "fmt_sha256": d.FMT_SHA256}
    out = {"environment": {"python": platform.python_version(), "numpy": np.__version__, "zlib": zlib.ZLIB_VERSION}}
    for name, step in (("full (every frame)", 1), ("thinned (frames i % 28 == 0)", 28)):
        blob, h = encode(r, tt, step, ident); v = verify(r, tt, step, blob)
        gz = gzip.compress(blob, 9, mtime=0)
        out[name] = dict(v, raw_bytes=len(blob), gzip9_bytes=len(gz), raw_sha256=hashlib.sha256(blob).hexdigest(),
                         header_bytes=struct.unpack("<I", blob[8:12])[0])
        if a.out:
            open(os.path.join(a.out, f"lolapts-132161507-step{step}.bin.gz"), "wb").write(gz)
    if a.grid:
        grid, gid = d.load_grid(a.grid)
        for name, step in (("rev 2 full (every frame)", 1), ("rev 2 thinned (frames i % 28 == 0)", 28)):
            blob, h = encode2(r, tt, step, ident, grid, gid); v = verify2(r, tt, step, blob, grid)
            gz = gzip.compress(blob, 9, mtime=0)
            out[name] = dict(v, raw_bytes=len(blob), gzip9_bytes=len(gz), raw_sha256=hashlib.sha256(blob).hexdigest(),
                             gzip_sha256=hashlib.sha256(gz).hexdigest(), header_bytes=struct.unpack("<I", blob[8:12])[0])
            if a.out: open(os.path.join(a.out, f"lolapts2-132161507-step{step}.bin.gz"), "wb").write(gz)
    print(json.dumps(out, indent=1, default=float))

if __name__ == "__main__":
    main()
