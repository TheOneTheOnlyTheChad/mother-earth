// node anno.cjs <root> <outdir> <frames.json>; each frame: {id,w,h,mock:'viewer'|'none'|'tiles',nogl,full,badges:[[selector,n]]}
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [ROOT,OUT,FR]=process.argv.slice(2);const frames=JSON.parse(fs.readFileSync(FR));const LIB=fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const F=require('./fonts.css.js');const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
const VCSS=fs.readFileSync(__dirname+'/mock/tides-viewer.mock.css','utf8'),VJS=fs.readFileSync(__dirname+'/mock/tides-viewer.mock.js','utf8'),CJS=fs.readFileSync(__dirname+'/mock/tiles-option.mock.js','utf8');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const fr of frames){const ctx=await b.newContext({viewport:{width:fr.w,height:fr.h},hasTouch:fr.w<768});
if(fr.nogl)await ctx.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:g.call(this,t,...a)}});
const p=await ctx.newPage();
await p.route('**/*',async r=>{const u=new URL(r.request().url());
 if(u.hostname==='unpkg.com')return r.fulfill({body:LIB,contentType:'application/javascript'});
 if(u.hostname==='fonts.googleapis.com')return r.fulfill({body:F.css,contentType:'text/css'});
 if(u.hostname==='tides.test'){if(F.files[u.pathname])return r.fulfill({body:fs.readFileSync(F.files[u.pathname]),contentType:'font/woff2'});
  const rel=decodeURIComponent(u.pathname).replace(/^\//,'');const f=path.join(ROOT,rel);if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
  let body=fs.readFileSync(f);if(rel==='tides.html'){const add=fr.mock==='viewer'?'<style>'+VCSS+'</style><script>'+VJS+'</script>':fr.mock==='tiles'?'<script>'+CJS+'</script>':'';if(add)body=body.toString().replace('</body>',add+'\n</body>');}
  return r.fulfill({body,contentType:T[path.extname(rel)]||'application/octet-stream'});}
 return r.abort();});
await p.goto('http://tides.test/tides.html');await p.waitForFunction(()=>window.TIDES&&TIDES.state().three!=='starting',null,{timeout:60000});
if(!fr.nogl)await p.waitForFunction(()=>!Object.values(TIDES.state().images).includes('loading'),null,{timeout:60000}).catch(()=>{});
if(fr.deg!==undefined){await p.evaluate(d=>{document.querySelector('[data-preset="'+d+'"]').click()},fr.deg);}
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2500);
await p.evaluate(bs=>{for(const [s,n] of bs){const e=document.querySelector(s);if(!e)continue;const r=e.getBoundingClientRect();const d=document.createElement('div');d.textContent=n;
 d.style.cssText=`position:absolute;z-index:99;left:${Math.max(2,r.left+scrollX-12)}px;top:${r.top+scrollY-10}px;width:26px;height:26px;border-radius:50%;background:#ff3d7f;color:#fff;font:700 15px/26px sans-serif;text-align:center;box-shadow:0 0 0 2px #fff;pointer-events:none`;document.body.append(d);
 const o=document.createElement('div');o.style.cssText=`position:absolute;z-index:98;left:${r.left+scrollX}px;top:${r.top+scrollY}px;width:${r.width}px;height:${r.height}px;outline:2px dashed #ff3d7f;pointer-events:none`;document.body.append(o);}},fr.badges||[]);
await p.screenshot({path:`${OUT}/${fr.id}.raw.png`,fullPage:!!fr.full});await ctx.close();console.log('shot',fr.id);}
await b.close();})();
