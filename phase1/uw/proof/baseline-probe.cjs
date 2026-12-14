// Stage 2.a — baseline probe (commit b0b73a45, no host): what happens to a loaded §4 when its section is simply hidden
// (the naive host the proof replaces). Same harness conditions as stage2a.cjs.   BASE=http://127.0.0.1:8898 node baseline-probe.cjs OUT.json
const { chromium } = require('playwright'); const fs = require('fs'); const BASE = process.env.BASE || 'http://127.0.0.1:8898';
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); await p.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.)/, r => r.abort());
  await p.goto(BASE + '/signals.html#sound'); await p.waitForTimeout(600); await p.click('#sd-open');
  for (let i = 0; i < 60 && !(await p.evaluate(() => window.__sgSoundState && __sgSoundState.state === 'ready')); i++) await p.waitForTimeout(200);
  await p.click('#sd-play'); await p.waitForTimeout(800);
  const hide = () => p.evaluate(() => { for (const s of document.querySelectorAll('section.sg-obs')) s.hidden = s.id !== 'gw'; });
  await hide(); await p.waitForTimeout(1200);
  const r = await p.evaluate(() => ({ state: __sgSoundState.state, why: __sgSoundState.why, playing: [...document.querySelectorAll('audio')].some(a => !a.paused), status: document.getElementById('sd-status').textContent }));
  await b.close(); const out = { case: '§4 loaded and playing, section hidden by attribute (no host)', result: r };
  fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1)); console.log(JSON.stringify(out)); })();
