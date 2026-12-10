#!/usr/bin/env python3
"""SIGNALS C3 assessment (Schumann long-term context): reproducible checks of the
retained Nagycenk (NCK) file NCK_f1_1994-2014.txt from Zenodo record 13220677
(version 2.0, CC BY 4.0). Rev 1, 10 Dec 2026, Claude.

Standard library only. Usage:
    python3 analyse_c3.py <dir with retained files> <output json>

The retained directory is a read-only staged copy of Mac
`_source-data/signals-schumann/`. Nothing is downloaded. Every number in the
assessment comes from the JSON this script writes.
"""
import gzip, hashlib, json, os, re, statistics, sys

NUM = re.compile(r"-?\d\.\d{3}e[+-]\d\d")
F = "NCK_f1_1994-2014.txt"
# MD5 listed for this file by the Zenodo versions API, read in the browser pane
# 2026-12-10 (record 13220677, version 2.0, is_last true, 2 versions in total).
MD5_API_2026_12_10 = "32a11369a58ad42a5848176b6d11211d"
BAND = (7.0, 9.0)  # NCK first-mode complex-demodulation range (record text)


def main(d, out):
    raw = open(os.path.join(d, F), "rb").read()
    res = {"file": F, "bytes": len(raw),
           "sha256": hashlib.sha256(raw).hexdigest(),
           "md5": hashlib.md5(raw).hexdigest()}
    exp = json.load(open(os.path.join(d, "zenodo-13220677-export.json")))
    md5_export = {f["key"]: f["checksum"].split(":")[1]
                  for f in exp["files"]["entries"].values()} if isinstance(exp.get("files", {}).get("entries"), dict) else {}
    res["md5_equals_export"] = md5_export.get(F) == res["md5"] if md5_export else None
    res["md5_equals_api_2026_12_10"] = res["md5"] == MD5_API_2026_12_10
    res["export_version"] = exp["metadata"].get("version")

    text = raw.decode("ascii")
    lines = [l for l in text.split("\n") if l.strip()]
    hdr = lines[0].rstrip("\n").split("\t")
    assert hdr[0] == "year/month" and hdr[-1] == "", hdr[:2]
    hours = hdr[1:-1]
    assert hours == ["%d UT" % h for h in range(24)], hours
    res["header"] = {"first": hdr[0], "hour_labels": "0 UT … 23 UT", "trailing_tab": True}

    rows, bad = [], []
    for i, l in enumerate(lines[1:], start=2):
        c = l.rstrip("\n").split("\t")
        assert c[-1] == "", (i, "no trailing tab")
        ym, toks = c[0], c[1:-1]
        assert len(toks) == 24, (i, len(toks))
        for t in toks:
            if not NUM.fullmatch(t):
                bad.append((i, t))
        y, m = (int(x) for x in ym.split("/"))
        rows.append((y, m, [float(t) for t in toks], toks))
    res["rows"] = len(rows)
    res["bad_tokens"] = bad
    res["nan_tokens"] = text.count("nan")
    exp_months = [(y, m) for y in range(1994, 2015) for m in range(1, 13)]
    got = [(y, m) for y, m, _, _ in rows]
    res["months_complete_and_ordered"] = got == exp_months
    res["first_last"] = ["%04d/%02d" % got[0], "%04d/%02d" % got[-1]]
    res["token_precision"] = "three decimals in d.ddde+00 form, i.e. 0.001 Hz as printed"

    allv = [v for _, _, vs, _ in rows for v in vs]
    res["values"] = {"n": len(allv), "min": min(allv), "max": max(allv),
                     "mean": round(statistics.fmean(allv), 4),
                     "outside_band": sum(1 for v in allv if not BAND[0] <= v <= BAND[1])}
    imin = allv.index(min(allv)); imax = allv.index(max(allv))
    res["values"]["min_at"] = "%04d/%02d %d UT" % (rows[imin // 24][0], rows[imin // 24][1], imin % 24)
    res["values"]["max_at"] = "%04d/%02d %d UT" % (rows[imax // 24][0], rows[imax // 24][1], imax % 24)

    # Computed by Mother Earth (not source values): row means, yearly means, calendar-month means, daily range.
    rowmean = [statistics.fmean(vs) for _, _, vs, _ in rows]
    yearly = {}
    for (y, m, vs, _), rm in zip(rows, rowmean):
        yearly.setdefault(y, []).append(rm)
    res["computed_yearly_mean_of_row_means"] = {y: round(statistics.fmean(v), 4) for y, v in yearly.items()}
    cal = {m: round(statistics.fmean([rm for (y, mm, _, _), rm in zip(rows, rowmean) if mm == m]), 4) for m in range(1, 13)}
    res["computed_calendar_month_mean"] = cal
    dfr = [max(vs) - min(vs) for _, _, vs, _ in rows]
    res["computed_daily_range_per_row"] = {"min": round(min(dfr), 3), "max": round(max(dfr), 3),
                                           "mean": round(statistics.fmean(dfr), 4)}
    hmin = [vs.index(min(vs)) for _, _, vs, _ in rows]
    hmax = [vs.index(max(vs)) for _, _, vs, _ in rows]
    res["computed_hour_of_row_min_counts"] = {h: hmin.count(h) for h in sorted(set(hmin))}
    res["computed_hour_of_row_max_counts"] = {h: hmax.count(h) for h in sorted(set(hmax))}

    # Signs of filling or copying (none expected; reported either way).
    toks_by_row = [tuple(t) for _, _, _, t in rows]
    res["identical_rows"] = len(toks_by_row) - len(set(toks_by_row))
    groups = {}
    for (y, m, _, t) in rows:
        groups.setdefault(tuple(t), []).append("%04d/%02d" % (y, m))
    res["identical_row_groups"] = [g for g in groups.values() if len(g) > 1]
    res["months_in_identical_groups"] = sorted(x for g in res["identical_row_groups"] for x in g)
    # Months whose 24 tokens equal an EARLIER month exactly (the later copy of each pair).
    seen, later = set(), []
    for (y, m, _, t) in rows:
        if tuple(t) in seen:
            later.append("%04d/%02d" % (y, m))
        seen.add(tuple(t))
    res["months_equal_to_an_earlier_month"] = later
    # Hour-by-hour partial matches with the previous month (3 or more of 24 equal).
    pm = []
    for i in range(1, len(rows)):
        n = sum(rows[i][3][h] == rows[i - 1][3][h] for h in range(24))
        if n >= 3:
            pm.append(["%04d/%02d" % rows[i][:2], n])
    res["months_with_3plus_hours_equal_to_previous_month"] = pm
    rep = 0
    longest = 0
    for _, _, vs, _ in rows:
        run = 1
        for a, b in zip(vs, vs[1:]):
            run = run + 1 if a == b else 1
            longest = max(longest, run)
            rep += a == b
    res["adjacent_equal_hour_pairs"] = rep
    res["longest_equal_hour_run"] = longest
    # Month-to-month identical value in the same hour column.
    same_col = sum(1 for i in range(1, len(rows)) for h in range(24) if rows[i][2][h] == rows[i - 1][2][h])
    res["same_hour_equal_to_previous_month"] = same_col

    # Candidate display derivative (draft schema, for size only; not a build).
    deriv = {"schema": "me-signals-schumann-longterm-draft-1",
             "source": "Zenodo 13220677 v2.0 NCK_f1_1994-2014.txt (CC BY 4.0)",
             "quantity": "mode-1 peak frequency, monthly mean for each UT hour, as published",
             "units": "Hz", "first": "1994-01", "months": 252, "hours_ut": 24,
             "values": [[float(t) for t in toks] for _, _, _, toks in rows]}
    b = json.dumps(deriv, separators=(",", ":"), ensure_ascii=True).encode()
    res["draft_derivative"] = {"bytes": len(b), "gzip_bytes": len(gzip.compress(b, 9, mtime=0)),
                               "sha256": hashlib.sha256(b).hexdigest(),
                               "values_equal_source_tokens": all(
                                   repr(float(t)) == repr(v) for (_, _, _, toks), row in zip(rows, deriv["values"])
                                   for t, v in zip(toks, row))}
    json.dump(res, open(out, "w"), indent=1, sort_keys=True)
    print(json.dumps({k: res[k] for k in ("rows", "months_complete_and_ordered", "values", "md5_equals_api_2026_12_10",
                                          "md5_equals_export", "identical_rows", "longest_equal_hour_run",
                                          "same_hour_equal_to_previous_month", "draft_derivative",
                                          "computed_daily_range_per_row")}, indent=1))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
