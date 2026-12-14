// Unified Workspace — semantic consumer check (GPT recheck §2): every page that references a shared file must reference
// the intended key from the ledger. A manifest hashes whatever HTML it receives, so a page left on an old key would still
// give a valid manifest; this check fails it. Scans every *.html at the root for "FILE?v=KEY" in src/href/loader strings.
//   node phase1/uw/keys-check.mjs [LEDGER]   (default phase1/uw/expected-keys.json)   exit 0 ok · 1 mismatch
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const ROOT = process.env.UW_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const L = JSON.parse(fs.readFileSync(process.argv[2] || path.join(ROOT, 'phase1/uw/expected-keys.json'), 'utf8'));
const pages = fs.readdirSync(ROOT).filter(n => n.endsWith('.html')).sort(); let bad = 0;
for (const [f, pol] of Object.entries(L)) { const k = typeof pol === 'string' ? pol : pol.key;
  const esc = f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), re = new RegExp(`(?<![\\w-])${esc}(\\?v=(\\d+))?['"]`, 'g'); const seen = [];
  for (const p of pages) for (const m of fs.readFileSync(path.join(ROOT, p), 'utf8').matchAll(re)) {
    seen.push(`${p}:${m[2] || 'no key'}`); if (m[2] !== k) { console.log(`MISMATCH ${f}: ${p} uses ${m[2] || 'no key'}, intended ${k}`); bad++; } }
  console.log(`${f} intended ${k}: ${seen.join(', ') || 'NO CONSUMER'}`); if (!seen.length) bad++;
}
process.exit(bad ? 1 : 0);
