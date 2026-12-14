const { chromium } = require('playwright'); const fs=require('fs');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js','utf8');
const B='http://127.0.0.1:8899/', O='/home/claude/uw/crops/';
(async()=>{ const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const ctx=await b.newContext({viewport:{width:1440,height:900}});
 await ctx.route('**/unpkg.com/**', r=>r.fulfill({status:200,contentType:'application/javascript',body:GLOBE_JS}));
 await ctx.route('**/fonts.googleapis.com/**', r=>r.fulfill({status:200,contentType:'text/css',body:''}));
 await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.googleapis\.com)/, r=>r.abort());
 const p=await ctx.newPage(); const log=[];
 async function shot(sel,name){ try{ const el=await p.$(sel); if(!el){log.push(name+': no '+sel);return;} await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(800); await el.screenshot({path:O+name+'.png'}); log.push(name+': ok'); }catch(e){log.push(name+': '+e.message.slice(0,80));} }
 await p.goto(B+'signals.html#swell'); await p.waitForTimeout(1500); await p.click('#sw-open'); await p.waitForTimeout(3500); await shot('#swell','sig-swell');
 await p.goto(B+'signals.html#seismic'); await p.waitForTimeout(1500); await p.click('#ss-open'); await p.waitForTimeout(3500); await shot('#seismic','sig-seismic');
 await p.goto(B+'signals.html#ionosphere'); await p.waitForTimeout(1500); await p.click('#io-open'); await p.waitForTimeout(3000); await shot('#ionosphere','sig-iono');
 await p.goto(B+'signals.html'); await p.waitForTimeout(1500); await p.click('#ov-open').catch(()=>{}); await p.waitForTimeout(2500); await shot('#overview','sig-overview');
 await p.goto(B+'tides.html'); await p.waitForTimeout(4000); await shot('canvas','tides-canvas');
 await p.goto(B+'moon.html'); await p.waitForTimeout(5000); await shot('#mg-globe, #moonglobe, .mg-stage, canvas','moon-globe');
 await p.goto(B+'sun.html'); await p.waitForTimeout(5000); await shot('canvas','sun-globe');
 await p.goto(B+'animals.html'); await p.waitForTimeout(4000); await p.click('[id^="tgl-zebra"]').catch(e=>log.push('zebra click '+e.message.slice(0,60))); await p.waitForTimeout(5000); await p.screenshot({path:O+'animals-zebra-full.png'}); log.push('animals full');
 console.log(log.join('\n')); await b.close(); })();
