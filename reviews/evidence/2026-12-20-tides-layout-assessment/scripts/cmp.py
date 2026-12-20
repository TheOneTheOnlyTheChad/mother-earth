import json,sys
R=json.load(open('released-layout.json'));M=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'mock-layout.json'))
def g(m,k,f='top'):return m[k][f] if m.get(k) else None
print('vp        | rE rel/mock | scene w×h rel → mock | ctl top rel→mock | preset0 top | readout top rel→mock | explain bottom | xsec top rel→mock | page rel→mock | minBtnH ovf')
for k in R:
  r,m=R[k],M[k]
  eb=lambda x:(g(x,'explain')+g(x,'explain','h')) if x.get('explain') else None
  print(k.ljust(9),'|',r['rE'],m['rE'],'|',f"{g(r,'scene','w')}×{g(r,'scene','h')} → {g(m,'scene','w')}×{g(m,'scene','h')}",'|',g(r,'ctl'),'→',g(m,'ctl'),'|',g(r,'presets'),'→',g(m,'presets'),'|',g(r,'readout'),'→',g(m,'readout'),'|',eb(r),'→',eb(m),'|',g(r,'xsec'),'→',g(m,'xsec'),'|',r['page'],'→',m['page'],'|',m['btnMinH'],m['overflowX'])
