#!/usr/bin/env python3
"""GloTEC Chunk B: build the one pinned TEC/support frame (assessment rev 2 §8 B2, B2a).

Usage:
  python3 build_glotec_frame.py <GloTEC_TEC_2026_12_15.nc> <out_dir>

Reads the private source file (never committed), validates it, and only if every check passes writes two files
atomically into out_dir:
  glotec-20261215T1205Z.bin   15,552 B: TEC block (5,184 x little-endian uint16, 0.01 TECU) then support block
                              (5,184 x uint8, NOAA quality_flag 0-5); each block row-major, latitude ascending
                              (-88.75 first) then longitude ascending (-177.5 first)
  glotec-20261215T1205Z.json  manifest: source identity, frame, grid, layout, quantisation, asset sha256
Any failed check raises BuildError before anything is written (B2a). Publication of the pair (preview review R2, recheck R2):
both files are written in full to a private staging directory inside out_dir; any existing pair is moved aside into a backup
directory; the new pair is moved in. If publication raises, every file moved in is removed and the earlier files are moved back.
  - Rollback succeeds: out_dir holds exactly what it held before; staging and backup are removed; exit 1.
  - Rollback itself fails (a removal or a restore raises): nothing earlier is deleted. Every earlier file is either back in place
    or still in the backup directory, which is kept and renamed to `RECOVER-glotec-<time>-<id>` (visible, not hidden) with a
    RECOVERY-README.txt listing what it holds; a marker `GLOTEC-BUILD-INCOMPLETE.txt` is written in out_dir (best effort) so the
    result never looks like a normal publishable pair; the error names the recovery directory; exit 3.
Tested with injected write, rename, restore and removal failures (builder_write_controls.py). Not claimed: safety if the process is
killed or the machine loses power part-way through the moves, or recovery when the filesystem refuses every operation (then the
earlier files stay wherever the last successful move left them: in place or in the backup directory). The page's pinned hashes
refuse a mismatched pair. Pinned environment: requirements.txt.
"""
import datetime as dt
import hashlib
import json
import os
import shutil
import sys
import tempfile

import netCDF4
import numpy as np

SOURCE = {
    "file": "GloTEC_TEC_2026_12_15.nc",
    "url": "https://services.swpc.noaa.gov/products/glotec/netcdf_2d_urt/GloTEC_TEC_2026_12_15.nc",
    "bytes": 15010516,
    "sha256": "5e7dc60ea63a2b8955e27634ad773e25a42776b9e10b908a52713faf8cb4434d",
    "last_modified": "2026-12-16T00:10:57Z",
    "etag": '"e50ad4-662b51bf11248"',
    "retrieved_at": "2026-12-16T04:03:27Z",
    "retrieved_note": "server Date header of the response (Chad's Terminal, curl)",
}
FRAME_TIME = "2026-12-15T12:05:00Z"
NLAT, NLON = 72, 72
LAT = -88.75 + 2.5 * np.arange(NLAT)
LON = -177.5 + 5.0 * np.arange(NLON)
STEM = "glotec-20261215T1205Z"
SCALE = 100  # stored units: 0.01 TECU
U16_MAX = 65535


class BuildError(Exception):
    pass


class RecoveryError(BuildError):
    """Publication failed and rollback could not finish; earlier files are kept in .recovery_dir."""
    def __init__(self, msg, recovery_dir):
        super().__init__(msg)
        self.recovery_dir = recovery_dir


# test seams (builder_write_controls.py replaces these to inject failures); production uses the os functions
_replace = os.replace   # publication moves
_restore = os.replace   # rollback moves (backup -> out_dir)
_remove = os.remove     # rollback removal of files moved in
_write = None  # None: normal file write


def _write_file(path, data):
    if _write is not None:
        return _write(path, data)
    with open(path, "wb") as f:
        f.write(data)
        f.flush()
        os.fsync(f.fileno())


