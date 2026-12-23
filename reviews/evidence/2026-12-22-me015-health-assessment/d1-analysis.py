import json,glob,re,collections,statistics as S
from datetime import datetime as D, timedelta as T, timezone as Z
p='./'
L=lambda k:json.load(open(glob.glob(p+'d1-'+k+'.json')[0]))[0]['results']
P=lambda s:D.fromisoformat(s.replace('Z','+00:00'))
kp=L('ddf4d6e9'); lag=[r['lag_h'] for r in kp]; print('KP values',len(kp),kp[-1]['time_tag'],'->',kp[0]['time_tag'],'lag',collections.Counter(lag))
tt=sorted(P(r['time_tag']) for r in kp); print(' missing intervals',[str(a) for a,b in zip(tt,tt[1:]) if b-a!=T(hours=3)])
f=L('826d3203'); ff=[r for r in f if r['layer']=='firms']; print('FIRMS sample',len(ff),collections.Counter((r['status'],r['http_status'],r['bytes']) for r in ff if r['status']!='ok').most_common(3)); print(' last ok before:',[r for r in ff if r['status']=='ok'][-1])
s=L('6b97b29e'); 
def kind(r):
    n=r['note']; fb='fallback' in n; 
    if r['status']=='down': return ('cloud ' if fb else 'mac ')+'failed'
    if 'not published' in n: return ('cloud ' if fb else 'mac ')+'overlong (not shown)'
    return ('cloud ' if fb else 'mac ')+r['status']+' (shown)'
for a,b in(('2026-12-08','2026-12-19'),('2026-12-19','2026-12-23')):
    x=[r for r in s if a<=r['started_at']<b]; print(a,b,len(x),dict(collections.Counter(map(kind,x))))
print('cloud fallback notes sample',[r['note'] for r in s if 'fallback' in r['note'] and 'not published' not in r['note']][:6])
m=[r for r in s if 'fallback' not in r['note']]; print('mac failures by note',collections.Counter(re.sub(r'\(.*','',r['note']) for r in m if r['status']=='down'))
print('mac by day fail/total', {d:(sum(r['status']=='down' for r in m if r['started_at'][:10]==d),sum(r['started_at'][:10]==d for r in m)) for d in sorted({r['started_at'][:10] for r in m})})
# publication timeline: age of retained sample
ev=sorted([(P(r['finished_at']),P(r['started_at']),kind(r)) for r in s])
good=[(a,b) for a,b,k in ev if 'shown)' in k and 'not shown' not in k]
end=P('2026-12-22T10:35:00Z')
gaps=[(g2[0]-g1[0],g1[0],g2[0]) for g1,g2 in zip(good,good[1:]+[(end,end)])]
long=[g for g in gaps if g[0]>T(hours=3)]; print('intervals >3h without a shown sample:',len(long),'hours past limit',round(sum((g[0]-T(hours=3)).total_seconds() for g in long)/3600,1)); [print('  ',g[1].strftime('%d %H:%M'),'->',g[2].strftime('%d %H:%M'),g[0]) for g in long]
print('span h',(end-good[0][0]).total_seconds()/3600, 'since19',[g for g in long if g[2]>=P('2026-12-19T00:00:00Z')].__len__())
last=[k for a,b,k in ev]; print('fallback started-finished s',S.median([(P(r['finished_at'])-P(r['started_at'])).total_seconds() for r in s if 'fallback' in r['note']]))
