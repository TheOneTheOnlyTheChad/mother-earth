#!/usr/bin/env python3
"""GloTEC preview review R2: write/rename-failure controls for the builder's paired publication (separate from the
invalid-source controls in builder_controls.py).

Usage: python3 builder_write_controls.py <GloTEC_TEC_2026_12_15.nc> <scratch_dir>
Each case runs the builder's command line (build_glotec_frame.main) in a fresh Python process, so the exit status is the real one,
with failures injected through the module's test seams (_write, _replace for publication; _restore, _remove for rollback) by a
small wrapper; a mode may combine several, e.g. "replace-4,restore-1".
  - Publication failure with a successful rollback: out_dir must hold exactly the bytes it held before, nothing else, exit 1.
  - Publication failure with a failed rollback (recheck R2): exit 3; the error names a RECOVERY_DIR that exists and holds
    RECOVERY-README.txt; GLOTEC-BUILD-INCOMPLETE.txt is in out_dir; and EVERY earlier file is recoverable byte-identical, either
    back in place in out_dir or in the recovery directory; no hidden staging directory is left.
  - Success: the complete new pair, nothing else, exit 0.
Prints a JSON summary; exits 1 on any failure.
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
inject = {}
for part in mode.split(","):
    if part != "none":
        k, v = part.split("-"); inject.setdefault(k, set()).add(int(v))
real_replace, real_remove, n = os.replace, os.remove, {"replace": 0, "restore": 0, "remove": 0, "write": 0}
def seam(kind, real):
    def f(*a):
        n[kind] += 1
        if n[kind] in inject.get(kind, ()):
            raise OSError(13, "injected %s failure #%d" % (kind, n[kind]))
        return real(*a)
    return f
def bad_write(path, data):
    n["write"] += 1
    with open(path, "wb") as f:
        if n["write"] in inject.get("write", ()):
            f.write(data[: len(data) // 2])
            raise OSError(28, "injected write failure (disk full) on file #%d" % n["write"])
        f.write(data)
B._replace = seam("replace", real_replace)
B._restore = seam("restore", real_replace)
B._remove = seam("remove", real_remove)
B._write = bad_write
sys.exit(B.main([nc, out]))
'''


def snap(d):
    if not os.path.isdir(d):
        return {}
    return {f: hashlib.sha256(open(os.path.join(d, f), "rb").read()).hexdigest() if os.path.isfile(os.path.join(d, f)) else "DIR"
            for f in sorted(os.listdir(d))}


def run(mode, nc, out):
    r = subprocess.run([sys.executable, "-c", WRAP, HERE, mode, nc, out], capture_output=True, text=True)
    return r.returncode, r.stderr.strip()


def recovery_check(d, before, rc, err):
    """Rollback failed: exit 3, named recovery dir with README, marker, every earlier file recoverable byte-identical."""
    m = [l for l in err.splitlines() if l.startswith("RECOVERY_DIR=")]
    rdir = m[-1].split("=", 1)[1] if m else None
    named = bool(rdir) and ("RECOVERY DIRECTORY " + rdir) in err
    rsnap = snap(rdir) if rdir and os.path.isdir(rdir) else {}
    after = snap(d)
    where = {}
    for name, h in before.items():
        where[name] = "in place" if after.get(name) == h else "recovery dir" if rsnap.get(name) == h else "LOST"
    hidden = [f for f in after if f.startswith(".stage-")]
    ok = (rc == 3 and named and os.path.isdir(rdir) and "RECOVERY-README.txt" in rsnap
          and "GLOTEC-BUILD-INCOMPLETE.txt" in after and all(v != "LOST" for v in where.values()) and not hidden)
    return ok, {"recovery_dir": os.path.basename(rdir) if rdir else None, "named_in_error": named, "where_each_earlier_file_is": where,
                "out_dir_after": sorted(after), "recovery_dir_contents": sorted(rsnap)}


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
        # recheck R2: publication failure followed by restore (or removal) failure
        ("older pair; 2nd new-file rename fails, then the 1st restore fails", "replace-4,restore-1", "older", "recoverable"),
        ("older pair; 2nd new-file rename fails, then the 2nd restore fails", "replace-4,restore-2", "older", "recoverable"),
        ("older pair; 2nd new-file rename fails, then both restores fail", "replace-4,restore-1,restore-2", "older", "recoverable"),
        ("valid pair; 1st new-file rename fails, then the 1st restore fails", "replace-3,restore-1", "copy-ref", "recoverable"),
        ("valid pair; 1st new-file rename fails, then the 2nd restore fails", "replace-3,restore-2", "copy-ref", "recoverable"),
        ("older pair; 2nd move-aside fails, then the 1st (only) restore fails", "replace-2,restore-1", "older", "recoverable"),
        ("older pair; 2nd new-file rename fails, then removing the new payload fails", "replace-4,remove-1", "older", "recoverable"),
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
        if expect == "recoverable":
            ok, detail = recovery_check(d, before, rc, err)
            failed += not ok
            results.append({"case": name, "inject": mode, "exit": rc, "error": err.splitlines()[0][:240] if err else "",
                            "expected": "exit 3; every earlier file recoverable", **detail, "pass": ok})
            continue
        after = snap(d)
        want = {} if expect == "empty" else before
        leftovers = [f for f in after if f.startswith(".")]
        ok = rc == 1 and after == want and not leftovers
        failed += not ok
        results.append({"case": name, "inject": mode, "exit": rc, "error": (err.splitlines() or [""])[-1][:200], "before": before,
                        "after": after, "expected": expect, "pass": ok})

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