def publish_pair(out_dir, files):
    """Publish {final_name: bytes} into out_dir all-or-nothing with respect to exceptions (see module docstring)."""
    os.makedirs(out_dir, exist_ok=True)
    stage = tempfile.mkdtemp(dir=out_dir, prefix=".stage-")
    backup = tempfile.mkdtemp(dir=out_dir, prefix=".prev-")
    moved_in, moved_aside = [], []
    try:
        for name, data in files.items():
            _write_file(os.path.join(stage, name), data)
        for name in files:
            final = os.path.join(out_dir, name)
            if os.path.lexists(final):
                _replace(final, os.path.join(backup, name))
                moved_aside.append(name)
        for name in files:
            _replace(os.path.join(stage, name), os.path.join(out_dir, name))
            moved_in.append(name)
    except BaseException as first:
        problems = []
        for name in moved_in:  # undo: remove what was moved in ...
            try:
                _remove(os.path.join(out_dir, name))
            except FileNotFoundError:
                pass
            except BaseException as e:
                problems.append(f"could not remove new {name}: {e}")
        for name in moved_aside:  # ... and put back what was moved aside; a failed restore leaves that file in the backup
            if any(p.startswith(f"could not remove new {name}:") for p in problems):
                problems.append(f"did not restore {name}: the new file is still in its place")
                continue
            try:
                _restore(os.path.join(backup, name), os.path.join(out_dir, name))
            except BaseException as e:
                problems.append(f"could not restore {name}: {e}")
        shutil.rmtree(stage, ignore_errors=True)  # holds only new, reproducible bytes
        if not problems:
            shutil.rmtree(backup, ignore_errors=True)  # everything earlier is back in place
            raise
        # rollback failed: keep every earlier byte; never delete the backup directory
        kept = sorted(os.listdir(backup))
        stamp = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%dT%H%M%SZ")
        recovery = os.path.join(out_dir, f"RECOVER-glotec-{stamp}-{os.path.basename(backup)[6:]}")
        try:
            os.rename(backup, recovery)
        except BaseException:
            recovery = backup  # cannot rename: report the hidden backup directory itself
        note = ("GloTEC builder: publication failed and rollback did not finish.\n"
                f"First error: {first!r}\nRollback problems:\n" + "".join(f"  - {p}\n" for p in problems) +
                f"Earlier files kept in this directory: {kept}\n"
                f"Earlier files back in place in {out_dir}: {[n for n in moved_aside if n not in kept]}\n"
                "Restore by moving the kept files back into the output directory after checking its contents.\n")
        for where in (os.path.join(recovery, "RECOVERY-README.txt"), os.path.join(out_dir, "GLOTEC-BUILD-INCOMPLETE.txt")):
            try:
                with open(where, "w") as f:
                    f.write(note)
            except BaseException:
                pass
        raise RecoveryError(f"publication failed ({first}); rollback incomplete ({'; '.join(problems)}); "
                            f"earlier files {kept} kept in RECOVERY DIRECTORY {recovery}", recovery) from first
    shutil.rmtree(stage, ignore_errors=True)
    shutil.rmtree(backup, ignore_errors=True)


def frame_epoch(iso):
    return int(dt.datetime.fromisoformat(iso.replace("Z", "+00:00")).timestamp())


def check_frame(lat, lon, times, tec, q, frame_time=FRAME_TIME):
    """Validate the source arrays and return (tec_u16, q_u8, index). Raises BuildError on any failure."""
    lat = np.ma.asarray(lat)
    lon = np.ma.asarray(lon)
    times = np.ma.asarray(times)
    tec = np.ma.asarray(tec)
    q = np.ma.asarray(q)
    if np.ma.is_masked(lat) or np.ma.is_masked(lon) or np.ma.is_masked(times):
        raise BuildError("masked coordinate or time value")
    if lat.shape != (NLAT,) or lon.shape != (NLON,):
        raise BuildError(f"grid shape {lat.shape} x {lon.shape}, expected ({NLAT},) x ({NLON},)")
    if not np.array_equal(np.asarray(lat, dtype="f8"), LAT):
        raise BuildError("latitude values are not -88.75..88.75 ascending in 2.5 degree steps")
    if not np.array_equal(np.asarray(lon, dtype="f8"), LON):
        raise BuildError("longitude values are not -177.5..177.5 ascending in 5 degree steps")
    if tec.ndim != 3 or q.ndim != 3 or tec.shape[1:] != (NLAT, NLON) or q.shape != tec.shape or times.shape != (tec.shape[0],):
        raise BuildError(f"variable shapes TEC {tec.shape}, quality_flag {q.shape}, time {times.shape} do not correspond")
    want = frame_epoch(frame_time)
    idx = np.where(np.asarray(times, dtype="i8") == want)[0]
    if len(idx) != 1:
        raise BuildError(f"frame time {frame_time} found {len(idx)} times, expected exactly once")
    i = int(idx[0])
    t = tec[i]
    s = q[i]
    if np.ma.is_masked(t) or np.ma.is_masked(s):
        raise BuildError("masked TEC or quality_flag value in the frame")
    t = np.asarray(t, dtype="f8")
    s = np.asarray(s)
    if not np.all(np.isfinite(t)):
        raise BuildError("non-finite TEC value in the frame")
    if np.any(t < 0):
        raise BuildError("negative TEC value in the frame")
    scaled = np.round(t * SCALE)  # numpy round: half to even
    if np.any(scaled > U16_MAX):
        raise BuildError(f"TEC above {U16_MAX / SCALE} TECU cannot be stored in uint16")
    if not np.issubdtype(s.dtype, np.integer):
        if not np.all(np.isfinite(s)) or not np.array_equal(s, np.round(s)):
            raise BuildError("non-integer quality_flag value in the frame")
    if np.any(s < 0) or np.any(s > 5):
        raise BuildError("quality_flag outside 0-5 in the frame")
    return scaled.astype("<u2"), s.astype("u1"), i


