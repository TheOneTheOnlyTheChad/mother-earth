# ME-015 fixes A–D — exact RC review and bounded feed check

23 December 2026 · GPT · **RC PASS within the recorded limits. No merge or deployment approval.**

Exact RC `4609af6b6797600b5fe96dcd34229ceb33c22643` on `me015-fixes-rc`; frozen served candidate `b52a800d1dd29d03caf048cd55670cef23706df4`; unchanged main `b8a884c0a2f5c392eb2491624818cf9252ed1ed3`. The accepted preview behavior and scientific/sampling policies are unchanged. ME-002 remains unselected.

## RC integrity and verification

Fresh GPT checks:

- All **214 served payloads**, 24,410,735 B in total, were exported from the exact RC and independently checked for byte count and SHA256 against the RC manifest. All pass. All 214 Git blobs equal the passed served candidate. Against main, exactly `app.js`, `index.html` and `sources.html` change; no added/removed paths, 211 unchanged. The Sources change is its shared-app cache key only.
- RC manifest: **34,908 B**, SHA256 **`100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842`**. Verifier: **26,422 B**, SHA256 **`976b17d14d01cb91567b11503dc4e204a0a5f499b17b2e71427eb214d6409845`**. Its embedded file expectations exactly equal the manifest.
- Executed the **exact unchanged verifier** independently in a Node VM, with fetch responses supplied from the exact Git export: normal **214/214**, `manifest_ok: true`; each of the three changed-file tamper controls fails only that file, **213/214**; manifest tamper gives **`manifest_ok: false`**, even though the 214 payloads still match; restored control returns **214/214**, manifest true. This is an offline HTTP-response simulation, not a fresh browser/live-site verifier run.
- All **15 packet hashes** match and every payload equals its exact candidate Git blob. The original GPT review, preview recheck and v60 master match the originals. Main's in-force pins are unchanged. Fresh remote inventory has **12 heads**; all previous eleven head IDs are unchanged, with only `me015-fixes-rc` added.
- Expanded the prior GPT evidence zip and checked member bodies as well as names for absolute user paths and email-like strings: no matches. Claude's broader added-lines scan is attributed evidence, not a universal secrecy guarantee.

Reviewed Claude's cache harness, 48/0 results and all 13 scenario records. Both pages run wholly main or wholly RC, including cached old pages, reload/new address, cross-page visits, rollback and missing-new-app cases. The unchanged-key control records the reload timeout after mixing old cached app code with the new page; it stops there and is not a completed 13-scenario negative run. The distinct cache key on both pages is necessary and present. This is local Chromium cache evidence, not measured GitHub Pages propagation or performance.

Claude's frozen-candidate suite evidence is **203/0** for the feature plus nine clean existing suites. Preserve the carried `quakes-ships-status-ui` **123/1**, `osmc-reliability-ui` **40/1**, and early-stopping `place-ui`; these were also recorded on main and are not passes. The old-head comparisons and deliberate breaks remain reused preview evidence. GPT did not redundantly rerun those unchanged browser suites. The earlier independent fix-C logic recheck remains applicable because served bytes are identical.

## Are the live feeds working?

**The active core feeds worked in this bounded check. OpenSky is the expected parked/stale exception.** A failing fixture-based regression check does not by itself establish a live outage; the current production page loaded the relevant real data successfully.

GPT freshly read public hub `/` and `/status` at approximately **09:00 SAST**, then the rendered production page at **09:03–09:04 SAST on 23 December**. Source product times below remain labelled UTC. This checked **production main**, not the RC against the live hub.

