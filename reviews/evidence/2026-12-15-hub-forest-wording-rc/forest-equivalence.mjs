// Forest wording candidate: equivalence of fixture runs (records only; not a suite on main).
// Runs the hub's real scheduled forest job ('11,41 * * * *') on two worker.js files, from identical starting state, against the
// same stubbed GFW answers and the same fixed clock. Captures every R2 write (key, body, metadata), every D1 row (real SQLite with
// phase1/schema.sql) and every outbound request (url, method, body, headers). Then compares the two captures path by path.
// Usage: node --no-warnings forest-equivalence.mjs <old worker.js> <new worker.js> <schema.sql>
import fs from 'node:fs'; import { DatabaseSync } from 'node:sqlite'; import { pathToFileURL } from 'node:url';
const [OLD, NEW, SCHEMA] = process.argv.slice(2);
const RealDate = Date; let NOW = 0;
globalThis.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } };

function makeEnv(withKey) {
  const db = new DatabaseSync(':memory:'); db.exec(fs.readFileSync(SCHEMA, 'utf8'));
  const prep = sql => { const mk = args => ({ sql, args, async run() { db.prepare(sql).run(...args); return { meta: {} }; }, async first() { return db.prepare(sql).get(...args) ?? null; }, async all() { return { results: db.prepare(sql).all(...args) }; } }); return { bind: (...a) => mk(a.map(v => v === undefined ? null : v)), ...mk([]) }; };
  const D1 = { prepare: prep, async batch(st) { const o = []; for (const s of st) { if (/^\s*SELECT/i.test(s.sql)) o.push(await s.all()); else { await s.run(); o.push({ results: [] }); } } return o; } };
  const store = new Map(), writes = []; let n = 0;
  const R2 = {
    async put(k, body, o = {}) { const b = String(body); writes.push({ key: k, body: b, meta: o }); store.set(k, { body: b, meta: o, etag: '"e' + (++n) + '"' }); },
    async get(k) { const v = store.get(k); if (!v) return null; return { body: v.body, httpEtag: v.etag, customMetadata: (v.meta || {}).customMetadata, async json() { return JSON.parse(v.body); }, async text() { return v.body; } }; },
    async head(k) { const v = store.get(k); return v ? { key: k, size: v.body.length, etag: v.etag, uploaded: new RealDate(0), customMetadata: (v.meta || {}).customMetadata } : null; },
    async delete(k) { store.delete(k); },
    async list({ prefix } = {}) { return { objects: [...store.keys()].filter(k => !prefix || k.startsWith(prefix)).map(key => ({ key })), truncated: false }; },
  };
  const env = { R2, DB: D1, ADMIN_KEY: 'k', ...(withKey ? { GFW_API_KEY: 'test-key' } : {}) };
  return { env, db, store, writes };
}

// Stubbed GFW: deterministic by cell centre; some cells time out once (504) then answer, one errors, one has an unknown label.
function stubFor(mode, reqs) {
  const seen = new Map();
  return async (url, init = {}) => {
    url = String(url); const body = init.body ? String(init.body) : '';
    const hdr = {}; for (const [k, v] of Object.entries(init.headers || {})) hdr[k.toLowerCase()] = k.toLowerCase() === 'x-api-key' ? '<key>' : v;
    reqs.push({ url, method: init.method || 'GET', body, headers: hdr });
    if (!url.includes('globalforestwatch')) return new Response('stub', { status: 503 });
    const ring = JSON.parse(body).geometry.coordinates[0][0]; const key = ring.join(',');
    const k = (seen.get(key) || 0) + 1; seen.set(key, k);
    const h = Math.abs(Math.round(ring[0] * 7 + ring[1] * 13));
    if (mode === 'all-pending' || (h % 5 === 0 && k === 1)) return new Response('timeout', { status: 504 });
    if (h % 11 === 3) return new Response('{"status":"error"}', { status: 500 });
    const data = [{ gfw_integrated_alerts__confidence: 'nominal', count: h * 17 }, { gfw_integrated_alerts__confidence: 'high', count: h % 7 }, { gfw_integrated_alerts__confidence: 'highest', count: h % 3 }];
    if (h % 13 === 1) data.push({ gfw_integrated_alerts__confidence: 'low', count: 4 });
    if (h % 6 === 0) data.length = 0;   // valid zero
    const r = new Response(JSON.stringify({ data, status: 'success' }), { status: 200 });
    Object.defineProperty(r, 'url', { value: 'https://data-api.globalforestwatch.org/dataset/gfw_integrated_alerts/v2026121' + (k % 3) + '/query/json' });
    return r;
  };
}

