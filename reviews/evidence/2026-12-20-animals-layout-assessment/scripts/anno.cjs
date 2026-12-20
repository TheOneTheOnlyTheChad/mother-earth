// node anno.cjs <root> <outdir> <frames.json>: render each frame of the mockup (released page + mock host injected) and measure it
const {chromium}=require('playwright');const fs=require('fs');const route=require('./serve.cjs');
const [ROOT,OUT,FR]=process.argv.slice(2);const frames=JSON.parse(fs.readFileSync(FR));
const MJS=fs.readFileSync(__dirname+'/mock/rev1/animals-viewer.mock.js.txt','utf8'),MCSS=fs.readFileSync(__dirname+'/mock/rev1/animals-viewer.mock.css.txt','utf8');
const SEL={globe:'#an-globe-box',backdrop:'#an-backdrop',replay:'#replay',legend:'#cor-legend',tiles:'.anv-tiles',tile1:'.anv-tile',tileCensus:'.anv-tile[data-s=census]',insp:'.anv-insp',panel:'#an-panel',corPanel:'#cor-panel',corTgl:'#cor-tgl',read:'.anv-read',census:'#an-census',zebraSw:'#tgl-zebra-botswana-Z3866',zebraCard:'#zebra-botswana-Z3866'};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const res={};
for(const fr of frames){const ctx=await b.newContext({viewport:{width:fr.w,height:fr.h},hasTouch:fr.w<768});
 if(fr.nogl)await ctx.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:g.call(this,t,...a)}});
 if(fr.opt)await ctx.addInitScript(o=>{window.__ANV_OPT=o},fr.opt);
 const p=await ctx.newPage();await p.route('**/*',route(ROOT,{'/anv.css':MCSS}));await p.goto('https://animals.test/animals.html');
 await p.waitForFunction(()=>window.ME&&ME.census&&ME.census.state().status!=='loading'&&ME.corridor.state().facts!=='loading'&&ME.animalsGlobe.state().globe!=='starting',null,{timeout:60000}).catch(()=>{});
 await p.evaluate(()=>document.fonts.ready);
 if(fr.mock!==false){await p.addStyleTag({url:'/anv.css'});await p.addScriptTag({content:MJS});}
 for(const a of fr.act||[]){if(a[0]==='sel')await p.evaluate(id=>__anv.select(id),a[1]);
  if(a[0]==='click'){await p.click(a[1]);}
  if(a[0]==='waitJ')await p.waitForFunction(()=>ME.journey.state().status==='ready',null,{timeout:30000}).catch(()=>{});
  if(a[0]==='waitC')await p.waitForFunction(()=>ME.corridor.state().on&&ME.corridor.state().status!=='loading',null,{timeout:30000}).catch(()=>{});
  if(a[0]==='top')await p.evaluate(()=>scrollTo(0,0));}
 await p.waitForTimeout(2500);
 const m=await p.evaluate(S=>{const R=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return null;return {top:Math.round(r.top+scrollY),h:Math.round(r.height),left:Math.round(r.left),w:Math.round(r.width)}};
  const o={};for(const [k,s] of Object.entries(S))o[k]=R(s);o.page=document.documentElement.scrollHeight;o.scrollY=Math.round(scrollY);
  o.tilesAll=[...document.querySelectorAll('.anv-tile')].map(t=>{const r=t.getBoundingClientRect();return [t.dataset.s,Math.round(r.top+scrollY),Math.round(r.height)]});
  o.j=ME.journey.state().status;o.cor=ME.corridor.state().status;o.globe=ME.animalsGlobe.state().globe;return o;},SEL);
 m.vh=fr.h;res[fr.id]=m;
 await p.screenshot({path:`${OUT}/${fr.id}.raw.png`,fullPage:!!fr.full});await ctx.close();console.error(fr.id,m.j,m.cor,m.page);}
fs.writeFileSync(`${OUT}/mockup-layout.json`,JSON.stringify(res,null,1));await b.close();})();
