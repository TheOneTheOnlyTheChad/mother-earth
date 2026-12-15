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
// Rev 3 (Stage 2.d, 15 Dec 2026): the Earth page joins, on BOTH routes — `/` (any path ending in "/") and `/index.html` — with its own
//    host (window.__uwEarth, uw-earth.js/.css). Each document is checked for ITS page's host only (a Moon document needs __uwMoon, an
//    Earth document __uwEarth). UW_EXPECT_PAGES=earth[,moon,animals] requires at least one confirmed document of each named page, so a
//    run that never opened its target page cannot pass as "no host page was opened". UW_FORCE_PROOF=1 now also rewrites the gate in a
//    page body that a suite serves itself (route.fulfill with the page's text), because many Earth suites read index.html from disk.
// Suites are not edited for this; the adapter's mode() applies the same rule inside the adapted suites.
'use strict';
const EXPECT = process.env.UW_EXPECT || '';
if (EXPECT) {
  const HOSTFILE = /\/uw-(moon|animals|earth)\.js(\?|$)/, PAGE_OF = u => { try { const p = new URL(u).pathname; return /\/moon\.html$/.test(p) ? 'moon' : /\/animals\.html$/.test(p) ? 'animals' : /\/(index\.html)?$/.test(p) ? 'earth' : ''; } catch (e) { return ''; } };
  const WANT = (process.env.UW_EXPECT_PAGES || '').split(',').map(x => x.trim()).filter(Boolean);
  const pw = require('playwright'); const docs = new Map(); let seq = 0, confirmed = 0;
  const ALLOW_UNLOADED = process.env.UW_EXPECT_UNLOADED_OK === '1';
  const bad = (url, why) => { console.log(`FAIL  UW_EXPECT=${EXPECT}: ${why} on ${url} — the run is not the requested layout`); process.exit(3); };
  const INIT = `(() => { if (location.protocol !== 'http:' && location.protocol !== 'https:') return; const p = location.pathname;
    const kind = /\\/moon\\.html$/.test(p) ? 'moon' : /\\/animals\\.html$/.test(p) ? 'animals' : /\\/(index\\.html)?$/.test(p) ? 'earth' : ''; if (!kind) return;
    const G = { moon: '__uwMoon', animals: '__uwAnimals', earth: '__uwEarth' }[kind];
    const id = Math.random().toString(36).slice(2) + Date.now().toString(36), r = (k, v) => { try { window.__uwExpectReport({ id, k, kind, href: location.href, v }); } catch (e) {} };
    const look = () => ({ has: !!window[G],
      files: !!document.querySelector('script[src*="uw-' + kind + '.js"],link[href*="uw-' + kind + '.css"]') });
    r('start'); addEventListener('DOMContentLoaded', () => r('dcl', look())); addEventListener('load', () => r('load', look())); })();`;
  const onReport = (source, m) => { const page = source.page;
    if (m.k === 'start') { docs.set(m.id, { page, kind: m.kind, href: m.href, state: 'started', n: ++seq }); return; }
    const d = docs.get(m.id) || { page, kind: m.kind, href: m.href, n: ++seq }; docs.set(m.id, d);
    if (m.k === 'dcl') { // the gate inserts the host's tags synchronously, so by DOMContentLoaded they are there or never will be
      if (EXPECT === 'proof') { if (!m.v.files) { d.state = 'hostless'; bad(m.href, 'parsed WITHOUT this page’s own proof host files (gate did not fire, or another page’s host loaded)'); } else d.state = 'gated'; }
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
  // a suite's own route handler that answers a host page with its text: rewrite the gate there too (exactly one gate, else untouched)
  const forceBody = (url, o) => { if (!o || !PAGE_OF(url)) return o; const raw = o.body; const t = typeof raw === 'string' ? raw : Buffer.isBuffer(raw) ? raw.toString('utf8') : null;
    if (t === null || t.split(GATE).length !== 2) return o; return { ...o, body: t.replace(GATE, 'if(false)return;') }; };
  const wrapHandler = h => typeof h !== 'function' ? h : (route, req) => { if (!route.__uwForced) { route.__uwForced = true; const f = route.fulfill.bind(route); route.fulfill = o => f(forceBody(route.request().url(), o)); } return h(route, req); };
  const wrapRoute = t => { if (!t || t.__uwRouteWrapped) return; t.__uwRouteWrapped = true; const o = t.route.bind(t); t.route = (url, h, opt) => o(url, wrapHandler(h), opt); };
  const prep = async ctx => { if (ctx.__uwExpect) return ctx; ctx.__uwExpect = true;
    await ctx.exposeBinding('__uwExpectReport', onReport); await ctx.addInitScript(INIT);
    ctx.on('response', onResponse); ctx.on('requestfailed', onFailed);
    if (process.env.UW_FORCE_PROOF === '1') { wrapRoute(ctx); ctx.on('page', wrapRoute); }
    if (process.env.UW_FORCE_PROOF === '1') await ctx.route(u => !!PAGE_OF(u.href), async r => { const res = await r.fetch(); let body = await res.text();
      if (body.split(GATE).length - 1 === 1) body = body.replace(GATE, 'if(false)return;'); await r.fulfill({ response: res, body }); });
    return ctx; };
  const wrapBrowser = br => { const nc = br.newContext.bind(br), np = br.newPage.bind(br);
    br.newContext = async (...a) => prep(await nc(...a));
    // browser.newPage() makes its own context: prepare it before the page is used (the page is still about:blank here)
    br.newPage = async (...a) => { const p = await np(...a); await prep(p.context()); if (process.env.UW_FORCE_PROOF === '1') wrapRoute(p); return p; }; return br; };
  for (const t of ['chromium', 'firefox', 'webkit']) { const bt = pw[t]; if (!bt) continue; const l = bt.launch.bind(bt); bt.launch = async (...a) => wrapBrowser(await l(...a)); }
  process.on('exit', code => { const all = [...docs.values()], unconf = all.filter(d => d.state === 'started' || d.state === 'gated');
    const per = ['earth', 'moon', 'animals'].map(k => [k, all.filter(d => d.kind === k && d.state === 'confirmed').length]).filter(x => x[1]).map(x => x.join(' ')).join(', ');
    const line = `UW_EXPECT=${EXPECT}: ${all.length} host-page document(s): ${confirmed} confirmed ${EXPECT}${per ? ' (' + per + ')' : ''}, ${all.filter(d => d.state === 'hostless' || d.state === 'present').length} failed, ${unconf.length} not confirmed (closed or navigated before the check)`;
    if (code !== 0) { console.log(line); return; }
    if (unconf.length && !ALLOW_UNLOADED) { console.log(`FAIL  ${line} — unconfirmed: ${unconf.slice(0, 5).map(d => d.href).join(' ; ')}`); process.exitCode = 3; return; }
    const conf = k => all.filter(d => d.state === 'confirmed' && d.kind === k).length;
    const missing = WANT.filter(k => conf(k) === 0);
    if (missing.length) { console.log(`FAIL  ${line} — no confirmed document of the target page(s) ${missing.join(', ')} (UW_EXPECT_PAGES)`); process.exitCode = 3; return; }
    if (!all.length) { console.log(`${line} (no host page was opened)`); return; }
    console.log(line + (unconf.length ? ' (UW_EXPECT_UNLOADED_OK=1: declared by the run as carrying no assertions)' : '')); });
}