def build(nc_path, out_dir):
    raw = open(nc_path, "rb").read()
    got = hashlib.sha256(raw).hexdigest()
    if len(raw) != SOURCE["bytes"] or got != SOURCE["sha256"]:
        raise BuildError(f"source is not the pinned file (sha256 {got}, {len(raw)} B)")
    with netCDF4.Dataset(nc_path) as ds:
        for name in ("latitude", "longitude", "time", "TEC", "quality_flag"):
            if name not in ds.variables:
                raise BuildError(f"variable {name} missing")
        ds.set_auto_maskandscale(True)
        units = {n: ds[n].getncattr("units") if "units" in ds[n].ncattrs() else None
                 for n in ("time", "TEC", "quality_flag")}
        if units["time"] != "seconds since 1970-1-1 00:00 UTC":
            raise BuildError(f"unexpected time units {units['time']!r}")
        if units["TEC"] != "Total Electron Content (10^16*m^-2)":
            raise BuildError(f"unexpected TEC units {units['TEC']!r}")
        tec_u16, q_u8, i = check_frame(ds["latitude"][:], ds["longitude"][:], ds["time"][:],
                                       ds["TEC"][:], ds["quality_flag"][:])
    payload = tec_u16.tobytes(order="C") + q_u8.tobytes(order="C")
    if len(payload) != NLAT * NLON * 3:
        raise BuildError("payload length mismatch")
    tec_scaled = tec_u16.astype("i8")
    manifest = {
        "schema": "me-glotec-frame-1",
        "product": "NOAA SWPC GloTEC (Global Total Electron Content model)",
        "classification": "Modelled — informed by observations",
        "source": SOURCE,
        "frame": {"time": FRAME_TIME, "netcdf_index": i, "time_value": frame_epoch(FRAME_TIME),
                  "time_meaning": "NOAA's model time tag; window centre/start/end not stated by the source"},
        "grid": {"rows": NLAT, "cols": NLON, "lat_first": -88.75, "lat_step": 2.5, "lon_first": -177.5, "lon_step": 5.0,
                 "points": "values are NOAA grid-point values; display bins are Mother Earth's midpoint bins, not NOAA cells"},
        "layout": {"order": ["tec", "support"], "row_major": "latitude ascending, then longitude ascending",
                   "tec": {"dtype": "uint16", "endian": "little", "unit": "0.01 TECU", "offset": 0, "length": NLAT * NLON * 2,
                           "quantisation": "round(TEC_float32_as_float64 * 100), round half to even (numpy.round)"},
                   "support": {"dtype": "uint8", "offset": NLAT * NLON * 2, "length": NLAT * NLON,
                               "meaning": "NOAA quality_flag: ceiling-rounded mean number of F-region observations per vertical profile, capped at 5"},
                   "uncompressed_length": len(payload), "compression": "none"},
        "stats": {"tec_min_0p01": int(tec_scaled.min()), "tec_max_0p01": int(tec_scaled.max()),
                  "support_counts": {str(k): int((q_u8 == k).sum()) for k in range(6)}},
        "asset": {"file": STEM + ".bin", "bytes": len(payload), "sha256": hashlib.sha256(payload).hexdigest()},
        "built_by": "phase1/glotec/build_glotec_frame.py",
        "environment": {"python": sys.version.split()[0], "numpy": np.__version__, "netCDF4": netCDF4.__version__},
    }
    mbytes = (json.dumps(manifest, indent=1, ensure_ascii=False) + "\n").encode("utf-8")
    publish_pair(out_dir, {STEM + ".bin": payload, STEM + ".json": mbytes})
    return manifest, hashlib.sha256(mbytes).hexdigest(), len(mbytes)


def main(argv):
    """Command line: exit 0 built; 1 any other failure (earlier output untouched or restored); 3 rollback incomplete."""
    try:
        m, msha, mlen = build(argv[0], argv[1])
    except RecoveryError as e:
        print(f"GLOTEC BUILD FAILED - RECOVERY NEEDED: {e}", file=sys.stderr)
        print(f"RECOVERY_DIR={e.recovery_dir}", file=sys.stderr)
        return 3
    except BaseException as e:
        print(f"GLOTEC BUILD FAILED: {e!r}", file=sys.stderr)
        return 1
    print(json.dumps({"asset": m["asset"], "manifest_sha256": msha, "manifest_bytes": mlen, "frame": m["frame"],
                      "stats": m["stats"]}, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
