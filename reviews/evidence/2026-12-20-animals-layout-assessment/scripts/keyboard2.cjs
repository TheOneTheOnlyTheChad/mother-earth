// rev 2: full Tab traversal from the top until focus wraps (max 140 stops), then Shift+Tab back; released vs mock (overview, zebra chosen)
const fs=require('fs');const H=require('./harness.cjs');const [ROOT,OUT]=process.argv.slice(2);
(async()=>{const b=await H.launch();const res={};
for(const [w,h] of [[1440,900],[390,844]])for(const [mock,sel] of [[false,null],[true,null],[true,'zebra-botswana-Z3866']]){
 const {ctx,p}=await H.open(b,ROOT,{w,h,mock});await H.settle(p);await p.waitForTimeout(1500);if(sel)await p.evaluate(s=>__anv.choose(s),sel);
 await p.evaluate(()=>{document.activeElement&&document.activeElement.blur();scrollTo(0,0)});
 const id=()=>p.evaluate(()=>{const e=document.activeElement;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return {k:(e.id||'')+'|'+(e.className&&typeof e.className==='string'?e.className.split(' ')[0]:'')+'|'+(e.getAttribute('href')||'')+'|'+(e.textContent||'').trim().slice(0,30),vis:r.width>0&&r.height>0&&cs.visibility!=='hidden'&&e.checkVisibility(),ring:cs.outlineStyle!=='none'||cs.boxShadow!=='none'}});
 const fwd=[];for(let i=0;i<140;i++){await p.keyboard.press('Tab');const s=await id();if(s.k.startsWith('|')&&s.k.includes('BODY'))break;if(fwd.length&&s.k===fwd[0].k)break;fwd.push(s);}
 await p.evaluate(()=>{document.activeElement&&document.activeElement.blur();scrollTo(0,0)});const back=[];for(let i=0;i<140;i++){await p.keyboard.press('Shift+Tab');const s=await id();if(s.k.includes('BODY'))continue;if(back.length&&s.k===back[0].k)break;back.push(s);if(back.length>=fwd.length)break;}
 const rev=fwd.map(x=>x.k).reverse();
 res[`${w}-${mock?'mock':'released'}-${sel||'overview'}`]={fwdAll:fwd.map(x=>x.k),backAll:back.map(x=>x.k),stops:fwd.length,invisible:fwd.filter(x=>!x.vis).map(x=>x.k),reverseMatches:JSON.stringify(back.map(x=>x.k))===JSON.stringify(rev),first14:fwd.slice(0,14).map(x=>x.k)};
 await ctx.close();console.error(w,mock,sel,fwd.length);}
fs.writeFileSync(OUT+'/keyboard-rev2.json',JSON.stringify(res,null,1));
for(const [k,v] of Object.entries(res))console.log(k,'stops',v.stops,'invisible',v.invisible.length,'reverse',v.reverseMatches);await b.close();})();
