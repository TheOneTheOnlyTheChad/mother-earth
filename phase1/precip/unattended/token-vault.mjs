/* ME-002 unattended assessment PROTOTYPE: keeps two Earthdata tokens and renews them without the account password. NOT deployed; no real token has been used.
 * NASA: POST /api/users/renew_token with the token itself returns a replacement and INVALIDATES the one sent. At most two tokens are valid at once, 60 days each.
 * So: two independent tokens; never renew one unless the other has worked recently; write down the intention before asking; save and read back before anything uses the new one.
 * store: { get(key), put(key, value) } SYNCHRONOUS, plus flush() that resolves once writes are durable: ONE Durable Object's private SQLite storage (ctx.storage.kv, ctx.storage.sync). key: AES-256 key bytes from a Worker secret. */
export const V = { URL: 'https://urs.earthdata.nasa.gov/api/users/renew_token', DAY: 864e5, RENEW_DAYS: 30, OTHER_DAYS: 7, LAST_DAYS: 3, PROVEN_MS: 1728e5, REFUSED_MS: 864e5, LEND_MS: 9e5, WARN_DAYS: 14, SAVES: 4, MAX: 16384, TIMEOUT: 30000 };
const enc = new TextEncoder(), dec = new TextDecoder(), b64 = u => { let s = ''; for (const c of new Uint8Array(u)) s += String.fromCharCode(c); return btoa(s); }, un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const fingerprint = async t => b64(await crypto.subtle.digest('SHA-256', enc.encode(t))).slice(0, 16);
/** The token's own expiry field, in ms, or null. Never guessed. */
export function expiry(t) { try { const e = JSON.parse(dec.decode(un(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))).exp; return Number.isFinite(e) && e > 0 ? e * 1e3 : null; } catch (_) { return null; } }
const shaped = t => typeof t === 'string' && t.length >= 20 && t.length <= 8192 && /^[\w.~+/=-]+$/.test(t);
export class Vault {
  constructor(store, key, deps) { this.s = store; this.k = key; this.d = deps; }
  async #aes() { return this.key ??= await crypto.subtle.importKey('raw', this.k, 'AES-GCM', false, ['encrypt', 'decrypt']); }
  async #lock(slot, t) { const iv = crypto.getRandomValues(new Uint8Array(12)); return b64(iv) + '.' + b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(slot) }, await this.#aes(), enc.encode(t))); }
  async #open(slot, box) { const [i, c] = box.split('.'); return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(i), additionalData: enc.encode(slot) }, await this.#aes(), un(c))); }
  /** Read, change and write one slot in one synchronous step: nothing else can run in between. */
  #edit(slot, f) { const c = this.s.get(slot) || null, n = f(c); if (n) this.s.put(slot, n); return n; }
  /** Chad enters a token as a Worker secret; it is taken in once. The same value is never taken in again, so an old seed cannot overwrite a renewed token. */
  async seed(slot, token) { if (!shaped(token)) return 'not a token'; const fp = await fingerprint(token), box = await this.#lock(slot, token), exp = expiry(token); let did = 'already held';
    this.#edit(slot, c => { if (c && c.seed_fp === fp) return null; did = 'taken in'; return { box, fp, seed_fp: fp, exp, last_ok: 0, refused: 0, asked: 0, lent: 0 }; }); await this.s.flush(); return did; }
  #both() { return [['A', this.s.get('A')], ['B', this.s.get('B')]].filter(([, c]) => c); }
  /** A token for one download. The one that worked longest ago goes first, so both stay proven; one refused in the last day goes last. */
  async take(not = null) { const now = this.d.now(), l = this.#both().filter(([n, c]) => n !== not && !(c.exp && c.exp <= now)); if (!l.length) return null;
    const r = c => c.refused && now - c.refused < V.REFUSED_MS ? 1 : 0; l.sort(([, a], [, b]) => r(a) - r(b) || a.last_ok - b.last_ok); 
    for (const [slot, seen] of l) { let token; try { token = await this.#open(slot, seen.box); } catch (_) { continue; } const c = this.#edit(slot, c => c.fp === seen.fp ? { ...c, lent: now + V.LEND_MS } : null); if (c) return { slot, fp: c.fp, token }; } throw new Error('no token could be opened'); }
  /** What NASA made of it. Ignored if the slot has moved on to another token meanwhile, so a late answer cannot blacken a new token. */
  async report(slot, fp, how) { const now = this.d.now(); this.#edit(slot, c => !c || c.fp !== fp ? null : how === 'worked' ? { ...c, lent: 0, last_ok: now, refused: 0, asked: 0 } : how === 'refused' ? { ...c, lent: 0, refused: now } : { ...c, lent: 0 }); }
  /** At most one renewal, and none a day after the last. Returns fixed words only; never a token. */
  async renew() {
    const now = this.d.now(), last = this.s.get('last') || 0; if (now - last < V.DAY) return 'too soon';
    const all = this.#both(), left = c => c.exp ? (c.exp - now) / V.DAY : null, usable = c => c && left(c) > 0 && !c.refused && !c.asked, proven = c => usable(c) && left(c) >= V.OTHER_DAYS && now - c.last_ok < V.PROVEN_MS;
    const due = all.filter(([, c]) => usable(c) && left(c) <= V.RENEW_DAYS).sort(([, a], [, b]) => a.exp - b.exp); if (!due.length) return 'nothing due';
    const pick = due.find(([n]) => proven((all.find(([m]) => m !== n) || [])[1])) || due.find(([n, c]) => left(c) <= V.LAST_DAYS && !usable((all.find(([m]) => m !== n) || [])[1])); if (!pick) return 'waiting: the other token is not proven';
    const [slot, was] = pick; let mine = false;   // the intention is on disk before NASA is asked: a crash from here on is visible to the next run
    const c = this.#edit(slot, c => { if (!c || c.fp !== was.fp || c.asked || c.lent > now) return null; mine = true; return { ...c, asked: now }; }); if (!mine) return 'in use'; this.s.put('last', now); await this.s.flush();
    const old = await this.#open(slot, c.box); let r, body;
    try { r = await this.d.fetch(V.URL, { method: 'POST', redirect: 'manual', headers: { Authorization: 'Bearer ' + old }, signal: AbortSignal.timeout(V.TIMEOUT) }); if (r.status === 200) { const t = await r.text(); body = t.length <= V.MAX ? JSON.parse(t) : null; } } catch (_) { return 'unknown: no clear answer'; }
    if (r.status === 401) { this.#edit(slot, c => c.fp === was.fp ? { ...c, asked: 0, refused: now } : null); return 'refused'; }
    if (r.status >= 400 && r.status < 500) { this.#edit(slot, c => c.fp === was.fp ? { ...c, asked: 0 } : null); return 'not accepted'; }
    const t = body && body.access_token; if (r.status !== 200 || !shaped(t) || t === old) return 'unknown: no clear answer';
    const fp = await fingerprint(t), box = await this.#lock(slot, t), exp = expiry(t);   // from here the old token is dead and this copy is the only one
    for (let k = 0; k < V.SAVES; k++) { try { this.#edit(slot, c => c.fp === was.fp || c.fp === fp ? { ...c, box, fp, exp, last_ok: 0, refused: 0, asked: 0, lent: 0 } : null); await this.s.flush(); const back = this.s.get(slot); if (back.fp === fp && await this.#open(slot, back.box) === t) return 'renewed'; } catch (_) { } if (this.d.sleep) await this.d.sleep(500 * 2 ** k); }
    return 'lost: renewed but not saved';   // the slot still says "asked", its old token will be refused, the other token carries the feed and Chad is told
  }
  /** For the private log and the warning. No token, no fingerprint. */
  async health() { const now = this.d.now(), slots = {}, need = []; for (const n of ['A', 'B']) { const c = this.s.get(n), days = c && c.exp ? Math.floor((c.exp - now) / V.DAY) : null;
      const state = !c ? 'missing' : c.exp && c.exp <= now ? 'expired' : c.refused ? 'refused' : c.asked ? 'renewal unresolved' : c.exp ? 'held' : 'expiry unknown'; slots[n] = { state, days }; if (state !== 'held') need.push(`${n}: ${state}`); else if (days < V.WARN_DAYS) need.push(`${n}: ${days} days left`); }
    return { slots, needs_chad: need, feed_can_log_in: Object.values(slots).some(s => ['held', 'renewal unresolved', 'expiry unknown'].includes(s.state)) }; }
}
