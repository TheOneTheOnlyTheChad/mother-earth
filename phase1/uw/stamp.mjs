// Unified Workspace — stamp or check cache keys and SRI pins for the files a proof changes.
// Policy ledger: phase1/uw/expected-keys.json, one entry per file:
//   { "key": "<12 digits>", "sri": true|false, "refs": <exact number of references in signals.html> }
// sri:true  — every reference must carry exactly one well-formed integrity assignment equal to the file's sha384
//             (missing, empty, malformed, duplicate or wrong → failure).
// sri:false — an intended plain reference (signals.js, a plain <script src> as on the baseline): an integrity
//             assignment there is also a failure (the policy changed without the ledger saying so).
// --write refuses a key that any committed version of any page ever used for that file (git history, all refs)
// or that the working tree already uses for it (the older phase1/signals/*_sri.mjs tools only check 12 digits).
//   node phase1/uw/stamp.mjs --write FILE KEY
//   node phase1/uw/stamp.mjs --check
// Exit: 0 ok · 1 check failed · 2 refused / usage.
import fs from 'fs'; import crypto from 'crypto'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const ROOT = process.env.UW_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LEDGER = path.join(ROOT, 'phase1/uw/expected-keys.json');
// each ledger entry names its page ("page"); entries without one are signals.html, as before (Stage 2.b adds moon.html entries)
const pageOf = pol => path.join(ROOT, (pol && pol.page) || 'signals.html');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const sri = f => 'sha384-' + crypto.createHash('sha384').update(fs.readFileSync(path.join(ROOT, f))).digest('base64');
const WELL = /^sha384-[A-Za-z0-9+/]{64}$/;
const refRe = f => new RegExp(`(?<![\\w-])${esc(f)}\\?v=(\\d+)`, 'g');
// the statement that carries a reference: from the reference to the end of its JS statement chain (";arm(", ";document",
// a closing quote of an HTML attribute, or the line end), where any integrity assignment for it must sit
const tagOf = (s, i) => { const a = s.lastIndexOf('<', i), z = s.indexOf('>', i); if (a < 0 || s.indexOf('>', a) < i) return null; /* the reference must sit inside the tag itself */ const t = a >= 0 && z > i ? s.slice(a, z + 1) : ''; return /^<(script|link)\b/i.test(t) && !t.slice(1).includes('<') ? t : null; };
const tail = (s, i) => { const tg = tagOf(s, i); if (tg) return tg; const rest = s.slice(i, i + 400), m = rest.search(/;arm\(|;document\.|;tm=|\n/); return rest.slice(0, m < 0 ? rest.length : m); };
// integrity in a JS loader ("x.integrity='…'") or as an HTML attribute (' integrity="…"')
const INT = /(?:\.|\s)integrity=(?:'([^']*)'|"([^"]*)"|([^;'"\s>]*))/g;
const ledger = () => JSON.parse(fs.readFileSync(LEDGER, 'utf8'));
const [, , cmd, file, key] = process.argv;
if (cmd === '--write') {
  if (!file || !/^\d{12}$/.test(key || '')) { console.log('usage: --write FILE KEY (KEY = 12 digits)'); process.exit(2); }
  const L = ledger(); if (!L[file]) { console.log(`REFUSED: ${file} has no policy entry in the ledger`); process.exit(2); }
  let hist = '';
  try { hist = execFileSync('git', ['-C', ROOT, 'log', '--all', '-p', '-G', `${esc(file)}\\?v=${key}`, '--', '*.html'], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { console.log('git history unavailable: refused'); process.exit(2); }
  const tree = fs.readdirSync(ROOT).filter(n => n.endsWith('.html')).some(n => fs.readFileSync(path.join(ROOT, n), 'utf8').includes(`${file}?v=${key}`));
  if (hist.includes(`${file}?v=${key}`) || tree) { console.log(`REFUSED: ${file}?v=${key} has been used before (${tree ? 'working tree' : 'git history'})`); process.exit(2); }
  const PAGE = pageOf(L[file]); let s = fs.readFileSync(PAGE, 'utf8'); const h = sri(file), refs = [...s.matchAll(refRe(file))];
  if (refs.length !== L[file].refs) { console.log(`REFUSED: ${file} has ${refs.length} references in ${path.basename(PAGE)}, policy says ${L[file].refs}`); process.exit(2); }
  for (const m of refs.reverse()) {   // from the end, so earlier offsets stay valid
    const t = tail(s, m.index), n = [...t.matchAll(INT)].length;
    if (L[file].sri && n !== 1) { console.log(`REFUSED: ${file} reference has ${n} integrity assignments (policy: exactly 1); fix the page first`); process.exit(2); }
    if (!L[file].sri && n) { console.log(`REFUSED: ${file} is a plain reference by policy but carries integrity`); process.exit(2); }
    const at = tagOf(s, m.index) ? s.lastIndexOf('<', m.index) : m.index;   // a whole tag starts at its '<', a loader statement at the reference
    let t2 = t.replace(`${file}?v=${m[1]}`, `${file}?v=${key}`); if (L[file].sri) t2 = t2.replace(/(\.integrity=')[^']*(')/, `$1${h}$2`);
    s = s.slice(0, at) + t2 + s.slice(at + t.length); }
  fs.writeFileSync(PAGE, s); L[file].key = key; fs.writeFileSync(LEDGER, JSON.stringify(L, null, 1) + '\n');
  console.log(`stamped ${file} ?v=${key}${L[file].sri ? ' ' + h : ' (plain reference by policy)'}`); process.exit(0);
}
if (cmd === '--check') {
  let bad = 0; const L = ledger();
  for (const [f, pol] of Object.entries(L)) { let fb = 0; const say = m => { console.log(m); fb++; }; const s = fs.readFileSync(pageOf(pol), 'utf8');
    if (!pol || !/^\d{12}$/.test(pol.key || '') || typeof pol.sri !== 'boolean' || !Number.isInteger(pol.refs)) { say(`POLICY ${f}: ledger entry malformed`); bad += fb; continue; }
    const refs = [...s.matchAll(refRe(f))];
    if (refs.length !== pol.refs) say(`COUNT ${f}: ${refs.length} references, policy ${pol.refs}`);
    for (const m of refs) { const t = tail(s, m.index), ints = [...t.matchAll(INT)].map(x => x[1] ?? x[2] ?? x[3]);
      if (m[1] !== pol.key) say(`KEY ${f}: page ${m[1]} vs ledger ${pol.key}`);
      if (pol.sri) {
        if (ints.length === 0) say(`MISSING ${f}: no integrity on this reference (policy requires SRI)`);
        else if (ints.length > 1) say(`DUPLICATE ${f}: ${ints.length} integrity assignments`);
        else if (!ints[0]) say(`EMPTY ${f}: integrity is empty`);
        else if (!WELL.test(ints[0])) say(`MALFORMED ${f}: integrity "${ints[0].slice(0, 30)}" is not sha384-<64 base64>`);
        else if (ints[0] !== sri(f)) say(`DIFFERS ${f}: page ${ints[0]} vs file ${sri(f)}`);
      } else if (ints.length) say(`UNEXPECTED ${f}: integrity on a reference the policy marks plain`);
    }
    if (!fb) console.log(`OK ${f} ?v=${pol.key} ${pol.sri ? 'SRI' : 'plain by policy'} ×${pol.refs}${pol.page ? ' in ' + pol.page : ''}`); bad += fb; }
  process.exit(bad ? 1 : 0);
}
console.log('usage: --write FILE KEY | --check'); process.exit(2);
