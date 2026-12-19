const { chromium } = require('playwright'); const fs=require('fs');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
(async()=>{ const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}); const out={};
for (const [name, base, noIO] of [['main', 'http://127.0.0.1:8901', false], ['main-noIO', 'http://127.0.0.1:8901', true], ['candidate-noIO', 'http://127.0.0.1:8899', true], ['candidate-IO', 'http://127.0.0.1:8899', false]]) {
 const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}); await ctx.route(/fonts\.googleapis/,r=>r.abort());
 let rel; const gate=new Promise(r=>rel=r);
 await ctx.route('**/unpkg.com/globe.gl**',async r=>{await gate; r.fulfill({status:200,contentType:'application/javascript',body:GLOBE_JS});});
 await ctx.route('https://mother-earth.chadoberholzer.workers.dev/**',r=>r.fulfill({status:404,headers:{'access-control-allow-origin':'*'},body:''}));
 const p=await ctx.newPage(); if (noIO) await p.addInitScript(()=>{delete window.IntersectionObserver;});
 await p.goto(base+'/sun.html',{waitUntil:'domcontentloaded'}); await p.waitForSelector('.st-tile[data-v="parker"]'); await p.evaluate(()=>document.querySelector('.st-tile[data-v="parker"]').click());
 rel(); await p.waitForFunction(()=>document.getElementById('sg-globe').dataset.ready==='1',null,{timeout:30000}); await p.waitForTimeout(800);
 await p.evaluate(()=>{document.querySelector('.st-tile[data-v="reference"]').click(); document.getElementById('sg-globe').scrollIntoView({block:'center'});}); 
 const series=[]; for (const ms of [50,200,800,2000]) { await p.waitForTimeout(ms - (series.length? [50,200,800,2000][series.length-1]:0)); series.push(await p.evaluate(ms=>{const c=document.querySelector('#sg-globe canvas'), el=document.getElementById('sg-globe'); return {ms, cw:c&&c.clientWidth, ch:c&&c.clientHeight, ew:el.clientWidth, eh:el.clientHeight, vis:c&&c.style.visibility};}, ms)); }
 out[name]=series; await ctx.close(); }
console.log(JSON.stringify(out,null,0)); await b.close(); })();
