# rev 2: annotate each raw frame with a title bar and a numbered legend; figures from mockup-layout-rev2.json
import json,os,textwrap,sys
from PIL import Image,ImageDraw,ImageFont
D=sys.argv[1];M=json.load(open(D+'/mockup-layout-rev2.json'))
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f=ImageFont.truetype(FONT,15);fb=ImageFont.truetype(FB,16);fh=ImageFont.truetype(FB,15)
ST='Container fixture: the backdrop is a stand-in picture served for the NASA GIBS request (the page\'s line still names NASA); the regional corridor picture failed in the container.'
G=lambda k:M[k]['globeBox'];gb=lambda k:f"globe box {G(k)['w']}×{G(k)['h']} px at {G(k)['top']}"
L={
'R1-1440-released':[f'Released (main 00b9c778): {gb("R1-1440-released")}; first switch 293 px; 4th switch 945 px and corridor switch 1328 px are below the 900 px screen.','First study card at 5488 px; page 15,197 px.',ST],
'R3-390-released':[f'Released phone: {gb("R3-390-released")}; "Journey switches ↓" link at 777 px; first switch 997 px.','First study card 12,658 px; page 27,352 px.',ST],
'B1-1440-overview':[f'Rev 2 mock at load: {gb("B1-1440-overview")} (same as released). Nothing chosen, all off.','Tiles 171–552 px: names copied live from released labels; meta = released badge · released state word (exact map, §3.2).','Inspector: the released journeys and corridor headings and notes only; Land/Sea/Air headings hidden while no row shows (R4).','Reading view from 832 px: the whole released introduction, including "A journey here is a set of positions…" (R1), the archive and experimental notes and "Replay time is not today".',ST],
'B2-1440-zebra-on':['Zebra tile chosen and its released switch pressed (730 px); tile reads "Observed · replay".','Replay bar directly under the backdrop line (667 px). D5.','Reading view: the shared introduction (1062 px) then the zebra study card (1544 px; released 5488 px). R1: shared notes stay readable with every journey.',ST],
'B3-1440-corridor-with-zebra':['Corridor chosen while the zebra replays; both tiles read active ("replay", "shown").','Replay bar stays at 667 px above the corridor legend (823 px); released: 961 px, off the screen.','Reading view: the corridor record (cor-about) from 1129 px.',ST],
'B4-1440-census':['Counts chosen: inspector hidden; reading from 677 px: released "Population counts" (heading on the first screen; released 2292 px), then the penguin assessment.','Tile name is the verified census title once the census file is verified; "Population counts" while checking or failed (R3).',ST],
'B6-1024x768-zebra':['1024 × 768: tiles wrap (192–701 px, all on the first screen); the chosen switch is at 888 px, one scroll (released 367 px). D11 tradeoff, measured.',f'{gb("B6-1024x768-zebra")} (same as released).',ST],
'B7-768-overview':['768 × 1024: one column. The released link "Journey switches ↓" (755 px) now goes to the tiles (818 px) while the host runs (D9).','Tiles in two columns; corridor and counts full width.',ST],
'B8-390-overview':['Phone first screen with the kept link at 777 px (R4): the tile group starts at 840 px and its first row at 875 px, below the 844 px screen (rev 1 mock without the link: 823 px).','The link is the way down to the choices on the first screen; it targets the tiles while the host runs.',ST],
'B9-390-zebra-full':['Phone, zebra chosen (not on): switch at 1412 px under the tiles.','Reading: shared introduction (1696 px) then the zebra card (2547 px; released 12,658 px). Page 5,947 px (released 27,352).',ST],
'B12-390-shark-full':['Phone, white shark chosen: the experimental sea-journey note (2167 px) is visible above the shark card (2565 px). R1.','Page 6,995 px.',ST],
'F1-1440-nogl':['No WebGL: the released 3-D message stays in the globe box; tiles open readings; the chosen shark row keeps its released disabled switch and explanation.','The study details "below" are below, one subject at a time (F7).'],
'F2-390-nogl':['No WebGL, phone: link at 709 px, tiles from 772 px; readings work.'],
'F3-1440-integrity-failure':['Journey list fails its checksum (fixture): after a switch press the released integrity line with Retry sits above the tiles (145 px) and stays visible whatever is chosen (here: counts). R3/R4.','Rows keep their released wording; tiles show the released state word ("off"). The integrity line, not the tiles, carries the list failure.',ST],
'F4-390-census-failure':['Census list fails its checksum (fixture): tile reads "Population counts" and "Census counts · not shown" (failure style); the reading shows the released failure text and Retry.',ST]}
for k,leg in L.items():
  p=f"{D}/{k}.raw.png"
  if not os.path.exists(p):continue
  im=Image.open(p).convert('RGB');W,H=im.size;cut=H>2600
  if cut: im=im.crop((0,0,W,2600));H=2600
  LW=470;HH=54;out=Image.new('RGB',(W+LW,max(H,700)+HH),(246,246,242));out.paste(im,(0,HH));d=ImageDraw.Draw(out)
  rel=k.startswith('R');m=M[k]
  title='RELEASED · container render of main 00b9c778 (measured)' if rel else 'MOCKUP rev 2, not the page · released animals.html + mock host loaded after the released scripts'
  d.rectangle([0,0,W+LW,HH],fill=(60,60,70) if rel else (255,61,127));d.text((12,8),title,font=fb,fill='white')
  kind='full page (cut at 2600 px)' if cut else ('full page' if m['page']<=H+5 and H>m['vh'] else 'first screen')
  d.text((12,30),f"{k} · {W}×{m['vh']} viewport · {kind} · Claude, 20 Dec 2026 · rev 2",font=f,fill='white')
  y=HH+14;d.text((W+14,y),'Annotations',font=fh,fill=(20,20,20));y+=26
  for i,t in enumerate(leg,1):
    d.ellipse([W+14,y,W+38,y+24],fill=(255,61,127));d.text((W+21,y+3),str(i),font=fh,fill='white')
    ls=textwrap.wrap(t,46)
    for j,line in enumerate(ls):d.text((W+46,y+3+j*19),line,font=f,fill=(20,20,20))
    y+=max(30,len(ls)*19+14)
  out.save(f"{D}/{k}.png");os.remove(p)
print(sorted(x for x in os.listdir(D) if x.endswith('.png')))
