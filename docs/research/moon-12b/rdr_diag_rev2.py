#!/usr/bin/env python3
"""Moon 12b: LOLA RDR diagnostic contract (frozen in rev 2, before any data file is read).

Usage
  python3 -I rdr_diag.py --selftest            synthetic-record checks (no data needed)
  python3 -I rdr_diag.py --selftest --break B  run the checks against a deliberately broken rule
  python3 -I rdr_diag.py FILE.dat --label FILE.lbl --fmt lolardr.fmt [--grid ldem8.i16.gz]
                                               step 2 only, on Chad's separate go

The column table below was read from label/lolardr.fmt (26,916 B, sha256 FMT_SHA256)
in the browser pane on 29 Nov 2026. With --fmt the file is re-hashed and the run stops if
it differs. Nothing here turns the upper 16 flag bits into metres.
"""
import argparse, gzip, hashlib, json, math, re, sys
import numpy as np

FMT_SHA256 = "62855a2463d09e53a198cf06ccb22726d20ca5999a872da02bb93e290688505f"
RECORD_BYTES = 256
R_REF_MM = 1_737_400_000          # 1,737.4 km reference sphere (same as the served grid)
RADIUS_DOMAIN_MM = (1_725_000_000, 1_750_000_000)  # physical domain check (about -12.4 / +12.6 km)

# name, START_BYTE (1-based), BYTES, DATA_TYPE, MISSING_CONSTANT (None = none documented)
COLS = [
 ("MET_SECONDS",1,4,"i","-1"),("SUBSECONDS",5,4,"u",None),("TT_SEC",9,4,"u",None),("TT_FRAC",13,4,"u",None),
 ("LASER_ENERGY",17,4,"i","-1"),("TRANSMIT_WIDTH",21,4,"i","-1"),
 ("SC_LONGITUDE",25,4,"i","-2147483648"),("SC_LATITUDE",29,4,"i","-2147483648"),
 ("SC_RADIUS",33,4,"u","4294967295"),("SELENOID_RADIUS",37,4,"u","4294967295"),
]
_SPOT = {  # per spot n: (offset from spot start, type, missing) — spot n starts at 41 + 40*(n-1)
 "LONGITUDE":(0,"i","-2147483648"),"LATITUDE":(4,"i","-2147483648"),"RADIUS":(8,"i","-1"),
 "RANGE":(12,None,None),"PULSE":(16,"i","-1"),"ENERGY":(20,"u",None),"BACKGROUND":(24,"u",None),
 "THRESHOLD":(28,"u",None),"GAIN":(32,"u",None),"SHOT_FLAG":(36,"u",None)}
# RANGE differs by spot in the format file (kept exactly as published):
_RANGE = {1:("u","4294967295"),2:("u",None),3:("i","-1"),4:("u","4294967295"),5:("u","4294967295")}
for n in range(1,6):
    base = 41 + 40*(n-1)
    for k,(off,t,miss) in _SPOT.items():
        if k == "RANGE": t, miss = _RANGE[n]
        COLS.append((f"{k}_{n}", base+off, 4, t, miss))
COLS += [("OFFNADIR_ANGLE",241,2,"u","65535"),("EMISSION_ANGLE",243,2,"u","65535"),
         ("SOLAR_INCIDENCE",245,2,"u","65535"),("SOLAR_PHASE",247,2,"u","65535"),
         ("EARTH_RANGE",249,4,"u",None),("EARTH_PULSE",253,2,"u","65535"),("EARTH_ENERGY",255,2,"u","65535")]

DTYPE = np.dtype({"names":[c[0] for c in COLS],
                  "formats":[("<%s%d" % (c[3], c[2])) for c in COLS],
                  "offsets":[c[1]-1 for c in COLS], "itemsize":RECORD_BYTES})
MISSING = {c[0]: (None if c[4] is None else int(c[4])) for c in COLS}

# ---- SHOT_FLAG decomposition (lolardr.fmt, SHOT_FLAG_1) ----
LOW_BITS = {0:"ground/not ground",1:"xmt LE",2:"xmt TE",3:"rcv LE",4:"rcv TE",5:"xmt energy invalid",
            6:"autoedit",7:"no pointing (C-kernel)"}
STATE_BITS = {8:"RMU phase rx (state)",9:"RMU phase tx (state)"}
INVALID_STATUS_BITS = {10:"TDC status invalid",11:"signal not acquired by FSW"}
EDIT_BITS = {12:"failed n-sigma altitude edit",13:"failed slope edit",14:"just bad",15:"weird"}

def flag_parts(f):
    f = np.asarray(f, dtype=np.uint64)
    return {"low": f & 0xFF, "state": (f >> 8) & 0x3, "invalid_status": (f >> 10) & 0x3,
            "edit": (f >> 12) & 0xF, "uncert": (f >> 16) & 0xFFFF}

