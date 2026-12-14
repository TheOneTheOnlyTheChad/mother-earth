// CP2 corrections R3 — preservation check over the curated contract (Stage 2 Signals scope).
// Opens viewers in dependency order, then requires every dynamic control row (by id, else role/name) and every
// statement row with kind=statement to be present as exact text. MUTATE=1 is the negative control: after opening,
// it removes one dynamic control (#sd-play) and edits one caveat (ST "Nothing plays until you press Play.") — the check must FAIL.
const { chromium } = require('playwright'); const fs = require('fs'); const C = JSON.parse(fs.readFileSync(process.argv[2]));
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.)/, r => r.abort());
  await p.goto('http://127.0.0.1:8899/signals.html'); await p.waitForTimeout(800);
  for (const id of ['em-open', 's2-open', 'sw-open', 'swd-open', 'sd-open']) { await p.evaluate(i => { const e = document.getElementById(i); e.scrollIntoView(); e.click(); }, id); await p.waitForTimeout(5000); }
  if (process.env.MUTATE) await p.evaluate(() => { document.getElementById('sd-play').remove();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.includes('Nothing plays until you press Play.')) n.nodeValue = n.nodeValue.replace('Nothing plays until you press Play.', 'Press Play.'); });
  const res = await p.evaluate(C => { const norm = s => s.replace(/\s+/g, ' ').trim(); const body = norm(document.body.innerText), dom = norm([...document.body.querySelectorAll('*')].filter(e => !/^(STYLE|SCRIPT)$/.test(e.tagName) && e.children.length === 0 || e.childNodes.length).map(e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join(' ')).join(' ')), alt = [];
    const ctl = [...document.querySelectorAll('button,a[href],input,select,textarea,[role],canvas[tabindex],svg[role]')];
    const fails = [];
    for (const r of C.controls.filter(r => r.dynamic)) { const m = r.locator.match(/^#(.+)$/); let ok;
      if (m) ok = !!document.getElementById(m[1]); else { const nm = (r.locator.match(/named "(.*)"$/) || [])[1]; ok = ctl.some(e => norm(e.getAttribute('aria-label') || e.textContent || e.value || '').startsWith(nm)); }
      if (!ok) fails.push({ row: r.id, kind: 'control', locator: r.locator }); }
    for (const s of C.statements.filter(s => s.kind === 'statement')) { const t = norm(s.text); if (body.includes(t)) continue; const bare = document.body.textContent.replace(/\s+/g, ' '); if (bare.includes(t)) { alt.push(s.id); continue; } fails.push({ row: s.id, kind: 'statement', level: s.level, text: s.text.slice(0, 90) }); }
    return { present_only_in_another_view: alt, checked_controls: C.controls.filter(r => r.dynamic).length, checked_statements: C.statements.filter(s => s.kind === 'statement').length, fails }; }, C);
  res.result = res.fails.length ? 'FAIL' : 'PASS'; console.log(JSON.stringify(res, null, 1)); await b.close(); })();
