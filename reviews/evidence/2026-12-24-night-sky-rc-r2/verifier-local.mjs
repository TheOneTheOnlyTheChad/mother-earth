/* Runs the unchanged live verifier against a local export, through a stand-in fetch. Not a live check.
 *   node reviews/evidence/2026-12-24-night-sky-rc-r2/verifier-local.mjs <export> */
import { readFileSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const D = process.argv[2], N = 'reviews/evidence/2026-12-24-night-sky-rc-r2', V = readFileSync(path.join(D, N + '-live-verify.js'), 'utf8'), SITE = '/mother-earth/', out = {};
const run = async bad => { const f = async u => { const p = decodeURIComponent(new URL(u).pathname).slice(SITE.length); let b; try { b = readFileSync(path.join(D, p)); } catch { return { status: 404, ok: false, arrayBuffer: async () => new ArrayBuffer(0) }; } if (p === bad) { b = Buffer.from(b); b[b.length - 2] ^= 1; } return { status: 200, ok: true, arrayBuffer: async () => new Uint8Array(b).buffer }; };
  const r = await vm.runInNewContext(V, { fetch: f, crypto, URL, AbortController, setTimeout, clearTimeout, Uint8Array, console: { log() {} }, Intl, Date }); return { manifest_ok: r.manifest_ok, checked: r.checked, ok: r.ok, bad: r.bad.map(x => x.path) }; };
out.normal = await run(null); for (const p of ['index.html', 'sources.html', 'night-sky.html', 'night-sky.css', 'night-sky.js', 'assets/night-sky/investigation.json', N + '-manifest.json']) out['tamper ' + p] = await run(p);
writeFileSync(new URL('./verifier-local-run.json', import.meta.url), JSON.stringify(out, null, 1) + '\n'); console.log(JSON.stringify(out));
