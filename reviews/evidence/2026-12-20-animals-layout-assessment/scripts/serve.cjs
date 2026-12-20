// shared route handler: the page files from ROOT at http://animals.test/, globe.gl from a local copy, fonts from @fontsource,
// a stand-in backdrop picture for NASA GIBS (labelled as a stand-in in every frame); everything else aborted.
const fs=require('fs'),path=require('path');const LIB=fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const F=require('./fonts.css.js');const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.webp':'image/webp'};
module.exports=(ROOT,extra={})=>async r=>{const u=new URL(r.request().url());
 if(u.hostname==='unpkg.com')return r.fulfill({body:LIB,contentType:'application/javascript'});
 if(u.hostname==='fonts.googleapis.com'&&F.files[u.pathname])return r.fulfill({body:fs.readFileSync(F.files[u.pathname]),contentType:'font/woff2'});
 if(u.hostname==='fonts.googleapis.com')return r.fulfill({body:F.css,contentType:'text/css'});
 if(u.hostname==='gibs.earthdata.nasa.gov')return r.fulfill({body:fs.readFileSync(path.join(ROOT,'assets/tides/earth-2026-06-22.jpg')),contentType:'image/jpeg'});
 if(u.hostname==='animals.test'){if(F.files[u.pathname])return r.fulfill({body:fs.readFileSync(F.files[u.pathname]),contentType:'font/woff2'});
  if(extra[u.pathname])return r.fulfill({body:extra[u.pathname],contentType:T[path.extname(u.pathname)]||'text/plain'});
  const rel=decodeURIComponent(u.pathname).replace(/^\//,'');const f=path.join(ROOT,rel);if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({body:fs.readFileSync(f),contentType:T[path.extname(rel)]||'application/octet-stream'});}
 return r.abort();};
