// ../../home/claude/mother-earth/phase1/precip/unattended/rain-health.mjs
var RH = { STALE_H: 8, EXPIRE_H: 18, RUN_MS: 150 * 6e4, SKEW_MS: 3e5 };
var good = { ok: true, reason: "ok" };
var bad = (reason) => ({ ok: false, reason });
var when = (v) => typeof v === "string" ? Date.parse(v) : NaN;
function pictureVerdict(cur, now) {
  const end = when(cur?.current?.slot_end), ran = when(cur?.last_attempt?.at);
  if (!Number.isFinite(end)) return bad("no picture");
  if (end > now + RH.SKEW_MS || ran > now + RH.SKEW_MS) return bad("time does not make sense");
  if (now - end >= RH.EXPIRE_H * 36e5) return bad("picture unavailable");
  if (now - end >= RH.STALE_H * 36e5) return bad("picture stale");
  if (!Number.isFinite(ran) || now - ran >= RH.RUN_MS) return bad("job not running");
  return good;
}
function loginVerdict(h) {
  const s = h && h.slots;
  if (!s || !s.A || !s.B) return bad("login state unknown");
  if (h.feed_can_log_in !== true) return bad("no working login");
  for (const n of ["A", "B"]) {
    const { state, days } = s[n];
    if (state !== "held" && state !== "renewal unresolved") return bad("a login needs replacing");
    if (!Number.isFinite(days)) return bad("login expiry unknown");
    if (days < 14) return bad("a login is close to expiring");
  }
  return good;
}
async function healthRoute(req, now, read) {
  const H = { "Cache-Control": "no-store", "Content-Type": "application/json" }, path = new URL(req.url).pathname, check = { "/health/rain-picture": "rain-picture", "/health/rain-login": "rain-login" }[path];
  if (!check) return new Response(null, { status: 404, headers: H });
  if (req.method !== "GET" && req.method !== "HEAD") return new Response(null, { status: 405, headers: { ...H, Allow: "GET, HEAD" } });
  let v;
  try {
    v = check === "rain-picture" ? pictureVerdict(await read.pointer(), now) : loginVerdict(await read.login());
  } catch (_) {
    v = bad("check failed");
  }
  return new Response(req.method === "HEAD" ? null : JSON.stringify({ check, ...v }), { status: v.ok ? 200 : 503, headers: H });
}

// ../../home/claude/mother-earth/phase1/precip/unattended/alert-test/schedule.mjs
var T0 = null;
var iso = (ms) => new Date(ms).toISOString();
var M = 6e4;
async function answer(req, now, t0 = T0) {
  const t = t0 === null ? NaN : (now - Date.parse(t0)) / M, during = (a, b) => t >= a && t < b;
  if (during(55, 75) && new URL(req.url).pathname === "/health/rain-picture") throw new Error("planned test crash");
  return healthRoute(req, now, {
    pointer: async () => ({ current: { slot_end: iso(now - (during(15, 35) ? 9 : 5.5) * 60 * M) }, last_attempt: { at: iso(now - 20 * M) } }),
    login: async () => ({ slots: { A: { state: during(0, 50) ? "refused" : "held", days: 40 }, B: { state: "held", days: 41 } }, needs_chad: [], feed_can_log_in: true })
  });
}

// ../../home/claude/mother-earth/phase1/precip/unattended/alert-test/alert-test.mjs
var alert_test_default = { fetch: (req) => answer(req, Date.now()) };
export {
  alert_test_default as default
};
