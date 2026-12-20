// rev 3: late-host cases in the browser. The page loads released (no bootstrap); the visitor state is set; then the mock host is
// injected. Records host state, module state before/after, and whether the focused control is still focused and visible.
const fs=require('fs');const H=require('./harness.cjs');const [ROOT,OUT]=process.argv.slice(2);
const MJS=fs.readFileSync(__dirname+'/mock/animals-viewer.mock.js.txt','utf8'),MCSS=fs.readFileSync(__dirname+'/mock/animals-viewer.mock.css.txt','utf8');
const Z='zebra-botswana-Z3866',S='white-shark-sa-118845';
const CASES=[
 ['zebra switch focused, empty fragment','',async p=>p.focus('#tgl-'+Z),'skip'],
 ['shark switch focused, #journey=zebra','#journey='+Z,async p=>p.focus('#tgl-'+S),'skip'],
 ['matching deep link: #journey=zebra, zebra switch focused by released reveal','#journey='+Z,async p=>{},'start'],
 ['#journey=zebra, focus moved to a card link','#journey='+Z,async p=>p.focus('#'+Z+' a.an-go'),'skip'],
 ['zebra switched on (no fragment)','',async p=>{await p.click('#tgl-'+Z);await p.waitForFunction(()=>ME.journey.state().status==='ready');await p.evaluate(()=>document.activeElement.blur())},'skip'],
 ['corridor switched on','',async p=>{await p.click('#cor-tgl');await p.waitForFunction(()=>ME.corridor.state().on&&ME.corridor.state().status!=='loading');await p.evaluate(()=>document.activeElement.blur())},'skip'],
 ['census detail open','',async p=>{await p.click('#cen-card-1');await p.evaluate(()=>document.activeElement.blur())},'skip'],
 ['nothing touched, no fragment','',async p=>{},'start']];
(async()=>{const b=await H.launch();const out=[];
for(const [name,hash,prep,expect] of CASES){const {ctx,p}=await H.open(b,ROOT,{w:1440,h:900,mock:false,url:'animals.html'+hash});await H.settle(p);await p.waitForTimeout(1200);await prep(p);await p.waitForTimeout(300);
 const mod=()=>p.evaluate(()=>{const J=ME.journey.state(),C=ME.corridor.state(),N=ME.census.state();const a=document.activeElement;return {journey:[J.choice,J.status],corridor:[C.on,C.status],censusOpen:N.open,focus:a===document.body?'BODY':(a.id||a.className||a.tagName),focusVisible:a===document.body?null:a.checkVisibility()}});
 const before=await mod();await p.addStyleTag({content:MCSS});await p.addScriptTag({content:MJS});await p.waitForTimeout(400);const after=await mod();
 const host=await p.evaluate(()=>({state:__anv.state,why:__anv.why,tiles:document.querySelectorAll('.anv-tile').length}));
 const got=host.state==='on'?'start':host.state==='skipped'?'skip':host.state;const same=JSON.stringify(before)===JSON.stringify(after);
 out.push({case:name,expect,got,pass:got===expect&&same,host,before,after,moduleStateAndFocusUnchanged:same});await ctx.close();console.error(name,expect,got,same);}
fs.writeFileSync(OUT+'/late-host-rev3.json',JSON.stringify(out,null,1));await b.close();})();
