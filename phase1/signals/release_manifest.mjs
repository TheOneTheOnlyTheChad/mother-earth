/* Mother Earth — SIGNALS release served-file manifest. Written for section 1 (signals-landsat-rc, 3 Dec 2026) as a copy of
 * phase1/animals/release_manifest.mjs, changed only to cover assets/signals/landsat/. Section 2 (signals-spectral-rc, 4 Dec 2026):
 * also covers assets/signals/spectral/, with neutral SIGNALS wording. Section 8 (signals-schumann-rc, 4 Dec 2026): also covers
 * assets/signals/schumann/ and names section 8 in the note; nothing else changed. Section 7 (signals-infrasound-rc, 4 Dec 2026): also
 * covers assets/signals/infrasound/ and names section 7 in the note; nothing else changed. Section 9 (signals-magnetic-rc, 4 Dec 2026):
 * also covers assets/signals/magnetic/ and names section 9 in the note; nothing else changed. Section 12B (signals-gw-rc, 5 Dec 2026):
 * also covers assets/signals/gw/ and names section 12B in the note; nothing else changed. Section 11 (signals-radio-rc, 6 Dec 2026):
 * names section 11 in the note (its one new file, signals-radio.js, is a root file; no asset folder); nothing else changed. Section 12A
 * (signals-radioastro-rc, 7 Dec 2026): also covers assets/signals/radioastro/ and names section 12A in the note; nothing else changed. 12B G8
 * (signals-gw-g8, 7 Dec 2026): names G8 in the note (a wording change to signals.html; no new path); nothing else changed. Shared
 * overview (signals-overview-rc, 8 Dec 2026): names the overview in the note (one new root file, signals-overview.js; signals.html changed);
 * nothing else changed. §9 ionosphere activation (signals-iono-activate, 8 Dec 2026): also covers assets/signals/ionosphere/ and names the
 * activation and the overview's added row in the note; nothing else changed. F1 polish (signals-polish-rc, 8 Dec 2026): names F1 in the
 * note (signals.html loader pins, signals-seismic.js, signals-schumann.js; no new path); nothing else changed (T2 stays separate). S12
 * (signals-s12-rc, 9 Dec 2026): names S12 in the note (sources.html only; no new path); nothing else changed. C2 (signals-c2-rc, 9 Dec
 * 2026): also covers assets/signals/spectral-oli/ and names C2 in the note (its new root file signals-spectral-oli.js is a root .js);
 * nothing else changed. C3 (signals-c3-rc, 10 Dec 2026): also covers assets/signals/schumann-longterm/ and names C3 in the note (its
 * new root file signals-schumann-longterm.js is a root .js); nothing else changed. C8 (signals-c8-rc, 10 Dec 2026): also covers
 * assets/signals/soundscape/ and names C8 in the note (its new root file signals-soundscape.js is a root .js); nothing else changed. C13
 * (signals-c13-rc, 11 Dec 2026): names C13 in the note (its one new file, signals-bandplan.js, is a root .js; no asset folder); nothing
 * else changed. C4 (signals-c4-rc, 11 Dec 2026): also covers assets/signals/swelldir/ and names C4 in the note (its new root file
 * signals-swelldir.js is a root .js); nothing
 * else changed. C5 (signals-c5-build preview, 12 Dec 2026): also covers assets/signals/seismic/ (its SUR files were covered only
 * through the in-force manifest, so the two new MBAR files would otherwise be left out) and names C5 in the note (its new root
 * file signals-seismic-compare.js is a root .js); nothing else changed. C7 (signals-c7-build preview, 13 Dec 2026): also covers
 * assets/signals/s2pair/ (its new root file signals-s2pair.js is a root .js); nothing else changed. C6 (signals-c6-build preview,
 * 13 Dec 2026): also covers assets/signals/seismic-modes/ (its new root file signals-seismic-modes.js is a root .js); nothing else changed. C7
 * radar (signals-c7r-build preview, 15 Dec 2026): also covers assets/signals/s1pair/ (its new root file signals-s1pair.js is a root .js);
 * nothing else changed. GloTEC (glotec-rc, 16 Dec 2026): also covers assets/glotec/ (the Earth layer's dated frame and manifest; its
 * new root file glotec.js is a root .js) and names GloTEC in the note; nothing else changed. Night sky (night-sky-rc, 24 Dec 2026): also covers assets/night-sky/ (its page,
 * script and style are root files); nothing else changed. *
 *   node phase1/signals/release_manifest.mjs --base <in-force manifest> --out <new manifest> [--candidate <commit>] [--verifier <file>] [--note <release text>]
 *   (--note, added for the SIGNALS tiles RC: the release's own description; without it the GloTEC text of the in-force release is kept)
 *   node phase1/signals/release_manifest.mjs --base <in-force manifest> --out <new manifest> --check
 *
 * Run from the root of a clean export of the exact frozen candidate commit.
 * Paths covered: every path of the in-force manifest (the reviewed Animals assessment refresh manifest, 124 paths), every
 * .html, .js and .css at the site root, and every file under assets/signals/landsat/, assets/signals/spectral/, assets/signals/schumann/, assets/signals/infrasound/, assets/signals/magnetic/, assets/signals/gw/, assets/signals/radioastro/, assets/signals/ionosphere/, assets/signals/spectral-oli/, assets/signals/schumann-longterm/, assets/signals/soundscape/, assets/signals/swelldir/, assets/signals/seismic/, assets/signals/s2pair/, assets/signals/seismic-modes/, assets/signals/s1pair/, assets/glotec/ and assets/night-sky/. Expected values are read from this tree only.
 * The output records, against the in-force manifest, which paths are added and which changed (old and new sha256).
 * It never writes over the in-force manifest or any Moon or Sun record: --out must be a new path, and the script refuses
 * an --out that equals --base or any existing file (except with --check, which only reads it).
 * --check: exit 0 when --out equals this tree exactly (same paths, sizes, sha256, same changes), 1 otherwise.
 * --verifier: also write a browser verifier that embeds the expected values from this manifest (not from the live site).
 * No network, no writes outside --out and --verifier. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';

const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const CHECK = process.argv.includes('--check');
const BASE = arg('--base'), OUT = arg('--out'), CAND = arg('--candidate'), VER = arg('--verifier');
if (!BASE || !OUT) { console.error('usage: --base <in-force manifest> --out <new manifest> [--candidate <commit>] [--verifier <file>] [--check]'); process.exit(2); }
const root = process.cwd();
if (path.resolve(OUT) === path.resolve(BASE)) { console.error('REFUSED: --out is the in-force manifest'); process.exit(2); }
if (!CHECK && fs.existsSync(OUT)) { console.error('REFUSED: --out already exists; a manifest is written once, to a new path'); process.exit(2); }
if (VER && fs.existsSync(VER)) { console.error('REFUSED: --verifier already exists'); process.exit(2); }

const base = JSON.parse(fs.readFileSync(BASE, 'utf8'));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const roots = fs.readdirSync(root).filter(f => /\.(html|js|css)$/.test(f) && fs.statSync(path.join(root, f)).isFile()).sort();
const dirFiles = d => fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)).filter(f => fs.statSync(path.join(root, d, f)).isFile()).sort().map(f => d + '/' + f) : [];
const landsat = [...dirFiles('assets/signals/landsat'), ...dirFiles('assets/signals/spectral'), ...dirFiles('assets/signals/schumann'), ...dirFiles('assets/signals/infrasound'), ...dirFiles('assets/signals/magnetic'), ...dirFiles('assets/signals/gw'), ...dirFiles('assets/signals/radioastro'), ...dirFiles('assets/signals/ionosphere'), ...dirFiles('assets/signals/spectral-oli'), ...dirFiles('assets/signals/schumann-longterm'), ...dirFiles('assets/signals/soundscape'), ...dirFiles('assets/signals/swelldir'), ...dirFiles('assets/signals/seismic'), ...dirFiles('assets/signals/s2pair'), ...dirFiles('assets/signals/seismic-modes'), ...dirFiles('assets/signals/s1pair'), ...dirFiles('assets/glotec'), ...dirFiles('assets/night-sky')];
const order = [...base.files.map(f => f.path)];
for (const p of [...roots, ...landsat]) if (!order.includes(p)) order.push(p);
// T2 (9 Dec 2026): the progress line names the folders whose files were actually collected (it was a hand-kept list that
// never gained assets/signals/ionosphere/) and counts the paths kept from the base manifest, so its parts add up to the total;
// coverage itself is unchanged.
function dataDirs(list) { const d = [...new Set(list.map(p => p.slice(0, p.lastIndexOf('/') + 1)))]; return d.length + (d.length === 1 ? ' folder: ' : ' folders: ') + d.join(', '); }
const files = order.map(p => { const b = fs.readFileSync(path.join(root, p)); return { path: p, bytes: b.length, sha256: sha(b) }; });
const was = new Map(base.files.map(f => [f.path, f]));
const changes = {
  added: files.filter(f => !was.has(f.path)).map(f => f.path),
  changed: files.filter(f => was.has(f.path) && was.get(f.path).sha256 !== f.sha256).map(f => ({ path: f.path, was_sha256: was.get(f.path).sha256, now_sha256: f.sha256 })),
  removed: base.files.filter(f => !order.includes(f.path)).map(f => f.path),
};
const man = {
  note: 'Served-file manifest for a release candidate (candidate commit below). Every path is fetched from the live site after an approved release and must match bytes and sha256 exactly. ' + (arg('--note') || 'GloTEC (glotec-rc): an optional Earth-globe layer showing one dated NOAA SWPC GloTEC model frame (15 Dec 2026 12:05 UTC; estimated vertical TEC and observation support) and its explanation in SIGNALS §9; adds glotec.js and two files in assets/glotec/; changes index.html, layers.js, signals.html and sources.html; no path removed.'),
  site: base.site, candidate: CAND || null,
  base: { path: BASE, sha256: sha(fs.readFileSync(BASE)), files: base.files.length },
  root_page_files: roots.length, signals_data_files: landsat.length, changes, files,
};
const text = JSON.stringify(man, null, 1) + '\n';
if (CHECK) {
  const have = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  const same = JSON.stringify(have.files) === JSON.stringify(files) && JSON.stringify(have.changes) === JSON.stringify(changes);
  if (!same) { const hp = new Map(have.files.map(f => [f.path, f.sha256])); for (const f of files) if (hp.get(f.path) !== f.sha256) console.error('DIFFERENT  ' + f.path); console.log('NOT EQUAL'); process.exit(1); }
  console.log(`equal: ${files.length} paths; added ${changes.added.length}, changed ${changes.changed.length}, removed ${changes.removed.length}`); process.exit(0);
}
fs.writeFileSync(OUT, text);
const msha = sha(Buffer.from(text));
console.log(`wrote ${OUT}: ${files.length} paths (${roots.length} root page files; ${landsat.length} SIGNALS data files in ${dataDirs(landsat)}; ${files.filter(f => !roots.includes(f.path) && !landsat.includes(f.path)).length} further paths kept from the base manifest); added ${changes.added.length}, changed ${changes.changed.length}, removed ${changes.removed.length}; sha256 ${msha}`);
if (VER) {
  const exp = JSON.stringify(files.map(f => [f.path, f.bytes, f.sha256]));
  const v = `/* SIGNALS live verifier, written by phase1/signals/release_manifest.mjs from ${path.basename(OUT)} (sha256 ${msha}).
 * Expected values come ONLY from that manifest, embedded below; nothing on the live site is used to choose or regenerate them.
 * Run unchanged in a browser tab on ${base.site} after an approved deployment. No writes, no requests except the listed paths.
 * It first fetches the manifest itself from the site and compares its sha256, then every path (bytes and sha256). */
