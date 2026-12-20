// preview screenshots: the actual preview page (animals.html with its bootstrap) and ?design=full, in the container
const fs=require('fs');const H=require('./harness.cjs');const [ROOT,OUT]=process.argv.slice(2);
const T=s=>['click',`.anv-tile[data-s="${s}"]`];const Z='zebra-botswana-Z3866',S='white-shark-sa-118845';
const F=[
 {id:'P01-1440-overview',w:1440,h:900},{id:'P02-1440-zebra-on',w:1440,h:900,act:[T(Z),['click','#tgl-'+Z],['waitJ'],['top']]},
 {id:'P03-1440-corridor-with-zebra',w:1440,h:900,act:[T(Z),['click','#tgl-'+Z],['waitJ'],T('corridor'),['click','#cor-tgl'],['waitC'],['top']]},
 {id:'P04-1440-census',w:1440,h:900,act:[T('census'),['top']]},{id:'P05-1280x800-zebra-on',w:1280,h:800,act:[T(Z),['click','#tgl-'+Z],['waitJ'],['top']]},
 {id:'P06-1024x768-zebra',w:1024,h:768,act:[T(Z),['top']]},{id:'P07-768-overview',w:768,h:1024},
 {id:'P08-390-overview',w:390,h:844},{id:'P09-390-zebra-full',w:390,h:844,act:[T(Z),['top']],full:true},{id:'P10-390-zebra-on',w:390,h:844,act:[T(Z),['click','#tgl-'+Z],['waitJ']]},
 {id:'P11-390-shark-full',w:390,h:844,act:[T(S),['top']],full:true},{id:'P12-360-overview',w:360,h:780},
 {id:'P13-1440-nogl-shark',w:1440,h:900,nogl:true,act:[T(S),['top']]},{id:'P14-390-nogl',w:390,h:844,nogl:true},
 {id:'P15-1440-full-page-overview',w:1440,h:900,full:true},
 {id:'R1-1440-design-full',w:1440,h:900,url:'animals.html?design=full'},{id:'R2-390-design-full',w:390,h:844,url:'animals.html?design=full'}];
(async()=>{const b=await H.launch();const res={};
for(const fr of F){const {ctx,p}=await H.open(b,ROOT,{...fr,mock:false});await H.settle(p);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1500);
 for(const a of fr.act||[]){if(a[0]==='click')await p.click(a[1]);if(a[0]==='waitJ')await p.waitForFunction(()=>ME.journey.state().status==='ready',null,{timeout:30000}).catch(()=>{});
  if(a[0]==='waitC')await p.waitForFunction(()=>ME.corridor.state().on&&ME.corridor.state().status!=='loading',null,{timeout:30000}).catch(()=>{});if(a[0]==='top')await p.evaluate(()=>scrollTo(0,0));}
 await p.waitForTimeout(2000);const g=await H.geom(p);res[fr.id]=g;await p.screenshot({path:`${OUT}/${fr.id}.png`,fullPage:!!fr.full});await ctx.close();console.error(fr.id,g.host&&g.host.state,g.page);}
fs.writeFileSync(`${OUT}/preview-layout.json`,JSON.stringify(res,null,1));await b.close();})();
