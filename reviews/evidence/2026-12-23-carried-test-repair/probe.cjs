// which file throws on the 11 Nov page, with today's assets and with that commit's own assets
const {chromium}=require('playwright');const cp=require('child_process'),fs=require('fs');
const BASE='http://127.0.0.1:8899',git=f=>cp.execFileSync('git',['show','0386058:'+f],{maxBuffer:64<<20,stdio:['ignore','pipe','ignore']});
const G=fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js','utf8');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const mode of ['mixed (as the suite does)','all files from 0386058']){const ctx=await b.newContext({viewport:{width:1280,height:860}});const from={git:[],today:[]};
await ctx.route(BASE+'/**',r=>{const f=new URL(r.request().url()).pathname.slice(1);if(mode[0]==='a'||['index.html','app.js','sources.html'].includes(f)){try{const body=git(f);from.git.push(f);return r.fulfill({status:200,contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream',body})}catch(e){return r.fulfill({status:404,body:''})}}from.today.push(f);r.continue()});
await ctx.route('**/unpkg.com/globe.gl**',r=>r.fulfill({status:200,contentType:'application/javascript',body:G}));
await ctx.route(/googleapis|gibs|workers\.dev/,r=>r.abort());
const p=await ctx.newPage(),e=[];p.on('pageerror',x=>e.push(x.stack.split('\n').slice(0,3).join(' <- ')));await p.goto(BASE+'/index.html');await p.waitForTimeout(3000);
console.log(mode,'\n  errors:',e,'\n  from commit:',from.git.join(' '),'\n  from today:',from.today.join(' '));await ctx.close()}
// Sources page: which text nodes trip the pattern, and are they authored prose?
const ctx=await b.newContext();await ctx.route(/googleapis|workers\.dev/,r=>r.abort());const p=await ctx.newPage();await p.goto(BASE+'/sources.html');await p.waitForTimeout(2500);
console.log('Sources matches:',await p.evaluate(async()=>{const stat=new DOMParser().parseFromString(await (await fetch('sources.html')).text(),'text/html');const nodes=d=>{const o=[],w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(!/SCRIPT|STYLE/.test(n.parentElement.tagName))o.push(n.nodeValue);return o};const S=new Set(nodes(stat));const live=nodes(document);const bad=live.filter(t=>/undefined|NaN|last sample 0/i.test(t));return{matching_nodes:bad.length,also_in_static_html:bad.filter(t=>S.has(t)).length,not_static:bad.filter(t=>!S.has(t)).map(t=>t.slice(0,200)),inner:(document.body.innerText.match(/undefined|NaN|last sample 0/gi)||[]).reduce((a,m)=>(a[m]=(a[m]||0)+1,a),{})}}));
await b.close()})();
