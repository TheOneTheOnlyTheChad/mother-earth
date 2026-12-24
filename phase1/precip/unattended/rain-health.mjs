/* ME-002 PROTOTYPE: the two verdicts an outside watcher (UptimeRobot) would poll. NOT deployed. 200 = fine, 503 = Chad should know.
 * Two addresses, because the watcher alerts once per outage: a login warning that lasts for days must not hide a picture that stops later.
 * Answers use fixed words only: no token, fingerprint, day count, file name or error text. */
export const RH = { STALE_H: 8, EXPIRE_H: 18, RUN_MS: 150 * 6e4, SKEW_MS: 3e5 };   // STALE_H and EXPIRE_H must equal the job's (checked by the suite); hourly runs: two missed, plus half an hour
const good = { ok: true, reason: 'ok' }, bad = reason => ({ ok: false, reason }), when = v => typeof v === 'string' ? Date.parse(v) : NaN;
/** Is there a current picture and is the job still running? cur = the stored pointer. Age counts from the END of the half hour, as on the page. */
export function pictureVerdict(cur, now) {
  const end = when(cur?.current?.slot_end), ran = when(cur?.last_attempt?.at);
  if (!Number.isFinite(end)) return bad('no picture'); if (end > now + RH.SKEW_MS || ran > now + RH.SKEW_MS) return bad('time does not make sense');
  if (now - end >= RH.EXPIRE_H * 36e5) return bad('picture unavailable'); if (now - end >= RH.STALE_H * 36e5) return bad('picture stale');
  if (!Number.isFinite(ran) || now - ran >= RH.RUN_MS) return bad('job not running'); return good;
}
/** Does a login need Chad? h = Vault.health(). An unresolved renewal is not a problem by itself: the next download or two settles it.
 * It never hides an expiry: its days left are checked like any other. */
export function loginVerdict(h) {
  const s = h && h.slots; if (!s || !s.A || !s.B) return bad('login state unknown'); if (h.feed_can_log_in !== true) return bad('no working login');
  for (const n of ['A', 'B']) { const { state, days } = s[n]; if (state !== 'held' && state !== 'renewal unresolved') return bad('a login needs replacing'); if (!Number.isFinite(days)) return bad('login expiry unknown'); if (days < 14) return bad('a login is close to expiring'); } return good;
}
/** GET or HEAD on the two exact paths. read = { pointer(), login() }. A read that fails is itself a 503, never a quiet 200. */
export async function healthRoute(req, now, read) {
  const H = { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' }, path = new URL(req.url).pathname, check = { '/health/rain-picture': 'rain-picture', '/health/rain-login': 'rain-login' }[path];
  if (!check) return new Response(null, { status: 404, headers: H }); if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405, headers: { ...H, Allow: 'GET, HEAD' } });
  let v; try { v = check === 'rain-picture' ? pictureVerdict(await read.pointer(), now) : loginVerdict(await read.login()); } catch (_) { v = bad('check failed'); }
  return new Response(req.method === 'HEAD' ? null : JSON.stringify({ check, ...v }), { status: v.ok ? 200 : 503, headers: H });
}
