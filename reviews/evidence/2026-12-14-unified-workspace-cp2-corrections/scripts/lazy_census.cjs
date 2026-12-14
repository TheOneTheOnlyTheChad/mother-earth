// CP2 corrections R3 — lazy viewer control census (new check): controls that exist only after a viewer is opened.
// Local server, served files at the branch head; external requests blocked except unpkg/fonts (environment-limited: hub feeds unavailable).
const { chromium } = require('playwright'); const fs = require('fs');
const CTRL = 'button,a[href],input,select,textarea,[role=button],[role=switch],[role=slider],[role=tab],[role=radio],[tabindex]:not([tabindex="-1"]),audio[controls]';
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const out = {};
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.)/, r => r.abort());
  await p.goto('http://127.0.0.1:8899/signals.html'); await p.waitForTimeout(800);
  for (const [sec, open, view] of [['§1 Landsat', 'em-open', '#em-view,#em-root,[id^=em-]'], ['§1 C7 S2 pair', 's2-open', '[id^=s2-]'], ['§3 Swell', 'sw-open', '[id^=sw-]'], ['§3 C4 swell direction', 'swd-open', '[id^=swd-]'], ['§4 Underwater sound', 'sd-open', '[id^=sd-]']]) {
    const sel = view.split(',').map(s => s.trim()).join(',');
    const pre = await p.evaluate(({ sel, CTRL }) => [...document.querySelectorAll(sel)].reduce((n, r) => n + r.querySelectorAll(CTRL).length, 0), { sel, CTRL });
    const clicked = await p.evaluate(id => { const e = document.getElementById(id); if (!e || e.disabled || e.hidden) return false; e.scrollIntoView(); e.click(); return true; }, open);
    await p.waitForTimeout(6000);
    const state = await p.evaluate(id => { const st = document.getElementById(id.replace('-open', '-status')); return st ? st.textContent.trim().slice(0, 200) : ''; }, open);
    const ctrls = await p.evaluate(({ sel, CTRL }) => { const S = new Set(); return [...document.querySelectorAll(sel)].flatMap(r => [r, ...r.querySelectorAll('*')]).filter(e => e.matches(CTRL) && !S.has(e) && S.add(e)).map(e => ({
      id: e.id || '', tag: e.tagName.toLowerCase(), type: e.type || '', role: e.getAttribute('role') || '', name: (e.getAttribute('aria-label') || e.textContent || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 120),
      checked: e.checked ?? null, pressed: e.getAttribute('aria-pressed'), disabled: !!e.disabled, visible: !!(e.offsetWidth || e.offsetHeight) })); }, { sel, CTRL });
    const text = await p.evaluate(sel => [...document.querySelectorAll(sel)].map(r => r.innerText).join('\n').replace(/\n{2,}/g, '\n').slice(0, 6000), sel);
    out[sec] = { open, clicked, status_after_6s: state, controls_before_open: pre, controls_after_open: ctrls.length, controls: ctrls, text };
  }
  fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1)); for (const k in out) console.log(k, 'clicked', out[k].clicked, 'before', out[k].controls_before_open, 'after', out[k].controls_after_open, '|', out[k].status_after_6s.slice(0, 110));
  await b.close(); })();
