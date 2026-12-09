// SIGNALS tooling checks for T1 and T2 (9 Dec 2026), tooling only; no served file is written in the repository.
//   T1  phase1/signals/build_overview.mjs must run when invoked through a symlinked path (macOS /var → /private/var temp
//       folders, a linked checkout) and stay silent when imported. Before the fix a symlinked invocation did nothing and exited 0.
//   T2  phase1/signals/release_manifest.mjs's progress line must name every folder whose files it collected
//       (it omitted assets/signals/ionosphere/ although the files were covered).
// Each check runs in throw-away copies under $TMPDIR (with a space in the path, like ~/Documents/Mother Earth).
//   node phase1/signals/tooling-t1-t2.test.mjs            normal run, expect all OK
//   BREAK=old-guard   node …   restores the pre-fix entry guard in the copies; the T1 symlink checks must FAIL
//   BREAK=old-message node …   restores the pre-fix progress line; the T2 coverage check must FAIL
//   2a is a frozen historical gate (6da8322 against the F1 manifest; phase1/signals/historical-gates.cjs; HIST_FAULT=tooling-2a-*)
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { execFileSync, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BREAK = process.env.BREAK || '';
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name + (info === undefined ? '' : '  ' + JSON.stringify(info).slice(0, 400))); } };
const run = (args, cwd) => { const r = spawnSync(process.execPath, args, { cwd, encoding: 'utf8' }); return { code: r.status, out: (r.stdout || '').trim(), err: (r.stderr || '').trim() }; };

