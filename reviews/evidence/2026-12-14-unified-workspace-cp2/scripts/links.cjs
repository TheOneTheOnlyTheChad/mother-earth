// Functional direct-link check (local; hub/GIBS blocked): navigate to each referenced page#target and record the outcome.
const { chromium } = require('playwright'); const fs=require('fs');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js','utf8');
const map = JSON.parse(fs.readFileSync('/home/claude/uw/baseline/anchor-map.json','utf8'));
const staticHtml = {}; for (const p of ['index','timeline','moon','sun','tides','animals','signals','sources']) staticHtml[p+'.html']=fs.readFileSync('/home/claude/mother-earth/'+p+'.html','utf8');
(async()=>{ const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const ctx=await b.newContext({viewport:{width:1440,height:900}});
 await ctx.route('**/unpkg.com/**', r=>r.fulfill({status:200,contentType:'application/javascript',body:GLOBE_JS}));
 await ctx.route('**/fonts.googleapis.com/**', r=>r.fulfill({status:200,contentType:'text/css',body:''}));
 await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.googleapis\.com)/, r=>r.abort());
 const res=[];
 for (const key of Object.keys(map)) {
  const [pg, frag] = key.split('#'); const refs = map[key];
  let cls;
  if (frag.endsWith('=')) cls='template'; else if (frag.includes('=')) cls='dynamic-route'; else cls = new RegExp('id="'+frag.replace(/[-.]/g,'\\$&')+'"').test(staticHtml[pg]||'') ? 'static-id' : 'script-created-id';
  if (cls==='template') { res.push({key,cls,refs,result:'not navigable (template string in script)'}); continue; }
  const p=await ctx.newPage(); let r={key,cls,refs};
  try { await p.goto('http://127.0.0.1:8899/'+pg+'#'+frag,{waitUntil:'load'}); await p.waitForTimeout(2500);
   r = Object.assign(r, await p.evaluate(f=>{
     if (f.startsWith('journey=')) { const a=document.activeElement; return {exists:true, focusedJourney: a && a.dataset ? a.dataset.journey||null : null, anyOn: !!document.querySelector('.an-sw[aria-pressed="true"], .an-sw[aria-checked="true"]')}; }
     const el=document.getElementById(f); if(!el) return {exists:false};
     const rc=el.getBoundingClientRect(); const cs=getComputedStyle(el);
     let hiddenAncestor=null; for(let e=el;e;e=e.parentElement){ const s=getComputedStyle(e); if(s.display==='none'||e.hidden){hiddenAncestor=e.id||e.tagName;break;} if(e.tagName==='DETAILS'&&!e.open&&e!==el){hiddenAncestor='closed details '+(e.id||'');break;} }
     return {exists:true, rendered: rc.width>0&&rc.height>0, hiddenAncestor, inViewport: rc.top>=-5 && rc.top < innerHeight, top: Math.round(rc.top)};
   }, frag)); } catch(e){ r.error=e.message.slice(0,100); }
  await p.close(); res.push(r);
 }
 fs.writeFileSync('/home/claude/uw/linkcheck.json', JSON.stringify(res,null,1));
 const c={}; for(const x of res){ const k=x.cls+' | '+(x.result? 'n/a' : x.key.includes('journey=') ? (x.focusedJourney? 'focused, nothing switched on':'not focused') : !x.exists? 'missing' : x.hiddenAncestor? 'exists but hidden ('+String(x.hiddenAncestor).slice(0,20)+')' : !x.inViewport? 'rendered, not scrolled into view' : 'rendered in view'); c[k]=(c[k]||0)+1; }
 console.log(JSON.stringify(c,null,1)); await b.close(); })();
