/* ME-002 ALERT PROOF, for review. NOT deployed. A throwaway Worker with NO bindings, secrets, timer or outgoing requests. It feeds made-up states to the real health rules,
 * by the clock, so an outside watcher sees faults and recoveries with nobody touching anything. Minutes after T0:
 *   rain-login    0 to 50   one login refused                       -> 503, then 200
 *   rain-picture 15 to 35   the picture goes stale                  -> 503, then 200   (while the login fault is still open)
 *   rain-picture 55 to 75   this path's handler throws, so Cloudflare answers with its own error, then 200; rain-login stays healthy
 * With T0 = null everything is healthy, for ever. */
import { healthRoute } from '../rain-health.mjs';
export const T0 = null;
const iso = ms => new Date(ms).toISOString(), M = 6e4;
export async function answer(req, now, t0 = T0) {
  const t = t0 === null ? NaN : (now - Date.parse(t0)) / M, during = (a, b) => t >= a && t < b;
  if (during(55, 75) && new URL(req.url).pathname === '/health/rain-picture') throw new Error('planned test crash');
  return healthRoute(req, now, {
    pointer: async () => ({ current: { slot_end: iso(now - (during(15, 35) ? 9 : 5.5) * 60 * M) }, last_attempt: { at: iso(now - 20 * M) } }),
    login: async () => ({ slots: { A: { state: during(0, 50) ? 'refused' : 'held', days: 40 }, B: { state: 'held', days: 41 } }, needs_chad: [], feed_can_log_in: true }) });
}