(async () => {
  'use strict';
  const SITE = ${JSON.stringify(base.site)}, MANIFEST = ${JSON.stringify(OUT)}, MANIFEST_SHA256 = ${JSON.stringify(msha)}, CANDIDATE = ${JSON.stringify(CAND || null)};
  const FILES = ${exp};
  const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
  const started = new Date(), stamp = String(started.getTime()), results = [];
  const get = async p => { const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000); try { const u = new URL(p, SITE); u.searchParams.set('signals-served-check', stamp); const r = await fetch(u.href, { cache: 'no-store', signal: ctl.signal }); return { status: r.status, ok: r.ok, b: new Uint8Array(await r.arrayBuffer()) }; } finally { clearTimeout(t); } };
  let manifest_ok = false, manifest_error = null;
  try { const m = await get(MANIFEST); manifest_ok = m.ok && (await hex(m.b)) === MANIFEST_SHA256; } catch (e) { manifest_error = String(e && e.message || e); }
  for (const [p, bytes, expected] of FILES) {
    try { const r = await get(p); const s = await hex(r.b); results.push({ path: p, status: r.status, bytes: r.b.length, sha256: s, ok: r.ok && r.b.length === bytes && s === expected }); }
    catch (e) { results.push({ path: p, ok: false, error: String(e && e.message || e) }); }
  }
  const ended = new Date(), bad = results.filter(x => !x.ok);
  const sast = d => new Intl.DateTimeFormat('en-ZA', { timeZone: 'Africa/Johannesburg', dateStyle: 'short', timeStyle: 'medium', hour12: false }).format(d) + ' SAST';
  const report = { candidate: CANDIDATE, manifest: MANIFEST, manifest_sha256: MANIFEST_SHA256, manifest_ok, manifest_error, checked: results.length, ok: results.length - bad.length, bad,
    started_sast: sast(started), ended_sast: sast(ended), started_utc: started.toISOString(), ended_utc: ended.toISOString(), results };
  console.log(JSON.stringify(report, null, 2));
  return report;
})();
`;
  fs.writeFileSync(VER, v);
  console.log(`wrote ${VER}: sha256 ${sha(Buffer.from(v))}`);
}
