#!/usr/bin/env python3
"""Reproduces GPT's R2 finding on the reviewed builder (d35429db): os.replace fails on the second final rename, empty out_dir."""
import importlib.util, json, os, subprocess, sys, tempfile
here = os.path.dirname(os.path.abspath(__file__))
code = r'''
import os, sys, importlib.util
spec = importlib.util.spec_from_file_location("old", sys.argv[1]); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
real, n = os.replace, [0]
def bad(a, b):
    n[0] += 1
    if n[0] == 2: raise OSError(28, "injected rename failure #2")
    return real(a, b)
B.os.replace = bad
B.build(sys.argv[2], sys.argv[3])
'''
out = tempfile.mkdtemp()
r = subprocess.run([sys.executable, "-c", code, sys.argv[1], sys.argv[2], out], capture_output=True, text=True)
print(json.dumps({"builder": os.path.basename(sys.argv[1]), "exit": r.returncode, "final_dir_after_failure": sorted(os.listdir(out))}))
