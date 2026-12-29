/* Builds the one-file try-it copy from the branch's own files. Run from the repo root:
 *   node phase1/night-sky/build-single.mjs <output.html>
 * It puts the style, script, brand mark and data INSIDE the page. The data is an inert JSON block read by the same script, not fetched:
 * Claude's file viewer blocks a page from fetching, even its own data: address, which is why the first copy failed. */
import { readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const rd = f => readFileSync(new URL('../../' + f, import.meta.url), 'utf8'), out = process.argv[2]; if (!out) { console.error('say where to write it'); process.exit(1); }
const swap = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('expected once: ' + a); return s.split(a).join(b); };
// the website's header, tabs and Menu lead nowhere from one file: swap the marked block back to the plain header the copy has always had
const HEADER = '<header><img src="assets/brand/me-mark-small.svg" width="28" height="28" alt=""><b>Mother Earth</b><a href="index.html">Back to Earth now</a></header>', BLOCK = /<!-- NIGHTSKY-NAV:BEGIN -->[\s\S]*?<!-- NIGHTSKY-NAV:END -->/g, page = rd('night-sky.html');
if ((page.match(BLOCK) || []).length !== 1 || page.split('NIGHTSKY-NAV:').length !== 3) throw new Error('expected exactly one whole NIGHTSKY-NAV block');
let h = page.replace(BLOCK, () => HEADER).split('assets/brand/me-mark-small.svg').join('data:image/svg+xml;base64,' + Buffer.from(rd('assets/brand/me-mark-small.svg')).toString('base64'));
const css = h.match(/<link rel="stylesheet" href="night-sky\.css[^>]*>/)[0], js = h.match(/<script src="night-sky\.js[^>]*><\/script>/)[0], src = h.match(/ data-src="[^"]*"/)[0], code = rd('night-sky.js'); if (/<\/script/i.test(code)) throw new Error('the script would end itself');
h = swap(h, css, '<style>' + rd('night-sky.css') + '</style>'); h = swap(h, src, '');
h = swap(h, js, '<script type="application/json" id="data">' + rd('assets/night-sky/investigation.json').trim().replace(/</g, '\\u003c') + '</script>\n<script>' + code + '</script>');
h = swap(h, '<a href="index.html">Back to Earth now</a>', '<span class="end">Try-it copy</span>'); h = swap(h, 'A dated investigation, not a live feed.', 'Try-it copy, all in one file: not the website, and it does not update.');
h = swap(h, '<a href="sources.html#nightsky">How this page is sourced</a>', 'The website’s Sources page says how it was made.');
writeFileSync(out, h); console.log(`${out}: ${Buffer.byteLength(h)} B, sha256 ${createHash('sha256').update(h).digest('hex')}`);
