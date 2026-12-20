// rev 2 bounded checks in the container (not the preview suite): C1 requests, C2 transitions, C3 late host, C4 retirement focus,
// C5 cold-start labels, C6 visible required content per chosen state (+ drop-caveat break), C7 no-IO context. Writes checks-rev2.json.
const fs=require('fs');const H=require('./harness.cjs');const ROOT=process.argv[2],OUT=process.argv[3];const R={};
const ondemand=p=>/(-R1\.json$)/.test(p)&&!/manifest|catalog|assessments|census/.test(p);
(async()=>{const b=await H.launch();
// C1 requests: released vs mock, startup then each tile chosen and its reading scrolled through; no switch pressed
for(const mock of [false,true]){const {ctx,p,reqs}=await H.open(b,ROOT,{w:1440,h:900,mock});await H.settle(p);await p.waitForTimeout(2000);
 const start=reqs.filter(r=>r[1]==='animals.test').map(r=>r[2]).filter(x=>x.startsWith('/assets/animals/'));
 if(mock)for(const s of ['zebra-botswana-Z3866','white-shark-sa-118845','false-killer-whale-hawaii-98364','waved-albatross-galapagos-3275-30662','corridor','census',null]){await p.evaluate(s=>__anv.choose(s),s);for(let y=0;y<8000;y+=600){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(120);}}
 else for(let y=0;y<16000;y+=600){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(120);}
 await p.waitForTimeout(1500);const all=reqs.filter(r=>r[1]==='animals.test').map(r=>r[2]).filter(x=>x.startsWith('/assets/animals/'));
 R['C1-'+(mock?'mock':'released')]={startup:[...new Set(start)].sort(),afterBrowse:[...new Set(all)].sort(),ondemandBeforeAnyPress:[...new Set(all.filter(ondemand))],gibs:reqs.filter(r=>r[1]==='gibs.earthdata.nasa.gov').length};await ctx.close();}
// C2 transitions (real link clicks and real history) at 1440 and 390
for(const [w,h] of [[1440,900],[390,844]]){const {ctx,p}=await H.open(b,ROOT,{w,h,url:'animals.html#journey=white-shark-sa-118845'});await H.settle(p);await p.waitForTimeout(1500);
 const snap=async label=>{const s=await p.evaluate(()=>{const a=document.activeElement,r=a.getBoundingClientRect();const vis=e=>{if(!e)return null;const q=e.getBoundingClientRect();return q.width>0&&q.height>0&&q.bottom>0&&q.top<innerHeight};
  return {hash:location.hash,sel:__anv.sel,state:__anv.state,focus:a.id||a.className||a.tagName,focusInView:r.bottom>0&&r.top<innerHeight&&r.width>0,j:ME.journey.state().status,cor:ME.corridor.state().status,on:document.querySelectorAll('[role=switch][aria-checked=true]').length}});return [label,s];};
 const L=[];L.push(await snap('initial #journey=shark (host after released reveal)'));
 await p.click('.anv-tile[data-s=corridor]');L.push(await snap('tile corridor while #journey=shark remains'));
 await p.evaluate(()=>{location.hash='#journey=white-shark-sa-118845'});await p.waitForTimeout(300);L.push(await snap('same hash set again (no hashchange)'));
 if(w<=900){await p.evaluate(()=>scrollTo(0,0));await p.click('.an-toswitches a');await p.waitForTimeout(400);L.push(await snap('phone jump link'));}
 await p.click('.anv-tile[data-s=zebra-botswana-Z3866]');await p.click('.an-sw:not(.anv-x) a.an-more');await p.waitForTimeout(400);L.push(await snap('zebra tile, then its study link #zebra-…'));
 await p.click('.an-study:not(.anv-x) a.an-go');await p.waitForTimeout(400);L.push(await snap('card link "Go to this journey\'s switch" #journey=zebra'));
 await p.goBack();await p.waitForTimeout(400);L.push(await snap('Back'));await p.goBack();await p.waitForTimeout(400);L.push(await snap('Back again'));
 await p.goForward();await p.waitForTimeout(400);L.push(await snap('Forward'));
 await p.evaluate(()=>{location.hash='#no-such-id'});await p.waitForTimeout(300);L.push(await snap('unknown fragment'));
 await p.evaluate(()=>{history.pushState(null,'',location.pathname)});await p.evaluate(()=>{location.hash='#an-census'});await p.waitForTimeout(300);L.push(await snap('#an-census'));
 await p.goBack();await p.waitForTimeout(300);L.push(await snap('Back to empty fragment'));
 await p.evaluate(()=>{location.hash='#replay-time'});await p.waitForTimeout(300);L.push(await snap('#replay-time from counts'));
 await p.click('.anv-tile[data-s=census]');await p.waitForSelector('#cen-card-1');await p.click('#cen-card-1');await p.waitForTimeout(300);await p.keyboard.press('Escape');await p.waitForTimeout(300);L.push(await snap('census detail opened, Escape'));
 R['C2-'+w]=L;await ctx.close();}
// C3 late host: visitor switches zebra on before the host arrives
{const {ctx,p}=await H.open(b,ROOT,{w:1440,h:900,lateMs:1});await H.settle(p);const {ctx:c2,p:q}=await H.open(b,ROOT,{w:1440,h:900,mock:false});await H.settle(q);await c2.close();
 await ctx.close();
 const o=await H.open(b,ROOT,{w:1440,h:900,mock:false});await H.settle(o.p);await o.p.click('#tgl-zebra-botswana-Z3866');await o.p.waitForFunction(()=>ME.journey.state().status==='ready',null,{timeout:30000});
 const MJS=fs.readFileSync(__dirname+'/mock/animals-viewer.mock.js.txt','utf8');await o.p.addScriptTag({content:MJS});
 R.C3=await o.p.evaluate(()=>({host:__anv.state,why:__anv.why,tiles:document.querySelectorAll('.anv-tile').length,j:ME.journey.state().status}));await o.ctx.close();}
// C4 retirement while focus is on a tile; and a later callback fault
{const {ctx,p}=await H.open(b,ROOT,{w:1440,h:900});await H.settle(p);await p.click('.anv-tile[data-s=white-shark-sa-118845]');
 await p.evaluate(()=>__anv.teardown('test'));R.C4a=await p.evaluate(()=>({host:__anv.state,focus:document.activeElement.id,hiddenByHost:document.querySelectorAll('.anv-x').length,tiles:document.querySelectorAll('.anv-tile').length,
  order:[...document.querySelector('#an-stage').children].map(e=>e.id||e.className),jumpHref:document.querySelector('.an-toswitches a').getAttribute('href'),docParent:document.querySelector('.an-doc').parentNode.tagName,live:document.getElementById('an-say').parentNode.id}));await ctx.close();}
{const {ctx,p}=await H.open(b,ROOT,{w:1440,h:900});await H.settle(p);await p.click('.anv-tile[data-s=zebra-botswana-Z3866]');await p.click('#tgl-zebra-botswana-Z3866');await p.waitForFunction(()=>ME.journey.state().status==='ready');
 await p.evaluate(()=>{const t=document.querySelector('.anv-tile[data-s=zebra-botswana-Z3866] .anv-n');Object.defineProperty(t,'textContent',{set(){throw new Error('injected')},get(){return ''}})});
 await p.click('#tgl-zebra-botswana-Z3866');await p.waitForTimeout(500);R.C4b=await p.evaluate(()=>({host:__anv.state,why:__anv.why,j:ME.journey.state().status,replayHidden:document.getElementById('replay').hidden,tiles:document.querySelectorAll('.anv-tile').length}));await ctx.close();}
// C5 cold start: census answer delayed 3 s; tile name and meta sampled
{const b2=b;const ctx=await b2.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();const route=require('./serve.cjs');const MJS=fs.readFileSync(__dirname+'/mock/animals-viewer.mock.js.txt','utf8'),MCSS=fs.readFileSync(__dirname+'/mock/animals-viewer.mock.css.txt','utf8');
 const html=fs.readFileSync(ROOT+'/animals.html','utf8').replace('</body>','<link rel="stylesheet" href="/anv.css"><script src="/anv.js"></script>\n</body>');const base=route(ROOT,{'/animals.html':html,'/anv.js':MJS,'/anv.css':MCSS});
 await p.route('**/*',async r=>{if(/populations-R1\.catalog\.json/.test(r.request().url()))await new Promise(z=>setTimeout(z,3000));return base(r);});await p.goto('https://animals.test/animals.html');
 const S=[];for(const t of [300,1500,5000]){await p.waitForTimeout(t-(S.length?[300,1500][S.length-1]:0));S.push([t,await p.evaluate(()=>{const b=document.querySelector('.anv-tile[data-s=census]');return b?[b.querySelector('.anv-n').textContent,b.querySelector('.anv-m').textContent,b.dataset.st]:null})]);}
 R.C5=S;await ctx.close();}
// C6 required visible content per chosen state; then the drop-caveat break
const REQ={overview:['.an-top .an-preview','#journeys','#journeys + p','#an-archive','#an-experimental','#replay-time','#an-group-note','#cor-group-note'],
 'white-shark-sa-118845':['.an-top .an-preview','#journeys + p','#an-archive','#an-experimental','#replay-time','#ev-white-shark-sa-118845','.an-sw[data-journey=white-shark-sa-118845] [data-f=sw-obs]','#white-shark-sa-118845 [data-f=notdrawn]','#white-shark-sa-118845 [data-f=rule]','#white-shark-sa-118845 [data-f=unc]','#white-shark-sa-118845 [data-f=doi]','#white-shark-sa-118845 [data-f=lic]','#white-shark-sa-118845 [data-f=cite]'],
 corridor:['.an-top .an-preview','#cor-ev','#cor-obs','#cor-about'],census:['.an-top .an-preview','#an-census .an-note','#cen-source','#as-penguin .an-assess']};
for(const brk of [null,'drop-caveat']){const {ctx,p}=await H.open(b,ROOT,{w:1440,h:900});await H.settle(p);await p.waitForTimeout(1500);if(brk)await p.addStyleTag({content:'body.anv-on .an-sw .cav{display:none!important}'});
 const out={};for(const [st,sels] of Object.entries(REQ)){await p.evaluate(s=>__anv.choose(s==='overview'?null:s),st);out[st]=await p.evaluate(sels=>sels.filter(s=>{const e=document.querySelector(s);return !e||!e.checkVisibility()||!e.textContent.trim()}),sels);}
 R['C6-'+(brk||'mock')]=out;await ctx.close();}
// C7 no IntersectionObserver: released fallback loads the zebra context at startup (with and without the host)
for(const mock of [false,true]){const {ctx,p,reqs}=await H.open(b,ROOT,{w:1440,h:900,mock,noIO:true});await H.settle(p);await p.waitForTimeout(2500);R['C7-'+(mock?'mock':'released')]=reqs.filter(r=>/context-R1/.test(r[2])).length;await ctx.close();}
fs.writeFileSync(OUT+'/checks-rev2.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,1).slice(0,9000));await b.close();})();
