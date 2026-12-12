/* Mother Earth · SIGNALS C1 private preview Worker (separate from the hub and the public site). 12 Dec 2026.
 *
  * Privacy: Cloudflare Access sits in front of this Worker's workers.dev address, and the Worker itself refuses every request
   * that does not carry a valid Access token for this application (RS256, issuer = the team domain, audience = ACCESS_AUD,
    * not expired). If Access were ever switched off, or the variables were missing, the Worker refuses everything (fail closed).
     *
      * Content: the derived SUVI images and their index come only from the private R2 bucket bound as PRIV (never public);
       * every other path is the exact candidate commit's file from the public repository (COMMIT), so the preview is that commit.
        * Responses are private, uncached by shared caches and not indexed.
         *
          * Bindings and variables (set in the dashboard): PRIV (R2), COMMIT (40-hex), ACCESS_TEAM (e.g. name.cloudflareaccess.com),
           * ACCESS_AUD (the Access application's audience tag). No secrets.
            */
const REPO = 'https://raw.githubusercontent.com/TheOneTheOnlyTheChad/mother-earth/';
const PRIVATE_RE = /^\/assets\/signals\/suvi\/(index-R1\.json|frames\/(ci131-\d{4}\.webp))$/;
const TYPES = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  json: 'application/json', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', woff2: 'font/woff2',
  txt: 'text/plain; charset=utf-8', ico: 'image/x-icon', geojson: 'application/json', bin: 'application/octet-stream'
};
const BASE_HEADERS = { 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex, nofollow', 'referrer-policy': 'no-referrer', 'x-content-type-options': 'nosniff' };

let KEYS = null, KEYS_AT = 0;
const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function certs(team, force) {
  if (!force && KEYS && Date.now() - KEYS_AT < 3600e3) return KEYS;
  const r = await fetch(`https://${team}/cdn-cgi/access/certs`, { cf: { cacheTtl: 300 } });
  if (!r.ok) throw new Error('certs');
  KEYS = (await r.json()).keys || []; KEYS_AT = Date.now(); return KEYS;
}
async function verify(token, env) {
  const parts = token.split('.'); if (parts.length !== 3) return false;
  const head = JSON.parse(new TextDecoder().decode(b64u(parts[0]))), body = JSON.parse(new TextDecoder().decode(b64u(parts[1])));
  if (head.alg !== 'RS256') return false;
  for (const force of [false, true]) {
    const jwk = (await certs(env.ACCESS_TEAM, force)).find(k => k.kid === head.kid); if (!jwk) continue;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const good = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
    if (!good) return false;
    const now = Math.floor(Date.now() / 1000), aud = Array.isArray(body.aud) ? body.aud : [body.aud];
    return body.iss === `https://${env.ACCESS_TEAM}` && aud.includes(env.ACCESS_AUD) && typeof body.exp === 'number' && body.exp > now && (!body.nbf || body.nbf <= now + 60);
  }
  return false;
}
const deny = (status, msg) => new Response(msg + '\n', { status, headers: { ...BASE_HEADERS, 'content-type': 'text/plain; charset=utf-8' } });

export default {
  async fetch(req, env) {
    if (!env.ACCESS_TEAM || !env.ACCESS_AUD || !/^[0-9a-f]{40}$/.test(env.COMMIT || '') || !env.PRIV) return deny(503, 'Preview not configured. Nothing is served.');
    const tok = req.headers.get('cf-access-jwt-assertion');
    let ok = false; try { ok = !!tok && await verify(tok, env); } catch (e) { ok = false; }
    if (!ok) return deny(403, 'Private preview. Sign in through Cloudflare Access.');
    if (req.method !== 'GET' && req.method !== 'HEAD') return deny(405, 'Read only.');
    const u = new URL(req.url); let p = decodeURIComponent(u.pathname);
    if (p === '/') return new Response(null, { status: 302, headers: { ...BASE_HEADERS, location: '/signals.html#solar' } });
    if (p.includes('..') || p.includes('//') || /(^|\/)\./.test(p)) return deny(404, 'Not found.');
    const m = PRIVATE_RE.exec(p);
    if (m) {
      const obj = await env.PRIV.get(m[2] || m[1]); if (!obj) return deny(404, 'Not found.');
      return new Response(req.method === 'HEAD' ? null : obj.body, { headers: { ...BASE_HEADERS, 'content-type': TYPES[p.split('.').pop()], 'content-length': String(obj.size), etag: obj.httpEtag } });
    }
    if (p.startsWith('/assets/signals/suvi/')) return deny(404, 'Not found.');
    const r = await fetch(REPO + env.COMMIT + p, { cf: { cacheTtl: 60 } });
    if (!r.ok) return deny(r.status === 404 ? 404 : 502, r.status === 404 ? 'Not found.' : 'Upstream error.');
    return new Response(req.method === 'HEAD' ? null : r.body, { headers: { ...BASE_HEADERS, 'content-type': TYPES[(p.split('.').pop() || '').toLowerCase()] || 'application/octet-stream' } });
  },
};
