const {chromium,serve,route}=require('./lib.cjs'); const {CSS8}=require('./proto.cjs');
const PAGES=['index','timeline','moon','sun','tides','animals','signals','sources'];
const W=[320,340,341,360,375,390,401,412,420,430,480,481,539,540,600,667,720,721,768,800,820,844,900,932,960,1023,1024,1101,1180,1199,1200,1279,1280,1365,1366,1440,1920];
(async()=>{ const b=await chromium.launch(); const bad={}; const seen={}; let n=0;
 for(const mode of ['today','proposal']) for(const fonts of ['real','fallback']){ const {s,base}=await serve(mode==='today'?{}:{eight:true,css:CSS8});
  for(const f of PAGES) for(const w of W){ const p=await b.newPage({viewport:{width:w,height:800}}); await route(p,fonts); await p.goto(base+f+'.html',{waitUntil:'domcontentloaded'}); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(60); n++;
   const m=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect(),q=s=>document.querySelector(s),t=q('.tabs'),as=[...t.querySelectorAll('a')],mb=R(q('.menu>button')),hd=R(q('header.top')),h=q('.top h1'),c=q('.top .clock');const vis=e=>!!e&&R(e).width>0&&R(e).height>0;const pr=q('.top .promise');const ps=pr&&(pr.querySelector('span')||pr);
     const hit=(a,b)=>a.left<b.right-.5&&b.left<a.right-.5&&a.top<b.bottom-.5&&b.top<a.bottom-.5;
     return {sw:document.documentElement.scrollWidth-innerWidth,menu:mb.right-innerWidth,out:as.filter(a=>R(a).left<hd.left-.5||R(a).right>R(t).right+.5||R(a).bottom>hd.bottom+.5).length,clip:as.filter(a=>a.scrollWidth>a.clientWidth+1).length,ov:[q('.menu>button'),h,c&&vis(c)?c:null].filter(Boolean).some(e=>hit(R(e),R(t))),h1cut:h.scrollWidth>h.clientWidth+1,hh:hd.height,fs:parseFloat(getComputedStyle(as[0]).fontSize),minW:Math.min(...as.map(a=>R(a).width)),minH:Math.min(...as.map(a=>R(a).height)),prom:vis(ps),rows:new Set(as.map(a=>Math.round(R(a).top))).size}});
   const e=[]; if(m.sw>0&&!(f==='sources'&&w===320)) e.push('scroll+'+m.sw); if(m.menu>.5) e.push('menu+'+Math.round(m.menu)); if(m.out) e.push('out'+m.out); if(m.clip) e.push('clip'+m.clip); if(m.ov) e.push('overlap'); if(m.h1cut) e.push('h1cut');
   if(e.length)(bad[mode+' '+fonts]??=[]).push(`${f}${w}:${e.join('/')}`);
   if(f==='index') (seen[mode+' '+fonts]??=[]).push([w,m.hh,m.rows,m.fs,+m.minW.toFixed(0),m.minH,m.prom?1:0].join('|')); await p.close(); }
  s.close(); }
 console.log(n,'loads'); for(const k of ['today real','today fallback','proposal real','proposal fallback']){ console.log('\n'+k,'problems:',bad[k]?bad[k].length+' '+bad[k].join(' '):'none'); console.log(' index w|header|rows|font|minTabW|minTabH|promise'); console.log(' '+seen[k].join('  ')); }
 await b.close(); })();