def policy_usable(f):
    """Frozen rule for usable topography: low byte 0, no invalid-status bit (10, 11), no
    manual-edit bit (12-15). Phase-state bits 8-9 do not reject. Bits 16-31 never reject."""
    p = flag_parts(f)
    return (p["low"] == 0) & (p["invalid_status"] == 0) & (p["edit"] == 0)

def whole_word_zero(f):
    """Strict-subset diagnostic only: NOT the usable-return test."""
    return np.asarray(f, dtype=np.uint64) == 0

def geometry_valid(lon, lat, rad):
    lon = np.asarray(lon, np.int64); lat = np.asarray(lat, np.int64); rad = np.asarray(rad, np.int64)
    ok = (lon != -2147483648) & (lat != -2147483648) & (rad != -1)
    ok &= (np.abs(lat) <= 900_000_000) & (np.abs(lon) <= 1_800_000_000)
    ok &= (rad >= RADIUS_DOMAIN_MM[0]) & (rad <= RADIUS_DOMAIN_MM[1])
    return ok

def range_valid(r, n):
    t, miss = _RANGE[n]
    r = np.asarray(r, np.int64)
    ok = r > 0
    if miss is not None: ok &= r != int(miss)
    else: ok &= r != 4294967295   # RANGE_2 documents no missing value; this pattern is counted, not trusted
    return ok

def height_m(rad_mm):
    return (np.asarray(rad_mm, np.int64) - R_REF_MM) / 1000.0

def lon360(lon_e7):
    d = np.asarray(lon_e7, np.int64) / 1e7
    return np.where(d < 0, d + 360.0, d)

# ---- time: TT = seconds + fraction/2^32 from J2000 (2000-01-01T12:00:00 TT) ----
LEAP = [  # (UTC date from which TAI-UTC applies, TAI-UTC s). Recheck IERS Bulletin C before step 2.
 ("2009-01-01",34),("2012-07-01",35),("2015-07-01",36),("2017-01-01",37)]
def tt_seconds(sec, frac):
    return np.asarray(sec, np.float64) + np.asarray(frac, np.float64) / 4294967296.0

def tt_to_utc_iso(tt):
    from datetime import datetime, timedelta, timezone
    j2000_tt = datetime(2000,1,1,12,0,0,tzinfo=timezone.utc)
    approx = j2000_tt + timedelta(seconds=float(tt) - 32.184 - 37)
    dtai = [v for d,v in LEAP if approx.strftime("%Y-%m-%d") >= d][-1]
    return (j2000_tt + timedelta(seconds=float(tt) - 32.184 - dtai)).isoformat().replace("+00:00","Z")

# ---- spacing within continuous segments (separate per detector) ----
def spacing_m(frame_idx, lat_e7, lon_e7, usable):
    """Great-circle distance on the reference sphere between consecutive usable points of ONE
    detector, only where the frames are consecutive (a gap breaks the segment)."""
    i = np.asarray(frame_idx)[usable]
    la = np.radians(np.asarray(lat_e7)[usable] / 1e7); lo = np.radians(np.asarray(lon_e7)[usable] / 1e7)
    if len(i) < 2: return np.array([])
    cont = np.diff(i) == 1
    a = np.sin(np.diff(la)/2)**2 + np.cos(la[:-1])*np.cos(la[1:])*np.sin(np.diff(lo)/2)**2
    d = 2 * (R_REF_MM/1000.0) * np.arcsin(np.sqrt(np.clip(a,0,1)))
    return d[cont]

# ---- the served 0.125 deg grid (assets/moon/lola/ldem8-v31-m-R1.i16.gz) ----
def grid_lookup(grid, lat_deg, lon360_deg):
    row = np.floor((90.0 - lat_deg) / 0.125).astype(int).clip(0, 1439)
    col = np.floor(lon360_deg / 0.125).astype(int) % 2880
    v = grid[row, col].astype(np.int64)
    return np.where(v == -32768, np.iinfo(np.int64).min, v)   # withheld cap (north of 89.5N) stays out

