/* Night sky: the rules, run directly in Node on the real script and the real investigation. All private text here is made up.
 *   node phase1/night-sky/rules.test.mjs            LIST=1 prints the controls; BREAK=<name> weakens the script, and the run must FAIL. */
import { readFileSync } from 'node:fs';
const B = process.env.BREAK || '', raw = f => readFileSync(new URL('../../' + f, import.meta.url), 'utf8'), rd = f => { const k = B && BREAKS[B]; return k && (k[2] || 'night-sky.js') === f ? raw(f).replace(k[0], () => k[1]) : raw(f); };
const DATA = 'assets/night-sky/investigation.json', BREAKS = {   // each: text in night-sky.js (or the file named third), what replaces it. The data is fingerprinted again after a break, so only the check meant for it can object
  'fields-optional': ['for (const f of EV) if (empty(e[f]))', 'for (const f of EV) if (false)'],
  'assumptions-optional': ["e.kind === 'projection' && !e.withdrawn && empty(e.assumptions)", 'false'],
  'refused-ok': ["l.verdict === 'refused') p(", "l.verdict === 'never') p("],
  'lead-ok': ["else if (!e.admitted) { if (e.value != null)", 'else if (!e.admitted) { if (false)'],
  'private-shared': ["if (x.visibility !== 'shareable') p(", 'if (false) p('],
  'share-keeps-private': ["pub = x => x.visibility === 'shareable'", 'pub = x => true'],
  'share-keeps-dependants': ["(s.uses || []).every(r => E.has(r)) && ", ''],
  'replaced-silent': ['(old.has(r) || x.withdrawn) && state !== AGAIN', 'false'],
  'withdrawn-content': ["if (e.value != null || e.sha256 || (v.files || {})[e.file])", 'if (false)'],
  'disagreement-hidden': ['if (!s.agree && !e.discrepancy)', 'if (false)'],
  'view-unchecked': ["if (w.evidence && !v.evidence.some(e => e.id === w.evidence))", 'if (false)'],
  'pins-ignored': ['if (now[k] !== (v.pins || {})[k]) bad.push(k)', ''],
  'counts-unchecked': ["|| await sha(t) !== e.sha256", ''],
  'words-unpinned': ['words: await sha(canon([v.title, v.question, v.words, v.gaps, v.conclusion]))', ''],
  'change-missed': ["else if (n.rev !== e.rev) out.push({ id: e.id, was: key(e), now: key(n), what: 'replaced' });", ''],
  'carry-unmarked': ['n.review_state = AGAIN;', ''],
  'unknown-guessed': ["r.no.push([k.slice(0, 20), t])", ''],
  'rounding': ['toPrecision(3)', 'toPrecision(1)'],
  'request-as-approved': ['500 to 1,002 km up, called Starmind', '500 to 2,000 km up, called Starmind', DATA],
  'labels-joined': ['Para. 11; compare condition 4', 'Condition 4; para. 11', DATA],
  'difference-hidden': ['says condition 4 and paragraph 11 of the order differ above 600 km. We checked: they do.', 'cites the order.', DATA],
  'lapse-softened': ['Otherwise the approval lapses as the order sets out.', 'Otherwise the approval is capped.', DATA],
  'condition-dropped': [', unless they also need a waiver of the rules on disposing of them after use', '', DATA],
  'request-as-ruling': ['A request is not a change. We have seen no answer.', 'The approval has changed.', DATA],
  'acceptance-assumed': ['Whether the company accepts the approval: it does not say', 'How soon the first one will fly', DATA],
  'request-unseen': ['By 29 December we had seen no answer, and no ruling on the challenge.', 'We have not seen that request, or a ruling on either.', DATA],
  'dates-drift': ['no ruling seen by 29 Dec.', 'no ruling seen by 24 Dec.', DATA],
  'date-too-broad': ['US approval status checked 29 December 2026.', 'Sources last checked 29 December 2026.', 'night-sky.html'],
  'cadence-promised': ['Each source card gives its own date.', 'Checked every month.', 'night-sky.html'],
  'sources-condition-dropped': [', unless they also need a waiver of the rules on disposing of satellites after use', '', 'sources.html'],
};
if (process.env.LIST) { console.log(Object.keys(BREAKS).join('\n')); process.exit(0); }
if (B) { const k = BREAKS[B]; if (!k || !raw(k[2] || 'night-sky.js').includes(k[0])) { console.log('control no longer applies: ' + B); process.exit(2); } }
new Function(rd('night-sky.js'))(); const R = globalThis.NIGHTSKY, base = JSON.parse(rd(DATA)); if (B && BREAKS[B][2] === DATA) base.pins = await R.pins(base);
const cp = x => JSON.parse(JSON.stringify(x)), key = R.key;
let pass = 0, fail = 0; const ok = (n, c, d) => { if (c) pass++; else { fail++; console.log('FAIL', n, d === undefined ? '' : JSON.stringify(d).slice(0, 300)); } };
const E = (v, k) => v.evidence.find(e => key(e) === k), L = (v, id) => v.links.find(l => l.id === id), St = (v, id) => v.statements.find(s => s.id === id);
const note = (o = {}) => ({ id: 'N1', rev: 1, note: true, type: 'question', text: 'MADE-UP NOTE', uses: [], links: [], author: 'made-up person', review_state: 'open', visibility: 'private', created_at: '2026-12-24T09:00:00Z', ...o });

