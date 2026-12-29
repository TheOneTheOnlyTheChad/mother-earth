// night-sky page prototype: the marked block replaces the old one-line header; builder would swap it back
const {ROOT}=require('./lib.cjs'),fs=require('fs');
const OLD='<header><img src="assets/brand/me-mark-small.svg" width="28" height="28" alt=""><b>Mother Earth</b><a href="index.html">Back to Earth now</a></header>';
const L=[['index.html','Earth now','World View'],['timeline.html','Timeline'],['moon.html','Moon'],['sun.html','Sun'],['night-sky.html','Night sky'],['tides.html','Tides'],['animals.html','Animals'],['signals.html','Signals']];
const cur=h=>h==='night-sky.html'?' aria-current="page"':'';
const BLOCK=`<!-- NIGHTSKY-NAV:BEGIN -->
<style>
header.top{height:56px;gap:8px;padding:0 16px;background:#0b111b}header.top a{margin:0}
.top .brand{display:flex;align-items:center;gap:8px;font:700 20px/1 system-ui,sans-serif;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;margin-right:auto}
.tabs{display:flex;border:1px solid var(--line)}.tabs a{display:flex;align-items:center;justify-content:center;min-height:44px;padding:0 6px;color:var(--ink);text-decoration:none;font:600 13px/1 system-ui,sans-serif;letter-spacing:.02em;text-transform:uppercase;white-space:nowrap}
.tabs a+a{border-left:1px solid var(--line)}.tabs a:hover,.menu li a:hover{background:rgba(140,170,200,.12)}.tabs a[aria-current]{background:rgba(255,179,71,.14);color:var(--accent)}
.menu{position:relative}.menu>button{font:600 14px/1 system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;border-radius:0;border-color:var(--line);min-width:44px}
.menu ul{position:absolute;right:0;top:calc(100% + 6px);margin:0;padding:6px;list-style:none;min-width:220px;border:1px solid var(--line);background:#0b111b;z-index:50;display:none}.menu ul.open{display:block}
.menu li a{display:block;padding:12px;min-height:44px;color:var(--ink);text-decoration:none;font:600 15px/1.2 system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase}.menu li a[aria-current]{color:var(--accent)}
.back{margin:0;padding:0 20px;background:#0f1626;font-size:15px}.back a{display:inline-flex;align-items:center;min-height:44px}
@media(min-width:1366px){.tabs a{padding:0 7px;font-size:14px;letter-spacing:.06em}}
@media(max-width:1023px){header.top{display:grid;height:94px;grid-template:44px 44px/minmax(0,1fr) auto;gap:2px 10px;padding:2px 12px}.tabs{grid-row:2;grid-column:1/-1}.tabs a{flex:1;padding:0 3px;letter-spacing:0}.menu{grid-row:1;grid-column:2}}
@media(min-width:721px) and (max-width:1023px){.tabs a{font-size:14px;letter-spacing:.03em}}
@media(max-width:539px){header.top{height:140px;grid-template-rows:44px 90px}.tabs{display:grid;grid-template-columns:repeat(4,auto)}.tabs a{padding:0 2px}.tabs a+a{border-left:0}.tabs a:not(:nth-child(4n+1)){border-left:1px solid var(--line)}.tabs a:nth-child(n+5){border-top:1px solid var(--line)}}
@media print{header.top,.back{display:none}}
</style>
<header class="top"><span class="brand"><img src="assets/brand/me-mark-small.svg" width="28" height="28" alt="">Mother Earth</span>
<nav class="tabs" aria-label="Views">${L.map(([h,t])=>`<a href="${h}"${cur(h)}>${t}</a>`).join('')}</nav>
<nav class="menu" aria-label="Pages"><button id="menu-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="menu-list">Menu</button><ul id="menu-list" role="menu">${[...L,['sources.html','Sources &amp; Details']].map(([h,t,m])=>`<li role="none"><a role="menuitem" href="${h}"${cur(h)}>${m||t}</a></li>`).join('')}</ul></nav></header>
<p class="back"><a href="index.html">Back to Earth now</a></p>
<script>(()=>{const b=document.getElementById('menu-btn'),l=document.getElementById('menu-list'),i=[...l.querySelectorAll('a')],o=v=>{l.classList.toggle('open',v);b.setAttribute('aria-expanded',String(v));if(v)i[0].focus()};b.onclick=e=>{e.stopPropagation();o(!l.classList.contains('open'))};b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();o(true)}};l.onkeydown=e=>{const n=i.indexOf(document.activeElement);if(e.key==='Escape'){o(false);b.focus()}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();i[(n+(e.key==='ArrowDown'?1:-1)+i.length)%i.length].focus()}};document.addEventListener('click',e=>{if(!l.contains(e.target))o(false)})})()</script>
<!-- NIGHTSKY-NAV:END -->`;
const src=fs.readFileSync(ROOT+'/night-sky.html','utf8'); if(src.split(OLD).length!==2) throw 'header';
module.exports={BLOCK,OLD,page:src.replace(OLD,()=>BLOCK),src};
if(require.main===module){ console.log('page',Buffer.byteLength(src),'->',Buffer.byteLength(module.exports.page)); console.log('swap back identical:',module.exports.page.replace(/<!-- NIGHTSKY-NAV:BEGIN -->[\s\S]*?<!-- NIGHTSKY-NAV:END -->/,()=>OLD)===src); }
