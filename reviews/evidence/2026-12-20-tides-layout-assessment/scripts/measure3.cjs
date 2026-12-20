// Usage: node measure2.cjs <export root> <out dir> <tag> [mock=1] [noWebGL=1]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [ROOT,OUT,TAG,MOCK,NOGL]=process.argv.slice(2);const LIB=fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const F=require('./fonts.css.js');const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
const MCSS=process.env.MJSF?"":fs.readFileSync(__dirname+"/mock/tides-viewer.mock.css","utf8"),MJS=fs.readFileSync(__dirname+"/mock/"+(process.env.MJSF||"tides-viewer.mock.js"),"utf8");
const VPS=(process.env.VPS||'360x780,390x844,600x844,768x1024,900x900,980x900,981x900,1024x768,1279x800,1280x800,1440x900,1920x1080').split(',').map(s=>s.split('x').map(Number));
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const res={};
for(const [w,h] of VPS){const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<768});
if(NOGL==='1')await ctx.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:g.call(this,t,...a)}});
const p=await ctx.newPage();
await p.route('**/*',async r=>{const u=new URL(r.request().url());
 if(u.hostname==='unpkg.com')return r.fulfill({body:LIB,contentType:'application/javascript'});
 if(u.hostname==='fonts.googleapis.com')return r.fulfill({body:F.css,contentType:'text/css'});
 if(u.hostname==='tides.test'){if(F.files[u.pathname])return r.fulfill({body:fs.readFileSync(F.files[u.pathname]),contentType:'font/woff2'});
  const rel=decodeURIComponent(u.pathname).replace(/^\//,'');const f=path.join(ROOT,rel);if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
  let body=fs.readFileSync(f);if(MOCK==='1'&&rel==='tides.html'){body=body.toString().replace('</body>','<style>'+MCSS+'</style><script>'+MJS+'</script>\n</body>');}
  return r.fulfill({body,contentType:T[path.extname(rel)]||'application/octet-stream'});}
 return r.abort();});
await p.goto('http://tides.test/tides.html');
await p.waitForFunction(()=>window.TIDES&&TIDES.state().three!=='starting',null,{timeout:60000});
if(NOGL!=='1')await p.waitForFunction(()=>!Object.values(TIDES.state().images).includes('loading'),null,{timeout:60000}).catch(()=>{});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2500);
const m=await p.evaluate(()=>{const R=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return null;return {top:Math.round(r.top+scrollY),h:Math.round(r.height),left:Math.round(r.left),w:Math.round(r.width)}};
 const o={};for(const [k,s] of Object.entries({header:'header.top',lede:'.td-lede',box:'#td-box',scene:'#td-scene',state3:'#td-3d',ctl:'.td-ctl',slider:'#td-slider',presets:'[data-preset="0"]',lastq:'[data-preset="270"]',modes:'.td-modes',play:'#td-play',reset:'#td-reset',side:'.td-side',xsec:'#td-xsec',readout:'#td-readout',explain:'#td-explain',how:'#td-how',dedication:'main > p.dim:last-of-type'}))o[k]=R(s);
 o.page=document.documentElement.scrollHeight;o.three=TIDES.state().three;const g=TIDES.tagGeom&&TIDES.tagGeom();o.rE=g?Math.round(g.rE):null;
 o.btnMinH=Math.min(...[...document.querySelectorAll('.td-ctl button,.td-modes label')].map(b=>Math.round(b.getBoundingClientRect().height)));
 o.overflowX=document.documentElement.scrollWidth>innerWidth;o.tabOrder=[...document.querySelectorAll('button,input,summary,a[href]')].filter(e=>e.offsetParent&&!e.closest('header')).slice(0,14).map(e=>e.id||e.dataset.preset||e.value||e.tagName);
 return o;});
m.vh=h;res[`${w}x${h}`]=m;
if(process.env.SHOT&&process.env.SHOT.split(',').includes(`${w}x${h}`)){await p.screenshot({path:`${OUT}/${TAG}-${w}x${h}-first.png`});await p.screenshot({path:`${OUT}/${TAG}-${w}x${h}-full.png`,fullPage:true});}
await ctx.close();}
fs.writeFileSync(`${OUT}/${TAG}-layout.json`,JSON.stringify(res,null,1));await b.close();console.log('ok',TAG);})();
