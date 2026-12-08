/* Signals section 9 ionosphere — DISABLED release export check, 6 Dec 2026.
 *   [SIGNALS_IONO_SRC=<retained _source-data/signals-ionosphere/>] NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-iono-disabled.test.cjs [git-ref, default HEAD]
 *   With SIGNALS_IONO_SRC (local only), every image in the tree and its archives is also pixel-compared with the private A1 source.
 * Exports the commit (git archive), then proves the pending ionosphere feature is absent from it:
 *   - build_iono.py check-disabled passes, with the retained source images' and pending WebP's sha256 forbidden anywhere in the tree;
 *   - signals.html, index.html and sources.html, loaded in Chromium from the export (external hosts blocked), with the magnetic
 *     section opened, make zero requests to the module, the ionosphere asset folder or the provider's hosts, and show no
 *     ionosphere section, button, navigation entry or link; the catalogue still says the ionosphere is not yet assessed;
 *   - the module and asset paths are not in the export (404).
 * Control: the same browser checks run on an export ENABLED with the committed SYNTHETIC fixture must detect the feature. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), REF = process.argv[2] || 'HEAD';
const FORBID = ['21eb509a954824741bec62cabcffd4d75e91c62a9b335f2dc75a69d0f7a85aad',   // A1 PNG (retained source, Mac only)
  '6f36e687ecd96675cbbd6e558b02e5b3307f0db1752b94c613c087b64af7f4f6',              // A1 lossless WebP (pending payload)
  'bda2bfd251bdc921bb601d741e20c3383aa63432c925e88aa3eac3547a8912fb', '5bbb3cab506eba35c44a0f0936b43bd2d2898496afe6151ae6763bad1ce45ec3',   // A2, A3
  '3029621069138fc14db1706f7d9a348b50ee04784871cdf903f42ca91ed73251', 'ab00c79e504dcf99373102fbeb32a28228e93e1036f31d5c191f367c44c2370c',
  '70bffe3fd06e6ecd3ef872caa8756c2c9299ddba12bb1e7529654aedca3461dd'];             // the three retained ionogram lists
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'iono-dis-')), TREE = path.join(TMP, 'tree'), EN = path.join(TMP, 'enabled');
fs.mkdirSync(TREE); execFileSync('sh', ['-c', `git -C "${ROOT}" archive "${REF}" | tar -x -C "${TREE}"`]);
const COMMIT = execFileSync('git', ['-C', ROOT, 'rev-parse', REF]).toString().trim();
if (fs.existsSync(path.join(TREE, 'signals-iono.js'))) {   // since the 8 Dec 2026 activation: not a pass, not a failure — the wrong proof for this tree
  console.log(`signals-iono-disabled: NOT RUN — ${REF} (${COMMIT.slice(0, 7)}) is an activated tree. This proof applies to refs before the activation (e.g. 48ac68e);`
    + ' an activated tree is proved by phase1/signals-iono-activated.test.cjs, whose 0f also runs this disabled check on the tree with the feature removed.');
  process.exit(2); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };
const BUILD = path.join(TREE, 'phase1/signals/build_iono.py');
const PIX = process.env.SIGNALS_IONO_SRC ? ['--forbid-pixels', path.join(process.env.SIGNALS_IONO_SRC, 'signals-iono-GR13L_20240502_102500.png')] : [];
let dis = ''; try { dis = execFileSync('python3', ['-I', BUILD, 'check-disabled', '--tree', TREE, '--forbid-sha', ...FORBID, ...PIX]).toString(); } catch (e) { dis = 'FAILED ' + (e.stdout || '') }
ok('0a check-disabled passes on the complete export (files and archive members), with the pending and retained source hashes forbidden' + (PIX.length ? ' and pixels compared with the private source' : ''), /"disabled": true/.test(dis), dis);
console.log('check-disabled:', dis.trim());
// controls for the archive and re-encoding paths: a copy of the tree with (a) the synthetic image re-encoded as PNG inside a zip, checked
// against the synthetic image's pixels, and (b) payload-shaped content inside a tar; each must be caught
const CT = path.join(TMP, 'control'); execFileSync('cp', ['-r', TREE, CT]);
const FX = path.join(CT, 'phase1/fixtures/signals-iono-synthetic');
execFileSync('python3', ['-I', '-c', `import io,zipfile,sys\nfrom PIL import Image\nb=io.BytesIO(); Image.open(sys.argv[1]).convert('RGB').save(b,'PNG')\nz=zipfile.ZipFile(sys.argv[2],'w'); z.writestr('inner/picture.png', b.getvalue()); z.close()`, path.join(FX, 'synthetic.webp'), path.join(CT, 'reviews/control-reencoded.zip')]);
const ctl = (extra) => { try { execFileSync('python3', ['-I', BUILD, 'check-disabled', '--tree', CT, ...extra]); return 'passed'; } catch (e) { return String(e.stdout || ''); } };
ok('0b control: an image re-encoded as PNG inside a zip is caught by pixel comparison', /pixel-identical to the private source image/.test(ctl(['--forbid-pixels', path.join(FX, 'synthetic.webp')])));
fs.rmSync(path.join(CT, 'reviews/control-reencoded.zip'));
execFileSync('sh', ['-c', `mkdir -p "${TMP}/p" && sed 's/SYNTHETIC FIXTURE: caption/a different caption/' "${path.join(FX, 'content.json')}" > "${TMP}/p/notes.json" && tar -cf "${path.join(CT, 'docs/control.tar')}" -C "${TMP}/p" notes.json`]);
ok('0c control: payload-shaped content inside a tar is caught', /ionosphere payload content/.test(ctl([])));
execFileSync('python3', ['-I', BUILD, 'enable', '--tree', TREE, '--payload', path.join(TREE, 'phase1/fixtures/signals-iono-synthetic'), '--out', EN, '--key', 'control']);

async function visit(dir, openIono) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const reqs = []; p.on('request', r => reqs.push(r.url()));
  await p.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'localhost') return r.abort();
    const f = path.join(dir, decodeURIComponent(u.pathname.slice(1)) || 'index.html');
    return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' }); });
  const dom = {};
  for (const pg of ['index.html', 'signals.html', 'sources.html']) {
    await p.goto('http://localhost/' + pg); await p.waitForTimeout(400);
    if (pg === 'signals.html') { await p.click('#sm-open'); await p.waitForFunction(() => window.__sgMagneticState && ['ready', 'failed'].includes(window.__sgMagneticState.state), null, { timeout: 20000 }).catch(() => {});
      await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(400);
      if (openIono && await p.$('#io-open')) { await p.click('#io-open'); await p.waitForFunction(() => window.__sgIonoState && ['ready', 'failed'].includes(window.__sgIonoState.state), null, { timeout: 20000 }); } }
    dom[pg] = await p.evaluate(() => ({ section: !!document.getElementById('ionosphere'), btn: !!document.getElementById('io-open'),
      links: [...document.querySelectorAll('a')].map(a => a.getAttribute('href') || '').filter(h => /ionosphere|lgdc|giro\.uml/i.test(h)),
      text: /ionogram/i.test(document.body.innerText), cat: (document.body.textContent.match(/ionosphere not yet assessed/gi) || []).length }));
  }
  const probe = {}; for (const u of ['signals-iono.js', 'assets/signals/ionosphere/']) probe[u] = await p.evaluate(async u => (await fetch(u)).status, '/' + u + '?probe=1');
  await b.close();
  const bad = reqs.filter(u => /signals-iono|assets\/signals\/ionosphere|lgdc|giro\.uml|uml\.edu/i.test(u) && !/[?&]probe=1$/.test(u));   // the 404 probes below are excluded
  return { dom, bad, probe, n: reqs.length };
}
(async () => {
  const d = await visit(TREE);
  ok('1a zero requests to the ionosphere module, its asset folder or the provider hosts (pages loaded, magnetic section opened)', d.bad.length === 0 && d.n > 10, { bad: d.bad, n: d.n });
  ok('1b no ionosphere section, button, ionogram text or ionosphere/provider link on any of the three pages',
    Object.values(d.dom).every(x => !x.section && !x.btn && !x.text && x.links.length === 0), d.dom);
  ok('1c the catalogue still says the ionosphere is not yet assessed', d.dom['signals.html'].cat >= 1, d.dom['signals.html']);
  ok('1d module and asset paths absent from the export (404)', d.probe['signals-iono.js'] === 404 && d.probe['assets/signals/ionosphere/'] === 404, d.probe);
  const e = await visit(EN, true);   // control: these checks must see an enabled feature, and its requests once opened
  ok('2a control: on an export enabled with the synthetic fixture, the checks detect the feature',
    e.dom['signals.html'].section && e.dom['signals.html'].btn && e.dom['signals.html'].links.length > 0 && e.probe['signals-iono.js'] === 200, e.dom['signals.html']);
  ok('2c control: once the enabled feature is opened, the request check sees its module and image requests', e.bad.some(u => /signals-iono\.js/.test(u)) && e.bad.some(u => /assets\/signals\/ionosphere\//.test(u)), e.bad);
  let en = ''; try { execFileSync('python3', ['-I', BUILD, 'check-disabled', '--tree', EN]); en = 'passed'; } catch (x) { en = 'failed'; }
  ok('2b control: check-disabled fails on the enabled export', en === 'failed');
  console.log(`signals-iono-disabled @ ${COMMIT.slice(0, 7)}${PIX.length ? ' (with private pixel reference)' : ''}: ${pass} passed, ${fail} failed`); fs.rmSync(TMP, { recursive: true, force: true }); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
