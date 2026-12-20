const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=process.argv[2],OUT=process.argv[3];const LIB=fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const F=require('./fonts.css.js');const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
const VPS=[[360,780],[390,844],[600,844],[768,1024],[900,900],[980,900],[981,900],[1024,768],[1280,800],[1440,900],[1920,1080]];
const SHOTS={};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const res={};
for(const [w,h] of VPS){const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<768,isMobile:false});const p=await ctx.newPage();
await p.route('**/*',async r=>{const u=new URL(r.request().url());
 if(u.hostname==='unpkg.com')return r.fulfill({body:LIB,contentType:'application/javascript'});
 if(u.hostname==='fonts.googleapis.com')return r.fulfill({body:F.css,contentType:'text/css'});
 if(u.hostname==='tides.test'){if(F.files[u.pathname])return r.fulfill({body:fs.readFileSync(F.files[u.pathname]),contentType:'font/woff2'});
  const rel=decodeURIComponent(u.pathname).replace(/^\//,'');const f=path.join(ROOT,rel);if(!fs.existsSync(f))return r.fulfill({status:404,body:''});return r.fulfill({body:fs.readFileSync(f),contentType:T[path.extname(rel)]||'application/octet-stream'});}
 return r.abort();});
await p.goto('http://tides.test/tides.html');
await p.waitForFunction(()=>window.TIDES&&TIDES.state().three!=='starting',null,{timeout:60000});
await p.waitForFunction(()=>!Object.values(TIDES.state().images).includes('loading'),null,{timeout:60000}).catch(()=>{});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2500);
const m=await p.evaluate(()=>{const R=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return {top:Math.round(r.top+scrollY),h:Math.round(r.height),left:Math.round(r.left),w:Math.round(r.width)}};
 const o={};for(const [k,s] of Object.entries({header:'header.top',h2:'#td-h',model:'#td-model',lede:'.td-lede',box:'#td-box',scene:'#td-scene',state3:'#td-3d',ctl:'.td-ctl',slider:'#td-slider',presets:'.td-ctl .td-btns',modes:'.td-modes',cycle:'#td-cycle',side:'.td-side',fig:'.td-fig',xsec:'#td-xsec',readout:'#td-readout',explain:'#td-explain',how:'#td-how',sources:'#td-sources',dedication:'main > p.dim:last-of-type'}))o[k]=R(s);
 o.page=document.documentElement.scrollHeight;o.three=TIDES.state().three;o.images=TIDES.state().images;
 const hw=document.querySelector('#td-how');hw.open=true;o.howOpen=Math.round(hw.getBoundingClientRect().height);hw.open=false;
 const so=document.querySelector('#td-sources');so.open=true;o.sourcesOpen=Math.round(so.getBoundingClientRect().height);so.open=false;
 o.btnRows=[...new Set([...document.querySelectorAll('.td-ctl button')].map(b=>Math.round(b.getBoundingClientRect().top)))].length;
 return o;});
m.vh=h;res[`${w}x${h}`]=m;
if(SHOTS[`${w}x${h}`]){await p.screenshot({path:`${OUT}/released-${w}x${h}-first.png`});await p.screenshot({path:`${OUT}/released-${w}x${h}-full.png`,fullPage:true});}
await ctx.close();console.error('done',w,h,m.three);}
fs.writeFileSync(`${OUT}/released-layout-details.json`,JSON.stringify(res,null,1));await b.close();})();
