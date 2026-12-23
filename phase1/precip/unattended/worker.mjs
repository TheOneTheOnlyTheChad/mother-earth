/* ME-002 unattended assessment PROTOTYPE worker: only for the local Workers runtime (workerd.test.mjs). Not deployed; no wrangler file on purpose. */
import { makeFrame, Refused } from './imerg-frame.mjs'; import { run, prune, meta, readPointer, P, sha256 } from './precip-job.mjs';
const deps = { fetch: (u, i) => fetch(u, i), now: () => Date.now(), makeFrame };
export default {
  async scheduled(_e, env) { await run(env, deps); await prune(env, deps); },
  async fetch(req, env) { const p = new URL(req.url).pathname, H = { 'Access-Control-Allow-Origin': '*' };
    if (p === '/test/run') return Response.json(await run(env, { ...deps, now: () => Number(req.headers.get('x-now')) || Date.now() }));      // test only
    if (p === '/test/decode') { try { const f = await makeFrame(await req.arrayBuffer(), req.headers.get('x-name')); return Response.json({ sha: await sha256(f.frame), stats: f.stats }); } catch (e) { return Response.json({ refused: e.message, kind: e instanceof Refused ? 'Refused' : 'crash' }, { status: 422 }); } }
    if (p === '/precip/meta') return Response.json(await meta(env, Number(req.headers.get('x-now')) || Date.now()), { headers: { ...H, 'Cache-Control': 'no-store' } });
    const m = /^\/precip\/frame\/([0-9a-f]{64})\.bin$/.exec(p); if (!m) return new Response('not found', { status: 404, headers: H }); const { cur } = await readPointer(env), c = [cur.current, cur.previous].find(r => r && r.sha256 === m[1]); if (!c) return new Response('not found', { status: 404, headers: H });
    const o = await env.R2.get(c.key); return o ? new Response(o.body, { encodeBody: 'manual', headers: { ...H, 'Content-Type': 'application/octet-stream', 'Content-Encoding': 'gzip', 'Cache-Control': 'public, max-age=86400, immutable' } }) : new Response('missing', { status: 503, headers: H }); } };
