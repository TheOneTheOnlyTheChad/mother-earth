// shared harness (rev 2): opens animals.html with the mock host loaded by a bootstrap appended after the released scripts,
// as the proposal places it (no SRI in the container). Options: mock (true|false), nogl, tamper ('catalog'|'census'), noIO, log (request list).
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const route=require('./serve.cjs');
const MJS=fs.readFileSync(__dirname+'/../../2026-12-20-animals-layout-assessment/scripts/mock/animals-viewer.mock.js.txt','utf8'),MCSS=fs.readFileSync(__dirname+'/../../2026-12-20-animals-layout-assessment/scripts/mock/animals-viewer.mock.css.txt','utf8');
const launch=()=>chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
async function open(b,ROOT,{w,h,mock=true,nogl=false,tamper=null,noIO=false,url='animals.html',lateMs=0}={}){
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<768});
 if(nogl)await ctx.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:g.call(this,t,...a)}});
 if(noIO)await ctx.addInitScript(()=>{delete window.IntersectionObserver});
 const extra={'/anv.css':MCSS,'/anv.js':MJS};
 let html=fs.readFileSync(path.join(ROOT,'animals.html'),'utf8');
 if(mock&&!lateMs)html=html.replace('</body>','<link rel="stylesheet" href="/anv.css"><script src="/anv.js"></script>\n</body>');
 extra['/animals.html']=html;
 if(tamper==='catalog'){const p=path.join(ROOT,'assets/animals/journeys-R1.catalog.json');extra['/assets/animals/journeys-R1.catalog.json']=fs.readFileSync(p,'utf8').replace('Dated archive records.','Dated archive records!');}
 if(tamper==='census'){const p=path.join(ROOT,'assets/animals/populations-R1.catalog.json');extra['/assets/animals/populations-R1.catalog.json']=fs.readFileSync(p,'utf8')+' ';}
 const p=await ctx.newPage();const reqs=[];p.on('request',r=>{const u=new URL(r.url());reqs.push([Date.now(),u.hostname,u.pathname])});
 await p.route('**/*',route(ROOT,extra));await p.goto('https://animals.test/'+url);
 if(mock&&lateMs){await p.waitForTimeout(lateMs);await p.addStyleTag({content:MCSS});await p.addScriptTag({content:MJS});}
 return {ctx,p,reqs};}
const settle=p=>p.waitForFunction(()=>window.ME&&ME.census&&ME.census.state().status!=='loading'&&ME.corridor.state().facts!=='loading'&&ME.animalsGlobe.state().globe!=='starting',null,{timeout:60000}).catch(()=>{});
const geom=p=>p.evaluate(()=>{const R=s=>{const e=typeof s==='string'?document.querySelector(s):s;if(!e)return null;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return null;return {top:Math.round(r.top+scrollY),h:Math.round(r.height),left:Math.round(r.left),w:Math.round(r.width)}};
 const S={globeBox:'#an-globe-box',globeCanvas:'#an-globe canvas',backdrop:'#an-backdrop',replay:'#replay',legend:'#cor-legend',jump:'.an-toswitches',integrity:'#an-integrity',tiles:'.anv-tiles',insp:'.anv-insp',panel:'#an-panel',corPanel:'#cor-panel',corTgl:'#cor-tgl',read:'.anv-read',doc:'.an-doc',census:'#an-census',introP:'#journeys + p',experimental:'#an-experimental',replayTime:'#replay-time'};
 const o={};for(const [k,s] of Object.entries(S))o[k]=R(s);
 o.chosenSwitch=R(document.querySelector('.an-sw:not(.anv-x) .an-tgl'));o.chosenCard=R(document.querySelector('.an-study:not(.anv-x)'));
 o.tiles_=[...document.querySelectorAll('.anv-tile')].map(t=>{const r=t.getBoundingClientRect();return {s:t.dataset.s,top:Math.round(r.top+scrollY),h:Math.round(r.height),name:t.querySelector('.anv-n').textContent,meta:t.querySelector('.anv-m').textContent,st:t.dataset.st,pressed:t.getAttribute('aria-pressed')}});
 o.page=document.documentElement.scrollHeight;o.scrollY=Math.round(scrollY);o.vh=innerHeight;
 o.globeState=ME.animalsGlobe.state().globe;o.journey=ME.journey.state().status;o.corridor=ME.corridor.state().status;o.census=ME.census.state().status;o.host=window.__anv?{state:__anv.state,why:__anv.why,sel:__anv.sel}:null;
 o.focus=document.activeElement?(document.activeElement.id||document.activeElement.className||document.activeElement.tagName):null;return o;});
module.exports={launch,open,settle,geom};
