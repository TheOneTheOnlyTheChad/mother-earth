const { chromium } = require('playwright');
const O='/home/claude/uw/mock/png/'; require('fs').mkdirSync(O,{recursive:true});
(async()=>{ const b=await chromium.launch();
 for (const pg of ['index','timeline','moon','sun','tides','animals','signals','sources'])
  for (const [w,h,l] of [[1440,900,'desktop'],[1024,768,'intermediate'],[390,844,'phone']]) {
   const p=await b.newPage({viewport:{width:w,height:h}}); await p.route('**/fonts.googleapis.com/**',r=>r.abort());
   await p.goto('file:///home/claude/uw/mock/'+pg+'.html'); await p.waitForTimeout(300);
   const ov=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
   await p.screenshot({path:`${O}${pg}-${l}.png`, fullPage:true});
   console.log(pg,l,'overflow',ov); await p.close(); }
 await b.close(); })();
