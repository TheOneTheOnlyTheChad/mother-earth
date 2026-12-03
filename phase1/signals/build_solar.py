#!/usr/bin/env python3
"""SIGNALS section 10 (Solar frequencies, GOES X-rays) builder: assets for signals-solar.js from the retained NOAA NCEI sample.

Usage:
  SIGNALS_SOLAR_SRC=<retained _source-data/signals-goes/> python phase1/signals/build_solar.py <out_dir> [--stamp-module signals-solar.js]
  SIGNALS_SOLAR_SRC=... python phase1/signals/build_solar.py assets/signals/solar --check [--module signals-solar.js]

Contract: docs/concepts/SIGNALS-SECTION10-ASSESSMENT-AND-PROPOSAL.md rev 2 (GPT PASS, R1-R2 closed) and Chad's build go (3 Dec 2026):
GOES-18 science-quality XRS 1-minute v2-2-2; 11 Nov 2025 08:00 <= t < 12:00 UTC; both bands; five flare markers; GOES-19 in Sources only.
- Inputs pinned by sha256 and size first; strict checks (time epoch and units, 1,440 one-minute records, 240 in the window, variable
  dtypes and flag attributes as reviewed).
- Encoding (R1): each flux is the shortest decimal that rounds back to the file's float32 (up to 9 significant figures); the
  builder asserts the round trip for every value. The B-band class-equivalent level of each minute ("b_level") is computed here
  from the native float32 with exact decimal arithmetic, truncated, and stored; the page never recomputes a class. NOAA's event
  classes are copied verbatim from the flare summary. Negative controls: 08:18 (C3.5; 4 figures would give C3.6) and 10:14 (X2.9).
- Quality (R2): per channel flag, num and excluded mask; per minute electron_correction_flag and xrs_primary_chan; all ten
  flare-summary rows in the window (fill -9999 kept as null). No 1-AU normalisation (au_factor recorded in SOURCE only).
- GOES-19 is read for the Sources cross-check (ratios, peaks, exclusions) and recorded in SOURCE.json; it is not shipped to the page.
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
BREAK=sig4 (encode with 4 significant figures) or BREAK=class-from-rounded (b_level from 4-figure values) must make the build fail.
"""
import hashlib, json, os, shutil, sys, tempfile, datetime as dt
from decimal import Decimal
import numpy as np
import netCDF4

BREAK = os.environ.get("BREAK", "")
SRC = os.environ["SIGNALS_SOLAR_SRC"]
PIN = {
    "g18": ("sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc", 300960, "81394ea3cb5c88ab79408c4517e626ab33a6a885ab9cac660418e16d8f87050a"),
    "g19": ("sci_xrsf-l2-avg1m_g19_d20251111_v2-2-2.nc", 301307, "010ac577e4770f37b4069c8fd12561c239f9455a664a939a8aa189bd4017ac7b"),
    "fls": ("sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc", 45953, "cc36df6bb93f85f30cd31f94df111b630dc3ea0d11a1cb75d64800202411d47f"),
}
EPOCH = dt.datetime(2000, 1, 1, 12, 0, 0, tzinfo=dt.timezone.utc)
EPOCH_UNITS = "seconds since 2000-01-01 12:00:00 UTC"
W0 = dt.datetime(2025, 11, 11, 8, 0, tzinfo=dt.timezone.utc)
W1 = dt.datetime(2025, 11, 11, 12, 0, tzinfo=dt.timezone.utc)
N = 240
DATA = "goes18-xrs-20251111T0800-240m-R1.json"
LADDER = [("X", Decimal("1e-4")), ("M", Decimal("1e-5")), ("C", Decimal("1e-6")), ("B", Decimal("1e-7")), ("A", Decimal("1e-8"))]
EXCL = "eclipse particle_spike calibration off_point temperature_error data_quality_error pointing_error invalid_mode missing_data L0_error".split()
LAST_CHECKED = "2026-12-03"

def sha(b): return hashlib.sha256(b).hexdigest()
def fail(msg): sys.exit("build_solar: " + msg)
def need(cond, msg):
    if not cond: fail(msg)

def level_of_decimal(v):
    for L, base in LADDER:
        if v >= base:
            return f"{L}{(v / base * 10).to_integral_value(rounding='ROUND_FLOOR') / 10:.1f}"
    return "below A1.0"

def b_level(x):
    """B-band class-equivalent level from the exact value of a float32 (truncated, not rounded)."""
    return level_of_decimal(Decimal(float(np.float32(x))))

