// Unified Workspace — the expected layout is part of the run, not an inference (GPT Stage 2.b recheck review).
// Preload for ANY suite:  UW_EXPECT=proof|released  [UW_FORCE_PROOF=1]  NODE_OPTIONS="--require <repo>/phase1/uw/proof/expect-mode.cjs"  node <suite> …
// Every page a suite opens on a page that has a proof host (moon.html, animals.html) is checked after load:
//   UW_EXPECT=proof     the host's global (window.__uwMoon / window.__uwAnimals) must appear within 15 s, else the run FAILS (exit 3);
//   UW_EXPECT=released  the host must NOT be present after the page settles, else the run FAILS (exit 3).
// A failed proof host can therefore never pass as a released-layout run. A page closed by the suite before the check is skipped
// (nothing was asserted on it). Suites are not edited for this; the adapter's mode() applies the same rule for adapted suites.
'use strict';
const EXPECT = process.env.UW_EXPECT || '';
if (EXPECT) {
  const HOSTS = [[/\/moon\.html(\?|#|$)/, '__uwMoon'], [/\/animals\.html(\?|#|$)/, '__uwAnimals']];
  const pw = require('playwright'); let checked = 0, seen = 0;
  const bad = (url, why) => { console.log(`FAIL  UW_EXPECT=${EXPECT}: ${why} on ${url} — the run is not the requested layout`); process.exit(3); };
  const watch = page => page.on('load', async () => { const url = page.url(), h = HOSTS.find(([re]) => re.test(url)); if (!h) return; seen++;
    try {
      if (EXPECT === 'proof') { const ok = await page.waitForFunction(g => !!window[g], h[1], { timeout: 15000 }).then(() => true, e => (/closed|destroyed|navigat/i.test(String(e)) ? null : false));
        if (ok === false) bad(url, `proof host ${h[1]} absent after 15 s`); if (ok) checked++; }
      else if (EXPECT === 'released') { const has = await page.evaluate(g => !!window[g] || !!document.querySelector('script[src*="uw-moon.js"],script[src*="uw-animals.js"],link[href*="uw-moon.css"],link[href*="uw-animals.css"]'), h[1]); if (has) bad(url, `proof host ${h[1]} (or its files) present`); checked++; }
    } catch (e) { if (!/closed|destroyed|navigat/i.test(String(e))) throw e; } });
  // UW_FORCE_PROOF=1: for suites that start their own server (the Animals suites), the proof layout is forced in the browser instead of
  // by forced-proof-server.py: the page response is fetched unchanged and only its gate condition is rewritten. Registered when the
  // context is created, so a suite's own routes (registered later) still take precedence over it.
  const GATE = "if(!/(^|&)uw=proof(&|$)/.test(location.search.slice(1)))return;";
  const force = async ctx => { if (process.env.UW_FORCE_PROOF !== '1') return;
    await ctx.route(/\/(moon|animals)\.html(\?[^#]*)?(#.*)?$/, async r => { const res = await r.fetch(); let body = await res.text(); const n = body.split(GATE).length - 1;
      if (n === 1) body = body.replace(GATE, 'if(false)return;'); await r.fulfill({ response: res, body }); }); };
  const wrapCtx = async ctx => { ctx.on('page', watch); await force(ctx); return ctx; };
  const wrapBrowser = br => { const nc = br.newContext.bind(br), np = br.newPage.bind(br);
    br.newContext = async (...a) => wrapCtx(await nc(...a)); br.newPage = async (...a) => { const p = await np(...a); await force(p.context()); watch(p); return p; }; return br; };
  for (const t of ['chromium', 'firefox', 'webkit']) { const bt = pw[t]; if (!bt) continue; const l = bt.launch.bind(bt); bt.launch = async (...a) => wrapBrowser(await l(...a)); }
  process.on('exit', code => { if (seen && !checked && code === 0) { console.log(`FAIL  UW_EXPECT=${EXPECT}: ${seen} page load(s) seen, none confirmed the ${EXPECT} layout`); process.exitCode = 3; }
    else console.log(`UW_EXPECT=${EXPECT}: ${checked} of ${seen} page load(s) confirmed the ${EXPECT} layout (others closed before the check)`); });
}