# ---- report for one file (step 2 only) ----
def report(recs, grid=None):
    out = {"records": int(len(recs))}
    out["laser_energy"] = _dist(recs["LASER_ENERGY"], -1)
    out["transmit_width"] = _dist(recs["TRANSMIT_WIDTH"], -1)
    tt = tt_seconds(recs["TT_SEC"], recs["TT_FRAC"])
    out["tt_first_utc"] = tt_to_utc_iso(tt[0]); out["tt_last_utc"] = tt_to_utc_iso(tt[-1])
    fi = np.arange(len(recs)); det = {}
    for n in range(1,6):
        f = recs[f"SHOT_FLAG_{n}"]; p = flag_parts(f)
        pol = policy_usable(f)
        geo = geometry_valid(recs[f"LONGITUDE_{n}"], recs[f"LATITUDE_{n}"], recs[f"RADIUS_{n}"])
        rng = range_valid(recs[f"RANGE_{n}"], n)
        use = pol & geo
        d = {"whole_word_zero_strict_subset": int(whole_word_zero(f).sum()),
             "low_byte_zero": int((p["low"]==0).sum()),
             "bit_counts": {str(b): int(((np.asarray(f,np.uint64)>>b)&1).sum()) for b in range(16)},
             "state_bits_set": int((p["state"]!=0).sum()), "invalid_status_set": int((p["invalid_status"]!=0).sum()),
             "edit_set": int((p["edit"]!=0).sum()),
             "uncert_upper16": _dist(p["uncert"]), "policy_pass": int(pol.sum()),
             "geometry_valid": int(geo.sum()), "range_valid": int(rng.sum()),
             "usable_mapped (policy AND geometry)": int(use.sum())}
        if use.any():
            h = height_m(recs[f"RADIUS_{n}"][use]); d["height_m"] = _dist(h)
            s = spacing_m(fi, recs[f"LATITUDE_{n}"], recs[f"LONGITUDE_{n}"], use); d["spacing_m"] = _dist(s)
            if grid is not None:
                g = grid_lookup(grid, recs[f"LATITUDE_{n}"][use]/1e7, lon360(recs[f"LONGITUDE_{n}"][use]))
                keep = g != np.iinfo(np.int64).min
                d["point_minus_cell_m (consistency, not accuracy)"] = _dist(h[keep] - g[keep])
                d["withheld_cap_skipped"] = int((~keep).sum())
        det[str(n)] = d
    out["detectors"] = det
    return out

def _dist(x, missing=None):
    x = np.asarray(x)
    if missing is not None:
        m = x == missing; x = x[~m]; base = {"missing": int(m.sum())}
    else: base = {}
    if x.size == 0: return {**base, "n": 0}
    q = np.percentile(x.astype(np.float64), [0,1,50,99,100])
    return {**base, "n": int(x.size), "min": q[0], "p1": q[1], "median": q[2], "p99": q[3], "max": q[4]}

# ---- synthetic checks ----
def _rec(**kw):
    r = np.zeros(1, dtype=DTYPE)
    for n in range(1,6):   # a good default spot: on the reference sphere at 10N 20E, range 50 km
        r[f"LONGITUDE_{n}"] = 200_000_000; r[f"LATITUDE_{n}"] = 100_000_000
        r[f"RADIUS_{n}"] = R_REF_MM + 1000; r[f"RANGE_{n}"] = 50_000_000
    for k,v in kw.items(): r[k] = v
    return r

