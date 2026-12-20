// Real keyboard runs (Tab, then Shift+Tab) from a non-tabbable sentinel before the page heading. Usage: node keyboard.cjs <root> <out.json>
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [ROOT,OUTF]=process.argv.slice(2);const LIB=fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const F=require('./fonts.css.js');const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
const VCSS=fs.readFileSync(__dirname+'/mock/tides-viewer.mock.css','utf8'),VJS=fs.readFileSync(__dirname+'/mock/tides-viewer.mock.js','utf8');
const VPS=[[390,844],[768,1024],[1024,768],[1440,900]];const out={};
const stop=()=>{const e=document.activeElement;if(!e||e===document.body)return {id:'BODY'};const r=e.getBoundingClientRect(),cs=getComputedStyle(e);
 const name=e.getAttribute('aria-label')||(e.labels&&e.labels[0]?e.labels[0].textContent.trim():'')||e.textContent.trim().slice(0,40);
 return {id:e.id||null,tag:e.tagName.toLowerCase(),type:e.type||null,value:e.dataset.preset||(e.tagName==='INPUT'&&e.type==='radio'?e.value:null),checked:e.type==='radio'?e.checked:undefined,
  pressed:e.getAttribute('aria-pressed'),name,inMain:!!e.closest('main'),visible:r.width>0&&r.height>0&&cs.visibility!=='hidden',focusVisible:e.matches(':focus-visible'),
  ring:(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0)||cs.boxShadow!=='none',h:Math.round(r.height)}};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const variant of ['released','mock'])for(const nogl of [false,true])for(const [w,h] of VPS){
 const ctx=await b.newContext({viewport:{width:w,height:h}});
 if(nogl)await ctx.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:g.call(this,t,...a)}});
 const p=await ctx.newPage();
 await p.route('**/*',async r=>{const u=new URL(r.request().url());
  if(u.hostname==='unpkg.com')return r.fulfill({body:LIB,contentType:'application/javascript'});
  if(u.hostname==='fonts.googleapis.com')return r.fulfill({body:F.css,contentType:'text/css'});
  if(u.hostname==='tides.test'){if(F.files[u.pathname])return r.fulfill({body:fs.readFileSync(F.files[u.pathname]),contentType:'font/woff2'});
   const rel=decodeURIComponent(u.pathname).replace(/^\//,'');const f=path.join(ROOT,rel);if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(variant==='mock'&&rel==='tides.html')body=body.toString().replace('</body>','<style>'+VCSS+'</style><script>'+VJS+'</script>\n</body>');
   return r.fulfill({body,contentType:T[path.extname(rel)]||'application/octet-stream'});}
  return r.abort();});
 await p.goto('http://tides.test/tides.html');await p.waitForFunction(()=>window.TIDES&&TIDES.state().three!=='starting',null,{timeout:60000});
 if(!nogl)await p.waitForFunction(()=>!Object.values(TIDES.state().images).includes('loading'),null,{timeout:60000}).catch(()=>{});await p.waitForTimeout(1500);
 const cam=await p.evaluate(()=>{const g=document.getElementById('td-view-ctl'),r=g.getBoundingClientRect();return {hiddenAttr:g.hidden,display:getComputedStyle(g).display,w:Math.round(r.width),h:Math.round(r.height),
  buttonsRendered:[...g.querySelectorAll('button')].map(x=>x.getBoundingClientRect().height>0),three:TIDES.state().three,
  slider:Math.round(document.getElementById('td-slider').getBoundingClientRect().height),
  minButtonH:Math.min(...[...document.querySelectorAll('.td-ctl button')].filter(x=>x.offsetParent).map(x=>Math.round(x.getBoundingClientRect().height))),
  minRadioLabelH:Math.min(...[...document.querySelectorAll('.td-modes label')].map(x=>Math.round(x.getBoundingClientRect().height))),
  radioInput:Math.round(document.querySelector('.td-modes input').getBoundingClientRect().height),
  handle:(()=>{const x=document.getElementById('td-handle');return x.hidden?null:Math.round(x.getBoundingClientRect().height)})()}});
 await p.evaluate(()=>{const s=document.createElement('span');s.id='kb-sentinel';s.tabIndex=-1;document.getElementById('td-h').before(s);s.focus();});
 const fwd=[];for(let i=0;i<40;i++){await p.keyboard.press('Tab');const s=await p.evaluate(stop);if(!s.inMain)break;fwd.push(s);}
 const back=[];await p.evaluate(()=>{const s=document.createElement('span');s.id='kb-end';s.tabIndex=-1;document.querySelector('main').append(s);s.focus();});
 for(let i=0;i<40;i++){await p.keyboard.press('Shift+Tab');const s=await p.evaluate(stop);if(!s.inMain)break;back.push(s);}
 // checked-state step: arrow within the radio group moves selection (native), then restore
 out[`${variant}${nogl?'-no3d':''} ${w}x${h}`]={camera:cam,forward:fwd,backward:back};await ctx.close();console.error(variant,nogl,w,fwd.length,back.length);}
fs.writeFileSync(OUTF,JSON.stringify(out,null,1));await b.close();})();
