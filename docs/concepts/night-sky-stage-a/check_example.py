"""Packet check for the Stage A example. Not product code. Run: python3 check_example.py"""
import copy,hashlib,json,os
D=os.path.dirname(os.path.abspath(__file__))
def problems(v):
    p=[]; E={e['id']:e for e in v['evidence']}; L={l['id']:l for l in v['links']}
    if len(E)!=len(v['evidence']): p.append('duplicate evidence id')
    for e in E.values():
        if not e.get('limits'): p.append(e['id']+' has no limits')
        if not e.get('period'): p.append(e['id']+' has no period')
        if not e.get('population'): p.append(e['id']+' does not say what was counted or measured')
        if e['kind']=='projection' and not e.get('assumptions'): p.append(e['id']+' is a projection without assumptions')
        if 'sha256' in e and hashlib.sha256(open(os.path.join(D,e['locator']),'rb').read()).hexdigest()!=e['sha256']: p.append(e['id']+' bytes changed')
    for l in L.values():
        if l['from'] not in E or l['to'] not in E: p.append(l['id']+' points at missing evidence')
        if l['verdict'] not in('supported','refused'): p.append(l['id']+' has no verdict')
        if not l.get('basis') or not l.get('limit'): p.append(l['id']+' has no basis or limit')
    for s in v['statements']:
        for u in s.get('uses',[]):
            if u not in E: p.append(s['id']+' uses missing evidence')
            elif E[u]['kind']=='original' and s.get('visibility')!='private': p.append(s['id']+' exposes a private record')
        for u in s.get('links',[]):
            if u not in L or L[u]['verdict']!='supported': p.append(s['id']+' rests on a refused or missing link')
        if s['type']=='finding' and (not s.get('uses') or not s.get('review')): p.append(s['id']+' is a finding without evidence or review state')
        if s['type']=='projection' and not s.get('assumptions_from'): p.append(s['id']+' hides its assumptions')
    return p
v=json.load(open(os.path.join(D,'investigation-example.json'),encoding='utf-8'))
assert problems(v)==[],problems(v); print('example: no problems;',len(v['evidence']),'evidence,',len(v['links']),'links,',len(v['statements']),'statements')
def brk(f): c=copy.deepcopy(v); f(c); return problems(c)
B={'evidence removed':lambda c:c['evidence'].pop(4),'assumptions dropped':lambda c:c['evidence'][3].pop('assumptions'),'finding on a refused link':lambda c:c['statements'][3].update(links=['L3']),
 'private record made public':lambda c:c['statements'][1].pop('visibility'),'source bytes changed':lambda c:c['evidence'][0].update(sha256='0'*64),'population missing':lambda c:c['evidence'][5].update(population='')}
for n,f in B.items(): r=brk(f); assert r,n; print('break caught:',n,'->',r[0])
s=json.dumps(v,ensure_ascii=False,sort_keys=True); assert json.loads(s)==v; print('save and reopen: identical;',len(s.encode()),'bytes compact')
