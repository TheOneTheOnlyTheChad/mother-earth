/* ME-002 unattended assessment PROTOTYPE: find -> fetch -> check -> publish, for a small separate Worker. NOT deployed; no schedule, no token, no real store.
 * Follows the hub's Wind collector: content-addressed create-only files, read back and hashed; one pointer moved last by a conditional write.
 * env: { R2, EDL_TOKEN }. deps: { fetch, now, makeFrame } so every fault can be tested offline. */
import { slotOf, Refused, NAME } from './imerg-frame.mjs';
export const P = { POINTER: 'precip/current.json', FRAMES: 'precip/frames/', COLLECTION: 'C2723758340-GES_DISC', MAX_FILE: 10 * 1024 * 1024, MAX_CMR: 200 * 1024, FRAME_BYTES: 777600, STALE_H: 8, EXPIRE_H: 18, KEEP_MS: 864e5, CLOCK_MS: 3e5,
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
/** A real UTC time written YYYY-MM-DDThh:mm:ss(.fraction)Z, or null. 30 February and the like do not round-trip and are refused. */
export function utc(v) { if (typeof v !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d{1,9})?Z$/.test(v)) return null; const t = Date.parse(v); return Number.isFinite(t) && new Date(t).toISOString().slice(0, 19) === v.slice(0, 19) ? t : null; }
const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
/** One catalogue record: a candidate, { other: name } for another file version, or { skip: reason }. Never throws, never fills in a missing time.
 * The reasons are fixed words: nothing from the record is echoed except a file name that has the IMERG Early shape. */
export function record(i, now) {
  if (!isObj(i) || !isObj(i.umm)) return { skip: 'no metadata' }; const u = i.umm; if (typeof u.GranuleUR !== 'string') return { skip: 'no file name' };
  const n = u.GranuleUR.replace(/^GPM_3IMERGHHE\.07:/, ''); if (!NAME.test(n)) return /^3B-HHR-E\.MS\.MRG\.3IMERG\.[\w.-]{1,60}$/.test(n) ? { other: n } : { skip: 'unknown file name' };
  let s; try { s = slotOf(n); } catch (_) { return { skip: 'file name is not a half hour' }; } if (s.end > now) return { skip: 'half hour has not ended' };
  if (!isObj(u.DataGranule)) return { skip: 'no production time' }; const made = utc(u.DataGranule.ProductionDateTime); if (made === null) return { skip: 'no production time' }; if (made < s.end || made > now + P.CLOCK_MS) return { skip: 'impossible production time' };
  if (!Array.isArray(u.ProviderDates)) return { skip: 'no archive time' }; const ins = u.ProviderDates.find(x => isObj(x) && x.Type === 'Insert'), filed = ins ? utc(ins.Date) : null; if (filed === null) return { skip: 'no archive time' };
  const d = new Date(s.start), doy = Math.floor((s.start - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5);   // the address is built here, never taken from the answer
  return { name: n, ...s, produced: iso(made), archived: iso(filed), url: `https://${P.HOST}${P.DIR}${d.getUTCFullYear()}/${String(doy).padStart(3, '0')}/${n}` };
}
/** The newest acceptable slot in the public catalogue (no login). A version other than V07C is reported, never used. */
export async function findNewest(deps) {
  let r; try { r = await deps.fetch(P.CMR, { signal: AbortSignal.timeout(P.TIMEOUT) }); } catch (e) { return fail('catalogue unreachable', e); } if (r.status !== 200) return fail('catalogue error', r.status);
  let items; try { const b = await bodyLimited(r, P.MAX_CMR); items = JSON.parse(new TextDecoder().decode(b)).items; } catch (e) { return fail('catalogue unreadable', e); } if (!Array.isArray(items)) return fail('catalogue unreadable', 'no list of records'); if (!items.length) return fail('catalogue empty');
  const good = [], skipped = []; let other = null;
  for (const i of items) { const x = record(i, deps.now()); if (x.skip) skipped.push(x.skip); else if (x.other) other ??= x.other; else good.push(x); }
  const note = skipped.length ? `${skipped.length} of ${items.length} records skipped: ${[...new Set(skipped)].join(', ')}` : '', all = [note, other && 'other version listed: ' + other].filter(Boolean).join('; ');
  good.sort((a, b) => b.start - a.start || Date.parse(b.produced) - Date.parse(a.produced)); if (good.length) return { ok: true, newest: good[0], other, skipped: skipped.length, note: all };
  return skipped.length ? fail('catalogue records invalid', all) : fail('no V07C file listed', other || '');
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
  let end; try { return await attempt(env, deps, f => { end = f; }); } catch (e) { if (!end) throw e; return end('down', 'unexpected error', { detail: e && e.name }); }   // the message is not kept: it could quote a request
}
async function attempt(env, deps, ready) {
  const t0 = deps.now(), days = tokenDays(env.EDL_TOKEN || '', t0);
  const end = async (status, reason, extra = {}) => { const note = { at: iso(t0), status, reason, detail: extra.detail || '', token_days_left: days };
    try { await update(env, c => c.last_attempt && c.last_attempt.at > note.at ? null : { ...c, last_attempt: note, last_success: status === 'down' ? c.last_success : note.at }); } catch (_) { } return { status, reason, ...extra }; };
  ready(end);
  const f = await findNewest(deps); if (!f.ok) return end('down', f.reason, { detail: f.detail });
  const { cur } = await readPointer(env), g = f.newest, held = cur.current, warn = f.note;
  if (held && !(g.start > held.start || (g.start === held.start && Date.parse(g.produced) > Date.parse(held.produced)))) return end('ok', 'nothing newer', { detail: warn });
  let got = fail('no token'), last = null;   // with a vault: a refused token is reported and the standby is tried once in the same run
  for (let k = 0; k < (deps.tokens ? 2 : 1); k++) { let hold; try { hold = deps.tokens ? await deps.tokens.take(last) : env.EDL_TOKEN && { token: env.EDL_TOKEN }; } catch (_) { return end('down', 'token store unavailable'); } if (!hold) break;
    got = await fetchFile({ EDL_TOKEN: hold.token }, deps, g.url); last = hold.slot; if (deps.tokens) try { await deps.tokens.report(hold.slot, hold.fp, got.ok ? 'worked' : got.reason === 'login refused' ? 'refused' : 'unknown'); } catch (_) { } if (got.reason !== 'login refused') break; }
  if (!got.ok) return end('down', got.reason, { detail: got.detail });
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
export async function meta(env, now) { const { cur } = await readPointer(env), c = cur.current, state = !c || now >= Date.parse(c.expires_at) ? 'unavailable' : now >= Date.parse(c.stale_at) ? 'stale' : 'latest available'; return { state, now: iso(now), frame: state === 'unavailable' ? null : c, last_known_slot: c && c.slot_start, last_attempt: cur.last_attempt && { ...cur.last_attempt, token_days_left: undefined }, last_success: cur.last_success }; }
