#!/usr/bin/env python3
"""Reproduces GPT's recheck R2 finding on the rev 2 builder (86f41f2c) with the real sample: an older pair exists, the second new-file
rename fails, then the first restore fails. Prints what is left anywhere under the output directory."""
import json, os, subprocess, sys, tempfile
code = r'''
import os, sys, importlib.util
spec = importlib.util.spec_from_file_location("b", sys.argv[1]); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
real, n, r = os.replace, [0], [0]
def pub(a, b):
    n[0] += 1
    if n[0] == 4: raise OSError(13, "injected publication rename failure #4")
    return real(a, b)
def rest(a, b):   # rev 2 restores with os.replace directly: patch the os function only for the rollback
    r[0] += 1
    if r[0] == 1: raise OSError(13, "injected restore failure #1")
    return real(a, b)
B._replace = pub
B.os.replace = rest
B.build(sys.argv[2], sys.argv[3])
'''
out = tempfile.mkdtemp()
open(os.path.join(out, "glotec-20261215T1205Z.bin"), "wb").write(b"OLDER-PAYLOAD")
open(os.path.join(out, "glotec-20261215T1205Z.json"), "wb").write(b'{"older": true}\n')
p = subprocess.run([sys.executable, "-c", code, sys.argv[1], sys.argv[2], out], capture_output=True, text=True)
found = []
for root, dirs, files in os.walk(out):
    for f in files:
        found.append(os.path.relpath(os.path.join(root, f), out) + " = " + open(os.path.join(root, f), "rb").read()[:20].decode("latin1"))
print(json.dumps({"builder": os.path.basename(sys.argv[1]), "exit": p.returncode, "error": p.stderr.strip().splitlines()[-1][:160],
                  "everything_left_under_out_dir": sorted(found)}))
