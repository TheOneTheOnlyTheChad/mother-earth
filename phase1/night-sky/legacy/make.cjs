/* Saved files made by the REAL branch preview, and by the REAL second and third release candidates, for the reopening tests. Nothing is relabelled: the old page itself writes them.
 *   git archive a8edc031 night-sky.html night-sky.js night-sky.css assets/night-sky | tar -x -C <old>
 *   NODE_PATH=... node phase1/night-sky/legacy/make.cjs <old> <name>      writes <name>-private.json and <name>-shared.json here,
 * and <name>-<kind>-views.json: what that same old page shows, view by view, when it reopens each file.
 * For the second candidate: git archive 6870897d …, then make.cjs <old> rc-rev2 E9   (it has no E8, so the last card and note are about E9).
 * For the third candidate: git archive e63d4b2e …, then make.cjs <old> rc-rev3 E10   (cards E9 and E10; the third note is about E10).
 * All notes are made up. Times are fixed so a rerun gives the same bytes. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), [, , OLD, NAME, LAST = 'E8'] = process.argv;
const TYPE = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
const VIEWS = (last = 'E8') => ['explore&depth=look', 'explore&depth=understand', 'explore&depth=check&scenario=mirrors-2035', 'find', 'questions', ...['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', ...(last === 'E10' ? ['E9'] : []), last].map(n => 'closer&evidence=' + n)];
const TEXT = () => { document.querySelectorAll('#view details').forEach(d => { d.open = true; }); const c = document.querySelector('.frozen'); if (c) c.hidden = true; const t = document.querySelector('#view').innerText; if (c) c.hidden = false; return t; };
module.exports = { VIEWS, TEXT }; if (require.main === module) (async () => {
  const br = await chromium.launch(), c = await br.newContext({ acceptDownloads: true }), p = await c.newPage(); await p.clock.setFixedTime(new Date('2026-12-24T10:00:00Z'));
  await c.route('**/*', r => { const f = path.join(OLD, new URL(r.request().url()).pathname); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: TYPE[path.extname(f)] }) : r.fulfill({ status: 404, body: '' }); });
  const wait = () => p.waitForTimeout(80), note = async (t, about, vis) => { await p.fill('#n-text', t); await p.selectOption('#n-about', about); await p.selectOption('#n-vis', vis); await p.click('#form button'); await wait(); };
  const save = async (b, kind) => { const [d] = await Promise.all([p.waitForEvent('download'), p.click(b)]); await d.saveAs(path.join(__dirname, `${NAME}-${kind}.json`)); await wait(); };
  await p.goto('https://sky.test/night-sky.html#step=questions'); await p.waitForSelector('#form:visible');
  await note('MADE-UP PRIVATE NOTE on the study', 'E4', 'private'); await note('MADE-UP SHAREABLE NOTE on the approval', 'E5', 'shareable'); await note('MADE-UP SHAREABLE NOTE on the ' + { E8: 'unread lead', E9: 'challenge', E10: 'company’s request' }[LAST], LAST, 'shareable'); await note('MADE-UP PRIVATE NOTE on our count', 'E1', 'private');
  await p.click('#steps >> text=Explore'); await wait(); await p.click('text=Check this one >> nth=3'); await wait(); await p.click('#steps >> text=Keep it'); await wait();
  await save('#b-save', 'private'); await p.click('#b-share'); await wait(); await save('#b-shared', 'shared');
  for (const kind of ['private', 'shared']) { await p.goto('about:blank'); await p.goto('https://sky.test/night-sky.html#step=keep'); await p.waitForSelector('#f:visible'); await p.setInputFiles('#f', path.join(__dirname, `${NAME}-${kind}.json`)); await p.waitForSelector('.frozen'); const o = {};
    for (const s of VIEWS(LAST)) { await p.evaluate(x => { location.hash = x; }, '#step=' + s); await wait(); o[s] = await p.evaluate(TEXT); } fs.writeFileSync(path.join(__dirname, `${NAME}-${kind}-views.json`), JSON.stringify(o, null, 1) + '\n'); }
  await br.close();
})().catch(e => { console.error(e); process.exit(1); });
