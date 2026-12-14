// Unified Workspace — stamp or check cache keys and SRI pins for the files a proof changes, with a checkable
// freshness policy (Stage 2.a, GPT recheck §2). Unlike phase1/signals/*_sri.mjs (which only check 12 digits), --write
// refuses a key that any committed version of any page ever used for that file (git history, all refs) or that the
// working tree already uses for it.
//   node phase1/uw/stamp.mjs --write FILE KEY     stamp FILE's reference(s) in signals.html with KEY and FILE's sha384
//   node phase1/uw/stamp.mjs --check              every ledger file: pinned hash matches the file; key = ledger key
// Exit: 0 ok · 1 differs · 2 refused / usage.
import fs from 'fs'; import crypto from 'crypto'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const ROOT = process.env.UW_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LEDGER = path.join(ROOT, 'phase1/uw/expected-keys.json'), PAGE = path.join(ROOT, 'signals.html');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const sri = f => 'sha384-' + crypto.createHash('sha384').update(fs.readFileSync(path.join(ROOT, f))).digest('base64');
// a reference is either "FILE?v=KEY';x.integrity='HASH'" (loaders, the proof gate) or a plain tag src/href with no SRI
const refRe = f => new RegExp(`${esc(f)}\\?v=(\\d{12})(?:';(\\w)\\.integrity='([^']+)')?`, 'g');
const ledger = () => JSON.parse(fs.readFileSync(LEDGER, 'utf8'));
const [, , cmd, file, key] = process.argv;
if (cmd === '--write') {
  if (!file || !/^\d{12}$/.test(key || '')) { console.log('usage: --write FILE KEY (KEY = 12 digits)'); process.exit(2); }
  let hist = '';
  try { hist = execFileSync('git', ['-C', ROOT, 'log', '--all', '-p', '-G', `${esc(file)}\\?v=${key}`, '--', '*.html'], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { console.log('git history unavailable: refused'); process.exit(2); }
  const tree = fs.readdirSync(ROOT).filter(n => n.endsWith('.html')).some(n => fs.readFileSync(path.join(ROOT, n), 'utf8').includes(`${file}?v=${key}`));
  if (hist.includes(`${file}?v=${key}`) || tree) { console.log(`REFUSED: ${file}?v=${key} has been used before (${tree ? 'working tree' : 'git history'})`); process.exit(2); }
  let s = fs.readFileSync(PAGE, 'utf8'), n = 0; const h = sri(file);
  s = s.replace(refRe(file), (m, k, v, old) => { n++; return old ? `${file}?v=${key}';${v}.integrity='${h}'` : `${file}?v=${key}`; });
  if (!n) { console.log(`no reference to ${file} in signals.html`); process.exit(2); }
  fs.writeFileSync(PAGE, s); const L = ledger(); L[file] = key; fs.writeFileSync(LEDGER, JSON.stringify(L, null, 1) + '\n');
  console.log(`stamped ${file} ?v=${key} ${h} (${n} reference${n > 1 ? 's' : ''})`); process.exit(0);
}
if (cmd === '--check') {
  const s = fs.readFileSync(PAGE, 'utf8'); let bad = 0;
  for (const [f, k] of Object.entries(ledger())) {
    const refs = [...s.matchAll(refRe(f))]; if (!refs.length) { console.log(`MISSING ${f}`); bad++; continue; }
    for (const m of refs) {
      if (m[1] !== k) { console.log(`KEY ${f}: page ${m[1]} vs ledger ${k}`); bad++; }
      if (m[3] && m[3] !== sri(f)) { console.log(`DIFFERS ${f}: page ${m[3]} vs file ${sri(f)}`); bad++; }
      if (!m[3]) console.log(`note ${f}: no SRI on this reference (plain tag, as on the baseline)`);
    }
    if (!bad) console.log(`OK ${f} ?v=${k}`);
  }
  process.exit(bad ? 1 : 0);
}
console.log('usage: --write FILE KEY | --check'); process.exit(2);
