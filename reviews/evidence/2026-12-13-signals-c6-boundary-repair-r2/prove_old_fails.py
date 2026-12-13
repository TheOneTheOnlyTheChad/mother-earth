import sys, os, io, tempfile, struct, json
sys.path.insert(0, sys.argv[1]); sys.path.insert(0, '/tmp/oldc6')
import c6_boundary as new, c6_boundary_old as old
from datetime import datetime
t9 = datetime(2011, 3, 12, 11, 59, 59, 69500)
contra = new.make_record(t9, [123456789], enc=3, reclen_exp=9, hbo=">", wo=0, pbo="<")
doc, rows = new.load_list(new.DEFAULT_LIST)
r0 = rows[0]
try:
    print("OLD parse of contradictory record:", old.parse_records(contra)[0]["samples"], "; old check_repair_body accepts:", bool(old.check_repair_body(contra, r0)))
except Exception as e:
    print("OLD refused:", e)
try:
    new.parse_records(contra); print("NEW accepted (unexpected)")
except new.Stop as e:
    print("NEW refused:", e)
# late EOF on the old fetch_one
T = [1000.0]
good = new.make_record(t9, [42], enc=3, reclen_exp=9)
class R:
    status = 200
    def __init__(s): s.b = io.BytesIO(good); s.n = 0
    def read(s, k=-1):
        d = s.b.read(k)
        if not d: T[0] += 200          # EOF read takes 200 s
        return d
    def getheader(s, k, d=None): return {"Content-Length": str(len(good))}.get(k, d)
class C:
    sock = None
    def __init__(s, *a): pass
    def request(s, *a, **k): pass
    def getresponse(s): return R()
    def close(s): pass
for name, mod in (("OLD", old), ("NEW", new)):
    d = tempfile.mkdtemp(); st = mod.State(d); T[0] = 1000.0
    try:
        mod.fetch_one(r0, d, st, C, 81920, T[0] + 600, clock=lambda: T[0]); res = "returned"
    except mod.Stop as e:
        res = "stopped: " + str(e)
    print(name, "late EOF:", res, "| journal outcome:", [x["result"] for x in st.records() if x["event"] == "outcome"])