const OLD_GUARD = "if (process.argv[1] === fileURLToPath(import.meta.url)) {";
const OLD_MSG = "${landsat.length} SIGNALS data files: assets/signals/landsat/, assets/signals/spectral/, assets/signals/schumann/, assets/signals/infrasound/, assets/signals/magnetic/, assets/signals/gw/ and assets/signals/radioastro/)";
function mutate(dir) {
  if (BREAK === 'old-guard') { const f = path.join(dir, 'phase1/signals/build_overview.mjs'), s = fs.readFileSync(f, 'utf8'); const t = s.replace('if (isMain(process.argv[1])) {', OLD_GUARD); if (t === s) throw new Error('break pattern missing'); fs.writeFileSync(f, t); }
  if (BREAK === 'old-message') { const f = path.join(dir, 'phase1/signals/release_manifest.mjs'), s = fs.readFileSync(f, 'utf8'); const t = s.replace(/\$\{roots\.length\} root page files; \$\{landsat\.length\} SIGNALS data files in \$\{dataDirs\(landsat\)\}; .*? further paths kept from the base manifest\)/, () => '${roots.length} root files, ' + OLD_MSG); if (t === s) throw new Error('break pattern missing'); fs.writeFileSync(f, t); }
}
// A copy holding what the two tools read: root page files, assets/signals/, phase1/signals/, the in-force manifest and every path it lists.
function copy(dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const f of fs.readdirSync(REPO)) { const p = path.join(REPO, f); if (fs.statSync(p).isFile() && /\.(html|js|css)$/.test(f)) fs.copyFileSync(p, path.join(dest, f)); }
  for (const d of ['assets/signals', 'phase1/signals']) fs.cpSync(path.join(REPO, d), path.join(dest, d), { recursive: true });
  fs.mkdirSync(path.join(dest, 'reviews/evidence'), { recursive: true });
  fs.copyFileSync(path.join(REPO, INFORCE), path.join(dest, INFORCE));
  for (const f of JSON.parse(fs.readFileSync(path.join(REPO, INFORCE), 'utf8')).files) { const t = path.join(dest, f.path); if (!fs.existsSync(t)) { fs.mkdirSync(path.dirname(t), { recursive: true }); fs.copyFileSync(path.join(REPO, f.path), t); } }
  mutate(dest); return dest;
}
const INFORCE = 'reviews/evidence/2026-12-08-signals-polish-rc-manifest.json';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'me t1t2 '));
try {
  const real = copy(path.join(TMP, 'Mother Earth'));
  const linkDir = path.join(TMP, 'linked Mother Earth'); fs.symlinkSync(real, linkDir, 'dir');
  const linkFile = path.join(TMP, 'overview-link.mjs'); fs.symlinkSync(path.join(real, 'phase1/signals/build_overview.mjs'), linkFile);
  ok('0 the throw-away path is not canonical through the link (the T1 condition holds)', fs.realpathSync(linkDir) !== linkDir);

  // T1
  const c = run(['phase1/signals/build_overview.mjs', '--check'], real);
  ok('1a canonical relative path: --check runs and agrees', c.code === 0 && /^OK: rows, module, table and SRI agree/.test(c.out), c);
  const a = run([path.join(real, 'phase1/signals/build_overview.mjs'), '--check'], os.tmpdir());
  ok('1b canonical absolute path: --check runs and agrees', a.code === 0 && /^OK:/.test(a.out), a);
  const l = run([path.join(linkDir, 'phase1/signals/build_overview.mjs'), '--check'], os.tmpdir());
  ok('1c through a symlinked folder: --check runs and agrees (was a silent no-op)', l.code === 0 && /^OK:/.test(l.out), l);
  const lf = run([linkFile, '--check'], os.tmpdir());
  ok('1d through a symlinked file: --check runs and agrees', lf.code === 0 && /^OK:/.test(lf.out), lf);
  const rel = run(['./build_overview.mjs', '--check'], path.join(linkDir, 'phase1/signals'));
  ok('1e relative path inside the symlinked folder: --check runs', rel.code === 0 && /^OK:/.test(rel.out), rel);
  const imp = run(['--input-type=module', '-e', `const m = await import(${JSON.stringify('file://' + path.join(linkDir, 'phase1/signals/build_overview.mjs'))}); console.log(typeof m.openLabel, typeof m.isMain);`], os.tmpdir());
  ok('1f imported (through the link), it builds nothing and prints nothing of its own', imp.code === 0 && imp.out === 'function function', imp);
  // the guard must not run the command for another file or a missing one
  const g = run(['--input-type=module', '-e', `const m = await import(${JSON.stringify('file://' + path.join(real, 'phase1/signals/build_overview.mjs'))}); console.log(m.isMain(undefined), m.isMain(${JSON.stringify(path.join(TMP, 'missing.mjs'))}), m.isMain(${JSON.stringify(path.join(real, 'phase1/signals/release_manifest.mjs'))}), m.isMain(${JSON.stringify(linkFile)}));`], os.tmpdir());
  ok('1g isMain: false for none, a missing file and another file; true for a link to itself', g.out === 'false false false true', g);
  // a failing check must still fail through the link (the old guard exited 0 here too)
  const broken = copy(path.join(TMP, 'broken copy')); const bl = path.join(TMP, 'broken link'); fs.symlinkSync(broken, bl, 'dir');
  fs.appendFileSync(path.join(broken, 'signals-overview.js'), '\n');
  const bc = run([path.join(bl, 'phase1/signals/build_overview.mjs'), '--check'], os.tmpdir());
  ok('1h a real difference fails through the link (exit 1, DIFFERS)', bc.code === 1 && /^DIFFERS/.test(bc.out), bc);
  // --write through the link with the current key reproduces the committed served bytes exactly
  const key = fs.readFileSync(path.join(REPO, 'signals.html'), 'utf8').match(/s\.src='signals-overview\.js\?v=(\d{12})'/)[1];
  const wcopy = copy(path.join(TMP, 'write copy')); const wl = path.join(TMP, 'write link'); fs.symlinkSync(wcopy, wl, 'dir');
  const w = run([path.join(wl, 'phase1/signals/build_overview.mjs'), '--write', key], os.tmpdir());
  const same = ['signals.html', 'signals-overview.js', 'phase1/signals/overview_rows.json'].map(f => Buffer.compare(fs.readFileSync(path.join(wcopy, f)), fs.readFileSync(path.join(REPO, f))) === 0);
  ok(`1i --write ${key} through the link rewrites signals.html, signals-overview.js and overview_rows.json byte-identical to the repository`, w.code === 0 && /^written: /.test(w.out) && same.every(Boolean), { w, same });

  // T2
  const out = path.join(TMP, 'new manifest.json');
  const m = run([path.join(real, 'phase1/signals/release_manifest.mjs'), '--base', INFORCE, '--out', out, '--candidate', 'test'], real);
  const man = m.code === 0 ? JSON.parse(fs.readFileSync(out, 'utf8')) : null, inforce = JSON.parse(fs.readFileSync(path.join(REPO, INFORCE), 'utf8'));
  const roots = man ? man.files.map(f => f.path).filter(p => !p.includes('/') && /\.(html|js|css)$/.test(p)) : [];
  // the folders the script itself collects, read from its dirFiles(...) calls; everything else must come from the base manifest
  const collect = [...fs.readFileSync(path.join(real, 'phase1/signals/release_manifest.mjs'), 'utf8').matchAll(/dirFiles\('([^']+)'\)/g)].map(x => x[1] + '/');
  const sig = man ? man.files.map(f => f.path).filter(p => collect.some(d => p.startsWith(d))) : [];
  const dirs = [...new Set(sig.map(p => p.slice(0, p.lastIndexOf('/') + 1)))], kept = man ? man.files.length - roots.length - sig.length : -1;
  // 2a is a historical gate (9 Dec 2026): "the tooling change altered no served file" is measured on its reviewed pair, the approved
  // tooling head 6da8322 against the F1 manifest it was reviewed with (30138af2…e2b8, sha256 checked), using that commit's own
  // release_manifest.mjs, in phase1/signals/historical-gates.cjs (same comparison; HIST_FAULT controls; missing history fails).
  // Against the working tree it failed at every later served change. 2b–2d keep examining the current script on the current files.
  for (const r of createRequire(import.meta.url)('./historical-gates.cjs').run('tooling')) ok(r.name, r.pass, r.info);
  ok(`2b the progress line names every SIGNALS data folder the script collects (${dirs.length} of ${collect.length} with files), including assets/signals/ionosphere/, with the right counts`,
    man && collect.length >= 8 && dirs.length === collect.filter(d => sig.some(p => p.startsWith(d))).length && dirs.includes('assets/signals/ionosphere/') && dirs.every(d => m.out.includes(d)) && m.out.includes(`${sig.length} SIGNALS data files in ${dirs.length} folders`) && m.out.includes(`${roots.length} root page files`), { out: m.out, dirs });
  ok(`2c the parts of the progress line add up to the total (${roots.length} + ${sig.length} + ${kept} = ${man && man.files.length})`,
    man && m.out.includes(`${man.files.length} paths (`) && m.out.includes(`${kept} further paths kept from the base manifest`), m.out);
  ok('2d the progress line names no folder whose files were not collected by the script', man && (m.out.match(/assets\/signals\/[a-z]+\//g) || []).every(d => dirs.includes(d)), m.out);
} catch (e) { ok('harness completed', false, String(e && e.message || e)); }
finally { fs.rmSync(TMP, { recursive: true, force: true }); }
console.log(`tooling-t1-t2${BREAK ? ' [BREAK=' + BREAK + ']' : ''}: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