const TICKS = ['2026-12-14T23:41:00Z', '2026-12-15T00:11:00Z', '2026-12-15T00:41:00Z', '2026-12-15T01:11:00Z', '2026-12-22T09:41:00Z'];
async function scenario(file, name) {
  const W = (await import(pathToFileURL(file).href + '?v=' + name + Math.random())).default;
  const withKey = name !== 'no-key', reqs = [];
  const { env, db, writes } = makeEnv(withKey);
  globalThis.fetch = stubFor(name === 'all-pending' ? 'all-pending' : 'normal', reqs);
  const logs = []; const origLog = console.log; console.log = (...a) => logs.push(a.join(' '));
  try { for (const t of TICKS) { NOW = RealDate.parse(t); await W.scheduled({ cron: '11,41 * * * *', scheduledTime: NOW }, env, { waitUntil() {} }); } }
  finally { console.log = origLog; }
  const tables = {}; for (const { name: t } of db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all()) tables[t] = db.prepare(`SELECT * FROM "${t}"`).all();
  return { writes: writes.map(w => ({ key: w.key, meta: w.meta, json: JSON.parse(w.body) })), tables, reqs, logs };
}
function diff(a, b, p = '', out = []) {
  if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') { if (a !== b) out.push({ path: p, old: a, new: b }); return out; }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]); for (const k of keys) diff(a[k], b[k], p + '/' + k, out); return out;
}
let allOk = true;
for (const name of ['normal', 'all-pending', 'no-key']) {
  const A = await scenario(OLD, name), B = await scenario(NEW, name);
  const d = diff(A, B);
  const forestWrites = A.writes.filter(w => /forest/.test(w.key)).length;
  const rowsForest = (A.tables.forest_daily || []).length, runs = (A.tables.collector_runs || []).length;
  const kinds = {}; for (const x of d) { const k = x.path.replace(/^\/writes\/\d+\/json/, '/writes/*/json').replace(/^\/reqs\/\d+/, '/reqs/*').replace(/^\/logs\/\d+/, '/logs/*'); kinds[k] = (kinds[k] || 0) + 1; }
  // collector_runs.bytes is the hub's own JSON.stringify(...).length of the full snapshot (UTF-16 units, not UTF-8 bytes; existing
  // behaviour). It may differ only by exactly the length change of the two wording fields in that snapshot.
  const qd = (d.find(x => x.path.endsWith('/quantity')) || {}); const vd = (d.find(x => x.path.endsWith('/collector_version')) || {});
  const lenDelta = (qd.new !== undefined ? JSON.stringify(qd.new).length - JSON.stringify(qd.old).length : 0) + (vd.new !== undefined ? JSON.stringify(vd.new).length - JSON.stringify(vd.old).length : 0);
  const allowed = x => /^\/writes\/\d+\/json\/quantity$/.test(x.path) || /^\/writes\/\d+\/json\/collector_version$/.test(x.path) || /^\/reqs\/\d+\/headers\/user-agent$/.test(x.path)
    || (/^\/tables\/collector_runs\/\d+\/bytes$/.test(x.path) && x.new - x.old === lenDelta);
  const bytesRows = d.filter(x => /^\/tables\/collector_runs\/\d+\/bytes$/.test(x.path));
  const unexpected = d.filter(x => !allowed(x));
  const qOld = [...new Set(d.filter(x => x.path.endsWith('/quantity')).map(x => x.old))], qNew = [...new Set(d.filter(x => x.path.endsWith('/quantity')).map(x => x.new))];
  const cv = [...new Set(d.filter(x => x.path.endsWith('/collector_version')).map(x => x.old + ' -> ' + x.new))];
  const ua = [...new Set(d.filter(x => x.path.endsWith('/user-agent')).map(x => x.old + ' -> ' + x.new))];
  console.log(`\n== scenario ${name}: ${A.writes.length} R2 writes (${forestWrites} forest keys), ${A.reqs.length} requests, forest_daily ${rowsForest} rows, collector_runs ${runs} rows; same write count ${A.writes.length === B.writes.length}, same request count ${A.reqs.length === B.reqs.length}`);
  console.log('differing paths by kind:', JSON.stringify(kinds));
  console.log('quantity old:', JSON.stringify(qOld)); console.log('quantity new:', JSON.stringify(qNew));
  console.log('collector_version:', JSON.stringify(cv)); console.log('user-agent:', JSON.stringify(ua));
  console.log('collector_runs.bytes rows differing:', bytesRows.length, 'each by', JSON.stringify([...new Set(bytesRows.map(x => x.new - x.old))]), '= wording length change', lenDelta);
  console.log('unexpected differences:', unexpected.length, unexpected.length ? JSON.stringify(unexpected.slice(0, 5)) : '');
  const cellsSame = A.writes.filter(w => w.key === 'latest/forest.json').every((w, i) => JSON.stringify(w.json.cells) === JSON.stringify(B.writes.filter(x => x.key === 'latest/forest.json')[i].json.cells));
  const sampleCell = (() => { const w = B.writes.filter(x => x.key === 'latest/forest.json').pop(); if (!w) return null; const ids = Object.keys(w.json.cells); return ids.length ? { n: ids.length, distinct_since: [...new Set(ids.map(i => w.json.cells[i].since))], distinct_queried_at: new Set(ids.map(i => w.json.cells[i].queried_at)).size, distinct_version: [...new Set(ids.map(i => w.json.cells[i].version))] } : null; })();
  console.log('per-cell since/queried_at/version/counts identical in every latest/forest.json:', cellsSame, '| last new snapshot cells:', JSON.stringify(sampleCell));
  if (unexpected.length || A.writes.length !== B.writes.length || A.reqs.length !== B.reqs.length || !cellsSame) allOk = false;
  if (name === 'normal' && !(qOld.length === 1 && qNew.length === 1)) allOk = false;
}
console.log('\nRESULT:', allOk ? 'PASS — only quantity, collector_version and the User-Agent version differ' : 'FAIL');
process.exit(allOk ? 0 : 1);
