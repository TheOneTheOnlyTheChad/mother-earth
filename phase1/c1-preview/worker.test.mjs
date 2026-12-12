// Offline checks of the private preview Worker: generated RSA keys, mocked certificates, repository and R2.
//   node phase1/c1-preview/worker.test.mjs
import { webcrypto as C } from 'node:crypto';
const W = (await import('./worker.js')).default;
const TEAM = 'team.cloudflareaccess.com', AUD = 'a'.repeat(64), COMMIT = 'c'.repeat(40);
const kp = await C.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const jwk = { ...(await C.subtle.exportKey('jwk', kp.publicKey)), kid: 'k1', alg: 'RS256' };
const b64u = b => Buffer.from(b).toString('base64url');
async function tok(h = {}, b = {}, sign = true) {
  const now = Math.floor(Date.now() / 1000), head = b64u(JSON.stringify({ alg: 'RS256', kid: 'k1', ...h })), body = b64u(JSON.stringify({ iss: `https://${TEAM}`, aud: [AUD], exp: now + 600, ...b }));
  const sig = sign ? await C.subtle.sign('RSASSA-PKCS1-v1_5', kp.privateKey, new TextEncoder().encode(head + '.' + body)) : new Uint8Array(256);
  return `${head}.${body}.${b64u(sig)}`;
}
let upstream = [];
globalThis.fetch = async u => { u = String(u);
  if (u === `https://${TEAM}/cdn-cgi/access/certs`) return new Response(JSON.stringify({ keys: [jwk] }));
  upstream.push(u); return u.endsWith('/signals.html') ? new Response('<html>ok</html>') : new Response('no', { status: 404 }); };
const objs = { 'index-R1.json': '{"i":1}', 'ci131-1004.webp': 'WEBP' };
const env = { ACCESS_TEAM: TEAM, ACCESS_AUD: AUD, COMMIT, PRIV: { get: async k => k in objs ? { body: objs[k], size: objs[k].length, httpEtag: '"e"' } : null } };
const req = (p, t, m = 'GET') => new Request('https://x.workers.dev' + p, { method: m, headers: t ? { 'cf-access-jwt-assertion': t } : {} });
let pass = 0, fail = 0; const ok = (n, c, i) => { if (c) pass++; else { fail++; console.log('FAIL', n, i ?? ''); } };
const priv = r => r.headers.get('cache-control') === 'private, no-store' && r.headers.get('x-robots-tag') === 'noindex, nofollow';
const good = await tok(), now = Math.floor(Date.now() / 1000);
for (const [n, t] of [['no token', null], ['malformed', 'abc'], ['unsigned', await tok({}, {}, false)], ['wrong issuer', await tok({}, { iss: 'https://evil' })],
  ['wrong audience', await tok({}, { aud: ['b'] })], ['expired', await tok({}, { exp: now - 1 })], ['no expiry', await tok({}, { exp: undefined })],
  ['future nbf', await tok({}, { nbf: now + 3600 })], ['alg none', await tok({ alg: 'none' })], ['unknown kid', await tok({ kid: 'zz' })]]) {
  upstream = []; const r = await W.fetch(req('/assets/signals/suvi/index-R1.json', t), env);
  ok(`refused: ${n}`, r.status === 403 && priv(r) && upstream.length === 0, r.status);
}
let r = await W.fetch(req('/signals.html', good), { ...env, ACCESS_AUD: '' }); ok('missing configuration: 503, nothing fetched', r.status === 503 && priv(r));
r = await W.fetch(req('/assets/signals/suvi/index-R1.json', good), env); ok('valid token: private index from R2', r.status === 200 && await r.text() === '{"i":1}' && priv(r));
r = await W.fetch(req('/assets/signals/suvi/frames/ci131-1004.webp', good), env); ok('valid token: private frame from R2 as image/webp', r.status === 200 && r.headers.get('content-type') === 'image/webp' && priv(r));
r = await W.fetch(req('/assets/signals/suvi/other.json', good), env); ok('other private-folder paths: 404, never upstream', r.status === 404 && priv(r));
upstream = []; r = await W.fetch(req('/signals.html', good), env); ok('site file from the exact commit', r.status === 200 && upstream[0] === `https://raw.githubusercontent.com/TheOneTheOnlyTheChad/mother-earth/${COMMIT}/signals.html` && priv(r));
r = await W.fetch(req('/', good), env); ok('root redirect carries the private headers', r.status === 302 && r.headers.get('location') === '/signals.html#solar' && priv(r));
r = await W.fetch(req('/a/../b', good), env); ok('dot segments refused', r.status === 404);
r = await W.fetch(req('/signals.html', good, 'POST'), env); ok('writes refused', r.status === 405 && priv(r));
console.log(`c1-preview worker: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