// 1. the investigation itself
ok('no problems', R.problems(base).length === 0, R.problems(base)); ok('fingerprints match', (await R.verify(base)).length === 0);
const want = { 'faint-60k': [null, [.00011, .00018], true], 'faint-1m': [[.001, .002], [.0011, .0015], true], 'mirrors-2030': [[.2, .3], [.27, .37], false], 'mirrors-2035': [[2, 3], [2.7, 3.7], false] };   // retyped from Table 1, abstract, 3.2 and 3.4
const loss = { 'faint-60k': ['0.136%', '0.598%'], 'faint-1m': ['5.93%', '16%'], 'mirrors-2030': ['3.06%', '11.9%'], 'mirrors-2035': ['30.6%', '119%'] }, words = { 'faint-60k': 'one to two hundredths of a drop', 'faint-1m': 'one to two tenths of a drop', 'mirrors-2030': '27 to 37', 'mirrors-2035': '270 to 370' };
for (const s of E(base, 'E4@1').scenarios) { ok('figures ' + s.id, R.canon([s.text, s.table, s.agree]) === R.canon(want[s.id]), s); ok('trail loss as the source has it ' + s.id, R.canon(s.trail[0].loss.map(R.pct)) === R.canon(loss[s.id]), s.trail[0].loss.map(R.pct)); ok('drops ' + s.id, R.drops(s.table) === words[s.id], R.drops(s.table)); }
const csv = base.files['counts.csv'], rows = csv.trim().split('\n').slice(1).map(r => r.split(',')), last = rows.at(-1), n = x => Number(x).toLocaleString('en-GB');
ok('count file is the Stage A file', await R.sha(csv) === '8770e2625916ac46f96461fc69d39ecedfad8c4420f7d61377347edc730831ed'); ok('50 days, one a day', rows.length === 50 && new Set(rows.map(r => r[0].slice(0, 10))).size === 50);
ok('types add up every day', rows.every(r => +r[1] === +r[2] + +r[3] + +r[4] + +r[5])); for (const t of [base.words.up, E(base, 'E1@1').value]) ok('words match the last count', t.includes(n(last[1])) && t.includes(n(last[2])), t);
ok('approval always carries its limits', /in part/.test(base.words.decides.look) && /in part/.test(E(base, 'E4@1').scenarios[1].status) && E(base, 'E5@2').conditions.length === 8); ok('study summary: summed area, not lost images', /area of every streak added together, overlaps included/.test(E(base, 'E4@1').value) && !/lost image/i.test(JSON.stringify(base))); ok('order: the further application comes before deployment', /^Before putting up any satellite meant to work above 600 km/.test(E(base, 'E5@2').conditions[0][1]) && /before any is put up/.test(JSON.stringify(base.words.decides))); ok('journal edition named, both sets kept, our reason marked as ours', /712, A241/.test(E(base, 'E4@1').edition) && /our own working, not the author’s word, so we keep both/.test(E(base, 'E4@1').discrepancy));
{ const r = 10 ** (.4 * .3), near = (a, b, u) => Math.abs(a - b) <= u; ok('the reason given fits every mirror figure', near(.27 / r, .2, .05) && near(.37 / r, .3, .05) && near(2.7 / r, 2, .5) && near(3.7 / r, 3, .5) && near(.19 * 37 / 36 / r, .15, .005) && near(.27 * 37 / 36 / r, .21, .005)); }   // text figures, with their rounding; 37 mirrors in Fig. 8, 36 in the table
ok('no calendar date is given for turning the licence down; the order’s 30 days and silence rule are', !/25 Dec/.test(JSON.stringify(base) + rd('sources.html').match(/<h2 id="nightsky">[\s\S]*?<h2 id="animals">/)[0]) && /30 days from release to turn it down\. Saying nothing counts as accepting/.test(E(base, 'E5@2').conditions[7][1])); ok('the filing itself is cited, with the pages read and what was not', /starmind-application-for-review\.pdf$/.test(E(base, 'E9@1').locator) && /pages 1, 16 to 18, 22 to 26/.test(E(base, 'E9@1').item) && /Not the exhibits/.test(E(base, 'E9@1').read));
ok('the challenge is a request, not a ruling, and is linked to the order', E(base, 'E9@1').state === 'request' && base.links.some(l => l.from === 'E9@1' && l.to === 'E5@2' && /not a ruling/.test(l.limit)) && /seen no ruling/.test(base.words.decides.look) && /challenged/.test(E(base, 'E4@1').scenarios[1].status)); ok('author’s second affiliation disclosed', /dark-sky centre/.test(E(base, 'E4@1').role)); ok('no unread lead ships', base.evidence.every(e => e.admitted)); ok('no preview or draft wording ships', !/preview for review|not released|draft-\d/i.test(rd('night-sky.html') + base.format + rd('night-sky.js').replace("OLD = 'mother-earth-investigation/0-draft-3', ", '').slice(0, 900)));
// the company's letter of 21 December, and which date belongs to what
{ const q = E(base, 'E10@1'), l = base.links.find(x => x.from === 'E10@1'), o = E(base, 'E5@2'), w = JSON.stringify(base.words.decides), page = rd('night-sky.html'), src = rd('sources.html').match(/<h2 id="nightsky">[\s\S]*?<h2 id="animals">/)[0];
  ok('the company’s letter is a request, from the company, read in full at the regulator’s address', q.state === 'request' && q.source === 'SpaceX' && q.read === 'In full.' && /^https:\/\/api-prod\.fcc\.gov\/icfs-attachment\//.test(q.locator) && src.includes(q.locator), q);
  ok('all three things it asks are there', [/missed deadline may cap the approval, not cancel it/, /up to 2,000 km be allowed/, /above 600 km need only a supplement, not a licence change/].every(r => r.test(q.value)) && [/missed deadline may cap the approval/, /up to 2,000 km/, /above 600 km/].every(r => r.test(w) && r.test(src)), q.value);
  ok('its disposal condition is kept, on the card and in Sources', /unless they also need a waiver of the rules on disposing of/.test(q.value) && /unless they also need a waiver of the rules on disposing of/.test(src));
  ok('it is linked to the order as a request, not a change', !!l && l.to === 'E5@2' && l.verdict === 'update' && /A request is not a change/.test(l.limit) && /none of this is approved/.test(q.limits.join()) && /neither changes the approval/.test(src), l);
  ok('the rule for heights above 600 km is given as paragraph 11, and condition 4 as something to compare, not as the same rule', o.conditions[0][0] === 'Para. 11; compare condition 4' && /^Before putting up any satellite meant to work above 600 km/.test(o.conditions[0][1]) && !/Condition 4; para/.test(JSON.stringify(base)), o.conditions[0]); ok('the reader is told the two passages differ, and not which one governs', /says condition 4 and paragraph 11 of the order differ above 600 km\. We checked: they do\./.test(q.method) && !/(overrides|prevails|takes precedence|governs)/i.test(JSON.stringify([q, o, l]) + w + src));
  ok('acceptance is left open', /accepts the approval: it does not say/.test(q.limits.join()) && /Whether the company accepted/.test(o.limits.join()) && /does not say whether the company accepts the approval/.test(src));
  ok('the approval still says what the order says', /500 to 1,002 km up/.test(o.population) && !/2,000/.test(JSON.stringify(o)) && /Otherwise the approval lapses/.test(o.conditions[1][1]) && /The approval lapses if deadlines/.test(w));
  ok('nothing still says the request was not seen', !/not seen (that|the company’s) request|The groups say/.test(w + src + JSON.stringify(base)));
  const d = [page.match(/US approval status checked (\d+) December 2026/), o.valid_time.match(/no ruling seen by (\d+) Dec\./), w.match(/By (\d+) December we had seen no answer, and no ruling/), src.match(/status of the US approval was checked on (\d+) December 2026/), src.match(/By (\d+) December 2026 we had seen no answer to the company and no ruling/)].map(m => m && m[1]);
  ok('one approval check date, the same in all five places', d.every(Boolean) && new Set(d).size === 1, d); ok('no date speaks for all the sources, and each card keeps its own', !/last checked/i.test(page + src) && /Each source card gives its own date/.test(page) && E(base, 'E2@1').retrieved_at === '2 Nov 2026' && E(base, 'E3@1').retrieved_at === '15 Nov 2026');
  ok('the page promises no schedule', !/month(ly)?\b(?! 20)|every month|weekly|will (be )?check/i.test(page + src.replace(/February 2026 notice/, ''))); }
ok('no link claims to prove anything', base.links.every(l => l.verdict !== 'supported'));

// 2. deliberate mistakes: each must be named for its own reason
const mistakes = [
  ['no state', v => { E(v, 'E1@1').state = ''; }, 'does not say its state'], ['no population', v => { E(v, 'E2@1').population = ''; }, 'does not say its population'], ['no date', v => { E(v, 'E3@1').valid_time = null; }, 'does not say its valid_time'], ['no role', v => { E(v, 'E6@1').role = ''; }, 'does not say its role'], ['no rights basis', v => { E(v, 'E5@2').rights = { retain: 'x', export: 'x' }; }, 'rights: basis'],
  ['projection without assumptions', v => { E(v, 'E4@1').assumptions = []; }, 'without its assumptions'], ['disagreement hidden', v => { E(v, 'E4@1').discrepancy = ''; }, 'hides a disagreement'], ['lead with a number', v => { E(v, 'E2@1').admitted = false; }, 'only a lead'], ['finding on a lead', v => { Object.assign(E(v, 'E2@1'), { admitted: false, value: null }); St(v, 'S3').uses = ['E2@1']; St(v, 'S3').links = []; }, 'resting on a lead'],
  ['finding on a refused link', v => { St(v, 'S3').links = ['L5@1']; }, 'was refused'], ['finding without evidence', v => { St(v, 'S3').uses = []; }, 'without evidence'], ['assumptions reference broken', v => { St(v, 'S2').assumptions_from = 'E5@2'; }, 'assumptions that are not there'], ['link end missing', v => { L(v, 'L2').to = 'E5@7'; }, 'points at missing E5@7'], ['link without reviewer', v => { L(v, 'L1').reviewer = ''; }, 'does not say its reviewer'], ['unknown verdict', v => { L(v, 'L1').verdict = 'proved'; }, 'no known verdict'],
  ['old record still used', v => { St(v, 'S3').uses = ['E5@1']; }, 'was replaced or withdrawn'], ['withdrawn but content kept', v => { E(v, 'E3@1').withdrawn = '24 Dec 2026'; }, 'content is still here'], ['withdrawn, links not marked', v => { Object.assign(E(v, 'E3@1'), { withdrawn: '24 Dec 2026', value: null }); }, 'was replaced or withdrawn'], ['private record exposed', v => { E(v, 'E2@1').visibility = 'private'; v.statements.push(note({ uses: ['E2@1'], visibility: 'shareable' })); }, 'exposes a private record'],
  ['view: missing evidence', v => { v.view = { step: 'closer', evidence: 'E99' }; }, 'points at missing evidence'], ['view: missing scenario', v => { v.view = { step: 'explore', scenario: 'mirrors-2076' }; }, 'missing scenario'], ['view: a place', v => { v.view = { step: 'explore', place: 'somewhere' }; }, 'not supported'], ['two records, one name', v => { v.evidence.push(cp(E(v, 'E1@1'))); }, 'share a name'], ['other format', v => { v.format = 'other'; }, 'not a night-sky'], ['no words', v => { delete v.words; }, 'no words'], ['damaged record', v => { v.links[0].applies = null; v.evidence[0] = null; }, ''],
];
for (const [name, f, why] of mistakes) { const v = cp(base); f(v); const p = R.problems(v); ok('caught: ' + name, p.some(x => x.includes(why)), p); }
for (const [name, f] of [['private evidence', v => { E(v, 'E2@1').visibility = 'private'; }], ['private link', v => { L(v, 'L1').visibility = 'private'; }], ['private note', v => { v.statements.push(note()); }]]) { const v = await R.share(base); f(v); ok('shared copy refused with a ' + name, R.problems(v).some(x => x.includes('private but is in a shared copy'))); }
{ const v = await R.share(base); v.omitted = ''; ok('shared copy must say what was left out', R.problems(v).some(x => x.includes('left out'))); }

// 3. sharing
{ const v = cp(base); v.statements.push(note(), note({ id: 'N2', text: 'MADE-UP SHAREABLE', visibility: 'shareable' }), note({ id: 'N3', text: 'MADE-UP DEPENDANT', visibility: 'shareable', uses: ['E90@1'] })); v.evidence.push({ ...cp(E(v, 'E3@1')), id: 'E90', title: 'MADE-UP RECORD', visibility: 'private' }); v.view = { step: 'closer', evidence: 'E90' };
  const s = await R.share(v), t = JSON.stringify(s); ok('shared: only what is allowed', !/MADE-UP (NOTE|RECORD|DEPENDANT)/.test(t) && t.includes('MADE-UP SHAREABLE'), s.omitted); ok('shared: says how many were left out', s.omitted === '3 private or dependent items left out', s.omitted); ok('shared: stands on its own', R.problems(s).length === 0 && (await R.verify(s)).length === 0, R.problems(s)); ok('shared: the view does not name a private record', s.view.step === 'find'); ok('sharing leaves the original alone', v.statements.length === base.statements.length + 3); }

// 4. fingerprints
for (const [what, f, k] of [['a record', v => { E(v, 'E4@1').edition = 'journal'; }, 'E4@1'], ['a link', v => { L(v, 'L5').claim = 'x'; }, 'L5@1'], ['the wording', v => { v.words.up = 'x'; }, 'words'], ['one count', v => { v.files['counts.csv'] = csv.replace('19832', '19833'); }, 'counts.csv'], ['a lost count file', v => { v.files = {}; }, 'counts.csv'], ['a removed record', v => { v.links.pop(); }, 'L7@1']]) { const v = cp(base); f(v); ok('noticed: ' + what, (await R.verify(v)).includes(k)); }
ok('key order does not matter', R.canon({ a: 1, b: [2, { d: 3, c: 4 }] }) === R.canon({ b: [2, { c: 4, d: 3 }], a: 1 }));

// 5. changed sources
{ const old = cp(base); old.statements.push(note({ uses: ['E4@1'] }), note({ id: 'N2', uses: ['E3@1'] }), note({ id: 'N3', uses: ['E1@1'] }), note({ id: 'N4', uses: ['E5@1'] })); const now = cp(base); now.evidence.push({ ...cp(E(now, 'E4@1')), rev: 2, supersedes: 'E4@1' }); Object.assign(E(now, 'E3@1'), { rev: 2, withdrawn: '1 Jan 2027', value: null }); now.evidence = now.evidence.filter(e => e.id !== 'E2'); E(now, 'E6@1').value = 'edited in place'; now.evidence.push({ ...cp(E(now, 'E7@1')), id: 'E90' });
  const c = Object.fromEntries(R.changes(old, now).map(x => [x.id, x.what])); ok('changes named', R.canon(c) === R.canon({ E2: 'gone', E3: 'withdrawn', E4: 'replaced', E6: 'edited', E90: 'new' }), c); ok('nothing changed, nothing listed', R.changes(base, base).length === 0);
  const k = Object.fromEntries(R.carry(old, now).map(s => [s.id, s])); ok('notes on changed records are marked', ['N1', 'N2', 'N4'].every(i => k[i].review_state === R.AGAIN && k[i].was_about) && k.N3.review_state === 'open', k); }

// 6. addresses
const rt = h => R.route(h, base); ok('plain address', R.canon([rt('').step, rt('').depth]) === '["explore","look"]'); { const r = rt('#step=closer&evidence=E4&scenario=mirrors-2030&depth=check'); ok('all four supported parts', r.step === 'closer' && r.evidence === 'E4' && r.scenario === 'mirrors-2030' && r.depth === 'check' && !r.no.length && !r.bad.length, r); }
{ const r = rt('#step=explore&place=somewhere&year=2076'); ok('place and year are named', r.no.length === 2 && r.no[1][1] === '2076', r); } { const r = rt('#step=dance&evidence=E99&scenario=x&depth=deep'); ok('unknown values are named, not replaced', r.bad.length === 4 && !r.evidence && !r.scenario, r); }

// 7. limits agreed in Stage A
for (const [f, m] of [['night-sky.js', 30000], ['night-sky.css', 8000], ['assets/night-sky/investigation.json', 42000]]) { const b = Buffer.byteLength(rd(f)); ok(`${f} ${b} B, limit ${m} B`, b <= m, b); }
for (const f of ['night-sky.html', 'night-sky.css', 'night-sky.js']) ok(f + ' loads nothing from another site', !/(src|href)=["']https?:|url\(|@import|fetch\(['"]http/.test(rd(f).replace(/<a [^>]*>/g, '')));   // a link the reader presses is not a load
console.log(`${pass} passed, ${fail} failed${B ? ' with BREAK=' + B : ''}`); process.exit(fail ? 1 : 0);
