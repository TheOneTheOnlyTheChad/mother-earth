/* SIGNALS section 10, Solar frequencies (release candidate, signals-solar-ui, 3 Dec 2026): the 103 paths of the logo and favicon release manifest
 * (reviews/evidence/2026-12-03-brand-ui-manifest.json, kept unchanged as its own record; its four assets/brand/ files are now listed here too)
 * plus signals-solar.js (a new root page file, loaded only when section 10 is opened, pinned by SRI in signals.html) and the two files of
 * assets/signals/solar/ (the GOES-18 X-ray derivative, read on Open, and SOURCE.json, served but not read by the page), with signals.html and
 * sources.html changed: 106 paths.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-12-03-signals-solar-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly
 * Earlier header, kept: SIGNALS section 6, Seismic frequencies (release candidate, signals-seismic-ui, 2 Dec 2026): the 91 paths of the SIGNALS section 5 manifest
 * (reviews/evidence/2026-12-02-signals-animals-manifest.json, kept unchanged as its own record) plus signals-seismic.js (a new root page file,
 * loaded only when section 6 is opened, pinned by SRI in signals.html) and the seven files of assets/signals/seismic/ (four read on Open, the
 * raw-counts envelope and the P-wave excerpt read only if chosen, and SOURCE.json, served but not read by the page), with signals.html and
 * sources.html changed: 99 paths.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-12-02-signals-seismic-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly
 * Earlier header, kept: SIGNALS section 5, Animal calls (release candidate, signals-animals-ui, 2 Dec 2026): the 80 paths of the SIGNALS section 4 manifest
 * (reviews/evidence/2026-12-01-signals-sound-manifest.json, kept unchanged as its own record) plus signals-animals.js (a new root page file,
 * loaded only when a section 5 recording is chosen, pinned by SRI in signals.html) and the ten files of assets/signals/animals/ (five FLAC
 * files and four grid PNGs, read on demand, and SOURCE.json, served but not read by the page), with signals.html and sources.html changed:
 * 91 paths.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-12-02-signals-animals-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly
 * Earlier header, kept: SIGNALS section 4, Underwater sound (release candidate, signals-sound-ui, 1 Dec 2026): the 76 paths of the SIGNALS section 3 manifest
 * (reviews/evidence/2026-12-01-signals-manifest.json, kept unchanged as its own record) plus signals-sound.js (a new root page file, loaded
 * only when section 4 is opened, pinned by SRI in signals.html) and the three files of assets/signals/sound/ (the FLAC excerpt and the grid
 * PNG, read on Open, and SOURCE.json, served but not read by the page), with signals.html and sources.html changed: 80 paths.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-12-01-signals-sound-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly
 * Earlier header, kept: SIGNALS section 3, Ocean swell (release candidate, signals-ui, 1 Dec 2026): the 71 paths of the Sun additions C manifest
 * (reviews/evidence/2026-11-30-sun-wispr-manifest.json, kept unchanged as its own record) plus signals.html, signals.js and signals.css (new
 * root page files) and the two files of assets/signals/swell/ (the display asset, read on demand, and SOURCE.json, served but not read by
 * the page), with the seven existing pages' headers, style.css and sources.html changed: 76 paths.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-12-01-signals-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly
 * Earlier header, kept: Sun additions C, one WISPR still (release candidate, sun-wispr-rc, 30 Nov 2026): the 68 paths of the Sun additions A manifest
 * (reviews/evidence/2026-11-30-sun-temp-manifest.json, kept unchanged as its own record) plus wisprstill.js (a new root page file) and the
 * two files of assets/sun/wispr/, with sun.html, sunref.css and sources.html changed: 71 paths.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-11-30-sun-wispr-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly
 * Earlier header, kept: Sun additions A, radial proton temperature (release candidate, sun-temp-rc, 30 Nov 2026): the same 68 paths as the released Sun reference
 * manifest (reviews/evidence/2026-11-30-sun-ref-manifest.json, kept unchanged as its own record), with parkerdata.js, sun.html, sunref.css,
 * sources.html and assets/sun/parker-coho-2024-12-22_27.json changed.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-11-30-sun-temp-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly
 * Earlier header, kept: Sun reference globe and Parker measurements (release candidate, sun-ref-ui, 30 Nov 2026): the current served-file manifest, pinned path by
 * path: the 61 paths of the Moon 12b manifest (reviews/evidence/2026-11-30-moon-lolapts-manifest.json, kept unchanged as its own record) plus
 * three new root page files (sunref.js, sunref.css, parkerdata.js) and the four files of assets/sun/, with sun.html, sunglobe.js, craft.js
 * and sources.html changed.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-11-30-sun-ref-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly
 *   node phase1/moonsci/served_manifest.mjs --pane    print the browser-pane check for the live site after release
 * Earlier header, kept: Moon item 12b (one pass of LOLA laser returns, release candidate, moon-lolapts-ui): the current served-file manifest, pinned path by path;
 * the 59 paths of the 12a / P2 manifest plus moonpts.js (a new root page file) and assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz, with
 * moon.html, moonglobe.js, moonsci.css and sources.html changed. The 12a / P2 manifest (reviews/evidence/2026-11-29-moon-lola8-manifest.json),
 * whose own release was: the 57 paths of the Mini-RF manifest plus the two V3.1 height files (assets/moon/lola/ldem8-v31-*), with moon.html,
 * moonglobe.js, moonsci.js, sources.html and assets/moon/lola/SOURCE.json changed. The Moon Mini-RF manifest (reviews/evidence/2026-11-29-moon-minirf-manifest.json),
 * whose own release was: the 56 paths of the LAMP
 * manifest plus the Mini-RF page file, with moon.html, moonsci.js, moonsci.css and sources.html changed. The Moon LAMP manifest
 * (reviews/evidence/2026-11-28-moon-lamp-manifest.json), the LEND readout-rounding manifest (reviews/evidence/2026-11-28-moon-lend-rounding-manifest.json), the Moon LEND manifest
 * (reviews/evidence/2026-11-27-moon-lend-manifest.json), the Moon CRaTER manifest (reviews/evidence/2026-11-27-moon-crater-manifest.json), the Sky zoom-out Moon picture manifest (reviews/evidence/2026-11-27-moon-sky-texture-manifest.json), the Moon
 * LROC manifest (reviews/evidence/2026-11-26-moon-lroc-manifest.json), the Moon temperature and Moon height manifests and the Tides release
 * and dedication manifests are kept unchanged as their own records.
 *   node phase1/moonsci/served_manifest.mjs           write reviews/evidence/2026-11-30-moon-lolapts-manifest.json from this tree
 *   node phase1/moonsci/served_manifest.mjs --check   exit 1 unless the manifest equals this tree exactly (same paths, sizes, sha256)
 *   node phase1/moonsci/served_manifest.mjs --pane    print the script to run in a browser-pane tab on the live site after release:
 *                                                     it fetches every listed path with no-store and compares bytes and sha256
 * Covered: every .html, .js and .css at the repository root (now including moonsci.js and moonsci.css), the Tides pictures and record,
 * the Moon picture, the Moon height files (assets/moon/lola/*), the Moon temperature files (assets/moon/diviner/*) and the Moon
 * detailed-site files (assets/moon/lroc/*, now including moonlroc.js and moonlroc.css at the root), and (10a) the sunlight table
 * assets/moon/moon-light-2026-06-R1.json, which index.html now reads for the Sky zoom-out Moon's orientation, and (item 5) the CRaTER
 * event-count file assets/moon/crater/crater-good-2026-06-10-R1.json (mooncrater.js and mooncrater.css are root files), and (item 6)
 * the LEND neutron record file assets/moon/lend/lend-alds-2011-2016-R1.bin (drawn by moonsci.js), and (item 7) the LAMP far-UV albedo
 * file assets/moon/lamp/lamp-lya-albedo-s-2009-2010-R1.bin.gz (drawn by moonsci.js), and (item 8) the Mini-RF radar CPR file
 * assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz (drawn by moonsci.js), and (12a / P2) the V3.1 height files
 * assets/moon/lola/ldem8-v31-m-R1.i16.gz and ldem8-v31-colour-R1.png (the released V3.0 ldem4-* files stay listed: they remain served), and
 * (12b) the laser-return file assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz (drawn by moonpts.js, a root file). */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), OUT = path.join(root, 'reviews/evidence/2026-12-03-signals-solar-manifest.json');
