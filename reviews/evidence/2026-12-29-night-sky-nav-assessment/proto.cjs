// proposal prototype: CSS block for style.css, and the night-sky page block
const CSS8=`
/* NIGHTSKY-NAV:BEGIN */
@media (min-width:540px) and (max-width:1023px){
  :root{--header:94px}
  .top{display:grid;grid-template-columns:minmax(0,1fr) auto auto;grid-template-areas:"t c m" "v v v";grid-template-rows:44px 44px;column-gap:10px;row-gap:2px;padding-top:2px;padding-bottom:2px;align-items:center}
  .top h1{grid-area:t;min-width:0;overflow:hidden}
  .top .clock{grid-area:c} .top .menu{grid-area:m} .top .tabs{grid-area:v}
  .tabs a{flex:1;justify-content:center;min-height:44px}
}
@media (min-width:721px) and (max-width:1023px){.top h1{font-size:20px}.tabs a{padding:0 3px;font-size:14px;letter-spacing:.03em}}
@media (max-width:539px){
  :root{--header:140px}
  .top{grid-template-rows:44px 90px}
  .top .tabs{display:grid;grid-template-columns:repeat(4,auto)}
  .tabs a{padding:0 2px;font-size:13px;letter-spacing:0}
  .tabs a+a{border-left:0} .tabs a:not(:nth-child(4n+1)){border-left:1px solid var(--line-strong)} .tabs a:nth-child(n+5){border-top:1px solid var(--line-strong)}
}
@media (min-width:1366px) and (max-width:1439px){.tabs a{padding:0 7px}}
/* NIGHTSKY-NAV:END */`;
module.exports={CSS8};
