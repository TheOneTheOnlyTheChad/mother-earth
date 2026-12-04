#!/usr/bin/env python3
"""SIGNALS section 8 assessment: reproducible checks of the retained Nagycenk (NCK)
Schumann-resonance sample from Zenodo record 13220677 (version 2.0, CC BY 4.0).

Rev 2 (answers GPT's review of rev 1): MD5s are now computed from the data bytes
and compared with the Zenodo export (rev 1 compared the MD5SUMS text); the
candidate derivative carries `time_label_basis` and the valid-run structure.
Rev 1's output `schumann-assessment-results.json` is kept unchanged.

Standard library only. Usage:
    python3 analyse_schumann.py <dir with retained files> <output json>

The retained directory is Mac `_source-data/signals-schumann/` (read-only).
Nothing is downloaded. Prints a summary and writes every number to the JSON.
"""
import gzip, hashlib, json, math, os, re, statistics, sys

NUM = re.compile(r"-?\d\.\d{3}e[+-]\d\d")
FEB = ["f1", "f2", "f3", "a1", "a2", "a3"]
BANDS = {"f1": (7, 9), "f2": (13, 15), "f3": (19, 21)}  # NCK complex-demodulation ranges (record text)


def cells(line):
    return line.rstrip("\n").split("\t")


def parse_tok(tok):
    if NUM.fullmatch(tok):
        return float(tok)
    if tok == "nan":
        return None
    raise ValueError("unexpected token %r" % tok)


def read_feb(d, k):
    lines = [l for l in open(os.path.join(d, "NCK_%s_2023_02_10-20.txt" % k)).read().split("\n") if l.strip()]
    hdr = cells(lines[0])
    assert hdr[0] == "Time [UT]" and hdr[-1] == ""
    days = hdr[1:-1]
    rows = [cells(l) for l in lines[1:]]
    assert all(r[-1] == "" and len(r) == len(hdr) for r in rows)
    times = [float(r[0]) for r in rows]
    grid = [[parse_tok(r[1 + j]) for j in range(len(days))] for r in rows]  # grid[time][day]
    return days, times, grid, rows


