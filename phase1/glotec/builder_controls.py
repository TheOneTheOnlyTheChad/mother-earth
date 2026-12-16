#!/usr/bin/env python3
"""GloTEC Chunk B builder checks (B9 R2 packing controls, builder side).

Usage: python3 builder_controls.py <GloTEC_TEC_2026_12_15.nc> <scratch_dir>
Each invalid-source control must make the builder raise and write nothing; the positive build must reproduce the
source frame within 0.005 TECU with identical support values. Prints a JSON summary; exits 1 on any failure.
"""
import json
import os
import shutil
import sys

import netCDF4
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_glotec_frame as B  # noqa: E402


def main(nc, scratch):
    results, failed = [], 0
    with netCDF4.Dataset(nc) as ds:
        lat, lon, tt = ds["latitude"][:], ds["longitude"][:], ds["time"][:]
        tec, q = ds["TEC"][:], ds["quality_flag"][:]
    i = int(np.where(np.asarray(tt) == B.frame_epoch(B.FRAME_TIME))[0][0])

    def mut(name, **kw):
        a = dict(lat=lat.copy(), lon=lon.copy(), times=tt.copy(), tec=np.ma.array(tec, copy=True), q=np.ma.array(q, copy=True))
        a.update(kw)
        return name, a

    def tec_with(fn):
        t = np.ma.array(tec, copy=True, dtype="f4")
        fn(t)
        return t

    def q_with(fn):
        s = np.ma.array(q, copy=True)
        fn(s)
        return s

    cases = [
        mut("NaN TEC", tec=tec_with(lambda t: t.__setitem__((i, 10, 10), np.nan))),
        mut("+inf TEC", tec=tec_with(lambda t: t.__setitem__((i, 0, 0), np.inf))),
        mut("negative TEC", tec=tec_with(lambda t: t.__setitem__((i, 5, 5), -0.01))),
        mut("TEC overflow (x100 > 65535)", tec=tec_with(lambda t: t.__setitem__((i, 3, 3), 655.36))),
        mut("masked TEC", tec=tec_with(lambda t: t.__setitem__((i, 7, 7), np.ma.masked))),
        mut("masked support", q=q_with(lambda s: s.__setitem__((i, 2, 2), np.ma.masked))),
        mut("support 6", q=q_with(lambda s: s.__setitem__((i, 2, 2), 6))),
        mut("support -1", q=q_with(lambda s: s.__setitem__((i, 2, 2), -1))),
        mut("reversed latitude", lat=lat[::-1].copy()),
        mut("longitude shifted to 0..355", lon=(np.asarray(lon) + 180.0).astype("f4")),
        mut("wrong time (frame absent)", times=tt + 60),
        mut("support from another frame (shape)", q=np.ma.array(q[:-1], copy=True)),
        mut("wrong grid shape", lat=lat[:-1].copy()),
    ]
    for name, a in cases:
        try:
            B.check_frame(a["lat"], a["lon"], a["times"], a["tec"], a["q"])
            ok, why = False, "accepted"
        except B.BuildError as e:
            ok, why = True, str(e)
        failed += not ok
        results.append({"control": name, "rejected": ok, "reason": why})

    # file-level: a non-pinned source writes nothing
    bad_dir, bad_nc = os.path.join(scratch, "out-bad"), os.path.join(scratch, "not-pinned.nc")
    shutil.rmtree(bad_dir, ignore_errors=True)
    os.makedirs(bad_dir)
    data = bytearray(open(nc, "rb").read())
    data[-1] ^= 1
    open(bad_nc, "wb").write(bytes(data))
    try:
        B.build(bad_nc, bad_dir)
        ok, why = False, "accepted"
    except B.BuildError as e:
        ok, why = True, str(e)
    ok = ok and os.listdir(bad_dir) == []
    failed += not ok
    results.append({"control": "non-pinned source file; out_dir left empty", "rejected": ok, "reason": why, "out_dir": os.listdir(bad_dir)})
    os.remove(bad_nc)

    # file-level: a frame check failure inside build() writes nothing
    nan_dir = os.path.join(scratch, "out-nan")
    shutil.rmtree(nan_dir, ignore_errors=True)
    os.makedirs(nan_dir)
    real = B.check_frame

    def poisoned(lat_, lon_, tt_, tec_, q_):
        t = np.ma.array(tec_, copy=True, dtype="f4")
        t[i, 0, 0] = np.nan
        return real(lat_, lon_, tt_, t, q_)
    B.check_frame = poisoned
    try:
        B.build(nc, nan_dir)
        ok, why = False, "accepted"
    except B.BuildError as e:
        ok, why = True, str(e)
    finally:
        B.check_frame = real
    ok = ok and os.listdir(nan_dir) == []
    failed += not ok
    results.append({"control": "NaN inside build(); out_dir left empty", "rejected": ok, "reason": why, "out_dir": os.listdir(nan_dir)})

    # positive: the real build, decoded back and compared with the source frame
    good = os.path.join(scratch, "out-good")
    shutil.rmtree(good, ignore_errors=True)
    m, msha, mlen = B.build(nc, good)
    buf = open(os.path.join(good, m["asset"]["file"]), "rb").read()
    T = np.frombuffer(buf[:B.NLAT * B.NLON * 2], dtype="<u2").reshape(B.NLAT, B.NLON) / 100.0
    S = np.frombuffer(buf[B.NLAT * B.NLON * 2:], dtype="u1").reshape(B.NLAT, B.NLON)
    src_t = np.asarray(tec[i], dtype="f8")
    src_q = np.asarray(q[i])
    err = float(np.abs(T - src_t).max())
    pos_ok = len(buf) == 15552 and err <= 0.005 and np.array_equal(S, src_q) and sorted(os.listdir(good)) == sorted([m["asset"]["file"], "glotec-20261215T1205Z.json"])
    failed += not pos_ok
    refs = {}
    for la, lo in [(-33.75, 17.5), (-88.75, -177.5), (88.75, 177.5), (-1.25, 32.5), (41.25, -102.5), (61.25, 7.5)]:
        r, c = int(round((la + 88.75) / 2.5)), int(round((lo + 177.5) / 5))
        refs[f"{la},{lo}"] = {"row": r, "col": c, "source_tec": round(float(src_t[r, c]), 6), "asset_tec": float(T[r, c]), "support": int(S[r, c])}
    summary = {"controls": results, "positive": {"ok": bool(pos_ok), "asset_bytes": len(buf), "max_abs_err_tecu": err,
               "asset_sha256": m["asset"]["sha256"], "manifest_sha256": msha, "manifest_bytes": mlen, "reference_points": refs},
               "failed": int(failed)}
    print(json.dumps(summary, indent=1))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