const roots = fs.readdirSync(root).filter(f => /\.(html|js|css)$/.test(f) && fs.statSync(path.join(root, f)).isFile()).sort();
const extra = ['assets/tides/SOURCE.json', 'assets/tides/earth-2026-06-22.jpg', 'assets/tides/sun-2026-11-25.jpg', 'assets/moon/lroc_color_2k.jpg',
  'assets/moon/lola/SOURCE.json', 'assets/moon/lola/ldem4-colour-R1.png', 'assets/moon/lola/ldem4-m-R1.i16.gz', 'assets/moon/lola/ldem8-v31-colour-R1.png', 'assets/moon/lola/ldem8-v31-m-R1.i16.gz', 'assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz',
  'assets/moon/diviner/SOURCE.json', 'assets/moon/diviner/gcp-tbol-nm-R1.bin.gz',
  'assets/moon/lroc/SOURCE.json', 'assets/moon/lroc/a11-area-4m-mask.png', 'assets/moon/lroc/a11-area-4m.jpg', 'assets/moon/lroc/a11-site-0p5m.jpg',
  'assets/moon/moon-light-2026-06-R1.json', 'assets/moon/crater/crater-good-2026-06-10-R1.json',
  'assets/moon/lend/lend-alds-2011-2016-R1.bin', 'assets/moon/lamp/lamp-lya-albedo-s-2009-2010-R1.bin.gz', 'assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz',
  'assets/sun/SOURCE.json', 'assets/sun/sun-ref-2012-06-01-euv.jpg', 'assets/sun/sun-ref-2012-06-01-mask.png', 'assets/sun/parker-coho-2024-12-22_27.json',
  'assets/sun/wispr/wispr-inner-20241224T115047.json', 'assets/sun/wispr/wispr-inner-20241224T115047.webp',
  'assets/signals/swell/SOURCE.json', 'assets/signals/swell/ndbc41025-2026-10-18_24-R1.json',
  'assets/signals/sound/SOURCE.json', 'assets/signals/sound/nrs11-20201115T120600Z-60s-R1.flac', 'assets/signals/sound/nrs11-20201115T120600Z-60s-grid-R1.png',
  'assets/signals/animals/SOURCE.json', 'assets/signals/animals/sa-a-bluewhale-mb01-20181123T203257Z-60s-play4k-R1.flac', 'assets/signals/animals/sa-a-bluewhale-mb01-20181123T203257Z-grid-R1.png',
  'assets/signals/animals/sa-a6-bluewhale-mb01-20181123T203257Z-noaa6x-play4k-R1.flac', 'assets/signals/animals/sa-b-humpback-ci02-20200225T123154Z-35s-8k-R1.flac',
  'assets/signals/animals/sa-b-humpback-ci02-20200225T123154Z-grid-R1.png', 'assets/signals/animals/sa-c-midshipman-ci01-20200607T041302Z-5s-R1.flac',
  'assets/signals/animals/sa-c-midshipman-ci01-20200607T041302Z-grid-R1.png', 'assets/signals/animals/sa-d-dolphins-ci01-20190904T064203Z-5s-R1.flac',
  'assets/signals/animals/sa-d-dolphins-ci01-20190904T064203Z-grid-R1.png',
  'assets/signals/seismic/SOURCE.json', 'assets/signals/seismic/sur-bhz-20230206T0115-counts-minmax-1s-R1.i32', 'assets/signals/seismic/sur-bhz-20230206T0115-data-R1.json',
  'assets/signals/seismic/sur-bhz-20230206T0115-grid-w102-R1.png', 'assets/signals/seismic/sur-bhz-20230206T0115-vel-minmax-1s-R1.f32',
  'assets/signals/seismic/sur-bhz-20230206T0115-x800-R1.flac', 'assets/signals/seismic/sur-bhz-20230206T0128-P-x800-R1.flac',
  'assets/brand/apple-touch-icon.png', 'assets/brand/favicon.ico', 'assets/brand/me-mark-small.svg', 'assets/brand/me-mark.svg',
  'assets/signals/solar/SOURCE.json', 'assets/signals/solar/goes18-xrs-20251111T0800-240m-R1.json'];