def main(d, out):
    res = {"sources": {}, "feb2023": {}, "long_term_f1": {}, "march1996_f1": {}, "derivative_candidate": {}}
    for line in open(os.path.join(d, "SHA256SUMS")):
        h, n = line.split()
        got = hashlib.sha256(open(os.path.join(d, n), "rb").read()).hexdigest()
        res["sources"][n] = {"sha256": got, "bytes": os.path.getsize(os.path.join(d, n)), "sha256_ok": got == h}
    md5_listed = dict(reversed(l.split()) for l in open(os.path.join(d, "MD5SUMS")))
    z = json.load(open(os.path.join(d, "zenodo-13220677-export.json")))
    ent = z["files"]["entries"]
    for n in md5_listed:
        h = hashlib.md5(open(os.path.join(d, n), "rb").read()).hexdigest()  # actual bytes
        res["sources"][n]["md5_of_bytes"] = h
        res["sources"][n]["md5_equals_MD5SUMS"] = h == md5_listed[n]
        res["sources"][n]["md5_equals_zenodo"] = ent[n]["checksum"] == "md5:" + h
    md = z["metadata"]
    res["record"] = {
        "id": z["id"], "doi": z["pids"]["doi"]["identifier"], "version": md["version"],
        "rights": [r["id"] for r in md["rights"]], "publication_date": md["publication_date"],
        "updated": z["updated"], "creators": [c["person_or_org"]["name"] for c in md["creators"]],
        "files": len(ent), "total_bytes": sum(e["size"] for e in ent.values()),
    }

    # --- 10-20 Feb 2023, half-hourly values per day
    f = {}
    for k in FEB:
        days, times, grid, _ = read_feb(d, k)
        flat = [v for row in grid for v in row if v is not None]
        gaps = [(times[i], days[j]) for i in range(len(times)) for j in range(len(days)) if grid[i][j] is None]
        f[k] = (days, times, grid)
        steps = sorted({round(b - a, 3) for a, b in zip(times, times[1:])})
        e = {"days": [days[0], days[-1], len(days)], "times": [times[0], times[-1], len(times)], "step_h": steps,
             "values": len(flat), "gaps": gaps, "min": min(flat), "max": max(flat),
             "mean": round(statistics.fmean(flat), 4), "distinct": len(set(flat))}
        if k in BANDS:
            lo, hi = BANDS[k]
            e["outside_band"] = sum(1 for v in flat if not lo <= v <= hi)
            mean_curve = [statistics.fmean([v for v in row if v is not None]) for row in grid]
            i0, i1 = min(range(48), key=lambda i: mean_curve[i]), max(range(48), key=lambda i: mean_curve[i])
            e["mean_diurnal"] = {"min": round(mean_curve[i0], 3), "min_ut": times[i0],
                                 "max": round(mean_curve[i1], 3), "max_ut": times[i1]}
        res["feb2023"][k] = e

    # Paper section 7 / Fig. 10e check: 15 Feb third mode, 00-09 UT, against the 10-20 Feb mean
    days, times, grid = f["f3"]
    j = days.index("2023/02/15")
    diffs = []
    for i, t in enumerate(times):
        if 0 <= t < 9:
            m = statistics.fmean([v for v in grid[i] if v is not None])
            diffs.append((t, round(grid[i][j] - m, 3)))
    res["feb2023"]["f3_15feb_minus_mean_00_09"] = {
        "max": max(diffs, key=lambda x: x[1]), "min": min(diffs, key=lambda x: x[1]),
        "mean": round(statistics.fmean(x[1] for x in diffs), 3), "note": "mean includes 15 Feb itself"}

    # Source-value spot checks (value as printed in the source file)
    checks = [("f1", 0.0, "2023/02/10"), ("f2", 12.0, "2023/02/15"), ("f3", 23.5, "2023/02/20"), ("a1", 0.0, "2023/02/20")]
    res["feb2023"]["spot_checks"] = []
    for k, t, dd in checks:
        days, times, grid, rows = read_feb(d, k)
        i, jj = times.index(t), days.index(dd)
        res["feb2023"]["spot_checks"].append({"file": k, "ut": t, "day": dd, "token": rows[i][1 + jj], "parsed": grid[i][jj]})

    # --- 1994-2014 first mode: one row per month, 24 UT hourly columns
    lines = [l for l in open(os.path.join(d, "NCK_f1_1994-2014.txt")).read().split("\n") if l.strip()]
    hdr = cells(lines[0])
    rows = [cells(l) for l in lines[1:]]
    months = [r[0] for r in rows]
    expected = ["%d/%02d" % (y, m) for y in range(1994, 2015) for m in range(1, 13)]
    vals = [[parse_tok(x) for x in r[1:-1]] for r in rows]
    flat = [v for r in vals for v in r if v is not None]
    yearly = {}
    for mth, r in zip(months, vals):
        yearly.setdefault(mth[:4], []).append(statistics.fmean([v for v in r if v is not None]))
    res["long_term_f1"] = {
        "header": [hdr[0], hdr[1], hdr[-2]], "hours": len(hdr) - 2, "months": len(months),
        "first": months[0], "last": months[-1], "missing_months": sorted(set(expected) - set(months)),
        "gaps": sum(1 for r in vals for v in r if v is None), "min": min(flat), "max": max(flat),
        "outside_band": sum(1 for v in flat if not 7 <= v <= 9),
        "yearly_mean_of_monthly_means": {y: round(statistics.fmean(v), 3) for y, v in yearly.items()},
    }

    # --- 5-10 Mar 1996 first mode: six day columns, no time column
    lines = [l for l in open(os.path.join(d, "NCK_f1_1996_03_05-10.txt")).read().split("\n") if l.strip()]
    hdr = cells(lines[0])
    rows = [[parse_tok(x) for x in cells(l)[:-1]] for l in lines[1:]]
    res["march1996_f1"] = {"header": hdr[:-1], "rows": len(rows), "gaps": sum(1 for r in rows for v in r if v is None),
                           "implied_seconds_per_row_if_24h": round(86400 / len(rows), 2), "time_column": False}

    # --- candidate display derivative: three modes, 528 half-hour slots, values exactly as printed
    modes = {}
    for k in ["f1", "f2", "f3"]:
        days, times, grid = f[k]
        modes[k] = [grid[i][jd] for jd in range(len(days)) for i in range(len(times))]
    deriv = {"schema": "signals-schumann-1",
             "source": {"doi": "10.5281/zenodo.13220677", "version": "2.0", "licence": "CC-BY-4.0",
                        "station": "NCK 47.6N 16.7E", "component": "Ez"},
             "start_utc": "2023-02-10T00:00Z",
             "time_label_basis": "nominal source UT label; averaging-interval position not documented",
             "step_min": 30, "n": 528, "units": "Hz", "modes": modes}
    b = json.dumps(deriv, separators=(",", ":")).encode()
    runs, start = [], None
    for i, v in enumerate(modes["f1"]):
        if v is not None and start is None:
            start = i
        if (v is None or i == len(modes["f1"]) - 1) and start is not None:
            end = i if v is not None else i - 1
            runs.append([start, end, end - start + 1])
            start = None
    res["derivative_candidate"] = {"bytes": len(b), "sha256": hashlib.sha256(b).hexdigest(),
                                   "gzip9_bytes": len(gzip.compress(b, 9)),
                                   "null_indices": [i for i, v in enumerate(modes["f1"]) if v is None],
                                   "valid_runs": runs,
                                   "same_nulls_all_modes": len({tuple(i for i, v in enumerate(modes[k]) if v is None) for k in modes}) == 1,
                                   "nulls": {k: sum(v is None for v in modes[k]) for k in modes},
                                   "note": "measured size of a candidate format only; not a build"}

    json.dump(res, open(out, "w"), indent=2, ensure_ascii=False)
    print(json.dumps({k: res[k] for k in ["record", "derivative_candidate"]}, indent=1))
    data = [v for v in res["sources"].values() if "md5_of_bytes" in v]
    print("all sha256 ok:", all(v["sha256_ok"] for v in res["sources"].values()),
          "| data files md5 (bytes) = zenodo:", len(data), all(v["md5_equals_zenodo"] and v["md5_equals_MD5SUMS"] for v in data))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