def f32_text(x):
    if BREAK == "sig4": return f"{float(x):.3e}"
    return np.format_float_scientific(np.float32(x), unique=True, trim="-")

class Raw(float):
    """A float written to JSON exactly as the given text."""
    def __new__(cls, s): o = float.__new__(cls, float(s)); o.s = s; return o

def dumps(o):
    if isinstance(o, Raw): return o.s
    if isinstance(o, dict): return "{" + ",".join(json.dumps(k) + ":" + dumps(v) for k, v in o.items()) + "}"
    if isinstance(o, (list, tuple)): return "[" + ",".join(dumps(v) for v in o) + "]"
    return json.dumps(o, ensure_ascii=False, separators=(",", ":"))

def load():
    out = {}
    for k, (name, size, h) in PIN.items():
        b = open(os.path.join(SRC, name), "rb").read()
        need(len(b) == size and sha(b) == h, f"{name}: bytes/sha256 differ from the pinned input")
        out[k] = os.path.join(SRC, name)
    return out

def times(ds):
    t = ds["time"]
    need(t.units == EPOCH_UNITS, f"time units {t.units!r}")
    return [EPOCH + dt.timedelta(seconds=float(s)) for s in np.asarray(t[:])]

def read_avg(path):
    ds = netCDF4.Dataset(path); ds.set_auto_mask(False)
    tt = times(ds)
    need(len(tt) == 1440 and all((b - a).total_seconds() == 60 for a, b in zip(tt, tt[1:])), "expected 1,440 one-minute records")
    need(tt[0] == dt.datetime(2025, 11, 11, tzinfo=dt.timezone.utc), "first record is not 2025-11-11 00:00 UTC")
    idx = [i for i, t in enumerate(tt) if W0 <= t < W1]
    need(len(idx) == N and idx == list(range(idx[0], idx[0] + N)), "window is not 240 consecutive records")
    for v, dtp in (("xrsa_flux", "float32"), ("xrsb_flux", "float32"), ("xrsa_flag", "uint8"), ("xrsb_flag", "uint8"), ("xrsa_num", "uint8"),
                   ("xrsb_num", "uint8"), ("xrsa_flag_excluded", "uint16"), ("xrsb_flag_excluded", "uint16"),
                   ("electron_correction_flag", "uint16"), ("xrs_primary_chan", "uint8"), ("au_factor", "float32")):
        need(str(ds[v].dtype) == dtp, f"{v} dtype {ds[v].dtype}")
    for ch in "ab":
        need(ds[f"xrs{ch}_flux"].units == "W/m2", "flux units")
        need(ds[f"xrs{ch}_flag"].flag_meanings == "good_data eclipse bad_data interpolated", "flag meanings")
        need(ds[f"xrs{ch}_flag_excluded"].flag_meanings.split() == EXCL, "excluded-flag meanings")
    need(ds["au_factor"].comments.startswith("Multiplicative factor to convert fluxes to values at 1 AU"), "au_factor meaning")
    w = {"t": [tt[i] for i in idx], "attrs": {k: str(getattr(ds, k)) for k in ("date_created", "algorithm_date", "license") if hasattr(ds, k)}}
    for v in ("xrsa_flux", "xrsb_flux", "xrsa_flag", "xrsb_flag", "xrsa_num", "xrsb_num", "xrsa_flag_excluded", "xrsb_flag_excluded",
              "electron_correction_flag", "xrs_primary_chan", "au_factor"):
        w[v] = np.asarray(ds[v][:])[idx[0]:idx[0] + N]
    return w

def read_flsum(path, g18):
    fs = netCDF4.Dataset(path); fs.set_auto_mask(False)
    tt = times(fs); rows = []
    hm = [t.strftime("%H:%M") for t in g18["t"]]
    for i, t in enumerate(tt):
        if not (W0 <= t < W1): continue
        need(t.second == 0, "flare-summary time not on a minute")
        r = {"t": t.strftime("%H:%M"), "status": str(fs["status"][i]), "flare_id": int(fs["flare_id"][i]),
             "sequential_flare_num": int(fs["sequential_flare_num"][i]), "class": str(fs["flare_class"][i]) or None, "spacecraft": "GOES-18"}
        for v, k in (("xrsb_flux", "xrsb_flux"), ("background_flux", "background_flux"), ("integrated_flux", "integrated_flux_j_m2")):
            x = fs[v][i]; r[k] = None if float(x) == -9999.0 else Raw(f32_text(x))
        if r["status"] == "EVENT_PEAK":
            j = hm.index(r["t"])
            need(np.float32(fs["xrsb_flux"][i]) == g18["xrsb_flux"][j], f"flare-summary peak {r['t']} differs from the 1-minute value")
            need(b_level(fs["xrsb_flux"][i]) == r["class"], f"NOAA class {r['class']} at {r['t']} is not the truncation of its own value")
        rows.append(r)
    need([r["status"] for r in rows] == ["EVENT_START", "EVENT_PEAK", "EVENT_END"] * 2 + ["POST_EVENT"] + ["EVENT_START", "EVENT_PEAK", "EVENT_END"],
         "unexpected flare-summary rows")
    need([r["class"] for r in rows if r["status"] == "EVENT_PEAK"] == ["M1.4", "C6.8", "X5.1"], "unexpected flare classes")
    return rows

