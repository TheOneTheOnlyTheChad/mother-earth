// Stamp or check signals.html's loader for signals-schumann-longterm.js (C3): the cache key and the subresource-integrity hash.
//   node phase1/signals/schumann_longterm_sri.mjs --write KEY     (KEY = a new, never-used cache key, e.g. 202612011500)
//   node phase1/signals/schumann_longterm_sri.mjs --check
import fs from 'fs'; import crypto from 'crypto'; import path from 'path'; import { fileURLToPath } from 'url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const html = path.join(ROOT, 'signals.html'), js = fs.readFileSync(path.join(ROOT, 'signals-schumann-longterm.js'));
const sri = 'sha384-' + crypto.createHash('sha384').update(js).digest('base64');
let s = fs.readFileSync(html, 'utf8');
const re = /s\.src='signals-schumann-longterm\.js\?v=([^']+)';s\.integrity='([^']+)'/;
const m = s.match(re); if (!m) { console.log('loader not found'); process.exit(2); }
if (process.argv[2] === '--write') {
  const key = process.argv[3]; if (!/^\d{12}$/.test(key || '')) { console.log('give a 12-digit key'); process.exit(2); }
  s = s.replace(re, `s.src='signals-schumann-longterm.js?v=${key}';s.integrity='${sri}'`); fs.writeFileSync(html, s); console.log('stamped', key, sri);
} else { const okk = m[2] === sri; console.log(okk ? `OK key ${m[1]} ${sri}` : `DIFFERS: page ${m[2]} vs module ${sri}`); process.exit(okk ? 0 : 1); }
