/* Night sky (ME-052 / SPEC-026). The rules, also used by phase1/night-sky/*.mjs; then the page.
 * Values from a file go on the page as text, never markup. Nothing is sent anywhere. */
(() => { 'use strict';
const STEPS = ['find', 'closer', 'explore', 'questions', 'keep'], DEPTHS = ['look', 'understand', 'check'];
const VERDICTS = { context: 'Relevant context', update: 'Status update', same: 'Reports the same decision', origin: 'Shared origin', refused: 'Not supported' };
const EV = ['title', 'kind', 'state', 'source', 'edition', 'locator', 'item', 'retrieved_at', 'valid_time', 'event_time', 'population', 'limits', 'rights', 'visibility', 'reopen', 'read', 'role', 'lineage', 'method'];
const LN = ['claim', 'basis', 'limit', 'applies', 'origin', 'author', 'reviewer', 'review_state', 'visibility'];
const FORMAT = 'mother-earth-investigation/1', OLD = 'mother-earth-investigation/0-draft-3', MAX = 1048576, AGAIN = 'needs another look';
const key = x => x.id + '@' + x.rev, copy = x => JSON.parse(JSON.stringify(x));
const canon = x => Array.isArray(x) ? '[' + x.map(canon).join() + ']' : x && typeof x === 'object' ? '{' + Object.keys(x).sort().map(k => JSON.stringify(k) + ':' + canon(x[k])).join() + '}' : JSON.stringify(x === undefined ? null : x);
const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const items = v => [...v.evidence, ...v.links, ...v.statements];
const pins = async v => { const p = { words: await sha(canon([v.title, v.question, v.words, v.gaps, v.conclusion])) }; for (const x of items(v)) p[key(x)] = await sha(canon(x)); return p; };
const empty = x => x == null || x === '' || (typeof x === 'object' && !Object.keys(x).length);
const current = v => { const old = new Set(v.evidence.map(e => e.supersedes).filter(Boolean)); return v.evidence.filter(e => !old.has(key(e))); };
/* Must be empty before anything is drawn, saved or opened. */
function problems(v, ok = [FORMAT]) {
  const out = [], p = t => out.push(t); let E, L, old;
  try {
  if (!ok.includes(v.format)) return ['this is not a night-sky file this page can read'];
  for (const k of ['evidence', 'links', 'statements', 'gaps', 'supported_context']) if (!Array.isArray(v[k])) return ['the file has no list of ' + k];
  if (!v.words || !v.files) return ['the file has no words or kept files'];
  for (const x of items(v)) if (typeof x.id !== 'string' || !Number.isInteger(x.rev)) return ['a record has no name or revision'];
  const all = items(v).map(key); if (new Set(all).size !== all.length) p('two records share a name and revision');
  E = new Map(v.evidence.map(e => [key(e), e])); L = new Map(v.links.map(l => [key(l), l])); old = new Set(v.evidence.map(e => e.supersedes).filter(Boolean));
  const shared = v.copy === 'shared copy';
  for (const [k, e] of E) {
  for (const f of EV) if (empty(e[f])) p(`${k} does not say its ${f}`);
  for (const f of ['retain', 'export', 'basis']) if (!(e.rights || {})[f]) p(`${k} does not say its rights: ${f}`);
  if (e.withdrawn) { if (e.value != null || e.sha256 || (v.files || {})[e.file]) p(`${k} was withdrawn but its content is still here`); }
  else if (!e.admitted) { if (e.value != null) p(`${k} is only a lead but shows a value`); }
  else if (empty(e.value)) p(`${k} has no value`);
  if (e.kind === 'projection' && !e.withdrawn && empty(e.assumptions)) p(`${k} is a projection without its assumptions`);
  if (e.supersedes && !E.has(e.supersedes)) p(`${k} replaces a record that is not here`);
  for (const s of e.scenarios || []) if (!s.agree && !e.discrepancy) p(`${k} hides a disagreement in ${s.id}`);
  }
  const ref = (who, r, map, state) => { const x = map.get(r); if (!x) p(`${who} points at missing ${r}`); else if ((old.has(r) || x.withdrawn) && state !== AGAIN) p(`${who} rests on ${r}, which was replaced or withdrawn`); return x; };
  for (const [k, l] of L) {
  for (const f of LN) if (empty(l[f])) p(`${k} does not say its ${f}`);
  if (!Object.hasOwn(VERDICTS, l.verdict)) p(`${k} has no known verdict`);
  ref(k, l.from, E, l.review_state); ref(k, l.to, E, l.review_state);
  }
  for (const s of v.statements) {
  const k = key(s);
  if (typeof s.text !== 'string' || !s.text || s.text.length > 4000 || !s.author || !s.review_state || !s.visibility) p(`${k} is incomplete`);
  for (const r of s.uses || []) { const e = ref(k, r, E, s.review_state); if (!e) continue;
  if (!e.admitted && (s.type === 'finding' || s.type === 'projection')) p(`${k} is a ${s.type} resting on a lead`);
  if (e.visibility === 'private' && s.visibility !== 'private') p(`${k} exposes a private record`); }
  for (const r of s.links || []) { const l = ref(k, r, L, s.review_state); if (l && l.verdict === 'refused') p(`${k} rests on a link that was refused`); }
  if (s.type === 'finding' && empty(s.uses)) p(`${k} is a finding without evidence`);
  if (s.type === 'projection' && empty((E.get(s.assumptions_from) || {}).assumptions)) p(`${k} names assumptions that are not there`);
  }
  const w = v.view; if (w && Object.keys(w).length) {
  if (!STEPS.includes(w.step) || (w.depth && !DEPTHS.includes(w.depth))) p('the saved view names an unknown step');
  if (w.evidence && !v.evidence.some(e => e.id === w.evidence)) p('the saved view points at missing evidence');
  if (w.scenario && !v.evidence.some(e => (e.scenarios || []).some(s => s.id === w.scenario))) p('the saved view points at a missing scenario');
  for (const c of Object.keys(w)) if (!v.supported_context.includes(c)) p(`the saved view asks for ${c}, which is not supported`);
  }
  if (shared) { for (const x of items(v)) if (x.visibility !== 'shareable') p(`${key(x)} is private but is in a shared copy`); if (!v.omitted) p('the shared copy does not say what was left out'); }
  } catch (_) { p('a record in the file is damaged'); }
  return out;
}
/* Fingerprints that no longer match: accidental change, not proof of authorship. */
async function verify(v) {
  const now = await pins(v), bad = [];
  for (const k of new Set([...Object.keys(now), ...Object.keys(v.pins || {})])) if (now[k] !== (v.pins || {})[k]) bad.push(k);
  for (const e of v.evidence) if (e.file && !e.withdrawn) { const t = (v.files || {})[e.file]; if (typeof t !== 'string' || await sha(t) !== e.sha256) bad.push(e.file); }
  return bad;
}
/* A shared copy leaves out private items and anything resting on one. */
async function share(v) {
  const c = copy(v), n = items(c).length, pub = x => x.visibility === 'shareable';
  c.evidence = c.evidence.filter(pub); const E = new Set(c.evidence.map(key)); for (const e of c.evidence) if (e.supersedes && !E.has(e.supersedes)) e.supersedes = null;
  c.links = c.links.filter(l => pub(l) && E.has(l.from) && E.has(l.to)); const L = new Set(c.links.map(key));
  c.statements = c.statements.filter(s => pub(s) && (s.uses || []).every(r => E.has(r)) && (s.links || []).every(r => L.has(r)));
  for (const f of Object.keys(c.files)) if (!c.evidence.some(e => e.file === f)) delete c.files[f];
  if (c.view && c.view.evidence && !c.evidence.some(e => e.id === c.view.evidence)) c.view = { step: 'find' };
  const left = n - items(c).length; c.copy = 'shared copy'; c.omitted = left ? `${left} private or dependent item${left > 1 ? 's' : ''} left out` : 'nothing private was left out'; c.pins = await pins(c); return c;
}
/* A saved copy against this page. */
function changes(saved, now) {
  const out = [], cur = new Map(current(now).map(e => [e.id, e])), had = new Set(saved.evidence.map(e => e.id));
  for (const e of current(saved)) { const n = cur.get(e.id);
  if (!n) out.push({ id: e.id, was: key(e), what: 'gone' });
  else if (n.withdrawn && !e.withdrawn) out.push({ id: e.id, was: key(e), now: key(n), what: 'withdrawn' });
  else if (n.rev !== e.rev) out.push({ id: e.id, was: key(e), now: key(n), what: 'replaced' });
  else if (canon(n) !== canon(e)) out.push({ id: e.id, was: key(e), now: key(n), what: 'edited' }); }
  for (const e of cur.values()) if (!had.has(e.id)) out.push({ id: e.id, now: key(e), what: 'new' });
  return out;
}
/* Notes from a saved copy; any that relied on something changed are marked. */
function carry(saved, now) {
  const ch = new Set(changes(saved, now).filter(c => c.was).map(c => c.id)), have = new Set(now.evidence.map(key)), cur = new Set(current(now).map(key));
  return saved.statements.filter(s => s.note).map(s => { const n = copy(s), hit = (s.uses || []).filter(r => ch.has(r.split('@')[0]) || !cur.has(r));
  if (hit.length) { n.review_state = AGAIN; n.uses = n.uses.filter(r => have.has(r)); n.was_about = hit.join(', '); } return n; });
}
/* #step=closer&evidence=E4&scenario=mirrors-2030&depth=check. Anything else is named, never guessed at. */
function route(hash, v) {
  const r = { step: 'explore', depth: 'look', evidence: null, scenario: null, no: [], bad: [] }, q = new URLSearchParams(String(hash).replace(/^#/, ''));
  for (const [k, x] of q) { const t = x.slice(0, 40);
  if (k === 'step') STEPS.includes(x) ? r.step = x : r.bad.push([k, t]);
  else if (k === 'depth') DEPTHS.includes(x) ? r.depth = x : r.bad.push([k, t]);
  else if (k === 'evidence') v.evidence.some(e => e.id === x) ? r.evidence = x : r.bad.push([k, t]);
  else if (k === 'scenario') v.evidence.some(e => (e.scenarios || []).some(s => s.id === x)) ? r.scenario = x : r.bad.push([k, t]);
  else r.no.push([k.slice(0, 20), t]); }
  return r;
}
const pct = x => Number((x * 100).toPrecision(3)) + '%';
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const drops = ([a, b]) => { for (const [m, w] of [[1, ''], [10, 'tenth'], [100, 'hundredth']]) if (a * 100 * m >= .95) { const x = Math.round(a * 100 * m), y = Math.round(b * 100 * m); return w ? `${NUM[x]} to ${NUM[y]} ${w}s of a drop` : `${x} to ${y}`; } return 'less than a hundredth of a drop'; };
const RULES = { STEPS, DEPTHS, VERDICTS, FORMAT, OLD, AGAIN, key, canon, sha, pins, problems, verify, share, changes, carry, route, current, pct, drops };
if (typeof document === 'undefined') { globalThis.NIGHTSKY = RULES; return; }
/* The page */
const D = document, $ = i => D.getElementById(i), DRAFT = 'me-night-sky-draft-1';
const h = (tag, a, ...kids) => { const e = D.createElement(tag); for (const k in a || {}) { const x = a[k]; if (x == null || x === false) continue; if (k === 'on') for (const t in x) e.addEventListener(t, x[t]); else e.setAttribute(k, x === true ? '' : x); } e.append(...kids.flat(9).filter(x => x != null && x !== false)); return e; };
const mk = (t, c) => (...k) => h(t, c && { class: c }, k), p = mk('p'), warn = mk('p', 'warn'), cond = mk('p', 'cond'), dim = mk('p', 'dim'), h3 = mk('h3'), bo = mk('b'), li = mk('li'), cards = mk('ul', 'cards'), lc = mk('li', 'card'), ul = a => h('ul', {}, a.map(t => li(t))), num = n => n.toLocaleString(GB), btn = (f, t) => h('button', { type: 'button', on: { click: f } }, t), h2 = (...k) => h('h2', { id: 'h', tabindex: -1 }, k), GB = 'en-GB';
const NS = 'http://www.w3.org/2000/svg', g = (tag, a, t) => { const e = D.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; return e; };
const S = { base: null, bad: [], notes: [], meta: { version: 1, parent: null }, unsaved: false, opened: null, wait: null, share: null, msg: null, r: null, last: null };
const put = (i, ...k) => $(i).replaceChildren(...k), tell = (t, k) => { S.msg = { t, k }; }, UI = () => S.base.words.ui, V = () => S.opened ? S.opened.v : S.base, M = k => UI().say[k], notes = () => S.opened ? V().statements.filter(s => s.note) : S.notes;
const ev = id => current(V()).find(e => e.id === id), study = () => current(V()).find(e => e.scenarios), bad = () => S.opened ? S.opened.bad : S.bad;
const to = o => '#' + Object.entries(o).filter(x => x[1]).map(([k, x]) => k + '=' + encodeURIComponent(x)).join('&');
const go = (label, o, cls) => h('a', { href: to(o), class: cls }, label);
const see = (label, id, cls) => go(label, { step: 'closer', evidence: id }, cls), chip = (t, cls) => h('span', { class: 'chip ' + (cls || '') }, t), stamp = t => { const d = new Date(t); return isNaN(d) ? 'date not readable' : d.toLocaleString(GB, { dateStyle: 'medium', timeStyle: 'short' }); };
const out = e => /^https:\/\//.test(e.locator) ? h('a', { href: e.locator, rel: 'noopener noreferrer', target: '_blank' }, M('src')) : 'Kept in our records: ' + e.locator;
const dl = rows => h('dl', {}, rows.filter(r => r[1] instanceof Node || !empty(r[1])).map(([k, x]) => [h('dt', {}, k), h('dd', {}, Array.isArray(x) ? ul(x) : x)]));
const pairs = (a, k = 'h4') => a.map(([t, x]) => [h(k, {}, t), p(x)]);
const table = (head, rows, label) => h('div', { class: 'tbl', tabindex: 0, role: 'region', 'aria-label': label }, h('table', {}, h('thead', {}, h('tr', {}, head.map(t => h('th', { scope: 'col' }, t)))), h('tbody', {}, rows.map(r => h('tr', { class: r.on && 'on' }, r.c.map((c, i) => h(i ? 'td' : 'th', i ? {} : { scope: 'row' }, c)))))));
const depths = r => h('nav', { class: 'depth', 'aria-label': 'How deep to go' }, DEPTHS.map(d => h('a', { href: to({ step: 'explore', depth: d, scenario: r.scenario }), 'aria-current': r.depth === d ? 'true' : null }, d[0].toUpperCase() + d.slice(1))));

function explore(r) {
  const v = V(), w = v.words, e = study(), d = r.depth, order = current(v).find(x => x.conditions), n = current(v).find(x => x.file), tag = s => s.from ? see(s.status, s.from, 'chip') : chip(s.status);
  if (e.withdrawn) return [warn(M('nostudy'))];
  const row = s => { const lo = Math.min(s.table[0], (s.text || s.table)[0]), hi = Math.max(s.table[1], (s.text || s.table)[1]);
  return h('div', { class: 'row' + (r.scenario === s.id ? ' on' : '') }, h('div', { class: 'top2' }, h3(s.name), tag(s)),
  h('div', { class: 'bar', 'aria-hidden': 'true' }, h('i', { class: 'n' }), h('i', { class: 'a', style: `width:max(1px,${lo * 20}%)` }), hi - lo > .01 && h('i', { class: 'r', style: `width:${(hi - lo) * 20}%` })),
  p(s.agree ? ['Adds ', bo(drops(s.table)), '. '] : ['Adds ', bo(drops(s.text) + ' drops'), ' in the study’s text, ', bo(drops(s.table)), ' in its table. '], s.also, ' ', go(['Check this one', h('span', { class: 'sr' }, ': ' + s.name)], { step: 'explore', depth: 'check', scenario: s.id }))); };
  const main = d === 'look' ? [p(w.drops), cond(bo(w.not_yours[0]), ' ', w.not_yours[1]), e.scenarios.map(row),
  $('key').content.cloneNode(true),
  warn(bo(w.two_sets[0]), ' ', w.two_sets[1])]
  : d === 'understand' ? [cond(w.not_yours[1]), table(UI().heads[2], w.effects.map(c => ({ c })), 'Three different effects'), pairs(w.understand, 'h3')]
  : [p(bo(w.share[0]), ' ', w.share[1]),
  table(UI().heads[0], e.scenarios.map(s => ({ on: r.scenario === s.id, c: [s.name, s.text_words, pct(s.table[0]), pct(s.table[1]), s.agree ? 'Yes' : bo('No. Not resolved')] })), 'Scattered light in each future'),
  warn(e.discrepancy), h3(M('h_inst')),
  table(UI().heads[1], e.scenarios.map(s => ({ on: r.scenario === s.id, c: [s.name, s.diffuse_words || `${pct(s.diffuse[0])} / ${pct(s.diffuse[1])}`, h('ul', {}, s.trail.map(t => li(`${pct(t.loss[0])} / ${pct(t.loss[1])}, ${t.on}`)))] })), 'Instrument effects in each future'),
  dim(w.instruments), h3(M('h_ass')), ul(e.assumptions), p(see(M('all'), e.id))];
  const side = (t, ...x) => h('section', { class: 'card' }, h3(t), x);
  return [h('div', { class: 'grid' }, h('section', { class: 'card' }, h2(M('h_light')), depths(r), main, dim(`Source: ${e.source}, ${e.edition}. ${e.role}`)),
  h('div', { class: 'side' }, order && side(M('q1'), d === 'look' ? p(w.decides.look) : d === 'understand' ? pairs(w.decides.understand) : [dim(`${order.edition}. ${order.read}`), h('ul', {}, order.conditions.map(([a, t]) => li(t, ' ', h('span', { class: 'dim' }, '(' + a + ')'))))], p(see(M('order'), order.id))),
  side(M('q2'), d === 'look' ? p(w.gains.look) : pairs(w.gains.more)),
  n && !n.withdrawn && side(M('q3'), p(w.up), p(see(M('day'), n.id))),
  side(M('q4'), ul((d === 'look' ? v.gaps.slice(0, 3) : v.gaps)), d === 'look' && p(go(M('gaps'), { step: 'find' })))))];
}
const linkCard = l => { const v = V(), nm = r => { const e = v.evidence.find(x => key(x) === r); return e ? see(e.short, e.id) : r; };
  return lc(p(chip(VERDICTS[l.verdict], l.verdict), ' ', nm(l.from), l.verdict === 'refused' ? ' ✕ ' : ' → ', nm(l.to)), p(l.verdict === 'refused' ? M('claim') : '', l.claim), h('details', {}, h('summary', {}, 'Why linked?'), dl(UI().why.map((t, i) => [t, [l.basis, l.limit, l.applies.place + '; ' + l.applies.time, l.author + ', ' + l.origin, l.reviewer + ': ' + l.review_state][i]])))); };
const find = () => { const v = V(); return [h2(M('h_what')), cards(current(v).map(e => lc(p(chip(e.withdrawn ? 'withdrawn' : e.state, e.admitted ? '' : 'refused')), h3(see(e.title, e.id)), p(bo(M('covered')), e.population), dim(`${e.source}, ${e.edition}`)))),
  h('h2', {}, M('h_conn')), cards(v.links.map(linkCard)), h('h2', {}, M('h_miss')), ul(v.gaps)]; };

function chart(e) {
  const t = (V().files || {})[e.file]; if (bad().includes(e.file) || typeof t !== 'string') return warn(M('nocount'));
  const L = t.trim().split('\n').map(x => x.split(',')), H = L.shift(), rows = L.map(c => ({ t: c[0], v: c.slice(1, 6).map(Number) })), say = h('p', { class: 'say', role: 'status' }), W = 560, T = 130, day = x => new Date(x).toLocaleDateString(GB, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const one = (name, i) => { const y = rows.map(r => r.v[i]), a = Math.min(...y), b = Math.max(...y), X = k => 58 + k * (W - 70) / (rows.length - 1), Y = n => 104 - (n - a) / (b - a || 1) * 88, first = y[0], last = y[y.length - 1];
  const s = g('svg', { viewBox: `0 0 ${W} ${T}`, role: 'img', 'aria-label': `${name}: ${num(first)} on ${day(rows[0].t)}, ${num(last)} on ${day(rows[rows.length - 1].t)}. Every count is in the table below.` }), cur = g('line', { class: 'cur', y1: 10, y2: 108, x1: -9, x2: -9 }), dot = g('circle', { class: 'dot', r: 4, cx: -9, cy: -9 });
  for (const n of [a, b]) s.append(g('line', { class: 'grid', x1: 58, x2: W - 12, y1: Y(n), y2: Y(n) }), g('text', { x: 52, y: Y(n) + 4, 'text-anchor': 'end' }, num(n)));
  s.append(g('polyline', { class: 'ln', points: y.map((n, k) => X(k).toFixed(1) + ',' + Y(n).toFixed(1)).join(' ') }), g('text', { x: 58, y: 124 }, day(rows[0].t)), g('text', { x: W - 12, y: 124, 'text-anchor': 'end' }, day(rows[rows.length - 1].t)), cur, dot);
  s.onpointermove = s.onpointerdown = q => { const b2 = s.getBoundingClientRect(), k = Math.max(0, Math.min(rows.length - 1, Math.round(((q.clientX - b2.left) / b2.width * W - 58) / (W - 70) * (rows.length - 1)))); for (const c of ['x1', 'x2']) cur.setAttribute(c, X(k)); dot.setAttribute('cx', X(k)); dot.setAttribute('cy', Y(y[k])); say.textContent = `${day(rows[k].t)}: ${name}, ${num(y[k])}`; };
  return h('figure', {}, h('figcaption', {}, bo(name), ` ${num(first)} → ${num(last)}`), s); };
  return [h3(M('h_chart')), cond(V().words.chart), h('div', { class: 'figs' }, one(M('c1'), 1), one('Debris', 3)), say, h('details', {}, h('summary', {}, M('table')), table(UI().heads[3], rows.map(r => ({ c: [day(r.t), ...r.v.map(n => num(n))] })), 'Daily counts'))];
}
function closer(r) {
  const v = V(), e = ev(r.evidence); if (!e) return [h2('Look closer'), p(M('choose')), h('ul', {}, current(v).map(x => li(see(x.title, x.id))))];
  const old = v.evidence.filter(x => x.id === e.id && x !== e), ls = v.links.filter(l => [l.from, l.to].some(k => k.split('@')[0] === e.id)), rel = notes().filter(s => (s.uses || []).some(k => k.split('@')[0] === e.id));
  if (e.withdrawn) return [h2(e.title), warn(`Withdrawn ${e.withdrawn}. Its content is no longer shown. Source: ${e.source}, ${e.edition}.`)];
  return [h2(e.title), p(chip(e.state, e.admitted ? '' : 'refused'), e.admitted ? '' : M('lead')),
  e.value && h('p', { class: 'big' }, e.value), e.discrepancy && warn(e.discrepancy), e.file && chart(e),
  dl(UI().fields.map(([f, t]) => [t, f === 'conditions' ? (e.conditions || []).map(([a, x]) => `${x} (${a})`) : f === 'source' ? `${e.source}, ${e.edition}` : f === 'rights' ? `Keep: ${e.rights.retain}. Share: ${e.rights.export}. (${e.rights.basis})` : f === 'locator' ? out(e) : e[f]])),
  old.length > 0 && h('details', { open: true }, h('summary', {}, M('hist')), old.map(o => h('div', {}, p(bo(`Earlier version (${key(o)}): `), o.value), p(`Replaced by ${key(e)}: ${e.why_new}`)))),
  h3('How it connects'), ls.length ? cards(ls.map(linkCard)) : p(M('nolink')), rel.length > 0 && [h3('Notes about this'), cards(rel.map(noteCard))], p(go(M('hold'), { step: 'find' }))];
}
const noteCard = s => lc(p(chip(UI().types[s.type] || s.type), ' ', chip(s.visibility === 'private' ? 'Private' : 'May be shared', s.visibility), s.review_state === AGAIN && [' ', chip(M('l_again'), 'refused')]), h('p', { class: 'note' }, s.text), dim(s.created_at ? stamp(s.created_at) + '. ' : '', (s.uses || []).length ? 'About ' + s.uses.join(', ') + '. ' : M('l_noev'), s.was_about ? `Relied on ${s.was_about}, which has changed.` : ''),
  !S.opened && p(btn(() => { s.visibility = s.visibility === 'private' ? 'shareable' : 'private'; touch(); }, s.visibility === 'private' ? M('b_allow') : 'Make private'), ' ', btn(() => { S.notes = S.notes.filter(x => x !== s); touch('Note deleted.'); }, 'Delete')));
const questions = () => [h2('My questions'), h3(M('h_open')), cards(V().statements.filter(s => !s.note).map(s => lc(p(chip({ hypothesis: 'Our reading, open' }[s.type] || s.type)), p(s.text), dim(`${s.author}: ${s.review_state}`)))),
  S.opened && cond(M('copyq')), h3(S.opened ? 'Notes in this copy' : 'Your notes'), notes().length ? cards(notes().map(noteCard)) : p('None yet.'), !S.opened && cond(held())];
function add() {
  const t = $('n-text').value.trim(), e = $('n-about').value && ev($('n-about').value);
  if (!t) return say(M('empty'), 1); if (S.notes.length >= 300) return say(M('full'), 1);
  S.notes.push({ id: 'N' + Date.now().toString(36) + S.notes.length, rev: 1, note: true, type: $('n-type').value, text: t.slice(0, 4000), uses: e ? [key(e)] : [], links: [], author: 'the person who saved this file', review_state: 'open', visibility: $('n-vis').value, created_at: new Date().toISOString() });
  $('n-text').value = ''; touch('Note added.');
}
const held = () => S.notes.length ? (S.unsaved ? M('unsaved') : M('sent')) : M('none');
async function build() { const c = copy(S.base), l = S.last || {}; c.statements.push(...copy(S.notes)); Object.assign(c, { mode: 'frozen', copy: 'private working copy', version: S.meta.version, parent: S.meta.parent, saved_at: new Date().toISOString(), omitted: null, view: Object.fromEntries(['step', 'depth', 'evidence', 'scenario'].filter(k => l[k]).map(k => [k, l[k]])) }); c.pins = await pins(c); return c; }
async function save(c, kind) {
  const p = problems(c); if (p.length) return say('Not saved: ' + p[0], 1);
  const t = JSON.stringify(c, null, 1) + '\n', u = URL.createObjectURL(new Blob([t], { type: 'application/json' })), n = `night-sky-${kind}-${c.saved_at.replace(/[-:]/g, '').slice(0, 13).replace('T', '-')}.json`, a = h('a', { href: u, download: n }); D.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 9e3);
  if (kind === 'PRIVATE') { S.unsaved = false; S.meta = { version: c.version + 1, parent: `version ${c.version}, saved ${c.saved_at}` }; draft(); }
  S.share = null; $('out').value = t; $('copy').hidden = false; const f = await sha(t); tell(`${n} ${M('saved')} ${f}`, 0); render();
}
async function open(file) {
  S.wait = null; if (!file) return; if (file.size > MAX) return say(M('big'), 1);
  const t = await file.text(); let v; try { v = JSON.parse(t); } catch (_) { return say(M('cut'), 1); }
  const p = problems(v || {}, [FORMAT, OLD]); if (p.length) { tell(M('notopen') + p.slice(0, 5).join('; ') + '.', 1); return render(); }
  const b = await verify(v), o = { v, bad: b, hash: await sha(t), ch: changes(v, S.base) }; if (b.length) { S.wait = o; tell(M('was') + b.slice(0, 6).join(', '), 1); return render(); } show(o);
}
const show = o => { S.wait = null; S.opened = o; S.share = null; tell(M('opened'), 0); if (o.bad.length) tell(M('altered'), 1); const n = to(o.v.view && o.v.view.step ? o.v.view : { step: 'explore' }); location.hash === n ? render() : location.hash = n; };
const frozen = () => { const o = S.opened, v = o.v; return h('section', { class: 'frozen', 'aria-label': 'Opened copy' }, p(bo(`Opened copy: version ${v.version}, saved ${stamp(v.saved_at)}. ${v.copy === 'shared copy' ? 'Shared copy: ' + v.omitted + '.' : 'Private working copy.'}`), M('frozen')), v.format === OLD && p(M('old')), dim('Fingerprint: ' + o.hash), o.bad.length > 0 && warn(M('was') + o.bad.join(', ')),
  o.ch.length ? [p('Since then:'), h('ul', {}, o.ch.map(c => { const n = [...S.base.evidence, ...v.evidence].find(e => e.id === c.id); return li(`${n.short} ${UI().what[c.what]}${c.now && c.was ? ` (${c.was} → ${c.now})` : ''}.`); }))] : p(M('same')),
  p(btn(() => { S.opened = null; say(M('back')); }, M('b_back')), ' ', v.statements.some(s => s.note) && btn(() => { const have = new Set(S.notes.map(x => x.id)), add = carry(v, S.base).filter(x => !have.has(x.id)), m = add.filter(x => x.review_state === AGAIN).length; S.notes.push(...add); S.meta = { version: v.version + 1, parent: `version ${v.version}, saved ${v.saved_at}` }; S.opened = null; touch(`Notes added to your draft: ${add.length}. Marked “needs another look”: ${m}.`); }, M('b_carry')))); };
const keep = () => [h2('Keep it'), p(M('keep'))];
/* The form, save and open parts: night-sky.html. */
function fixed(r) {
  $('form').hidden = r.step !== 'questions' || !!S.opened; $('keep').hidden = r.step !== 'keep'; $('save').hidden = !!S.opened; $('held').textContent = held(); $('anyway').hidden = !S.wait; put('can', ...V().words.keep.map(t => li(t)));
  const s = S.share, inn = s ? s.statements.filter(x => x.note) : []; $('shared').hidden = !s; if (!s) return; $('copy').hidden = true;
  $('s-sum').textContent = `${s.evidence.length} evidence records, ${s.links.length} links and ${inn.length} of your ${S.notes.length} notes. ${s.omitted[0].toUpperCase() + s.omitted.slice(1)}.`; put('s-list', ...(inn.length ? inn.map(x => h('li', { class: 'note' }, x.text)) : [li(M('noneof'))]));
}
const draft = () => { try { S.notes.length ? localStorage.setItem(DRAFT, JSON.stringify({ notes: S.notes, meta: S.meta, unsaved: S.unsaved })) : localStorage.removeItem(DRAFT); } catch (_) { /* refused */ } };
const say = (t, k) => { tell(t, k); render(); }, touch = t => { S.unsaved = true; S.share = null; draft(); say(t || 'Changed.'); };
const ask = a => a.map(x => `${x[0]} “${x[1]}”`).join(', '), VIEWS = { find, closer, explore, questions, keep };
function render() {
  const r = S.r = route(location.hash, V()), a = D.activeElement, k = a && (a.getAttribute('href') || a.id || (a.tagName === 'BUTTON' && a.textContent)), was = S.shown; if (r.step !== 'keep') S.last = r;
  put('steps', ...STEPS.map((s, i) => li(h('a', { href: to({ step: s }), 'aria-current': s === r.step ? 'step' : null }, `${i + 1} ${UI().steps[s]}`))));
  put('msg', ...(S.msg ? [(S.msg.k ? warn : cond)(S.msg.t)] : [])); S.msg = null;
  let body; try { fixed(r); body = VIEWS[r.step](r); } catch (e) { if (!S.opened) throw e; S.opened = null; return say(M('cut'), 1); }
  put('view', ...[S.opened && frozen(), r.no.length > 0 && warn(`This link asked for ${ask(r.no)}. ${M('no')}`), r.bad.length > 0 && warn(`Not found here: ${ask(r.bad)}. Nothing else was put in its place.`), body].flat(9).filter(Boolean));
  const same = k && (D.contains(a) && !a.closest('[hidden]') ? a : [...D.querySelectorAll('#steps a,.depth a,main button')].find(x => (x.getAttribute('href') || x.textContent) === k)), hd = $('h') || $('view'), now = r.step + (r.evidence || ''); D.title = `${UI().steps[r.step]} · Night sky · Mother Earth`;
  if (was && (k || now !== was)) (same || hd).focus({ preventScroll: !!same }); if (was && now !== was) $('live').textContent = 'Now showing: ' + (hd.textContent || UI().steps[r.step]); S.shown = now;
}
async function start() {
  const box = $('view'); box.replaceChildren(p('Loading…'));
  try {
  const d = $('data'), q = d || await fetch(D.body.dataset.src), v = d ? JSON.parse(d.text) : q.ok && await q.json(); if (!v) throw new Error('the data did not load'); const p = problems(v); if (p.length) throw new Error(p.slice(0, 4).join('; '));
  S.base = v; if (globalThis.crypto && crypto.subtle) { S.bad = await verify(v); if (S.bad.some(k => k !== 'counts.csv')) throw new Error('these records do not match their fingerprints: ' + S.bad.slice(0, 5)); } else tell(M('nocrypto'), 1);
  try { const d = JSON.parse(localStorage.getItem(DRAFT)); if (d && Array.isArray(d.notes)) { const t = copy(v); t.statements.push(...d.notes); t.statements = carry(t, v); S.notes = t.statements; S.meta = d.meta || S.meta; S.unsaved = d.unsaved !== false; S.msg = S.msg || { t: M('draft'), k: 0 }; } } catch (_) { }
  addEventListener('hashchange', render);
  $('n-type').append(...Object.entries(UI().types).map(([k, t]) => h('option', { value: k }, t))); $('n-about').append(...current(v).map(e => h('option', { value: e.id }, e.short)));
  const on = (i, f, t) => $(i).addEventListener(t || 'click', f), safe = f => q => Promise.resolve(f(q)).catch(() => say(M('failed'), 1));
  on('b-add', add); on('b-save', safe(async () => save(await build(), 'PRIVATE'))); on('b-share', safe(async () => { S.share = await share(await build()); render(); })); on('b-shared', safe(() => save(S.share, 'SHARED'))); on('b-cancel', () => { S.share = null; render(); }); on('f', safe(q => open(q.target.files[0])), 'change'); on('b-in', safe(() => open(new Blob([$('in').value])))); on('anyway', () => show(S.wait)); render();
  } catch (e) { box.replaceChildren(h('p', { class: 'warn', role: 'alert' }, 'Nothing is shown: ' + (e.message || e) + '.'), p(btn(start, 'Try again'))); }
}
start();
})();
