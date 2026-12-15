#!/usr/bin/env python3
"""Build the pinned SIGNALS C7 radar acquisition list from the retained, reviewed metadata bodies.

Inputs (retained in Git, reviewed by GPT): the two S3 listings and the six metadata bodies under
reviews/evidence/2026-12-15-signals-c7radar-assessment/bodies/. Output: phase1/signals/c7r-acquisition-list.json.
Deterministic; no network. Every size, ETag and LastModified comes from the listings, every metadata sha256 from
the retained bodies, so nothing is typed by hand.
"""
import hashlib, json, os, xml.etree.ElementTree as ET

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
BODIES = os.path.join(ROOT, "reviews/evidence/2026-12-15-signals-c7radar-assessment/bodies")
OUT = os.path.join(HERE, "c7r-acquisition-list.json")
HOST = "deafrica-sentinel-1.s3.af-south-1.amazonaws.com"
PREFIX = "s1_rtc/{tile}/2025/11/26/07C36A/"
NS = {"s3": "http://s3.amazonaws.com/doc/2006-03-01/"}
# order: small metadata first (a changed product is caught before any large transfer), then MASK, ANGLE, VV, VH
KINDS = [("metadata.json", "json"), ("metadata.xml", "xml"), ("userdata.json", "json"),
         ("MASK.tif", "tiff"), ("ANGLE.tif", "tiff"), ("VV.tif", "tiff"), ("VH.tif", "tiff")]
TILES = ["S34E018", "S35E018"]
# per-request time allowance: fixed part + bytes at an assumed floor throughput (stated in the run instructions)
FIXED_S, FLOOR_BPS = 120, 250_000


def sha(p):
    return hashlib.sha256(open(p, "rb").read()).hexdigest()


def main():
    listing = {}
    for t in TILES:
        root = ET.parse(os.path.join(BODIES, f"gpt-{t}-listing.xml")).getroot()
        for c in root.findall("s3:Contents", NS):
            key = c.find("s3:Key", NS).text
            listing[key] = {"size": int(c.find("s3:Size", NS).text),
                            "etag": c.find("s3:ETag", NS).text.strip('"'),
                            "last_modified": c.find("s3:LastModified", NS).text}
    rows, order = [], 0
    for suffix, kind in KINDS:
        for t in TILES:
            order += 1
            name = f"s1_rtc_07C36A_{t}_2025_11_26_{suffix}"
            key = PREFIX.format(tile=t) + name
            L = listing[key]
            assert len(L["etag"]) == 32 and all(ch in "0123456789abcdef" for ch in L["etag"]), key
            row = {"order": order, "tile": t, "kind": kind, "file": name, "key": key,
                   "url": f"https://{HOST}/{key}", "bytes": L["size"], "etag_md5": L["etag"],
                   "last_modified": L["last_modified"],
                   "deadline_s": FIXED_S + -(-L["size"] // FLOOR_BPS)}
            if suffix.startswith(("metadata", "userdata")):
                body = os.path.join(BODIES, f"gpt-{t}-{suffix}")
                assert os.path.getsize(body) == L["size"], key
                assert hashlib.md5(open(body, "rb").read()).hexdigest() == L["etag"], key
                row["sha256"] = sha(body)
                row["retained_body"] = os.path.relpath(body, ROOT)
            rows.append(row)
    plan = sum(r["bytes"] for r in rows)
    largest = max(r["bytes"] for r in rows)
    # rev 2 (GPT R2): each attempt reserves bytes + 1 (the one permitted oversize-probe byte); the ceiling is every
    # file's reservation once plus one complete repeat reservation of the largest file
    ceiling = sum(r["bytes"] + 1 for r in rows) + largest + 1
    doc = {
        "title": "SIGNALS C7 radar acquisition list (Digital Earth Africa s1_rtc, anonymous HTTPS, sequential)",
        "rev": 2, "date": "2026-12-15",
        "governing": ["docs/concepts/SIGNALS-C7-RADAR-ASSESSMENT.md rev 2.2 (D0-D12 accepted by Chad, 15 Dec 2026)",
                      "reviews/2026-12-15-signals-c7radar-assessment-r21-recheck-gpt.md (PASS)"],
        "observation": "Sentinel-1A IW, relative orbit 29, datatake 07C36A, 2025-11-26 17:33:58.283137-17:34:52.318032 UTC",
        "host": HOST,
        "destination": "~/Documents/Mother Earth/_source-data/signals-sentinel1-c7r/ (private, never in Git)",
        "plan_bytes": plan,
        "plan_files": len(rows),
        "reservation_rule": "each attempt reserves its object size + 1 B (the one permitted oversize-probe byte)",
        "transfer_ceiling_bytes": ceiling,
        "transfer_ceiling_rule": "every file's reservation once, plus one complete repeat reservation of the largest file; charged in the journal: a verified attempt is charged its exact received bytes, any other attempt whose request was sent (and any uncertain attempt) is charged its full reservation, and charges are never released",
        "run_deadline_s": 3600,
        "per_request_deadline_rule": f"{FIXED_S} s + bytes / {FLOOR_BPS:,} B/s (rounded up)",
        "rows": rows,
    }
    assert plan == 414_752_512 and len(rows) == 14
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(doc, f, indent=1, ensure_ascii=False); f.write("\n")
    print(f"wrote {OUT}: {len(rows)} rows, plan {plan:,} B, transfer ceiling {ceiling:,} B, "
          f"sum of per-request deadlines {sum(r['deadline_s'] for r in rows):,} s; sha256 {sha(OUT)}")


if __name__ == "__main__":
    main()
