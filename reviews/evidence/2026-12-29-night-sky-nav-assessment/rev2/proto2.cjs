// Rev 2 prototype. CSS goes at the end of style.css; SNIP goes after </header> on the eight shared pages. Nothing here is in the site.
const {add8}=require('./lib.cjs'), ns=require('./ns.cjs');
const CSS2=`
/* NIGHTSKY-NAV:BEGIN */
.menu ul{max-height:calc(100vh - 64px);max-height:calc(100dvh - 64px - env(safe-area-inset-bottom,0px));overflow-y:auto;overscroll-behavior:contain}
@media (min-width:540px) and (max-width:1023.98px){
  :root{--header:94px}
  .top{display:grid;grid-template-columns:minmax(0,1fr) auto auto;grid-template-areas:"t c m" "v v v";grid-template-rows:44px 44px;column-gap:10px;row-gap:2px;padding-top:2px;padding-bottom:2px;align-items:center}
  .top h1{grid-area:t;min-width:0;overflow:hidden}
  .top .promise{display:none}
  .top .clock{grid-area:c} .top .menu{grid-area:m} .top .tabs{grid-area:v}
  .tabs a{flex:1;justify-content:center;min-height:44px;padding:0 3px;font-size:13px;letter-spacing:0}
}
@media (min-width:720.02px) and (max-width:1023.98px){.top h1{font-size:20px}.tabs a{font-size:14px;letter-spacing:.03em}}
@media (max-width:539.98px){
  :root{--header:140px}
  .top{grid-template-rows:44px 90px}
  .top .tabs{display:grid;grid-template-columns:repeat(4,auto)}
  .tabs a{padding:0 2px;font-size:13px;letter-spacing:0}
  .tabs a+a{border-left:0} .tabs a:not(:nth-child(4n+1)){border-left:1px solid var(--line-strong)} .tabs a:nth-child(n+5){border-top:1px solid var(--line-strong)}
}
@media (min-width:1200px) and (max-width:1279.98px),(min-width:1366px) and (max-width:1699.98px){.tabs a{padding:0 5px}}
/* sticky header: jumps and keyboard focus stop below it */
@media (max-width:1023.98px){
  html:has(>:is(body.tl,body.craft,body.tides,body.signals)){scroll-padding-top:calc(var(--header) + 12px)}
  html:has(>:is(body.tl,body.craft,body.tides,body.signals)) *{scroll-margin-top:0!important}
}
/* short screens: headers scroll away */
@media (max-width:1023.98px) and (max-height:440px){
  html body:is(.tl,.craft,.tides,.signals) .top{position:relative}
  html:has(>:is(body.tl,body.craft,body.tides,body.signals)){scroll-padding-top:12px}
}
/* short, narrow screens: Earth now becomes an ordinary scrolling page */
@media (max-width:720.01px) and (max-height:440px){
  body.world{height:auto;overflow:auto;display:block}
  .centre{position:relative;inset:auto;height:max(200px,calc(100vh - 60px));height:max(200px,calc(100dvh - 60px))}
  #globe,.stage:has(.sheet.collapsed) #globe{bottom:0}
  .sheet,.sheet.collapsed{position:static;height:auto;transition:none}
  .sheet .scroll{overflow:visible;flex:none}
  .centre:not(:has(#globe canvas)){height:auto}
  .centre #globe:not(:has(canvas)){position:relative;height:auto;min-height:max(200px,calc(100vh - 60px));padding:112px 0 60px}
  #globe .globe-fail{position:static;height:auto}
  .persist,.stage:has(.sheet.collapsed) .persist,.bare-hint,.stage:has(.sheet.collapsed) .bare-hint{bottom:8px}
  .legend.open,.stage:has(.sheet.collapsed) .legend.open{max-height:min(calc(100% - 70px),calc(100vh - 24px))}
  .inspector,.stage:has(.sheet.collapsed) .inspector{max-height:min(calc(100% - 68px),calc(100vh - 24px))}
}
@media (forced-colors:active){.tabs a[aria-current="page"]{text-decoration:underline 3px;text-underline-offset:4px}}
/* NIGHTSKY-NAV:END */`;
const SNIP=`<script>/* NIGHTSKY-NAV */(m=>{const l=m.querySelector('ul'),b=m.querySelector('button'),c=()=>{l.classList.remove('open');b.setAttribute('aria-expanded','false')};m.addEventListener('focusout',e=>{if(e.relatedTarget&&!m.contains(e.relatedTarget))c()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&l.classList.contains('open')){e.stopPropagation();c();b.focus()}},true)})(document.querySelector('.menu'))</script>`;
const shared=h=>{ if(h.split('</header>').length!==2) throw new Error('one </header> expected'); return add8(h).replace('</header>',()=>'</header>\n'+SNIP); };
let night=ns.page;
const swap=(a,b)=>{ if(night.split(a).length!==2) throw new Error('night anchor: '+a.slice(0,40)); night=night.replace(a,()=>b); };
swap("z-index:50;display:none}","z-index:50;display:none;max-height:calc(100vh - 64px);max-height:calc(100dvh - 64px - env(safe-area-inset-bottom,0px));overflow-y:auto;overscroll-behavior:contain}");
swap("@media print{","@media(forced-colors:active){.tabs a[aria-current]{text-decoration:underline 3px;text-underline-offset:4px}}\n@media print{");
night=night.replace('max-width:1023px){header.top{display:grid','max-width:1023.98px){header.top{display:grid').replace('@media(min-width:721px) and (max-width:1023px){.tabs a{font-size:14px','@media(min-width:720.02px) and (max-width:1023.98px){.tabs a{font-size:14px').replace('@media(max-width:539px)','@media(max-width:539.98px)');
swap("document.addEventListener('click',e=>{if(!l.contains(e.target))o(false)})","document.addEventListener('click',e=>{if(!l.contains(e.target))o(false)});l.parentElement.addEventListener('focusout',e=>{if(e.relatedTarget&&!l.parentElement.contains(e.relatedTarget))o(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&l.classList.contains('open')){o(false);b.focus()}},true);document.querySelectorAll('.top [aria-current]').forEach(a=>a.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();o(false)}})");
module.exports={CSS2,SNIP,shared,night};
if(require.main===module){const B=s=>Buffer.byteLength(s);console.log('style.css +',B(CSS2),'| each shared page +',167+1+B(SNIP),'| night-sky.html',B(night),'| swap back identical',night.replace(/<!-- NIGHTSKY-NAV:BEGIN -->[\s\S]*?<!-- NIGHTSKY-NAV:END -->/,()=>ns.OLD)===ns.src);}