def build(out):
    P = load()
    g18, g19 = read_avg(P["g18"]), read_avg(P["g19"])
    need(g18["t"] == g19["t"], "GOES-18/19 times differ")
    ev = read_flsum(P["fls"], g18)
    for ch in "ab":
        f = g18[f"xrs{ch}_flux"]
        need(np.all(f != -9999.0) and np.all(np.isfinite(f)), "fill or non-finite flux in the window")
    # encoding with round-trip assertion (R1)
    chans = {}
    for ch, band in (("a", "0.05-0.4 nm"), ("b", "0.1-0.8 nm")):
        f = g18[f"xrs{ch}_flux"]; txt = [f32_text(x) for x in f]
        need(all(np.float32(float(s)) == x for s, x in zip(txt, f)), f"XRS-{ch.upper()} encoding does not round-trip to the file's float32")
        need(max(len(s.split("e")[0].replace(".", "").replace("-", "")) for s in txt) <= 9, "more than 9 significant figures")
        chans[ch] = {"band_nm": band, "flux": [Raw(s) for s in txt], "flag": g18[f"xrs{ch}_flag"].astype(int).tolist(),
                     "num": g18[f"xrs{ch}_num"].astype(int).tolist(), "excluded_mask": g18[f"xrs{ch}_flag_excluded"].astype(int).tolist()}
    chans["b"]["b_level"] = ([level_of_decimal(Decimal(f"{float(x):.3e}")) for x in g18["xrsb_flux"]] if BREAK == "class-from-rounded"
                             else [b_level(x) for x in g18["xrsb_flux"]])
    i0818, i1014 = 18, 134
    need(g18["t"][i0818].strftime("%H:%M") == "08:18" and g18["t"][i1014].strftime("%H:%M") == "10:14", "control indices")
    need(chans["b"]["b_level"][i0818] == "C3.5" and level_of_decimal(Decimal(f"{float(g18['xrsb_flux'][i0818]):.3e}")) == "C3.6", "negative control 08:18")
    need(chans["b"]["b_level"][i1014] == "X2.9", "negative control 10:14")
    need(chans["b"]["b_level"][124] == "X5.1" and g18["t"][124].strftime("%H:%M") == "10:04", "peak minute level")
    data = {
        "schema": "me-signals-solar-xrs-1",
        "source": {"file": PIN["g18"][0], "sha256": PIN["g18"][2], "spacecraft": "GOES-18", "data_version": "2-2-2",
                   "product": "NOAA NCEI GOES-R XRS L2 1-minute averages (science quality)", "flare_summary": PIN["fls"][0]},
        "time": {"t0": "2025-11-11T08:00:00Z", "step_s": 60, "n": N, "stamp": "record start, UTC, no leap seconds"},
        "units": "W m-2", "quantity": "corrected irradiance received at GOES-18, integrated over each band; not normalised to 1 AU",
        "encoding": "float32 shortest round-trip decimals; b_level computed from native float32 by the builder (truncated)",
        "flag_meanings": {"flag_bits": {"1": "eclipse", "2": "bad_data", "4": "interpolated"}, "excluded_bits": {str(1 << i): n for i, n in enumerate(EXCL)},
                          "electron_correction": {"0": "valid", "1": "invalid", "2": "interp", "4": "decay", "8": "xrsa_significant", "16": "xrsb_significant",
                                                  "32": "xrsa1_significant", "64": "xrsa2_significant", "128": "xrsb1_significant", "256": "xrsb2_significant"},
                          "primary_chan": {"1": "A1", "2": "A2", "3": "A1+A2", "4": "B1", "8": "B2", "12": "B1+B2"}},
        "channels": chans,
        "shared": {"electron_correction_flag": g18["electron_correction_flag"].astype(int).tolist(), "xrs_primary_chan": g18["xrs_primary_chan"].astype(int).tolist()},
        "events": ev,
    }
    dbytes = dumps(data).encode("utf-8")
    back = json.loads(dbytes)
    for ch in "ab": need(all(np.float32(v) == x for v, x in zip(back["channels"][ch]["flux"], g18[f"xrs{ch}_flux"])), "re-read round trip")
    # GOES-19 cross-check (Sources only)
    def ratio(ch):
        r = g18[f"xrs{ch}_flux"].astype(np.float64) / g19[f"xrs{ch}_flux"].astype(np.float64)
        return {"median": round(float(np.median(r)), 6), "p05": round(float(np.percentile(r, 5)), 6), "p95": round(float(np.percentile(r, 95)), 6),
                "min": round(float(r.min()), 6), "max": round(float(r.max()), 6)}
    def excl(w, ch):
        return [{"t": w["t"][i].strftime("%H:%M"), "mask": int(m), "flags": [n for j, n in enumerate(EXCL) if m & (1 << j)], "num": int(w[f"xrs{ch}_num"][i])}
                for i, m in enumerate(w[f"xrs{ch}_flag_excluded"]) if m]
    xc = {"spacecraft": "GOES-19", "file": PIN["g19"][0], "sha256": PIN["g19"][2], "shown_on_page": False,
          "ratio_goes18_over_goes19": {"xrsb": ratio("b"), "xrsa": ratio("a"), "percentile_method": "numpy linear"},
          "peak_b": {"t": g19["t"][int(np.argmax(g19["xrsb_flux"]))].strftime("%H:%M"), "value": f32_text(g19["xrsb_flux"].max()), "level": b_level(g19["xrsb_flux"].max())},
          "peak_a": {"t": g19["t"][int(np.argmax(g19["xrsa_flux"]))].strftime("%H:%M"), "value": f32_text(g19["xrsa_flux"].max())},
          "flags_good_all": bool(np.all(g19["xrsa_flag"] == 0) and np.all(g19["xrsb_flag"] == 0)),
          "minutes_with_exclusions": {"xrsa": len(excl(g19, "a")), "xrsb": len(excl(g19, "b"))},
          "mask_137_minutes": [e for e in excl(g19, "b") if e["mask"] == 137],
          "note": "Mask 137 = flags on the excluded one-second points (eclipse, off_point, invalid_mode); NOAA's minute flag stays good_data. Not a statement that the spacecraft was in eclipse."}
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, DATA), "wb").write(dbytes)
    source = {
        "schema": "me-signals-solar-source-1",
        "built_by": "phase1/signals/build_solar.py",
        "environment": {"python": sys.version.split()[0], "numpy": np.__version__, "netCDF4": netCDF4.__version__},
        "inputs": {k: {"file": n, "bytes": b, "sha256": h} for k, (n, b, h) in PIN.items()},
        "acquisition": {"host": "https://data.ngdc.noaa.gov/platforms/solar-space-observing-satellites/goes/goes{18,19}/l2/data/",
                        "retrieved": "2026-12-03 08:16-08:18 UTC, anonymous HTTPS, saved through Chad's Chrome",
                        "server_last_modified": {"g18": "16 Nov 2026 07:51:01 GMT", "g19": "16 Nov 2026 08:35:43 GMT", "fls": "16 Nov 2026 07:54:20 GMT"},
                        "last_checked": LAST_CHECKED,
                        "version_note": "NCEI ReadMe (dated 16 Nov 2026) Table 4: v2-2-2 initial release 6 Oct 2026, re-release 18 Dec 2026. Recheck the server's bytes and version before a release freeze; the retained bytes are kept."},
        "file_attributes": {"g18": g18["attrs"], "g19": g19["attrs"]},
        "window": {"start": "2025-11-11T08:00:00Z", "end_exclusive": "2025-11-11T12:00:00Z", "records": N,
                   "time_epoch": EPOCH_UNITS + " (noon), leap seconds not counted; stamps are record starts"},
        "quantity": {"units": "W m-2", "what": "corrected 1-minute irradiance (observed minus electron estimate), received at GOES-18, integrated over each band",
                     "au_factor_window": [f32_text(g18["au_factor"].min()), f32_text(g18["au_factor"].max())], "au_normalised": False,
                     "bands": {"xrsa": "0.05-0.4 nm (6.00e18-7.50e17 Hz; 24.8-3.10 keV)", "xrsb": "0.1-0.8 nm (3.00e18-3.75e17 Hz; 12.4-1.55 keV)"}},
        "encoding": {"flux": "shortest decimal that rounds back to the file's float32 (up to 9 significant figures)", "round_trip_exact": True,
                     "b_level": "B-band class-equivalent level, truncated, from the native float32 by exact decimal arithmetic; stored, never recomputed by the page",
                     "event_classes": "NOAA flare_class strings, verbatim",
                     "negative_controls": {"08:18": {"native": repr(float(g18["xrsb_flux"][i0818])), "level": "C3.5", "four_significant_figures_would_give": "C3.6"},
                                           "10:14": {"native": repr(float(g18["xrsb_flux"][i1014])), "level": "X2.9"}}},
        "quality_window_goes18": {
            "flags_good": {"xrsa": int((g18["xrsa_flag"] == 0).sum()), "xrsb": int((g18["xrsb_flag"] == 0).sum())},
            "minutes_with_exclusions": {"xrsa": excl(g18, "a"), "xrsb": excl(g18, "b")},
            "electron_correction_flag_counts": {str(int(u)): int((g18["electron_correction_flag"] == u).sum()) for u in np.unique(g18["electron_correction_flag"])},
            "xrs_primary_chan_counts": {str(int(u)): int((g18["xrs_primary_chan"] == u).sum()) for u in np.unique(g18["xrs_primary_chan"])},
            "fill": 0, "at_or_below_floor": int((g18["xrsa_flux"] <= np.float32(1e-9)).sum() + (g18["xrsb_flux"] <= np.float32(1e-9)).sum())},
        "markers": {"drawn": ["X5.1 start 09:49", "X5.1 peak 10:04", "X5.1 end 10:17", "M1.4 peak 08:09", "C6.8 peak 08:38"],
                    "table_only": ["M1.4 start/end", "C6.8 start/end", "POST_EVENT 09:25"],
                    "event_end": "NOAA's end threshold (XRS-B halfway back to the pre-flare background), not the end of all emission"},
        "cross_check": xc,
        "rights": "Each NetCDF file's global attribute: license = 'These data may be redistributed and used without restriction.' Creator NOAA NCEI STP Solar Irradiance Team; publisher NOAA NCEI.",
        "references": ["Woods et al. (2024) doi:10.1029/2024JA032925", "Machol et al. (2026) doi:10.1029/2026JA035181"],
        "caveats": ["A good flag is NOAA's processing status, not proof of perfect accuracy.",
                    "Electron contamination is estimated and removed; no dark-radiation correction for solar energetic particle events (ReadMe caveats 3-4).",
                    "GOES-R XRS-A is not comparable to pre-2017 GOES values without adjustment (ReadMe caveat 1).",
                    "Science-quality data differ from SWPC's operational real-time values (ReadMe caveat 9)."],
        "assets": {"data": {"file": DATA, "bytes": len(dbytes), "sha256": sha(dbytes), "loaded": "on Open"}},
    }
    sbuf = (json.dumps(source, indent=1, ensure_ascii=False) + "\n").encode("utf-8")
    open(os.path.join(out, "SOURCE.json"), "wb").write(sbuf)
    block = {"data": [DATA, len(dbytes), sha(dbytes)]}
    return block, data, source

