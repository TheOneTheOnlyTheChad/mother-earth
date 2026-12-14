// Renders the rev 2 mockups: 8 pages × 3 widths, plus chooser-open states at phone width; reports page overflow and clipped elements.
const { chromium } = require('playwright'); const O='/home/claude/uw/mock/renders/'; require('fs').mkdirSync(O,{recursive:true});
(async()=>{ const b=await chromium.launch(); const rep=[];
 const jobs=[]; for (const pg of ['index','timeline','moon','sun','tides','animals','signals','sources']) for (const w of [[1440,900,'desktop'],[1024,768,'intermediate'],[390,844,'phone']]) jobs.push([pg,...w]);
 for (const pg of ['index-open','moon-open','animals-open','signals-open']) jobs.push([pg,390,844,'phone']);
 for (const [pg,w,h,l] of jobs) { const p=await b.newPage({viewport:{width:w,height:h}}); await p.route('**/fonts.googleapis.com/**',r=>r.abort());
   await p.goto('file:///home/claude/uw/mock/'+pg+'.html'); await p.waitForTimeout(200);
   const m=await p.evaluate(()=>({ov:document.documentElement.scrollWidth-document.documentElement.clientWidth, clipped:[...document.querySelectorAll('.btn,.sw,.radio,.subj,.tabs a,.secbar a,.chip')].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth+1).map(e=>e.textContent.trim().slice(0,30))}));
   await p.screenshot({path:`${O}${pg}-${l}.jpg`, type:'jpeg', quality:82, fullPage: !pg.endsWith('-open')});
   rep.push(`${pg} ${l} overflow=${m.ov} clipped=${m.clipped.length}${m.clipped.length? ' '+JSON.stringify(m.clipped.slice(0,4)):''}`); await p.close(); }
 console.log(rep.join('\n')); await b.close(); })();
