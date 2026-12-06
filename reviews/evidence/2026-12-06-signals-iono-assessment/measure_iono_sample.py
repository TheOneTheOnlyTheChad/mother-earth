#!/usr/bin/env python3
"""SIGNALS section 9 ionosphere assessment: measurements on the retained sample.

Reads the Mac sample from $SIGNALS_IONO_SRC (staged read-only; the GIRO bytes are
not in the repository). Writes iono-assessment-results.json next to this script.
Needs Pillow for the PNG/WebP re-encode sizes. Deterministic: re-running on the
same inputs with the same Pillow gives the same output.
"""
import hashlib, io, json, os, struct, sys
from collections import Counter

SRC = os.environ.get("SIGNALS_IONO_SRC")
if not SRC:
    sys.exit("set SIGNALS_IONO_SRC to the staged _source-data/signals-ionosphere folder")
from PIL import Image, __version__ as PIL_VERSION

IMAGES = ["signals-iono-GR13L_20240502_102500.png",
          "signals-iono-GR13L_20240509_100500.png",
          "signals-iono-GR13L_20240511_100500.png"]
LISTS = ["signals-iono-GR13L-ionolist-2024-05-02.json",
         "signals-iono-GR13L-ionolist-2024-05-09.json",
         "signals-iono-GR13L-ionolist-2024-05-11.json"]
KP = "signals-iono-gfz-kp-2024-05-01-to-12.json"


def sha(b):
    return hashlib.sha256(b).hexdigest()


def png_chunks(b):
    i, out = 8, []
    while i < len(b):
        n = struct.unpack(">I", b[i:i + 4])[0]
        out.append(b[i + 4:i + 8].decode("latin1"))
        i += 12 + n
    return out


res = {"pillow": PIL_VERSION, "images": {}, "lists": {}, "kp": {}}

for f in IMAGES:
    raw = open(os.path.join(SRC, f), "rb").read()
    im = Image.open(io.BytesIO(raw))
    rgb = im.convert("RGB")
    px = list(rgb.getdata())
    w = io.BytesIO(); rgb.save(w, "WEBP", lossless=True, method=6)
    back = list(Image.open(io.BytesIO(w.getvalue())).convert("RGB").getdata())
    p = io.BytesIO(); rgb.save(p, "PNG", optimize=True)
    res["images"][f] = {
        "bytes": len(raw), "sha256": sha(raw), "size": list(im.size), "mode": im.mode,
        "chunks": sorted(set(png_chunks(raw))),
        "distinct_colours": len(set(px)),
        "png_reoptimised_bytes": len(p.getvalue()),
        "webp_lossless_bytes": len(w.getvalue()),
        "webp_lossless_pixel_identical": back == px,
    }

REDACTED = "[removed by Claude before retention]"
for f in LISTS:
    raw = open(os.path.join(SRC, f), "rb").read()
    j = json.loads(raw)
    # rev 2 (GPT C1): refuse a list whose requester IP was not redacted; never copy the field out
    if "RequesterIp" in j and j["RequesterIp"] != REDACTED:
        sys.exit(f"{f}: RequesterIp is not redacted; refusing to process")
    L = j["IonogramList"]
    res["lists"][f] = {
        "bytes": len(raw), "sha256": sha(raw), "URSI_Code": j["URSI_Code"],
        "TimeFrom": j["TimeFrom"], "TimeTo": j["TimeTo"], "Scaler": j["Scaler"],
        "requester_ip_redacted": j.get("RequesterIp") == REDACTED, "entries": len(L),
        "C_counts": dict(sorted(Counter(x["C"] for x in L).items())),
        "first": L[0]["T"], "last": L[-1]["T"],
        "selected": [x for x in L if x["T"] in ("2024-05-02T10:25:00.000Z",
                                                "2024-05-09T10:05:00.000Z",
                                                "2024-05-11T10:05:00.000Z")],
        "max_gap_minutes": max(
            (int((__import__("datetime").datetime.fromisoformat(b["T"].replace("Z", "+00:00"))
                  - __import__("datetime").datetime.fromisoformat(a["T"].replace("Z", "+00:00"))).total_seconds() // 60)
             for a, b in zip(L, L[1:])), default=None),
    }

raw = open(os.path.join(SRC, KP), "rb").read()
k = json.loads(raw)
res["kp"] = {"bytes": len(raw), "sha256": sha(raw), "meta": k["meta"],
             "status": sorted(set(k["status"])), "by_day": {}}
for t, v in zip(k["datetime"], k["Kp"]):
    res["kp"]["by_day"].setdefault(t[:10], []).append(v)
res["kp"]["interval_containing"] = {
    "2024-05-02T10:25Z": k["Kp"][k["datetime"].index("2024-05-02T09:00:00Z")],
    "2024-05-09T10:05Z": k["Kp"][k["datetime"].index("2024-05-09T09:00:00Z")],
    "2024-05-11T10:05Z": k["Kp"][k["datetime"].index("2024-05-11T09:00:00Z")],
}

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "iono-assessment-results.json")
open(out, "w").write(json.dumps(res, indent=1, sort_keys=True) + "\n")
print(json.dumps({f: {k2: v[k2] for k2 in ("bytes", "distinct_colours", "png_reoptimised_bytes", "webp_lossless_bytes", "webp_lossless_pixel_identical")} for f, v in res["images"].items()}, indent=1))
print(json.dumps({f: {k2: v[k2] for k2 in ("entries", "C_counts", "max_gap_minutes", "requester_ip_redacted", "selected")} for f, v in res["lists"].items()}, indent=1))
print(res["kp"]["interval_containing"])
