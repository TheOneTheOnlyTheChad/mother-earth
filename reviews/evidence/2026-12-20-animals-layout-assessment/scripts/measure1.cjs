// released Animals page: layout at 9 viewports (+2 without WebGL), then one journey on and the corridor on at 3 widths.
const {chromium}=require('playwright');const fs=require('fs');const route=require('./serve.cjs');
const ROOT=process.argv[2],OUT=process.argv[3];
const VPS=[[360,780],[390,844],[600,844],[768,1024],[900,900],[1024,768],[1280,800],[1440,900],[1920,1080]];
const SEL={header:'header.top',top:'.an-top',stage:'#an-stage',globe:'#an-globe-box',backdrop:'#an-backdrop',status:'#an-status',toswitches:'.an-toswitches',replay:'#replay',panel:'#an-panel',sw1:'#tgl-zebra-botswana-Z3866',sw4:'#tgl-waved-albatross-galapagos-3275-30662',cor:'#cor-panel',corTgl:'#cor-tgl',corLegend:'#cor-legend',census:'#an-census',cenGrid:'#cen-grid',penguinAssess:'#as-penguin',doc:'.an-doc',zebra:'#zebra-botswana-Z3866',shark:'#white-shark-sa-118845',fkw:'#false-killer-whale-hawaii-98364',alb:'#waved-albatross-galapagos-3275-30662',replayTime:'#replay-time'};
const measure=p=>p.evaluate(S=>{const R=s=>{const e=document.querySelector(s);if(!e||e.hidden&&!e.getClientRects().length)return null;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return null;return {top:Math.round(r.top+scrollY),h:Math.round(r.height),left:Math.round(r.left),w:Math.round(r.width)}};
 const o={};for(const [k,s] of Object.entries(S))o[k]=R(s);o.page=document.documentElement.scrollHeight;o.scrollY=Math.round(scrollY);
 o.globeState=ME.animalsGlobe.state();delete o.globeState.view;o.journey={choice:ME.journey.state().choice,status:ME.journey.state().status};o.census=ME.census.state().status;
 o.headerSticky=getComputedStyle(document.querySelector('header.top')).position;return o;},SEL);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const res={released:{},nogl:{},on:{}};
const open=async(w,h,nogl)=>{const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<768});
 if(nogl)await ctx.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:g.call(this,t,...a)}});
 const p=await ctx.newPage();await p.route('**/*',route(ROOT));await p.goto('https://animals.test/animals.html');
 await p.waitForFunction(()=>window.ME&&ME.animalsGlobe&&ME.animalsGlobe.state().globe!=='starting'&&ME.census&&ME.census.state().status!=='loading',null,{timeout:60000}).catch(()=>{});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2500);return {ctx,p};};
for(const [w,h] of VPS){const {ctx,p}=await open(w,h);const m=await measure(p);m.vh=h;res.released[`${w}x${h}`]=m;
 if([1440,1024,768,390].includes(w)){await p.screenshot({path:`${OUT}/released-${w}x${h}-first.png`});await p.screenshot({path:`${OUT}/released-${w}x${h}-full.png`,fullPage:true});}
 await ctx.close();console.error('released',w,m.globeState.globe,m.census);}
for(const [w,h] of [[1440,900],[390,844]]){const {ctx,p}=await open(w,h,true);const m=await measure(p);m.vh=h;res.nogl[`${w}x${h}`]=m;await p.screenshot({path:`${OUT}/released-nogl-${w}x${h}-first.png`});await ctx.close();console.error('nogl',w,m.globeState.globe);}
for(const [w,h] of [[1440,900],[1024,768],[768,1024],[390,844]]){const {ctx,p}=await open(w,h);
 await p.click('#tgl-zebra-botswana-Z3866');await p.waitForFunction(()=>ME.journey.state().status==='ready',null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(1500);
 const m=await measure(p);m.vh=h;m.js=await p.evaluate(()=>({status:ME.journey.state().status,bar:ME.journey.state().bar}));res.on[`zebra-${w}x${h}`]=m;await p.screenshot({path:`${OUT}/released-zebra-on-${w}x${h}-viewport.png`});
 await p.evaluate(()=>scrollTo(0,0));await p.click('#cor-tgl',{timeout:5000}).catch(e=>console.error('cor',e.message));await p.waitForFunction(()=>ME.corridor.state().on&&ME.corridor.state().status!=='loading',null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(2500);
 const m2=await measure(p);m2.vh=h;m2.cor=await p.evaluate(()=>{const s=ME.corridor.state();return {status:s.status,on:s.on,pic:s.pic.status}});res.on[`zebra+corridor-${w}x${h}`]=m2;await p.screenshot({path:`${OUT}/released-zebra-corridor-${w}x${h}-viewport.png`});
 await ctx.close();console.error('on',w,m.js.status,m2.cor.status);}
fs.writeFileSync(`${OUT}/released-layout.json`,JSON.stringify(res,null,1));await b.close();})();
