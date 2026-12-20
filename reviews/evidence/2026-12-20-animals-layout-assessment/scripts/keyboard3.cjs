// rev 3 keyboard harness (GPT recheck R1). Each direction runs from the page boundary (BODY) to its own genuine boundary:
// focus returning to BODY ends a traversal and is never counted as a control. A ceiling of 400 presses FAILS the run.
// Pass "cold": straight after load (lazy content may load during the pass). Then the page is settled (scrolled through, lazy
// blocks given time to load) and pass "settled" repeats both directions; the settled backward pass must be the exact reverse.
// Every stop records tag, id, class, href, text, checkVisibility() and whether a focus indicator is drawn (outline or box-shadow).
const fs=require('fs');const H=require('./harness.cjs');const [ROOT,OUT]=process.argv.slice(2);const CEIL=400;
const HEADER=['index.html|Earth now','timeline.html|Timeline','moon.html|Moon','sun.html|Sun','tides.html|Tides','animals.html|Animals','signals.html|Signals'];
(async()=>{const b=await H.launch();const res={};
const stop=p=>p.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body||e===document.documentElement)return {body:true};const cs=getComputedStyle(e);
 return {tag:e.tagName,id:e.id||'',cls:(typeof e.className==='string'?e.className:''),href:e.getAttribute('href')||'',text:(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,40),
  vis:e.checkVisibility(),ring:(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0)||cs.boxShadow!=='none'}});
const key=s=>`${s.tag}#${s.id}.${s.cls.split(' ')[0]}|${s.href}|${s.text}`;
async function run(p,dir){await p.evaluate(()=>{document.activeElement&&document.activeElement.blur&&document.activeElement.blur();});
 const L=[];for(let i=0;i<CEIL;i++){await p.keyboard.press(dir);const s=await stop(p);if(s.body){if(L.length)return {complete:true,stops:L};continue;}L.push(s);}return {complete:false,stops:L};}
for(const [w,h] of [[1440,900],[390,844]])for(const [mock,sel] of [[false,null],[true,null],[true,'zebra-botswana-Z3866']]){
 const {ctx,p}=await H.open(b,ROOT,{w,h,mock});await H.settle(p);await p.waitForTimeout(1500);if(sel)await p.evaluate(s=>__anv.choose(s),sel);await p.evaluate(()=>scrollTo(0,0));
 const r={};r.coldF=await run(p,'Tab');await p.evaluate(()=>scrollTo(0,0));r.coldB=await run(p,'Shift+Tab');
 // settle: scroll through the whole page so lazy blocks load, then wait
 const H_=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<H_+900;y+=500){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(80);}
 await p.waitForTimeout(3000);await p.evaluate(()=>scrollTo(0,0));
 r.setF=await run(p,'Tab');await p.evaluate(()=>scrollTo(0,0));r.setB=await run(p,'Shift+Tab');
 const kf=r.setF.stops.map(key),kb=r.setB.stops.map(key);const cf=r.coldF.stops.map(key),cb=r.coldB.stops.map(key);
 const summ={
  cold:{forward:cf.length,backward:cb.length,complete:r.coldF.complete&&r.coldB.complete,onlyForward:cf.filter(x=>!cb.includes(x)),onlyBackward:cb.filter(x=>!cf.includes(x))},
  settled:{forward:kf.length,backward:kb.length,complete:r.setF.complete&&r.setB.complete,exactReverse:JSON.stringify(kb)===JSON.stringify([...kf].reverse()),
   headerInForward:HEADER.every(h=>kf.some(k=>k.includes(h))),headerInBackward:HEADER.every(h=>kb.some(k=>k.includes(h))),
   invisible:[...r.setF.stops,...r.setB.stops].filter(s=>!s.vis).map(key),noRing:[...new Set([...r.setF.stops,...r.setB.stops].filter(s=>!s.ring).map(key))]},
  coldSettledDiff:{addedBySettling:kf.filter(x=>!cf.includes(x))}};
 res[`${w}-${mock?'mock':'released'}-${sel||'overview'}`]={summary:summ,raw:r};await ctx.close();
 console.error(w,mock?'mock':'released',sel||'overview','cold',cf.length,cb.length,'settled',kf.length,kb.length,'complete',summ.settled.complete,'exactRev',summ.settled.exactReverse,'hdr',summ.settled.headerInForward,summ.settled.headerInBackward,'invis',summ.settled.invisible.length,'noRing',summ.settled.noRing.length);}
fs.writeFileSync(OUT+'/keyboard-rev3.json',JSON.stringify(res,null,1));await b.close();})();
