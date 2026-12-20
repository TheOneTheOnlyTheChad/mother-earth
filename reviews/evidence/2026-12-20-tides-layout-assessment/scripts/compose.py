import json,os,textwrap
from PIL import Image,ImageDraw,ImageFont
D='/home/claude/meas/mock';fr=json.load(open('frames.json'))
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f=ImageFont.truetype(FONT,15);fb=ImageFont.truetype(FB,16);fh=ImageFont.truetype(FB,15)
L={1:'Model line and lede: released words, unchanged, above the viewer, so "Computed · not a tide prediction" is read first.',
2:'What you see now: the released readout and explanation, moved whole into one block next to the scene (left rail from 1280 px, top of the right column 981–1279 px, directly under the scene up to 980 px). D2.',
3:'Scene: released and untouched (Moon handle, labels, Overhead/Angled, no zoom, wheel scrolls the page). The drawn Earth keeps its released size from 1440 px up; −4 % at 1280 px. D1.',
4:'Controls: released controls, labels, order and keys (buttons and radio rows 44 px; slider 32 px, as released). Right rail from 1280 px; under the scene below that (as released). D3.',
5:'Cross-section and its key: the same model, unchanged. Beside the scene from 981 px; after the controls up to 980 px; in the scene\'s place when there is no 3-D. D4, D5.',
6:'"How this works" and "Sources and method": released <details>, closed by default, below the viewer. Credits and image dates unchanged. D6.',
7:'Dedication "Dedicated to my friend Mark Tobias": last line of the page, unchanged.',
8:'No-3-D: the released status line. The cross-section now sits directly under it at every width, so "the cross-section below" is true on desktop too. D5. The Camera buttons (Overhead, Angled) still show without 3-D: a released limitation (F9), carried unchanged.',
9:'Option C (not recommended): family tile rails with released words. They duplicate the presets and "How this works", draw Earth 16 % smaller at 1440 px (31 % at 1280 px), and leave the controls below the first screen.'}
R={'R1-1440-released':{1:'Scene, 888 × 522 px; Earth drawn radius 109 px.',2:'Controls start at 831 px on a 900 px screen: only the slider label is visible. At 1024 × 768 they start at 754 px, at 1280 × 800 at 773 px.',3:'Cross-section beside the scene (top 251 px).',4:'Readout at 682 px; the explanation runs past the first screen (ends at 906 px).'},
'R2-768-released':{1:'Scene 263–735 px.',2:'Controls 749–1106 px.',3:'Cross-section 1120–1460 px, between the controls and the text.',4:'Readout at 1569 px: 732 px below the first preset button (837 px). Pressing a preset never shows its explanation on the same screen.'},
'R3-390-released':{1:'Scene 406–865 px; 95 % of it on the first screen.',2:'Controls 879–1345 px (presets at 988 px).',3:'Cross-section 1369–1641 px.',4:'Readout at 1791 px: 803 px below the first preset button; the explanation ends at 2015 px.'}}
for x in fr:
  p=f"{D}/{x['id']}.raw.png"
  if not os.path.exists(p):continue
  im=Image.open(p).convert('RGB');W,H=im.size;LW=460;HH=54
  out=Image.new('RGB',(W+LW,max(H,700)+HH),(246,246,242));out.paste(im,(0,HH));d=ImageDraw.Draw(out)
  rel=x['id'].startswith('R');opt=x['id'].startswith('C')
  title=('RELEASED · container render of main d8f0b4d8 (measured)' if rel else 'OPTION C (comparison, not recommended) · MOCKUP, not the page' if opt else 'MOCKUP, not the page · released tides.html (main d8f0b4d8) + proposed layout CSS/host injected in a container')
  d.rectangle([0,0,W+LW,HH],fill=(255,61,127) if not rel else (60,60,70));d.text((12,8),title,font=fb,fill='white');d.text((12,30),f"{x['id']} · {x['w']}×{x['h']} viewport{' · full page' if x.get('full') else ' · first screen'}{' · no WebGL' if x.get('nogl') else ''} · Claude, 20 Dec 2026 · rev 2",font=f,fill='white')
  y=HH+14;leg=R.get(x['id'],{n:L[n] for n in sorted({b[1] for b in x['badges']})})
  d.text((W+14,y),'Annotations',font=fh,fill=(20,20,20));y+=26
  for n,t in leg.items():
    d.ellipse([W+14,y,W+38,y+24],fill=(255,61,127));d.text((W+21 if n<10 else W+17,y+3),str(n),font=fh,fill='white')
    for i,line in enumerate(textwrap.wrap(t,46)):d.text((W+46,y+3+i*19),line,font=f,fill=(20,20,20))
    y+=max(30,len(textwrap.wrap(t,46))*19+14)
  out.save(f"{D}/{x['id']}.png");os.remove(p)
print(sorted(os.listdir(D)))