def selftest(broken=None):
    usable = policy_usable
    if broken == "whole-word": usable = whole_word_zero                        # rev 1's rule
    if broken == "low-byte-only": usable = lambda f: flag_parts(f)["low"] == 0
    geo = geometry_valid
    if broken == "range-or-radius":
        geo = lambda lo,la,ra: (np.asarray(ra,np.int64) != -1) | True             # rev 1's "range or radius"
    checks = []
    def ck(name, cond): checks.append((name, bool(cond)))
    U = lambda r,n=1: bool((usable(r[f"SHOT_FLAG_{n}"]) & geo(r[f"LONGITUDE_{n}"],r[f"LATITUDE_{n}"],r[f"RADIUS_{n}"]))[0])
    ck("01 flag 0x00010000 (upper uncertainty only) is usable", U(_rec(SHOT_FLAG_1=0x00010000)))
    ck("02 flag 0x00010000 fails whole-word zero (strict subset)", not whole_word_zero(np.uint32(0x00010000)))
    ck("03 flag 0x00000100 (phase state bit) is usable", U(_rec(SHOT_FLAG_1=0x00000100)))
    ck("04 flag 0x00000400 (TDC invalid) is not usable", not U(_rec(SHOT_FLAG_1=0x00000400)))
    ck("05 flag 0x00000800 (signal not acquired) is not usable", not U(_rec(SHOT_FLAG_1=0x00000800)))
    ck("06 flag 0x00001000 (manual n-sigma edit) is not usable", not U(_rec(SHOT_FLAG_1=0x00001000)))
    ck("07 flag 0x00000001 (low byte) is not usable", not U(_rec(SHOT_FLAG_1=0x00000001)))
    ck("08 uncertainty field is reported, never converted", int(flag_parts(np.uint32(0x002A0000))["uncert"])==42)
    ck("09 missing longitude rejects geometry", not U(_rec(LONGITUDE_1=-2147483648)))
    ck("10 missing latitude rejects geometry", not U(_rec(LATITUDE_1=-2147483648)))
    ck("11 missing radius (-1) rejects geometry", not U(_rec(RADIUS_1=-1)))
    ck("12 radius outside physical domain rejects geometry", not U(_rec(RADIUS_1=1_000_000_000)))
    r = _rec(RANGE_1=4294967295)
    ck("13 missing range: mapped point still usable", U(r))
    ck("14 missing range: range recorded invalid separately", not bool(range_valid(r["RANGE_1"],1)[0]))
    ck("15 RANGE_3 signed -1 is missing", not bool(range_valid(np.int32(-1),3)))
    ck("16 RANGE_4 unsigned 4294967295 is missing", not bool(range_valid(np.uint32(4294967295),4)))
    ck("17 a range alone cannot locate a point", not U(_rec(RADIUS_1=-1, LONGITUDE_1=-2147483648)))
    z = _rec(RADIUS_1=R_REF_MM)
    ck("18 real zero height is usable and equals 0 m", U(z) and float(height_m(z["RADIUS_1"])[0]) == 0.0)
    ck("19 longitude -10 deg normalises to 350", float(lon360(np.int64(-100_000_000))) == 350.0)
    t = _rec(TT_SEC=834_000_000, TT_FRAC=2**31)
    ck("20 TT decodes as seconds + fraction/2^32", float(tt_seconds(t["TT_SEC"],t["TT_FRAC"])[0]) == 834_000_000.5)
    ck("21 a float64 read of the same 8 bytes is not the time",
       abs(np.frombuffer(t.tobytes()[8:16], "<f8")[0] - 834_000_000.5) > 1)
    ck("22 TT->UTC uses 37 s in 2026 (J2000 + 834,000,000.5 s TT)",
       tt_to_utc_iso(834_000_000.5).startswith("2026-06-06T"))
    lat = np.array([100_000_000,100_005_000,100_010_000,100_015_000]); lon = np.full(4, 200_000_000)
    use = np.array([True,True,False,True])
    s = spacing_m(np.arange(4), lat, lon, use)
    ck("23 spacing uses consecutive valid frames only (gap breaks the segment)", len(s) == 1)
    ck("24 policy and whole-word counts differ on a mixed sample",
       int(policy_usable(np.array([0,0x10000,0x100],np.uint32)).sum()) == 3 and
       int(whole_word_zero(np.array([0,0x10000,0x100],np.uint32)).sum()) == 1)
    fails = [n for n,ok in checks if not ok]
    for n,ok in checks: print(("PASS  " if ok else "FAIL  ") + n)
    print(f"{len(checks)-len(fails)}/{len(checks)} passed" + (f" (break: {broken})" if broken else ""))
    return 0 if not fails else 1

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dat", nargs="?"); ap.add_argument("--label"); ap.add_argument("--fmt"); ap.add_argument("--grid")
    ap.add_argument("--selftest", action="store_true"); ap.add_argument("--break", dest="brk")
    a = ap.parse_args()
    if a.selftest: sys.exit(selftest(a.brk))
    if not (a.dat and a.label and a.fmt): ap.error("step 2 needs FILE.dat --label --fmt")
    if hashlib.sha256(open(a.fmt,"rb").read()).hexdigest() != FMT_SHA256: sys.exit("STOP: format file differs")
    lblb = open(a.label,"rb").read(); lbl = lblb.decode("latin-1")
    rows = int(re.search(r"FILE_RECORDS\s*=\s*(\d+)", lbl).group(1))
    assert int(re.search(r"RECORD_BYTES\s*=\s*(\d+)", lbl).group(1)) == RECORD_BYTES, "STOP: record length"
    raw = open(a.dat,"rb").read()
    if len(raw) != rows*RECORD_BYTES: sys.exit(f"STOP: size {len(raw)} != {rows}*{RECORD_BYTES}")
    recs = np.frombuffer(raw, dtype=DTYPE)
    grid = None
    if a.grid: grid = np.frombuffer(gzip.open(a.grid).read(), "<i2").reshape(1440, 2880)
    out = report(recs, grid)
    out["identity"] = {"dat_sha256": hashlib.sha256(raw).hexdigest(), "label_sha256": hashlib.sha256(lblb).hexdigest(),
                       "fmt_sha256": FMT_SHA256, "label_start": re.search(r"START_TIME\s*=\s*(\S+)", lbl).group(1),
                       "label_stop": re.search(r"STOP_TIME\s*=\s*(\S+)", lbl).group(1)}
    print(json.dumps(out, indent=1, default=float))

if __name__ == "__main__":
    main()
