#!/usr/bin/env python3
"""R6 / C28: XRS source byte-identity gate (SIGNALS C1 assessment section 13).

Decides on the sha256 of actual file bodies only. Size and Last-Modified are
reported but never decide. Standard library only; no network; opens source
files read-only and writes only the C28 fixture and the result JSON.

usage: xrs_r6_gate.py --fresh DIR --retained DIR --fixtures DIR --out FILE
exit:  0 gate and C28 pass; 1 a fresh body differs; 2 control failure or error
"""
import argparse, datetime, hashlib, json, os, sys

AVG = "sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc"
FLS = "sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc"
PINS = {
    AVG: (300960, "81394ea3cb5c88ab79408c4517e626ab33a6a885ab9cac660418e16d8f87050a",
          "2026-11-16T07:51:01+00:00"),
    FLS: (45953, "cc36df6bb93f85f30cd31f94df111b630dc3ea0d11a1cb75d64800202411d47f",
          "2026-11-16T07:54:20+00:00"),
}
OFFSET = 150480  # byte flipped in the C28 fixture (middle of avg1m)


def body(path):
    with open(path, "rb") as f:
        return f.read()


def check(path, name):
    """The one comparison used for the gate and for both C28 controls."""
    b = body(path)
    sha = hashlib.sha256(b).hexdigest()
    return {"file": os.path.basename(path), "bytes": len(b), "sha256": sha,
            "pinned_bytes": PINS[name][0], "pinned_sha256": PINS[name][1],
            "size_equal": len(b) == PINS[name][0],
            "verdict": "identical" if sha == PINS[name][1] else "changed"}


def epoch(iso):
    return int(datetime.datetime.fromisoformat(iso).timestamp())


def main():
    p = argparse.ArgumentParser()
    for a in ("fresh", "retained", "fixtures", "out"):
        p.add_argument("--" + a, required=True)
    a = p.parse_args()
    roots = [os.path.realpath(x) for x in (a.fresh, a.retained, a.fixtures)]
    if len(set(roots)) != 3:
        sys.exit("fresh, retained and fixtures must be three different folders")

    fresh = {n: check(os.path.join(a.fresh, n), n) for n in PINS}

    kept = os.path.join(a.retained, AVG)
    before = (os.stat(kept).st_mtime_ns, hashlib.sha256(body(kept)).hexdigest())
    fx = os.path.join(a.fixtures, "c28-one-byte-" + AVG)
    b = bytearray(body(kept))
    old = b[OFFSET]
    b[OFFSET] ^= 0x01
    with open(fx, "wb") as f:
        f.write(b)
    lm = epoch(PINS[AVG][2])
    os.utime(fx, (lm, lm))
    c = check(fx, AVG)
    c.update(offset=OFFSET, byte_before=old, byte_after=b[OFFSET],
             bytes_differing=sum(x != y for x, y in zip(b, body(kept))),
             last_modified_equal=int(os.stat(fx).st_mtime) == lm, expected="changed")
    r = check(kept, AVG)
    r["expected"] = "identical"
    after = (os.stat(kept).st_mtime_ns, hashlib.sha256(body(kept)).hexdigest())

    c28 = (c["verdict"] == "changed" and c["size_equal"] and c["last_modified_equal"]
           and c["bytes_differing"] == 1 and r["verdict"] == "identical" and before == after)
    same = all(v["verdict"] == "identical" for v in fresh.values())
    res = {"gate": "R6 XRS byte identity", "basis": "sha256 of file bodies only",
           "run_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
           "script_sha256": hashlib.sha256(body(__file__)).hexdigest(),
           "python": sys.version.split()[0],
           "fresh": fresh, "fresh_total_bytes": sum(v["bytes"] for v in fresh.values()),
           "c28": {"one_byte_fixture": c, "retained_original": r,
                   "retained_unchanged_by_run": before == after, "pass": c28},
           "all_fresh_identical": same, "pass": same and c28}
    with open(a.out, "w") as f:
        json.dump(res, f, indent=1)
        f.write("\n")
    print(json.dumps(res, indent=1))
    return 2 if not c28 else (0 if same else 1)


if __name__ == "__main__":
    sys.exit(main())
