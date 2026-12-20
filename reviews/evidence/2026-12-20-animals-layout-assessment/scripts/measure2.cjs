const {chromium}=require('playwright');const fs=require('fs');const route=require('./serve.cjs');const ROOT=process.argv[2],OUT=process.argv[3];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const res={};
for(const [w,h] of [[1440,900],[390,844]]){const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<768});const p=await ctx.newPage();await p.route('**/*',route(ROOT));await p.goto('https://animals.test/animals.html');
await p.waitForFunction(()=>ME.census.state().status!=='loading'&&ME.corridor.state().facts!=='loading',null,{timeout:60000}).catch(()=>{});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(3000);
res[w]=await p.evaluate(()=>{const H=e=>e?Math.round(e.getBoundingClientRect().height):null;const o={rows:{},cor:{},cards:{},census:{},tabStops:0};
 for(const r of document.querySelectorAll('#an-panel .an-sw')){const id=r.dataset.journey;o.rows[id]={row:H(r),head:H(r.querySelector('.an-sw-h')),tgl:H(r.querySelector('.an-tgl')),cav:H(r.querySelector('.cav')),obs:H(r.querySelector('.obs')),more:H(r.querySelector('.an-more'))};}
 o.panelHead=H(document.querySelector('#an-group-h'))+H(document.querySelector('#an-group-note'));
 o.cor={card:H(document.querySelector('#cor-card')),about:H(document.querySelector('#cor-about')),tgl:H(document.querySelector('#cor-tgl')),cav:H(document.querySelector('#cor-ev')),obs:H(document.querySelector('#cor-obs')),head:H(document.querySelector('#cor-h'))+H(document.querySelector('#cor-group-note'))};
 o.corAboutText=document.querySelector('#cor-about').textContent.length;
 for(const c of document.querySelectorAll('.an-study')){const id=c.id;o.cards[id]={card:H(c),facts:H(c.querySelector('[data-f=facts]')),assess:H(c.querySelector('.an-assess')),ctx:H(c.querySelector('.an-ctx'))};}
 o.census={sec:H(document.querySelector('#an-census')),grid:H(document.querySelector('#cen-grid')),intro:H(document.querySelector('#cen-intro')),dates:H(document.querySelector('#cen-dates')),source:H(document.querySelector('#cen-source')),cards:document.querySelectorAll('#cen-grid button, #cen-grid a').length};
 o.penguinAssess=H(document.querySelector('#as-penguin'));o.docIntro=['#journeys','#an-archive','#an-experimental'].map(s=>H(document.querySelector(s)));
 o.focusables=[...document.querySelectorAll('a[href],button,input,select,[tabindex]')].filter(e=>!e.disabled&&e.offsetParent!==null&&e.tabIndex>=0).length;return o;});
await ctx.close();}
fs.writeFileSync(OUT+'/released-parts.json',JSON.stringify(res,null,1));console.log(JSON.stringify(res,null,0).slice(0,4000));await b.close();})();