const files = [...roots, ...extra].map(p => { const b = fs.readFileSync(path.join(root, p)); return { path: p, bytes: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex') }; });
const man = { note: 'Served-file manifest for the SIGNALS section 10 release candidate (signals-solar-ui: Solar frequencies, four hours of GOES-18 X-rays around the X5.1 flare of 11 Nov 2025, the lazily loaded signals-solar.js and its data file). Every path is fetched from the live site after release and must match byte for byte. The logo and favicon manifest (2026-12-03-brand-ui-manifest.json) and every earlier manifest are kept unchanged as their own records.',
  site: 'https://theonetheonlythechad.github.io/mother-earth/', root_page_files: roots.length, files };
if (process.argv.includes('--check')) {
  const have = JSON.parse(fs.readFileSync(OUT, 'utf8')); const a = JSON.stringify(have.files), b = JSON.stringify(files);
  if (a !== b) { const hp = new Map(have.files.map(f => [f.path, f.sha256])); for (const f of files) if (hp.get(f.path) !== f.sha256) console.error('DIFFERENT  ' + f.path);
    for (const f of have.files) if (!files.some(x => x.path === f.path)) console.error('MISSING    ' + f.path); process.exit(1); }
  console.log(`signals-solar manifest: ${files.length} files (${roots.length} root page files + ${extra.length} assets) match this tree`);
} else if (process.argv.includes('--pane')) {
  console.log(`(async()=>{const M=${JSON.stringify(files.map(f => [f.path, f.bytes, f.sha256]))},B=${JSON.stringify(man.site)},bad=[];for(const[p,n,h]of M){const r=await fetch(B+p+'?served-check='+Date.now(),{cache:'no-store'});const u=new Uint8Array(await r.arrayBuffer());const d=[...new Uint8Array(await crypto.subtle.digest('SHA-256',u))].map(x=>x.toString(16).padStart(2,'0')).join('');if(!r.ok||u.length!==n||d!==h)bad.push([p,r.status,u.length,d.slice(0,12)]);}return {checked:M.length,ok:M.length-bad.length,bad,at:new Date().toISOString()};})()`);
} else { fs.writeFileSync(OUT, JSON.stringify(man, null, 1) + '\n'); console.log(`wrote ${path.relative(root, OUT)}: ${files.length} files`); }
