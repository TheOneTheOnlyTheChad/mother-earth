/* What does one cold load of the Night sky page ask for? (GPT's final review, R2, 30 Dec 2026.)
 * Every browser event is kept, in order. A server log says what really arrived. Both must match the exact paths, queries and counts.
 * Runs on this checkout, and on another one as well if given, with no cache header and with ten minutes of caching.
 *   ENGINE=chromium|firefox|webkit  NODE_PATH=…  node phase1/nightsky-nav/requests.test.cjs [other checkout]      BREAK=<name> must FAIL */
const { coldLoad, serve, tally, ROOT } = require('./lib.cjs'), E = process.env.ENGINE || 'chromium', B = process.env.BREAK || '', T = tally(`nightsky-nav requests ${E}`), ok = T.ok;
const add = js => s => s.replace('</body>', `<script>addEventListener('load',()=>{${js}})</script></body>`), again = u => add(`fetch('${u}',{cache:'no-store'})`), H = 'night-sky.html';
const FAULTS = {
  'json-twice': [H, again('assets/night-sky/investigation.json?v=202612291230')], 'css-twice': [H, again('night-sky.css?v=202612291230')],
  'script-twice': [H, again('night-sky.js?v=202612291230')], 'logo-twice': [H, again('assets/brand/me-mark-small.svg')],
  'wrong-logo': [H, s => s.split('assets/brand/me-mark-small.svg').join('assets/brand/me-mark.svg')],   // same count, another file
  'wrong-key': [H, s => s.replace('night-sky.css?v=202612291230', 'night-sky.css?v=1')], 'sixth-file': [H, again('style.css')], 'other-site': [H, again('https://example.invalid/x')],
};
if (process.env.LIST) { console.log(Object.keys(FAULTS).join('\n')); process.exit(0); } if (B && !FAULTS[B]) { console.log('unknown fault'); process.exit(2); }
(async () => { for (const [n, root] of [['this checkout', ROOT], ...(process.argv[2] ? [['the other checkout', process.argv[2]]] : [])]) for (const cache of [undefined, 'max-age=600']) for (let i = 1; i <= 3; i++) {
  const S = await serve(FAULTS[B], B, { root, cache }); await coldLoad(ok, `${n}, ${cache || 'no cache header'}, load ${i}`, E, S, true); S.close(); }
  T.end(B); })();
