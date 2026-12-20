// node anno2.cjs <root> <outdir> <frames.json>: render and measure each frame (rev 2 harness)
const fs=require('fs');const H=require('./harness.cjs');const [ROOT,OUT,FR]=process.argv.slice(2);const frames=JSON.parse(fs.readFileSync(FR));
(async()=>{const b=await H.launch();const res={};
for(const fr of frames){const {ctx,p}=await H.open(b,ROOT,fr);await H.settle(p);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
 for(const a of fr.act||[]){if(a[0]==='click')await p.click(a[1]);if(a[0]==='waitJ')await p.waitForFunction(()=>ME.journey.state().status==='ready',null,{timeout:30000}).catch(()=>{});
  if(a[0]==='waitC')await p.waitForFunction(()=>ME.corridor.state().on&&ME.corridor.state().status!=='loading',null,{timeout:30000}).catch(()=>{});
  if(a[0]==='top')await p.evaluate(()=>scrollTo(0,0));if(a[0]==='wait')await p.waitForTimeout(a[1]);if(a[0]==='scrollTo')await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:'start'}),a[1]);}
 await p.waitForTimeout(2000);const g=await H.geom(p);res[fr.id]=g;await p.screenshot({path:`${OUT}/${fr.id}.raw.png`,fullPage:!!fr.full});await ctx.close();console.error(fr.id,g.host&&g.host.state,g.journey,g.corridor,g.census,g.page);}
fs.writeFileSync(`${OUT}/mockup-layout-rev2.json`,JSON.stringify(res,null,1));await b.close();})();