def module_block(block):
    return "/* BEGIN BUILDER DATA */\nconst PINS = " + json.dumps(block, separators=(",", ":")) + ";\n/* END BUILDER DATA */"

def main():
    args = sys.argv[1:]
    if not args: fail(__doc__)
    out = args[0]
    if "--check" in args:
        tmp = tempfile.mkdtemp()
        try:
            block, _, _ = build(tmp)
            names = sorted(os.listdir(tmp)); have = sorted(os.listdir(out))
            need(names == have, f"asset list differs: built {names} vs {have}")
            for n in names: need(open(os.path.join(tmp, n), "rb").read() == open(os.path.join(out, n), "rb").read(), f"{n} differs from the committed asset")
            if "--module" in args:
                js = open(args[args.index("--module") + 1], encoding="utf-8").read()
                need(module_block(block) in js, "module builder block differs")
            print("build_solar --check: OK", len(names), "files byte-identical")
        finally:
            shutil.rmtree(tmp)
        return
    block, data, source = build(out)
    if "--stamp-module" in args:
        p = args[args.index("--stamp-module") + 1]; js = open(p, encoding="utf-8").read()
        a, b = js.index("/* BEGIN BUILDER DATA */"), js.index("/* END BUILDER DATA */") + len("/* END BUILDER DATA */")
        open(p, "w", encoding="utf-8").write(js[:a] + module_block(block) + js[b:])
    print(json.dumps({"assets": source["assets"], "cross_check_b": source["cross_check"]["ratio_goes18_over_goes19"]["xrsb"]}, indent=1))

if __name__ == "__main__":
    main()
