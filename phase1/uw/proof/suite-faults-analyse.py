# caught = the BREAK run fails at least one row that the same tree's normal run does not fail
import re,glob,json,os,sys
def fails(p):
    if not os.path.exists(p): return None
    t=open(p,errors='replace').read()
    return set(re.findall(r'^FAIL (\S+)',t,re.M)), t
rows=[]
for tree,normdir,brkdir in [('proof','/tmp/suites/r2','/tmp/suites/r2'),('baseline','/tmp/suites','/tmp/suites')]:
    for p in sorted(glob.glob(f'{brkdir}/brk-{tree}-*.log')):
        m=re.match(rf'.*/brk-{tree}-(.+?-ui|ui)-(.+)\.log',p); suite,b=m.group(1),m.group(2)
        nf=fails(f'{normdir}/{tree}-{suite}.log'); bf=fails(p)
        t=bf[1]; applied = 'did not apply' not in t and 'unknown BREAK' not in t
        new = sorted(bf[0]-(nf[0] if nf else set()))
        crashed = bool(re.search(r'^\S*Error|TimeoutError|triggerUncaughtException',t,re.M)) and not bf[0]
        status = 'not applied' if not applied else ('caught' if new else ('caught (run aborted by the fault)' if crashed else 'NOT caught'))
        rows.append(dict(tree=tree,suite=suite,brk=b,status=status,new_fails=new))
json.dump(rows,open(sys.argv[1],'w'),indent=1)
for r in rows: print(r['tree'],r['suite'],r['brk'],r['status'],','.join(r['new_fails'])[:80])
