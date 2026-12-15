/* SIGNALS frozen historical gates: proof that each gate measures its reviewed pair, that each fault control reaches and fails
 * exactly its gate, and that missing history fails clearly (9 Dec 2026; tests only).
 *   node phase1/signals/historical-gates.test.cjs
 * No browser, no network, no served file read from the working tree. Runs in throw-away folders under $TMPDIR; the only
 * repository writes are unreferenced Git objects for the tree-object fault controls (no ref, branch, index or working-tree change).
 *   1  every gate passes on its reviewed pair (activation 0g, 0k; overview 0g, 0d (12 Dec 2026); radio astronomy 0b; Signals Animals 19b; swelldir 0g, 0j (12 Dec 2026, C5 preview);
 *      Schumann long-term 0h, soundscape 0g, spectral OLI 0e, seismic compare 15 (13 Dec 2026, C7 preview); s2pair 0g, 0h (13 Dec 2026, C6 preview); seismic compare 15b, spectral OLI 0d (13 Dec 2026, C6 RC); tooling 2a)
 *   2  each HIST_FAULT control fails its own gate and only that gate; an unknown control exits 2
 *   3  a recorded merge that does not join the pair fails the gate (pair integrity)
 *   4  in a shallow clone of HEAD every gate fails and says which commit is missing; nothing passes, nothing is skipped */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { spawnSync, execFileSync } = require('child_process');
const MOD = path.join(__dirname, 'historical-gates.cjs'), ROOT = path.join(__dirname, '..', '..');

if (process.env.HG_CHILD) {   // child mode: print the gate results for one root as JSON
  const H = require(MOD), root = process.env.HG_ROOT || ROOT, mutate = process.env.HG_PAIR_MUTATE;
  if (mutate === 'radioastro-wrong-base') H.PAIRS.radioastro.chain[0][1] = H.PAIRS.animals.base;   // the merge's first parent is not this base
  if (mutate === 'schumannlt-not-ancestor') H.PAIRS.schumannlt.base = H.PAIRS.soundscape.candidate;   // a later commit: not an ancestor of the C3 candidate
  const out = {}; for (const id of H.ids) out[id] = H.run(id, root); console.log(JSON.stringify(out)); process.exit(0);
}

