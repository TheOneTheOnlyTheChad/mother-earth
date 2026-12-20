// Tab and Shift+Tab through the page (released, or with the mockup host) and list each stop; first 40 stops from the top
const {chromium}=require('playwright');const fs=require('fs');const route=require('./serve.cjs');const [ROOT,OUT]=process.argv.slice(2);
const MJS=fs.readFileSync(__dirname+'/mock/rev1/animals-viewer.mock.js.txt','utf8'),MCSS=fs.readFileSync(__dirname+'/mock/rev1/animals-viewer.mock.css.txt','utf8');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const res={};
for(const [w,h] of [[1440,900],[390,844]])for(const mock of [false,true])for(const sel of (mock?[null,'zebra-botswana-Z3866']:[null])){
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<768});const p=await ctx.newPage();await p.route('**/*',route(ROOT,{'/anv.css':MCSS}));await p.goto('https://animals.test/animals.html');
 await p.waitForFunction(()=>window.ME&&ME.census&&ME.census.state().status!=='loading'&&ME.corridor.state().facts!=='loading',null,{timeout:60000}).catch(()=>{});await p.waitForTimeout(1500);
 if(mock){await p.addStyleTag({url:'/anv.css'});await p.addScriptTag({content:MJS});if(sel)await p.evaluate(id=>__anv.select(id),sel);}
 await p.evaluate(()=>{document.activeElement&&document.activeElement.blur();window.scrollTo(0,0)});
 const stops=[];for(let i=0;i<40;i++){await p.keyboard.press('Tab');stops.push(await p.evaluate(()=>{const e=document.activeElement;const r=e.getBoundingClientRect();const lab=(e.getAttribute('aria-label')||e.textContent||e.id||'').trim().replace(/\s+/g,' ').slice(0,48);
  const cs=getComputedStyle(e);return `${e.tagName.toLowerCase()}${e.id?'#'+e.id:''}${e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:''} "${lab}" y=${Math.round(r.top+scrollY)} vis=${r.width>0&&r.height>0&&cs.visibility!=='hidden'}`}));}
 res[`${w}-${mock?'mockB':'released'}-${sel||'overview'}`]=stops;await ctx.close();}
fs.writeFileSync(OUT+'/keyboard-first40.json',JSON.stringify(res,null,1));await b.close();})();
