# Statement-level map: essential qualifications found in the released static HTML, with their section and inventory entry.
import re, json
from bs4 import BeautifulSoup
PAT = re.compile(r"(not (?:a |an )?(?:live|current|tide prediction|ice map|measured|today|picks?|Schumann|a forecast|a photograph|a sound|a place|the Sun now|a live)|historical (?:recording|record|replay|example)|dated (?:archive|record|snapshot|example)|modelled|predicted|computed by|sped up|×\d+|shifted|faster|does not (?:mean|establish|imply|show)|absence|reason not stated|autoscaled|withheld|left out|one (?:station|buoy|animal|detection per pass))", re.I)
SEC = {'em':'SG-04','spectral':'SG-05','swell':'SG-06','sound':'SG-07','calls':'SG-08','seismic':'SG-09','infrasound':'SG-10','schumann':'SG-11','magnetic':'SG-12','ionosphere':'SG-13','solar':'SG-14','radio':'SG-15','radioastro':'SG-16','gw':'SG-17','overview':'SG-03'}
PAGE = {'index':'EN-06','timeline':'TL-05','moon':'MO-05','sun':'SU-03','tides':'TD-04','animals':'AN-06','signals':'SG-01'}
out=[]
for p in PAGE:
    soup=BeautifulSoup(open('/home/claude/mother-earth/'+p+'.html',encoding='utf-8').read(),'html.parser')
    for t in soup(['script','style']): t.decompose()
    seen=set()
    for el in soup.find_all(['p','span','li','div','strong','b','em','figcaption','dd','td','small','h3','h4','summary','label']):
        if el.find(['p','div','li']): continue
        txt=re.sub(r'\s+',' ',el.get_text(' ')).strip()
        if len(txt)<12 or not PAT.search(txt): continue
        if txt[:80] in seen: continue
        seen.add(txt[:80]); sec=None
        for a in el.parents:
            if a.get('id') in SEC: sec=a.get('id'); break
        out.append(dict(page=p, section=sec or '', inv=SEC.get(sec) or PAGE[p], text=txt[:300]))
json.dump(out,open('statement-map.json','w'),indent=0,ensure_ascii=False)
