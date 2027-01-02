import json,collections as C,sys
L=lambda f:[json.loads(l) for l in open(f) if l.strip()]
R=L('/tmp/fa/firefox/firefox-rows.jsonl'); out=[]
key=lambda r:(r['size'],r['key'],r['n'],r['who'])
d=C.defaultdict(lambda:C.defaultdict(list))
for r in R: d[key(r)][r['version']].append(r)
sz=lambda s:tuple(map(int,s.split('x')))
f=lambda rs:'in sight' if not rs else f"{rs[0]['kind']} {rs[0]['seen']}/{rs[0]['height']} px ×{len(rs)}"
out.append('size | direction | control (place in Readings) | main | revision 1 | revision 2')
for k in sorted(d,key=lambda k:(sz(k[0]),k[1]!='Tab',k[2])): out.append(f"{k[0]} | {'forward' if k[1]=='Tab' else 'back'} | {k[3]} ({k[2]}) | {f(d[k]['main'])} | {f(d[k]['rev1'])} | {f(d[k]['rev2'])}")
print('\n'.join(out))
print('distinct misses',len(d),{v:sum(bool(d[k][v]) for k in d) for v in ('main','rev1','rev2')})
print('hidden stops:'); 
for v in ('main','rev1','rev2'): print(v,sorted({(r['size'],r['key'],r['who']) for r in R if r['version']==v and r['kind']=='hidden'}))
print('unsteady:',[(k,v,len(d[k][v])) for k in d for v in d[k] if len(d[k][v]) not in (0,3)])
print('kind varies:',[(k,v) for k in d for v in d[k] if len({x['kind'] for x in d[k][v]})>1])
print('causes',C.Counter(c.rsplit(' ',1)[0] for r in R for c in r['cut'])); print('two or more causes',sum(len(r['cut'])>1 for r in R),'covered',sum(bool(r['over']) for r in R))
print('ring on',C.Counter(r['ringOn'] for r in R)); print('ring px when hidden',sorted({(r['ringSeen']) for r in R if r['kind']=='hidden'}))
print('later differs',sum(r['later']['kind']!=r['kind'] or r['later']['top']!=r['top'] for r in R)); print('edge', C.Counter('bottom' if r['rect'][3]>r['sheet'][3] else 'top' for r in R))
print('MATCHED'); a,b=L('/tmp/fa/matchmain/firefox-rows.jsonl'),L('/tmp/fa/matchrev/firefox-rows.jsonl')
for m,r in [('390x757','390x844'),('390x441','390x508'),('320x497','320x568'),('720x1211','720x1280'),('390x1077','390x1184')]:
    A={(x['key'],x['who']):x['seen'] for x in a if x['size']==m}; B={(x['key'],x['who']):x['seen'] for x in b if x['size']==r}; print(m,'vs',r,'same misses:',set(A)==set(B),A,B)
print('SWEEP'); S=L('/tmp/fa/sweep/firefox-sums.jsonl')
for v in ('main','rev2','pad20'): q=[s for s in S if s['version']==v]; print(v,'heights',len(q),'with a hidden stop',sum(s['hidden']>0 for s in q),[ (s['size'],s['hidden']) for s in q if s['hidden']],'with any miss',sum(s['hidden']+s['barely']+s['partial']>0 for s in q))
