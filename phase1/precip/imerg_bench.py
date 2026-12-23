#!/usr/bin/env python3
"""ME-002 (GPT review R2): repeatable memory and unpack measurements, five runs each. Usage: imerg_bench.py GRANULE.HDF5. One machine; no universal limit follows.
a) reader and report alone, in its own process; b) the whole measurement tool; c) unpacking the 0.5-degree frame in Node. No browser, no drawing."""
import json, os, platform, statistics as S, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); f = sys.argv[1]
def peak(cmd):
    code = 'import resource,subprocess,sys;subprocess.run(sys.argv[1:],check=True,stdout=subprocess.DEVNULL);print(resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss)'
    return round(int(subprocess.run([sys.executable, '-c', code, *cmd], check=True, capture_output=True, text=True).stdout) / 1024)
JS = """const fs=require('fs'),b=fs.readFileSync(process.argv[1]),ab=b.buffer.slice(b.byteOffset,b.byteOffset+b.length),n=ab.byteLength/3,t=[];let u=0;
for(let k=0;k<200;k++){const a=performance.now(),c=new Uint16Array(ab,0,n),s=new Uint8Array(ab,2*n),r=new Float32Array(n);u=0;for(let i=0;i<n;i++){if(s[i]){u++;r[i]=c[i]*.004}else r[i]=NaN}t.push(performance.now()-a)}
const first=t[0];t.sort((x,y)=>x-y);console.log(JSON.stringify({cells:n,usable:u,first_ms:+first.toFixed(3),median_ms:+t[100].toFixed(3),max_ms:+t[199].toFixed(3)}))"""
with tempfile.TemporaryDirectory() as d:
    fr = os.path.join(d, 'f.bin'); py = lambda s, *a: [sys.executable, os.path.join(HERE, s), f, *a]
    A = [peak(py('imerg_proof.py', '--out', os.path.join(d, 'r.json'))) for _ in range(5)]; W = [peak(py('imerg_measure.py', fr)) for _ in range(5)]
    N = [json.loads(subprocess.run(['node', '-e', JS, fr], check=True, capture_output=True, text=True).stdout) for _ in range(5)]
    print(json.dumps({'machine': f'{platform.system()} {platform.machine()}, {os.cpu_count()} cores, Python {platform.python_version()}, Node {subprocess.run(["node", "-v"], capture_output=True, text=True).stdout.strip()}',
        'reader_and_report_peak_mb': {'runs': A, 'median': S.median(A)}, 'whole_measurement_peak_mb': {'runs': W, 'median': S.median(W)}, 'frame_bytes_decoded': os.path.getsize(fr), 'node_unpack_0.5deg': N}, indent=1))
