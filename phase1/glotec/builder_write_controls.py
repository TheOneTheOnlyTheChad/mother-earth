#!/usr/bin/env python3
"""GloTEC preview review R2: write/rename-failure controls for the builder's paired publication (separate from the
invalid-source controls in builder_controls.py).

Usage: python3 builder_write_controls.py <GloTEC_TEC_2026_12_15.nc> <scratch_dir>
Each case runs the builder's command line in a fresh Python process (so the exit status is the real one), with a failure injected
through the module's test seams (_replace / _write) by a small wrapper. After each case the final out_dir must hold either the
complete new pair (success) or exactly the bytes it held before (failure), with no staging or backup directories left, and a
failed build must exit non-zero. Prints a JSON summary; exits 1 on any failure.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
STEM = "glotec-20261215T1205Z"
WRAP = r'''
import os, sys
sys.path.insert(0, sys.argv[1])
import build_glotec_frame as B
mode, nc, out = sys.argv[2], sys.argv[3], sys.argv[4]
real_replace, n = os.replace, {"replace": 0, "write": 0}
def bad_replace(a, b):
    n["replace"] += 1
    if mode.startswith("replace-") and n["replace"] == int(mode.split("-")[1]):
        raise OSError(28, "injected rename failure #%d" % n["replace"])
    return real_replace(a, b)
def bad_write(path, data):
    n["write"] += 1
    with open(path, "wb") as f:
        if mode.startswith("write-") and n["write"] == int(mode.split("-")[1]):
            f.write(data[: len(data) // 2])
            raise OSError(28, "injected write failure (disk full) on file #%d" % n["write"])
        f.write(data)
B._replace = bad_replace
B._write = bad_write
B.build(nc, out)
print("built")
'''


def snap(d):
    if not os.path.isdir(d):
        return {}
    return {f: hashlib.sha256(open(os.path.join(d, f), "rb").read()).hexdigest() if os.path.isfile(os.path.join(d, f)) else "DIR"
            for f in sorted(os.listdir(d))}


def run(mode, nc, out):
    r = subprocess.run([sys.executable, "-c", WRAP, HERE, mode, nc, out], capture_output=True, text=True)
    return r.returncode, (r.stderr.strip().splitlines() or [""])[-1][:200]


def main(nc, scratch):
    results, failed = [], 0
    good = os.path.join(scratch, "reference")
    shutil.rmtree(good, ignore_errors=True)
    rc, _ = run("none", nc, good)
    ref = snap(good)
    ok_ref = rc == 0 and sorted(ref) == [STEM + ".bin", STEM + ".json"]
    failed += not ok_ref
    results.append({"case": "reference build into an empty directory", "exit": rc, "final_dir": ref, "pass": ok_ref})

    def older_pair(d):
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, STEM + ".bin"), "wb").write(b"OLDER-PAYLOAD")
        open(os.path.join(d, STEM + ".json"), "wb").write(b'{"older": true}\n')

    cases = [
        # (name, mode, prepare, expected final state: "empty" | "before")
        ("empty dir; second final rename fails (the reviewed failure)", "replace-2", None, "empty"),
        ("empty dir; first final rename fails", "replace-1", None, "empty"),
        ("empty dir; second staged file write fails (disk full)", "write-2", None, "empty"),
        ("existing valid pair; old manifest moved aside, then new payload rename fails", "replace-3", "copy-ref", "before"),
        ("existing valid pair; second new-file rename fails", "replace-4", "copy-ref", "before"),
        ("existing different (older) pair; second new-file rename fails", "replace-4", "older", "before"),
        ("existing different (older) pair; first move-aside fails", "replace-1", "older", "before"),
        ("existing different (older) pair; staged write fails", "write-1", "older", "before"),
    ]
    for name, mode, prep, expect in cases:
        d = os.path.join(scratch, "case")
        shutil.rmtree(d, ignore_errors=True)
        if prep == "copy-ref":
            shutil.copytree(good, d)
        elif prep == "older":
            older_pair(d)
        before = snap(d)
        rc, err = run(mode, nc, d)
        after = snap(d)
        want = {} if expect == "empty" else before
        leftovers = [f for f in after if f.startswith(".")]
        ok = rc != 0 and after == want and not leftovers
        failed += not ok
        results.append({"case": name, "inject": mode, "exit": rc, "error": err, "before": before, "after": after,
                        "expected": expect, "pass": ok})

    # success over an older pair replaces both files, nothing left over
    d = os.path.join(scratch, "case")
    shutil.rmtree(d, ignore_errors=True)
    older_pair(d)
    rc, _ = run("none", nc, d)
    after = snap(d)
    ok = rc == 0 and after == ref
    failed += not ok
    results.append({"case": "success over an older pair: both replaced, equal to the reference, no leftovers", "exit": rc, "after": after, "pass": ok})
    shutil.rmtree(scratch, ignore_errors=True)
    print(json.dumps({"cases": results, "failed": int(failed)}, indent=1))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
