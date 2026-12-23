/* ME-002 unattended assessment PROTOTYPE: find -> fetch -> check -> publish, for a small separate Worker. NOT deployed; no schedule, no token, no real store.
 * Follows the hub's Wind collector: content-addressed create-only files, read back and hashed; one pointer moved last by a conditional write.
 * env: { R2, EDL_TOKEN }. deps: { fetch, now, makeFrame } so every fault can be tested offline. */
import { slotOf, Refused, NAME } from './imerg-frame.mjs';
export const P = { POINTER: 'precip/current.json', FRAMES: 'precip/frames/', COLLECTION: 'C2723758340-GES_DISC', MAX_FILE: 10 * 1024 * 1024, MAX_CMR: 200 * 1024, FRAME_BYTES: 777600, STALE_H: 8, EXPIRE_H: 18, KEEP_MS: 864e5,
  CMR: 'https://cmr.earthdata.nasa.gov/search/granules.umm_json?collection_concept_id=C2723758340-GES_DISC&sort_key=-start_date&page_size=6', HOST: 'data.gesdisc.earthdata.nasa.gov', LOGIN: 'urs.earthdata.nasa.gov', DIR: '/data/GPM_L3/GPM_3IMERGHHE.07/', TIMEOUT: 60000, REDIRECTS: 6 };
