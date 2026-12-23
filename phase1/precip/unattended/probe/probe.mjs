/* ME-002 ONE-SHOT PROBE, for review. NOT deployed. One named NASA file, fetched once by a temporary Worker, to answer: can this runner log in, receive and process it inside the live limits?
 * No address and no fetch handler. A minute cron only wakes it; it acts inside one fixed window, once: the claim is written first and is never cleared, so there is no retry of any kind.
 * It stores only in its own private bucket and touches no other Worker, bucket, pointer or page. */
import { makeFrame } from '../imerg-frame.mjs'; import { record, fetchFile, sha256, tokenDays } from '../precip-job.mjs';
export const PLAN = { FILE: '3B-HHR-E.MS.MRG.3IMERG.20261223-S103000-E105959.0630.V07C.HDF5', BYTES: 6710214, FROM: null, UNTIL: null };   // the window is filled in on the day of Chad's go; null does nothing
const LIST = 'https://cmr.earthdata.nasa.gov/search/granules.umm_json?collection_concept_id=C2723758340-GES_DISC&page_size=2&readable_granule_name[]=';
export async function probe(env, deps, plan = PLAN) {
  const now = deps.now(); if (!plan.FROM || !plan.UNTIL || !(now >= Date.parse(plan.FROM) && now < Date.parse(plan.UNTIL))) return 'outside the window';
  if (await env.PROBE.put('claim.json', JSON.stringify({ at: new Date(now).toISOString(), file: plan.FILE }), { onlyIf: { etagDoesNotMatch: '*' } }) === null) return 'already used';
  const out = { file: plan.FILE, started: new Date(now).toISOString(), steps: [] }, step = (what, ok, more = {}) => { out.steps.push({ what, ok, ...more, ms_since_start: deps.now() - now }); return ok; };
  const done = async result => { out.result = result; out.finished = new Date(deps.now()).toISOString(); deps.log(JSON.stringify(out)); await env.PROBE.put('result.json', JSON.stringify(out, null, 1)); return result; };
  try {
    if (!step('token present', !!env.EDL_TOKEN, { days_left: tokenDays(env.EDL_TOKEN || '', now) })) return done('stopped: no token');
    const r = await deps.fetch(LIST + plan.FILE, { redirect: 'manual', signal: AbortSignal.timeout(30000) }); if (!step('catalogue answers', r.status === 200, { status: r.status })) return done('stopped: catalogue');
    const t = await r.text(), items = t.length < 1e5 ? JSON.parse(t).items : null, one = Array.isArray(items) && items.length === 1 ? items[0] : null, g = record(one, now), a = one?.umm?.DataGranule?.ArchiveAndDistributionInformation?.[0], size = a && a.SizeUnit === 'MB' ? Math.round(a.Size * 1048576) : null;
    if (!step('listing matches the approved file and size', g.name === plan.FILE && size === plan.BYTES, { listed_bytes: size, skip: g.skip })) return done('stopped: listing changed');
    const f = await fetchFile(env, deps, g.url); if (!step('file received', f.ok, { reason: f.reason, detail: f.detail, hosts: f.hosts, bytes: f.buf?.byteLength })) return done('stopped: ' + f.reason);
    if (!step('byte count as listed', f.buf.byteLength === plan.BYTES)) return done('stopped: size differs');
    out.raw_sha256 = await sha256(f.buf); await env.PROBE.put('raw/' + plan.FILE, f.buf); step('raw file kept privately', true);   // kept before processing, so a memory failure still leaves the evidence
    const m = await makeFrame(f.buf, plan.FILE); out.frame_sha256 = await sha256(m.frame); out.stats = m.stats; out.source = m.source; await env.PROBE.put('frame.bin', m.frame); step('frame made', m.frame.length === 777600, { bytes: m.frame.length });
    return done('passed');
  } catch (e) { step('unexpected error', false, { kind: String(e && e.name).slice(0, 40) }); return done('stopped: unexpected error'); }
}
export default { async scheduled(_e, env) { await probe(env, { fetch: (u, i) => fetch(u, i), now: () => Date.now(), log: x => console.log(x) }); } };
