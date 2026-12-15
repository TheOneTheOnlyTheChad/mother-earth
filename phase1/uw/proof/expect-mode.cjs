// Unified Workspace — the expected layout is part of the run, not an inference (GPT Stage 2.b recheck; rev 2 after GPT's 2.c review R2).
// Preload for ANY suite:  UW_EXPECT=proof|released  [UW_FORCE_PROOF=1]  NODE_OPTIONS="--require <repo>/phase1/uw/proof/expect-mode.cjs"  node <suite> …
//
// Rev 2 — every DOCUMENT of a page that has a proof host (moon.html, animals.html) is accounted for, and one bad document fails the run:
//  - An init script in every document reports to Node through a binding: "start" when the document is created, and "load" with
//    whether the host's global (window.__uwMoon / window.__uwAnimals) is present when the load event fires. The gate inserts the
//    host script before the load event, so by then the host has run or failed (SRI, 404, error).
//  - Network: a failed or non-2xx response for /uw-moon.js or /uw-animals.js marks that page's document as hostless at once.
//  - UW_EXPECT=proof: a document that loads without the host FAILS the run at once (exit 3), whatever other pages did. A document
//    that started but never reported its load (closed or navigated away first) is NOT treated as harmless: it fails the run at exit,
//    unless the run declares by intent that such early-closed documents carry no assertions (UW_EXPECT_UNLOADED_OK=1, printed).
//  - The gate inserts the host's script/link tags synchronously, so at DOMContentLoaded they are present or never will be:
//    proof — a document parsed without them fails at once; with them it still has to reach load with the global.
//    released — a document parsed without them (and without the global) is confirmed released at DOMContentLoaded and re-checked
//    at load; one with them fails at once. A released document closed before DOMContentLoaded is unconfirmed and fails at exit.
//  - The summary line lists confirmed / failed / unconfirmed documents. A failed proof host can never pass as a released-layout run,
//    and a mixed run (one page confirmed, another hostless) fails.
// Suites are not edited for this; the adapter's mode() applies the same rule inside the adapted suites.
'use strict';
const EXPECT = process.env.UW_EXPECT || '';
if (EXPECT) {
  const HOSTRE = /\/(moon|animals)\.html(\?|#|$)/, HOSTFILE = /\/uw-(moon|animals)\.js(\?|$)/;
  const pw = require('playwright'); const docs = new Map(); let seq = 0, confirmed = 0;
  const ALLOW_UNLOADED = process.env.UW_EXPECT_UNLOADED_OK === '1';
  const bad = (url, why) => { console.log(`FAIL  UW_EXPECT=${EXPECT}: ${why} on ${url} — the run is not the requested layout`); process.exit(3); };
  const INIT = `(() => { if (!/\\/(moon|animals)\\.html(\\?|#|$)/.test(location.pathname + location.search + location.hash)) return;
    const id = Math.random().toString(36).slice(2) + Date.now().toString(36), r = (k, v) => { try { window.__uwExpectReport({ id, k, href: location.href, v }); } catch (e) {} };
    const look = () => ({ has: !!(window.__uwMoon || window.__uwAnimals),
      files: !!document.querySelector('script[src*="uw-moon.js"],script[src*="uw-animals.js"],link[href*="uw-moon.css"],link[href*="uw-animals.css"]') });
    r('start'); addEventListener('DOMContentLoaded', () => r('dcl', look())); addEventListener('load', () => r('load', look())); })();`;
  const onReport = (source, m) => { const page = source.page;
    if (m.k === 'start') { docs.set(m.id, { page, href: m.href, state: 'started', n: ++seq }); return; }
    const d = docs.get(m.id) || { page, href: m.href, n: ++seq }; docs.set(m.id, d);
    if (m.k === 'dcl') { // the gate inserts the host's tags synchronously, so by DOMContentLoaded they are there or never will be
      if (EXPECT === 'proof') { if (!m.v.files) { d.state = 'hostless'; bad(m.href, 'parsed WITHOUT the proof host files (gate did not fire)'); } else d.state = 'gated'; }
      else { if (m.v.has || m.v.files) { d.state = 'present'; bad(m.href, 'parsed WITH the proof host files'); } else if (d.state !== 'confirmed') { d.state = 'confirmed'; confirmed++; } }
      return; }
    if (EXPECT === 'released' && d.state === 'confirmed') { if (m.v.has || m.v.files) { d.state = 'present'; bad(m.href, 'loaded WITH the proof host (or its files)'); } return; }
    if (EXPECT === 'proof') { if (m.v.has) { d.state = 'confirmed'; confirmed++; } else { d.state = 'hostless'; bad(m.href, 'loaded WITHOUT the proof host'); } }
    else { if (m.v.has || m.v.files) { d.state = 'present'; bad(m.href, 'loaded WITH the proof host (or its files)'); } else { d.state = 'confirmed'; confirmed++; } } };
  const onResponse = res => { const u = res.url(); if (!HOSTFILE.test(u)) return; if (EXPECT === 'proof' && (res.status() < 200 || res.status() > 299)) bad(u, `proof host file answered ${res.status()}`); };
  const onFailed = req => { if (HOSTFILE.test(req.url()) && EXPECT === 'proof') bad(req.url(), `proof host file request failed (${(req.failure() || {}).errorText || 'failed'})`); };
  // UW_FORCE_PROOF=1: for suites that start their own server (the Animals suites), the proof layout is forced in the browser instead of
  // by forced-proof-server.py: the page response is fetched unchanged and only its gate condition is rewritten. Registered when the
  // context is created, so a suite's own routes (registered later) still take precedence over it.
  const GATE = "if(!/(^|&)uw=proof(&|$)/.test(location.search.slice(1)))return;";
  const prep = async ctx => { if (ctx.__uwExpect) return ctx; ctx.__uwExpect = true;
    await ctx.exposeBinding('__uwExpectReport', onReport); await ctx.addInitScript(INIT);
    ctx.on('response', onResponse); ctx.on('requestfailed', onFailed);
    if (process.env.UW_FORCE_PROOF === '1') await ctx.route(/\/(moon|animals)\.html(\?[^#]*)?(#.*)?$/, async r => { const res = await r.fetch(); let body = await res.text();
      if (body.split(GATE).length - 1 === 1) body = body.replace(GATE, 'if(false)return;'); await r.fulfill({ response: res, body }); });
    return ctx; };
  const wrapBrowser = br => { const nc = br.newContext.bind(br), np = br.newPage.bind(br);
    br.newContext = async (...a) => prep(await nc(...a));
    // browser.newPage() makes its own context: prepare it before the page is used (the page is still about:blank here)
    br.newPage = async (...a) => { const p = await np(...a); await prep(p.context()); return p; }; return br; };
  for (const t of ['chromium', 'firefox', 'webkit']) { const bt = pw[t]; if (!bt) continue; const l = bt.launch.bind(bt); bt.launch = async (...a) => wrapBrowser(await l(...a)); }
  process.on('exit', code => { const all = [...docs.values()], unconf = all.filter(d => d.state === 'started' || d.state === 'gated');
    const line = `UW_EXPECT=${EXPECT}: ${all.length} host-page document(s): ${confirmed} confirmed ${EXPECT}, ${all.filter(d => d.state === 'hostless' || d.state === 'present').length} failed, ${unconf.length} not confirmed (closed or navigated before the check)`;
    if (code !== 0) { console.log(line); return; }
    if (unconf.length && !ALLOW_UNLOADED) { console.log(`FAIL  ${line} — unconfirmed: ${unconf.slice(0, 5).map(d => d.href).join(' ; ')}`); process.exitCode = 3; return; }
    if (!all.length) { console.log(`${line} (no host page was opened)`); return; }
    console.log(line + (unconf.length ? ' (UW_EXPECT_UNLOADED_OK=1: declared by the run as carrying no assertions)' : '')); });
}