export const sha256 = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const iso = ms => new Date(ms).toISOString(), fail = (reason, detail = '') => ({ ok: false, reason, detail: String(detail).slice(0, 160) });
/** Days left on an Earthdata token, from its own expiry field; null when unreadable. The token itself is never logged or returned. */
export function tokenDays(t, now) { try { const e = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp; return Number.isFinite(e) ? Math.floor((e * 1e3 - now) / 864e5) : null; } catch (_) { return null; } }
async function bodyLimited(res, max) {
  const cl = Number(res.headers.get('content-length') || 0); if (cl > max) { try { await res.body.cancel(); } catch (_) { } return null; }
  const rd = res.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (n > max) { try { await rd.cancel(); } catch (_) { } return null; } parts.push(value); }
  const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out;
}
/** The newest acceptable slot in the public catalogue (no login). A version other than V07C is reported, never used. */
export async function findNewest(deps) {
  let r; try { r = await deps.fetch(P.CMR, { signal: AbortSignal.timeout(P.TIMEOUT) }); } catch (e) { return fail('catalogue unreachable', e); } if (r.status !== 200) return fail('catalogue error', r.status);
  let items; try { const b = await bodyLimited(r, P.MAX_CMR); items = JSON.parse(new TextDecoder().decode(b)).items; } catch (e) { return fail('catalogue unreadable', e); } if (!Array.isArray(items) || !items.length) return fail('catalogue empty');
  const good = []; let other = null;
  for (const i of items) { const n = String(i.umm.GranuleUR).replace(/^GPM_3IMERGHHE\.07:/, ''); if (!NAME.test(n)) { other ??= n; continue; }
    let s; try { s = slotOf(n); } catch (_) { continue; } const d = new Date(s.start), doy = Math.floor((s.start - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5), dates = Object.fromEntries((i.umm.ProviderDates || []).map(x => [x.Type, x.Date]));
    if (s.end > deps.now()) continue;   // a slot that has not ended is not believable
    good.push({ name: n, ...s, produced: i.umm.DataGranule.ProductionDateTime, archived: dates.Insert || null, url: `https://${P.HOST}${P.DIR}${d.getUTCFullYear()}/${String(doy).padStart(3, '0')}/${n}` }); }   // the address is built here, never taken from the answer
  good.sort((a, b) => b.start - a.start); return good.length ? { ok: true, newest: good[0], other } : fail('no V07C file listed', other || '');
}
/** Whole file with the token. Redirects are followed by hand: the token goes only to NASA's archive and login hosts, over https. */
export async function fetchFile(env, deps, url) {
  let at = url; const seen = [];
  for (let k = 0; k <= P.REDIRECTS; k++) { const u = new URL(at); if (u.protocol !== 'https:') return fail('redirect refused', u.protocol); const trusted = u.host === P.HOST || u.host === P.LOGIN; seen.push(u.host);
    let r; try { r = await deps.fetch(at, { redirect: 'manual', headers: trusted ? { Authorization: 'Bearer ' + env.EDL_TOKEN } : {}, signal: AbortSignal.timeout(P.TIMEOUT) }); } catch (e) { return fail('file unreachable', e); }
    if (r.status >= 300 && r.status < 400) { const l = r.headers.get('location'); try { await r.body?.cancel(); } catch (_) { } if (!l) return fail('redirect without an address'); at = new URL(l, at).href; continue; }
    if (r.status === 401 || r.status === 403) return fail('login refused', `${r.status} at ${u.host}`); if (r.status !== 200) return fail('file http error', `${r.status} at ${u.host}`);
    if (/text\/html/i.test(r.headers.get('content-type') || '')) return fail('login refused', 'a web page came instead of the file');
    let b; try { b = await bodyLimited(r, P.MAX_FILE); } catch (e) { return fail('file cut short', e); } if (!b) return fail('file too large'); return { ok: true, buf: b.buffer, hosts: seen }; }
  return fail('too many redirects', seen.join(' > '));
}
const empty = () => ({ schema: 'me-precip-current-1', current: null, previous: null, last_attempt: null, last_success: null });
export async function readPointer(env) { const o = await env.R2.get(P.POINTER); return o ? { cur: JSON.parse(await o.text()), etag: o.etag } : { cur: empty(), etag: null }; }
async function update(env, change) {
  for (let i = 0; i < 5; i++) { const { cur, etag } = await readPointer(env), body = change(cur); if (!body) return { wrote: false, cur };
    if (await env.R2.put(P.POINTER, JSON.stringify(body), { httpMetadata: { contentType: 'application/json' }, onlyIf: etag ? { etagMatches: etag } : { etagDoesNotMatch: '*' } }) !== null) return { wrote: true, cur: body }; }
  throw new Error('pointer kept changing');
}
/** Newer slot wins. Same slot: only a LATER production time with different bytes replaces it (a NASA revision). Never backwards. */
export const supersedes = (a, b) => !b || a.start > b.start || (a.start === b.start && Date.parse(a.produced) > Date.parse(b.produced) && a.sha256 !== b.sha256);
export async function run(env, deps) {
  const t0 = deps.now(), days = tokenDays(env.EDL_TOKEN || '', t0);
  const end = async (status, reason, extra = {}) => { const note = { at: iso(t0), status, reason, detail: extra.detail || '', token_days_left: days };
    try { await update(env, c => c.last_attempt && c.last_attempt.at > note.at ? null : { ...c, last_attempt: note, last_success: status === 'down' ? c.last_success : note.at }); } catch (_) { } return { status, reason, ...extra }; };
  const f = await findNewest(deps); if (!f.ok) return end('down', f.reason, { detail: f.detail });
  const { cur } = await readPointer(env), g = f.newest, held = cur.current, warn = f.other ? 'other version listed: ' + f.other : '';
  if (held && !(g.start > held.start || (g.start === held.start && Date.parse(g.produced) > Date.parse(held.produced)))) return end('ok', 'nothing newer', { detail: warn });
  if (!env.EDL_TOKEN) return end('down', 'no token'); const got = await fetchFile(env, deps, g.url); if (!got.ok) return end('down', got.reason, { detail: got.detail });
  let m; const input = await sha256(got.buf); try { m = await deps.makeFrame(got.buf, g.name); } catch (e) { return end('down', e instanceof Refused ? 'file refused' : 'processing failed', { detail: e.message }); }
  const fetched = iso(deps.now()), sha = await sha256(m.frame), key = P.FRAMES + sha + '.bin.gz';
  // the store keeps the frame gzipped; its NAME is the hash of the decoded bytes, checked again on every read
  const gz = new Uint8Array(await new Response(new Blob([m.frame]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  const good = async () => { try { const o = await env.R2.get(key); if (!o) return 'absent'; const b = new Uint8Array(await new Response(new Blob([await o.arrayBuffer()]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); return b.length === P.FRAME_BYTES && await sha256(b) === sha ? 'same' : 'differs'; } catch (_) { return 'unreadable'; } };
  let had = await good(); if (had === 'absent') { try { await env.R2.put(key, gz, { httpMetadata: { contentType: 'application/octet-stream', contentEncoding: 'gzip' }, customMetadata: { sha256: sha, slot: iso(g.start) }, onlyIf: { etagDoesNotMatch: '*' } }); } catch (e) { return end('down', 'frame write failed', { detail: e.message }); } had = await good(); }
  if (had !== 'same') return end('down', 'stored frame ' + had);
  const rev = { slot_start: iso(g.start), slot_end: iso(g.end), start: g.start, sha256: sha, key, bytes: P.FRAME_BYTES, stored_bytes: gz.length, stats: m.stats, source: { file: g.name, bytes: m.source.bytes, sha256: input, version: 'V07C', header_version: m.source.header_version }, produced: g.produced, archived: g.archived, fetched, stale_at: iso(g.end + P.STALE_H * 36e5), expires_at: iso(g.end + P.EXPIRE_H * 36e5) };
  const up = await update(env, c => supersedes(rev, c.current) ? { ...c, previous: c.current, current: { ...rev, published: iso(deps.now()) }, last_attempt: { at: iso(t0), status: 'ok', reason: 'published', detail: warn, token_days_left: days }, last_success: iso(t0) } : null);
  if (!up.wrote) return end('ok', 'superseded by a newer picture');
  return { status: 'ok', reason: 'published', slot: rev.slot_start, sha256: sha, skipped_slots: held && g.start > held.start ? (g.start - held.start) / 18e5 - 1 : 0 };
}
/** Bounded storage: a frame named by neither current nor previous goes once it is a day old. The pointer is read again before deleting. */
export async function prune(env, deps) { const gone = [], l = await env.R2.list({ prefix: P.FRAMES }); for (const o of l.objects) { if (deps.now() - new Date(o.uploaded).getTime() < P.KEEP_MS) continue; const { cur } = await readPointer(env); if ([cur.current, cur.previous].some(r => r && r.key === o.key)) continue; await env.R2.delete(o.key); gone.push(o.key); } return gone; }
/** What the page would read. Age is judged from the slot's END, never from when we fetched it; an expired picture is not offered. */
export async function meta(env, now) { const { cur } = await readPointer(env), c = cur.current, state = !c || now >= Date.parse(c.expires_at) ? 'unavailable' : now >= Date.parse(c.stale_at) ? 'stale' : 'latest available'; return { state, now: iso(now), frame: state === 'unavailable' ? null : c, last_known_slot: c && c.slot_start, last_attempt: cur.last_attempt, last_success: cur.last_success }; }
