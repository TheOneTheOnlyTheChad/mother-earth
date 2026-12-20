# annotate each raw frame: title bar (RELEASED / MOCKUP / OPTION C) and a numbered legend beside it; measured figures from mockup-layout.json
import json,os,textwrap,sys
from PIL import Image,ImageDraw,ImageFont
D=sys.argv[1];M=json.load(open(D+'/mockup-layout.json'));M.update(json.load(open(D+'/f1-layout.json')) if os.path.exists(D+'/f1-layout.json') else {})
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f=ImageFont.truetype(FONT,15);fb=ImageFont.truetype(FB,16);fh=ImageFont.truetype(FB,15)
STAND='Backdrop is a container stand-in (the Tides Earth picture served for the NASA GIBS request); the page\'s backdrop line still names NASA. The regional corridor picture failed in the container.'
L={
'R1-1440-released':['Released page (main 00b9c778). Globe 136–622 px; journey switches in the right column from 293 px.','The fourth journey switch (albatross) starts at 945 px and the corridor switch at 1328 px: below a 900 px screen.','Population counts start at 2292 px; the four study cards (facts, assessment, population, context) start at 5488 px. Page 15,197 px.',STAND],
'R2-768-released':['One column: globe 192–712 px; journey switches from 957 px, corridor switch 1800 px.','Counts 2417 px; study cards from 6513 px. Page 16,221 px.',STAND],
'R3-390-released':['Phone: globe 283–703 px; the first switch is at 997 px (below the 844 px screen); corridor switch 2118 px.','Counts 3132 px (grid 6,280 px tall); study cards from 12,658 px. Page 27,352 px.',STAND],
'B1-1440-overview':['Tiles (new, compact): six subjects in three groups, names copied from the released switch labels, badge and live state mirrored from the released rows. All on the first screen (171–552 px). Tiles never switch anything on and never fetch. D1, D2.','Inspector at load: the released group headings and notes ("one at a time", "its own switch", "Nothing is on when the page opens"); no switch shown until a subject is chosen. All off at startup. D3.','Reading view at load: the released introduction (journeys are dated records; archive feature; the two sea journeys are experimental; replay time is not today). D6.',STAND],
'B2-1440-zebra-on':['Zebra tile chosen, then its released switch pressed: tile reads "Observed · replay".','Inspector: the released zebra switch row, moved whole (badge, state, switch, caveat, observation line, Retry, study link). Switch at 730 px.','Replay bar directly under the backdrop line (667 px), as released when no corridor is on. D5.','Reading view: the zebra study card, moved whole (facts, assessment, population, regional context) from 980 px; released: 5488 px. D6.',STAND],
'B3-1440-corridor-with-zebra':['Corridor tile chosen while the zebra replay stays on: the corridor has its own switch and does not switch a journey off (released rule).','Replay bar stays at 667 px, above the corridor legend (823 px). Released: the legend pushes the replay bar to 961 px, off a 900 px screen. D5.','Inspector: the released corridor panel (switch, caveat, state, Retry, "Go to the corridor area"). Reading view: the corridor record (cor-about, released words) from 1129 px.',STAND],
'B4-1440-census':['Counts tile chosen: nothing is drawn on the globe (released census wording says so); the globe stays as it is.','Reading view: the released "Population counts" section from 704 px (the heading is on the first screen; released 2292 px), then the released African penguin assessment. Inspector empty. D4.','The 22 colony charts and "Open the larger chart and the table" detail are released and unchanged.',STAND],
'B5-1280x800-zebra-on':['1280 × 800: tiles 171–552 px, zebra switch 730–774 px, replay bar 613 px: all on the first screen.','Reading view (zebra study card) from 980 px.',STAND],
'B6-1024x768-zebra':['1024 × 768 (two columns from 901 px, as released): tiles wrap to two lines (192–701 px). The chosen switch is at 888 px, one scroll down (released: the zebra switch at 367 px). Measured cost of B in this band. D2.',STAND],
'B7-768-overview-full':['One column (≤900 px, as released): globe, backdrop line, replay bar, then tiles in two columns (767 px), inspector, reading view.','Page 2,117 px at load (released 16,221 px).',STAND],
'B8-390-overview':['Phone first screen: globe 283–703 px as released; the tile group starts at 789 px and its first row at 823 px (released first switch: 997 px).','Tiles in two columns; corridor and counts full width.',STAND],
'B9-390-zebra-selected-full':['Phone, zebra tile chosen: switch at 1360 px under the tiles; the study card follows (1563 px). Released: switch 997 px, card 12,658 px.','Page 4,617 px (released 27,352 px).',STAND],
'B10-390-zebra-on':['Phone, switch pressed: the released showGlobe step brings the globe to the top once (scroll 275 px), as released.','Replay bar under the backdrop line (779 px).',STAND],
'B11-360-overview':['360 × 780: tiles from 759 px; first tile row 793 px.',STAND],
'F1-1440-nogl':['No WebGL: the released message in the globe box says why journeys cannot be shown and that the study details remain available below; in B they are in the reading view below, one subject at a time (finding F7).','Tiles still open readings; the chosen white shark row keeps its released disabled switch and its released explanation. Nothing new is said.'],
'F2-390-nogl':['No WebGL on a phone: tiles at 721 px; readings work; switches keep their released unavailable state.'],
'C1-1440-census-in-viewer':['Option C (comparison): the counts reading replaces the globe in the viewer frame. Counts start at 136 px on desktop, but the globe disappears while a journey may be replaying.'],
'C2-390-census-in-viewer':['Option C on a phone: the 7,964 px counts section sits in the viewer, pushing the tiles to 8,933 px. Not recommended.']}
for k,leg in L.items():
  p=f"{D}/{k}.raw.png"
  if not os.path.exists(p):continue
  im=Image.open(p).convert('RGB');W,H=im.size
  if H>2600: im=im.crop((0,0,W,2600));H=2600
  LW=470;HH=54;out=Image.new('RGB',(W+LW,max(H,700)+HH),(246,246,242));out.paste(im,(0,HH));d=ImageDraw.Draw(out)
  rel=k.startswith('R');opt=k.startswith('C')
  title='RELEASED · container render of main 00b9c778 (measured)' if rel else ('OPTION C (comparison, not recommended) · MOCKUP, not the page' if opt else 'MOCKUP, not the page · released animals.html (main 00b9c778) + mock layout host injected in a container')
  m=M.get(k,{})
  d.rectangle([0,0,W+LW,HH],fill=(60,60,70) if rel else (255,61,127));d.text((12,8),title,font=fb,fill='white')
  d.text((12,30),f"{k} · {W}×{m.get('vh','?')} viewport · {'full page (cut at 2600 px)' if H==2600 else ('full page' if im.size[1]>m.get('vh',99999) else 'first screen')} · Claude, 20 Dec 2026 · rev 1",font=f,fill='white')
  y=HH+14;d.text((W+14,y),'Annotations',font=fh,fill=(20,20,20));y+=26
  for i,t in enumerate(leg,1):
    d.ellipse([W+14,y,W+38,y+24],fill=(255,61,127));d.text((W+21,y+3),str(i),font=fh,fill='white')
    ls=textwrap.wrap(t,46)
    for j,line in enumerate(ls):d.text((W+46,y+3+j*19),line,font=f,fill=(20,20,20))
    y+=max(30,len(ls)*19+14)
  out.save(f"{D}/{k}.png");os.remove(p)
print(sorted(x for x in os.listdir(D) if x.endswith('.png')))