let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name + (info === undefined ? '' : '  ' + JSON.stringify(info).slice(0, 500))); } };
const child = env => { const r = spawnSync(process.execPath, [__filename], { env: { ...process.env, HIST_FAULT: '', ...env, HG_CHILD: '1' }, encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status !== 0) return { code: r.status, out: r.stdout, err: r.stderr }; try { return { code: 0, res: JSON.parse(r.stdout.trim().split('\n').pop()) }; } catch (e) { return { code: -1, out: r.stdout, err: r.stderr }; } };
const flat = res => Object.entries(res).flatMap(([id, rs]) => rs.map(r => ({ id, ...r })));

// 1. normal
const N = child({});
ok('1 harness ran', N.code === 0, N);
const NF = N.res ? flat(N.res) : [];
for (const r of NF) ok(`1 ${r.id}: ${r.name}`, r.pass, r.info);
ok('1 twenty-six historical results (activation 0g and 0k; overview 0g and 0d; radio astronomy 0b; Signals Animals 19b; radio 0b; Schumann long-term 0f and 0h; soundscape 0f and 0g; bandplan 0d, 0h and 0e; swelldir 0g and 0j; spectral OLI 0e and 0d; seismic compare 15 and 15b; s2pair 0g and 0h; seismic modes 0-insertions, 0-html and 0-sources; tooling 2a)', NF.length === 26
  && JSON.stringify(NF.map(r => r.id + ':' + r.name.split(' ')[0])) === JSON.stringify(['activation:0g', 'activation:0k', 'overview:0g', 'overview:0d', 'radioastro:0b', 'animals:19b', 'radio:0b', 'schumannlt:0f', 'schumannlt:0h', 'soundscape:0f', 'soundscape:0g', 'bandplan:0d', 'bandplan:0h', 'bandplan:0e', 'swelldir:0g', 'swelldir:0j', 'spectraloli:0e', 'spectraloli:0d', 'seismiccompare:15', 'seismiccompare:15b', 's2pair:0g', 's2pair:0h', 'seismicmodes:0-insertions', 'seismicmodes:0-html', 'seismicmodes:0-sources', 'tooling:2a']), NF.map(r => r.id + ':' + r.name.split(' ')[0]));

// 2. fault controls: each fails its own gate and nothing else
const TARGET = { 'activation-0g-inverse': 'activation:0g', 'activation-0k-scope': 'activation:0k', 'overview-0g-payload': 'overview:0g', 'overview-0d-over': 'overview:0d', 'overview-0d-nogrowth': 'overview:0d', 'overview-0d-inverse': 'overview:0d', 'radioastro-0b-over': 'radioastro:0b',
  'radioastro-0b-nogrowth': 'radioastro:0b', 'animals-19b-over': 'animals:19b', 'radio-0b-over': 'radio:0b', 'radio-0b-nogrowth': 'radio:0b',
  'schumannlt-0f-over': 'schumannlt:0f', 'schumannlt-0h-loader': 'schumannlt:0h', 'soundscape-0f-over': 'soundscape:0f', 'soundscape-0g-loader': 'soundscape:0g', 'seismiccompare-15-over': 'seismiccompare:15', 'seismiccompare-15b-over': 'seismiccompare:15b', 'spectraloli-0d-over': 'spectraloli:0d', 'spectraloli-0e-section1': 'spectraloli:0e', 'bandplan-0d-over': 'bandplan:0d', 'bandplan-0h-other': 'bandplan:0h', 'bandplan-0e-over': 'bandplan:0e', 'swelldir-0g-over': 'swelldir:0g', 'swelldir-0j-other': 'swelldir:0j', 's2pair-0g-over': 's2pair:0g', 's2pair-0h-other': 's2pair:0h', 'seismicmodes-0-insertions-other': 'seismicmodes:0-insertions', 'seismicmodes-0-html-over': 'seismicmodes:0-html', 'seismicmodes-0-sources-over': 'seismicmodes:0-sources', 'tooling-2a-served': 'tooling:2a', 'tooling-2a-manifest': 'tooling:2a' };
const { FAULTS } = (() => { const r = spawnSync(process.execPath, ['-e', `process.env.HIST_FAULT='';console.log(JSON.stringify(Object.keys(require(${JSON.stringify(MOD)}).FAULTS)))`], { encoding: 'utf8' }); return { FAULTS: JSON.parse(r.stdout) }; })();
ok('2 every fault control the module defines has a target here', JSON.stringify(FAULTS.slice().sort()) === JSON.stringify(Object.keys(TARGET).sort()), FAULTS);
for (const f of FAULTS) { const R = child({ HIST_FAULT: f }), F = R.res ? flat(R.res) : [];
  const failed = F.filter(r => !r.pass).map(r => r.id + ':' + r.name.split(' ')[0]);
  ok(`2 HIST_FAULT=${f} fails exactly ${TARGET[f]}`, R.code === 0 && F.length === 26 && JSON.stringify(failed) === JSON.stringify([TARGET[f]]), { failed, code: R.code, err: R.err && R.err.slice(0, 200) }); }
{ const r = spawnSync(process.execPath, [__filename], { env: { ...process.env, HIST_FAULT: 'not-a-control', HG_CHILD: '1' }, encoding: 'utf8' });
  ok('2 an unknown HIST_FAULT exits 2 (no run with an unapplied fault)', r.status === 2 && /not a known fault control/.test(r.stdout), [r.status, r.stdout.slice(0, 120)]); }

// 3. pair integrity
{ const R = child({ HG_PAIR_MUTATE: 'radioastro-wrong-base' }), F = R.res ? flat(R.res) : [], ra = F.filter(r => r.id === 'radioastro');
  ok('3 a recorded merge that does not join the stated base fails that gate, naming the merge', ra.length === 1 && !ra[0].pass && /does not join/.test(ra[0].info) && F.filter(r => !r.pass).length === 1, ra); }

{ const R = child({ HG_PAIR_MUTATE: 'schumannlt-not-ancestor' }), F = R.res ? flat(R.res) : [], sl = F.filter(r => r.id === 'schumannlt');
  ok('3 a frozen base that is not an ancestor of its candidate fails that gate, naming it', sl.length === 1 && !sl[0].pass && /is not an ancestor/.test(sl[0].info) && F.filter(r => !r.pass).length === 1, sl); }

// 4. missing history: a shallow clone of HEAD
{ const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hist-shallow-')), sc = path.join(tmp, 'clone');
  try {
    execFileSync('git', ['clone', '-q', '--depth', '1', '--no-local', 'file://' + ROOT, sc], { stdio: 'pipe' });
    ok('4 setup: the control clone is shallow and lacks the candidate commits', execFileSync('git', ['-C', sc, 'rev-parse', '--is-shallow-repository']).toString().trim() === 'true'
      && spawnSync('git', ['-C', sc, 'cat-file', '-e', 'aed762711d8ca2c654236139d75e94334600ab70^{commit}']).status !== 0);
    const R = child({ HG_ROOT: sc }), F = R.res ? flat(R.res) : [];
    ok('4 in the shallow clone every one of the fourteen gates fails (none passes, none is skipped)', R.code === 0 && F.length === 14 && F.every(r => !r.pass), F.map(r => [r.id, r.pass]));
    ok('4 each failure names the missing commit and that the clone is shallow, and says FAILED, not skipped', F.length === 14 && F.every(r => r.missing && /commit [0-9a-f]{40} is not in this clone \(the clone is shallow\)/.test(r.info) && /FAILED, not skipped/.test(r.info)), F.map(r => r.info));
  } catch (e) { ok('4 shallow-clone control ran', false, String(e && e.message || e)); }
  finally { fs.rmSync(tmp, { recursive: true, force: true }); } }

console.log(`historical-gates: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