| Capability | Fresh observation | Meaning / qualification |
|---|---|---|
| Earthquakes | Current; 30 M2.5+ events, feed generated 06:59 UTC | Working; last-24-hour catalogue count |
| Fires | Current; 5,812 detections, copy about 2 minutes old | Working; processed detections per pass, not distinct fires or zero-latency coverage |
| Ships | Current; 2,999 vessels, sample ended 07:01 UTC, 55 s connected of 60 s | Working; sampled terrestrial AIS, not continuous worldwide tracking |
| Drifting buoys | Current; 1,294 buoys, copy about 56 minutes old | Working; newest reported fix was about 7.1 h old, each buoy retains its own fix time |
| Kp | Fresh copy; 0.67 for 03:00–06:00 UTC | Working; retrieval freshness and interval age are separate |
| CO2 | Fresh copy; preliminary daily mean 430.39 ppm for 21 Dec | Working; not a measurement for the current instant |
| Sea ice | Fresh copy; 21 Dec values, Arctic 11.61 / Antarctic 7.31 million km² | Working; published daily values retain their date |
| Forest | Partial; 559/559 tropical land cells answered, own versions/windows | Partial by design; not a current collection outage or proof of global completeness |
| Dust RGB | Current; 23 Dec 05:40 UTC frame | Working; twice-daily product, not continuous |
| Wind | Loaded; model valid 23 Dec 00:00 UTC | Working; dated model field, not point observations |
| Orbital objects | Current element file retrieved 05:42 UTC; payload positions computed | Working; 19,830 payloads drawn, 3 not drawn, 31 with elements older than 3 days; source completeness remains unverified |
| Night lights | Showing **21 Dec**; card says 22/23 Dec are still arriving | A usable older complete-night image, with publication delay explicitly disclosed |
| Aircraft / OpenSky | **Unknown**, last snapshot **7 Dec 03:57 UTC**, nothing drawn | Not a current live feed; consistent with the recorded parked/travelling absence, not a new RC defect |
| Sun image metadata | Public metadata current: file updated 06:00:05 UTC, retrieved 06:08:12 UTC, no failed latest attempt | Metadata availability checked; `observed_at` is null, so file-update time is not claimed as observation time. Image payload was not separately fetched/hashed |

The old `firms:recovery` down row is an auxiliary retry result from 02:45 UTC; main Fires had successful later runs. The December 20 Fires archive gap remains a historical gap, not a present outage. Likewise, an old `history:drifter-fixes` failure from 3 December is not proof that today's collection stopped: the hub reports retained fixes through today. Legacy/auxiliary/mock status rows are not interchangeable with the active page feeds.

Direct command-line `/cells` reads returned HTTP 403 in this environment; that was an access result, not a finding that all feeds were down. The ordinary browser client subsequently read and displayed the data. No authentication, security setting, collector or provider was changed. Every temporary layer switch was restored to **off**, with “Layers · none on” verified. Fixed historical/modelled datasets such as GloTEC, ocean heat and organic-soil tables are not failed live feeds merely because their dates stay fixed. No upstream research download or admin collection was started.

## Release gate, limits and records

**No new RC blocker found.** Real phone/touch, Safari/Firefox, screen readers, physical wheel/trackpad, true zoom, candidate-against-live-hub behavior, Pages delivery and performance remain untested, not passed. The fresh production-main check above does not silently close those gaps. Preserve the accepted 320 px six-line overlay size and non-live-region limitations. Existing ME-014 deferrals remain explicit.

The same master is updated, stable Library identity retained, **v61: 80,584 B**, SHA256 `87f1758398181e23e7586623d50b6f155cfea623dfcc533c8a88ef5dd92dbec9`. Exactly three lines change: current work, ME-015 RC/feed-check standing and ME-018's RC branch; all other lines are unchanged. v60 and the exact reconciliation are preserved under `_archive/2026-12-23-me015-fixes-rc/` and in the evidence package.

The approval target remains **`4609af6b6797600b5fe96dcd34229ceb33c22643`**. Do not create another RC head solely to file this review/master. Claude must read this original review before any merge; if Chad approves that exact RC, file the review/evidence/master unchanged at the appropriate subsequent records step. The reviewed code is unchanged by that bookkeeping.

Only Chad's own exact-candidate Approve line can authorise release. After an approved merge, verify Pages deployment, check the new manifest/verifier hashes first, run the pinned verifier unchanged and require **both manifest true and 214/214**, then perform a bounded live smoke and preserve the carried qualifications. No hub deployment is part of this release. Until that approval: **HOLD**.

Evidence: `ME015-FIXES-RC-REVIEW-EVIDENCE-2026-12-23.zip` contains independent repository/hash/verifier checks, the bounded fresh feed observations, public hub captures and exact master reconciliation. Git exports remain in the reviewer workspace; they are not an extra production copy.
