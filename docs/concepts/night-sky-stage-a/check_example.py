"""Packet checks for the Stage A example, rev 2. Not product code.
They show the proposed fields can catch these mistakes. They are not a backup, restore or privacy pass.
Run: python3 check_example.py"""
import copy,hashlib,json,os
D=os.path.dirname(os.path.abspath(__file__))
STEPS=['find','look closer','explore','my questions','keep it']
EV=['title','kind','state','source','edition','locator','item','retrieved_at','valid_time','event_time','population','limits','rights','visibility','reopen','read']
LN=['claim','basis','limit','applies','origin','author','reviewer','review_state','visibility']
def fingerprint(x): return hashlib.sha256(json.dumps(x,sort_keys=True,ensure_ascii=False).encode()).hexdigest()
def key(x): return f"{x['id']}@{x['rev']}"
def problems(v):
    p=[]; E={key(e):e for e in v['evidence']}; L={key(l):l for l in v['links']}; shared=v['copy']=='shared copy'
    if len(E)!=len(v['evidence']) or len(L)!=len(v['links']): p.append('duplicate id and revision')
    old={e['supersedes'] for e in v['evidence'] if e.get('supersedes')}
    for k,x in {**E,**L}.items():
        if v['pins'].get(k)!=fingerprint(x): p.append(k+' changed without a new revision')
    for k in v['pins']:
        if k not in E and k not in L: p.append(k+' is pinned but missing')
    for k,e in E.items():
        for f in EV:
            if e.get(f) in(None,'',[],{}): p.append(f'{k} has no {f}')
        for f in('retain','export','basis'):
            if not (e.get('rights') or {}).get(f): p.append(f'{k} has no rights: {f}')
        if e.get('withdrawn'):
            if e.get('value') is not None or e.get('sha256'): p.append(k+' is withdrawn but its content is still here')
        elif not e.get('admitted'):
            if e.get('value') is not None: p.append(k+' is only a lead but shows a value')
        elif not e.get('value'): p.append(k+' has no value')
        if e['kind']=='projection' and not e.get('assumptions'): p.append(k+' is a projection without assumptions')
        for n,s in (e.get('scenarios') or {}).items():
            if not s['agree'] and not e.get('discrepancy'): p.append(f'{k} hides a disagreement in {n}')
        if e.get('sha256'):
            try: ok=hashlib.sha256(open(os.path.join(D,e['locator']),'rb').read()).hexdigest()==e['sha256']
            except OSError: ok=False
            if not ok: p.append(k+' file is missing or its bytes changed')
    def ref(who,r,where,state):
        if r not in where: p.append(f'{who} points at missing {r}'); return None
        if (r in old or where[r].get('withdrawn')) and state!='needs another look': p.append(f'{who} rests on {r}, which was replaced or withdrawn')
        return where[r]
    for k,l in L.items():
        for f in LN:
            if not l.get(f): p.append(f'{k} has no {f}')
        if l['verdict'] not in('relevant context','reported update','supported','refused'): p.append(k+' has no known verdict')
        for r in(l['from'],l['to']): ref(k,r,E,l.get('review_state'))
    for s in v['statements']:
        k=key(s)
        if not s.get('author') or not s.get('review_state') or not s.get('visibility'): p.append(k+' has no author, review state or visibility')
        for r in s['uses']:
            e=ref(k,r,E,s['review_state'])
            if e and not e['admitted'] and s['type'] in('finding','projection'): p.append(f'{k} is a {s["type"]} resting on a lead')
            if e and e['visibility']=='private' and s['visibility']!='private': p.append(k+' exposes a private record')
        for r in s['links']:
            l=ref(k,r,L,s['review_state'])
            if l and l['verdict']=='refused': p.append(k+' rests on a refused link')
        if s['type']=='finding' and not s['uses']: p.append(k+' is a finding without evidence')
        if s['type']=='projection':
            e=E.get(s.get('assumptions_from'))
            if not e or not e.get('assumptions'): p.append(k+' names assumptions that are not there')
            elif s.get('scenario') not in e['scenarios']: p.append(k+' names an unknown scenario')
    w=v['view']; seen=0
    while w:
        seen+=1; e=E.get(w.get('evidence'))
        if w.get('step') not in STEPS: p.append('view names an unknown step')
        if w.get('evidence') and not e: p.append('view points at missing evidence')
        if w.get('scenario') and (not e or w['scenario'] not in (e.get('scenarios') or {})): p.append('view points at an unknown scenario')
        for c in w:
            if c!='back' and c not in v['supported_context']: p.append(f'view asks for unsupported context: {c}')
        w=w.get('back') if seen<50 else None
    if shared:
        for x in v['evidence']+v['links']+v['statements']:
            if x.get('visibility')!='shareable': p.append(key(x)+' is private but is in a shared copy')
        if not v.get('omitted'): p.append('shared copy does not say what was left out')
    return p
