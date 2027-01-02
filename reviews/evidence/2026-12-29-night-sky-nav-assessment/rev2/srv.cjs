const L=require('./lib.cjs'),{CSS8}=require('./proto.cjs'),P=require('./proto2.cjs'),ns=require('./ns.cjs'),fs=require('fs'),path=require('path'),http=require('http');
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg'};
exports.serve=mode=>new Promise(res=>{const s=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]).slice(1)||'index.html',f=path.join(L.ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}let b=fs.readFileSync(f);
 if(mode==='rev1'){if(p==='night-sky.html')b=ns.page;else if(p.endsWith('.html'))b=L.add8(b.toString());if(p==='style.css')b=b+CSS8;}
 if(mode==='rev2'){if(p==='night-sky.html')b=P.night;else if(p.endsWith('.html')&&!p.includes('/'))b=P.shared(b.toString());if(p==='style.css')b=b+P.CSS2;}
 r.writeHead(200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(b);});s.listen(0,'127.0.0.1',()=>res({s,base:`http://127.0.0.1:${s.address().port}/`}));});
exports.PAGES=['index','timeline','moon','sun','night-sky','tides','animals','signals','sources'];