def share(v):
    """A shared copy leaves out every private item and anything resting on one, and says how many."""
    c=copy.deepcopy(v); n=len(c['evidence'])+len(c['links'])+len(c['statements'])
    c['evidence']=[e for e in c['evidence'] if e['visibility']=='shareable']; E={key(e) for e in c['evidence']}
    c['links']=[l for l in c['links'] if l['visibility']=='shareable' and l['from'] in E and l['to'] in E]; L={key(l) for l in c['links']}
    c['statements']=[s for s in c['statements'] if s['visibility']=='shareable' and set(s['uses'])<=E and set(s['links'])<=L]
    c['pins']={k:h for k,h in c['pins'].items() if k in E|L}
    c['copy']='shared copy'; c['warning']='Packet example of a shared copy.'
    c['omitted']=f"{n-len(c['evidence'])-len(c['links'])-len(c['statements'])} private or dependent items left out"
    return c
def main():
    load=lambda n: json.load(open(os.path.join(D,n),encoding='utf-8'))
    v,sh=load('investigation-example.json'),load('investigation-shared-example.json')
    for n,x in(('private working example',v),('shared example',sh)):
        assert problems(x)==[],problems(x); print(f"{n}: no problems; {len(x['evidence'])} evidence, {len(x['links'])} links, {len(x['statements'])} statements")
    assert share(v)==sh and 'MADE-UP' not in json.dumps(sh) and 'made-up' not in json.dumps(sh); print('shared example: rebuilt the same; no made-up private text in it;',sh['omitted'])
    ev=lambda c,i: next(e for e in c['evidence'] if e['id']==i); st=lambda c,i: next(s for s in c['statements'] if s['id']==i); lk=lambda c,i: next(l for l in c['links'] if l['id']==i)
    def pin(c): c['pins']={key(x):fingerprint(x) for x in c['evidence']+c['links']}
    def put(c,x,**k): x.update(k); pin(c)
    def replaced(c):
        n=copy.deepcopy(ev(c,'E4')); n.update(rev=2,edition='journal edition',supersedes='E4@1'); c['evidence'].append(n); pin(c)
    B=[('private evidence in a shared copy',sh,lambda c:(c['evidence'].append(ev(copy.deepcopy(v),'E8')),pin(c)),'private but is in a shared copy'),
     ('private note in a shared copy',sh,lambda c:c['statements'].append(st(copy.deepcopy(v),'S7')),'private but is in a shared copy'),
     ('private link in a shared copy',sh,lambda c:(c['links'].append(lk(copy.deepcopy(v),'L4')),pin(c)),'private but is in a shared copy'),
     ('ordinary evidence marked private, still shared',sh,lambda c:put(c,ev(c,'E2'),visibility='private'),'private but is in a shared copy'),
     ('shared copy silent about omissions',sh,lambda c:c.update(omitted=None),'does not say what was left out'),
     ('private record used by a shareable statement',v,lambda c:st(c,'S2').update(visibility='shareable'),'exposes a private record'),
     ('view points at missing evidence',v,lambda c:c['view'].update(evidence='E9@1'),'view points at missing evidence'),
     ('view points at an unknown scenario',v,lambda c:c['view'].update(scenario='mirrors-2076'),'unknown scenario'),
     ('Back leads nowhere',v,lambda c:c['view']['back'].update(evidence='E9@1'),'view points at missing evidence'),
     ('view asks for a place',v,lambda c:c['view'].update(place='somewhere'),'unsupported context'),
     ('assumptions reference broken',v,lambda c:st(c,'S3').update(assumptions_from='E5@1'),'assumptions that are not there'),
     ('edition edited in place',v,lambda c:ev(c,'E4').update(edition='journal edition'),'changed without a new revision'),
     ('new edition, old statements not marked',v,replaced,'replaced or withdrawn'),
     ('link endpoint revision missing',v,lambda c:put(c,lk(c,'L2'),to='E5@7'),'points at missing E5@7'),
     ('withdrawn source keeps its content',v,lambda c:put(c,ev(c,'E3'),withdrawn='2026-12-24, test'),'content is still here'),
     ('withdrawn source, dependants not marked',v,lambda c:put(c,ev(c,'E3'),withdrawn='2026-12-24, test',value=None),'replaced or withdrawn'),
     ('kept file missing or changed',v,lambda c:put(c,ev(c,'E1'),sha256='0'*64),'bytes changed'),
     ('lead shows a number',v,lambda c:put(c,ev(c,'E6'),value='a number'),'only a lead'),
     ('finding rests on a lead',v,lambda c:st(c,'S4').update(uses=['E6@1'],links=[]),'resting on a lead'),
     ('finding rests on a refused link',v,lambda c:st(c,'S4').update(links=['L3@1']),'refused link'),
     ('rights missing',v,lambda c:put(c,ev(c,'E5'),rights={}),'has no rights'),
     ('link has no reviewer',v,lambda c:put(c,lk(c,'L1'),reviewer=''),'no reviewer'),
     ('source disagreement hidden',v,lambda c:put(c,ev(c,'E4'),discrepancy=''),'hides a disagreement'),
     ('projection loses its assumptions',v,lambda c:put(c,ev(c,'E4'),assumptions=[]),'without assumptions')]
    for n,base,f,want in B:
        c=copy.deepcopy(base); f(c); r=problems(c); hit=[x for x in r if want in x]; assert hit,(n,r); print('caught:',n,'->',hit[0])
    print(len(B),'of',len(B),'deliberate mistakes caught, each for its own reason')
    assert json.loads(json.dumps(v,ensure_ascii=False))==v; print('file round trip equal (not a restore test)')
if __name__=='__main__': main()
