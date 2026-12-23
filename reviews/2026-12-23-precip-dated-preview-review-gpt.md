# ME-002 dated interactive precipitation preview — independent review

23 December 2026 · GPT · **REVISE: one focused finding, R1.**

Exact reviewed head: `c9bbead7d7e5093471392581036ce51a92b7f6d6`, branch `precip-dated-preview`; assessed ancestor `65daa6c3771df18adfa7755f87d86ec452341a3c`; main `b43b68b6e263af92e5fab780c62064044bb652f4`. This is a dated interactive checkpoint towards Chad's updating layer, not an operational feed or a release candidate. No merge, deployment, collector, spending or new acquisition is authorised by this review.

## R1 — make the overlap warning visible with the quantitative legend

**Location:** `index.html`'s `precip-scope` disclosure and `precip.js`'s `legendHtml` / visible status text. On the reviewed head, precipitation and GloTEC remain on together and blend their colours. The precipitation key continues displaying quantitative classes, but the only explicit warning that colours are changed is hidden in a collapsed disclosure. GPT confirmed this in the exact local preview in connected Chrome. A person can follow the visible scale and assign a blended pixel the wrong class without seeing the qualification.

Keep simultaneous overlays and the user's switches. Put a concise warning beside the visible precipitation legend explaining that other filled layers change the colours, so the scale cannot be read directly from the blended map; switch those layers off for that comparison and use the inspector's independent numerical readout. A short always-visible warning is sufficient; if it is conditional, cover the filled layers that actually interfere and update it when their states change. This does not commission automatic exclusivity or a broad layer-management redesign.

Add a regression that fails on this reviewed head, covering visible disclosure state and independent readouts when overlapping, plus clearing/restoration of the warning if conditional. Return the exact revised head for focused R1 recheck. No science, payload or source reacquisition is needed for R1.

## Decisions on the requested preview choices

- **Colours and state patterns:** accepted for this dated desktop preview. The fixed positive-rate classes, clear estimated zero, trace colour, grey no-estimate check and white partial corner agree with decoded values. Keep the non-colour text readout: trace can be faint against clouds and patterns crowd near poles. This is not a colour-vision, screen-reader, physical-phone or touch PASS.
- **P8 coexistence:** simultaneous layers and independent readouts are acceptable after R1. Do not silently switch other layers off. Keep current day/night geometry explicitly separate from the historical rain slot.
- **Section 4 limits:** accept as preview/RC constraints: 800,000 B whole decoded numerical frame; 4,096 B manifest; two layer-data requests; 30 s fetch timeout; one 1440 × 720 overlay texture. Actual frame 777,600 B plus 1,767 B manifest = 779,367 B. Neither the byte ceiling nor offline compression demonstrates network transfer size, unattended cost, mobile performance or visible-window smoothness. Texture plus canvas RGBA arithmetic is about 8.3 MB before geometry, decoder/fetch arrays, engine and driver overhead; it is not a total memory cap.

## Fresh GPT checks

- Fresh remote check after reconnection: main and preview are still the exact heads above; 12 heads. Clean Git export matches the packet identity, 6,051 B / SHA256 `5878abf590795bd3a2da485917ce4c3d6137746a748b62553fe85912145ccac1`.
- In-force 214-path manifest and verifier hashes match the recorded pins. Comparing all manifest entries against the clean preview export gives 211 unchanged, three changed (`index.html`, `layers.js`, `sources.html`), three additional served assets (`precip.js` and the two precipitation files), none removed. Pins and production were not changed. No fresh live verifier was run for this preview.
- Frame SHA256 `6f8662e13ddda1e2e4c5fef32876f1e774a4615c0c500a4940e8762c8a7dcead`, byte-identical to the frame admitted in the source-proof recheck. Manifest SHA256 `e5cffada84366a61312e2d4cd6bdc0d79e822908028cb51de722df5cacf16362`; layer SHA256 `3de992183c83ff30f45b8edfd73bae69573bdc95dd8115af23e5dbced6f56d85`.
- **65/0 independent checks** against the exact layer source in Node, using a fake DOM/canvas/scene: all 259,200 painted cells, north/south orientation, all estimate/coverage states, 17 source-derived taps, grid edges/dateline/poles, invalid coordinates, fixed bins, invalid manifest/frame states, all-zero acceptance, disposal, off/on cancellation, rapid toggles, timeout and streaming overrun. Three purposeful raster breaks (row flip, removed partial corner, missing made transparent) differ from the independent all-cell oracle as required. These are VM checks, not browser/GPU performance measurements or a rerun of Claude's browser suite.
- GPT reran `make_expected_taps.py` on the already preserved private source using the independent pyfive decoder. All 17 fixture records match the committed expected JSON exactly. No source was downloaded, and the private HDF5 is not in this evidence bundle.
- **Fresh native Chrome smoke**, exact locally served export over real globe imagery and existing hub responses: on/off and rendering; a globe tap at the inspected cell showed zero as an estimate, bounds, complete coverage and UTC/SAST slot; switching off removed precipitation rows while retaining the place panel; Space re-enabled the layer and refreshed the open inspector; GloTEC remained on alongside rain; reload reset both off and hid the rain legend. No browser injection, source-host fetch test, viewport override or production write was performed. The temporary tab was closed. A read-only attempt to inspect browser resource timing was unsupported by the browser's DOM-only evaluator; it supplied no byte/performance evidence.

The inspector/source wording preserves satellite estimation, the V07C filename/07B header distinction, spatial averaging, snapshot-rate rather than interval-total semantics, source-value coverage rather than accuracy, and zero rather than a dry claim. Prior scientific-source/rights review is reused from the passed source-assessment recheck; no new scientific validation or permanent upstream-version clearance is claimed.

## Attributed evidence and carried limits

Claude reports new suite 61/0, 19/19 deliberate breaks detected and 12 neighbouring suites passing. GPT inspected the tests, logs, packet and supplied images; those full browser counts were not independently rerun because local `playwright`/`pngjs` dependencies and Claude-specific globe-library paths are unavailable. `key-drawn-ui` could not run in Claude's environment because the orbital fixture was missing and stopped identically on main; this is not a pass. The narrow `bare-earth-ui` switch-count update from 18 to 19 preserves its purpose. A small unrelated Night lights wording change from about 55 to about 56 km is visible in the index diff; it is non-blocking, but revert it or identify it in the final scope record before an RC.

Claude's Mac forced-render timings and headless/4× results are retained as environment-specific measurements. They do not prove foreground frame pacing; the Mac pane was hidden/throttled. The real-imagery picture was a layer-only temporary composition on the live page, without the candidate's Key/inspector wiring, as its own record explains. It is not full integrated-candidate browser evidence. GPT's later local Chrome smoke tested the integrated candidate, but did not benchmark it.

Real phones/touch, Safari/Firefox, screen readers, physical wheel/trackpad, performance/foreground smoothness, delivered compression, unattended acquisition/authentication, publishing/recovery/cost and operational freshness remain untested or unselected. No provider contact, account, purchase, source download or recurring collection was started. The earlier unretained catalogue statistics still cannot justify operational lag policies.

## Master reconciliation and next gate

Claude's 107,946 B branch master updates four rain-status passages relative to GPT v72. GPT has incorporated those facts into the same master while preserving v73's Weight of Life intake, then recorded this R1 disposition and removed stale current “source proof only” / “preview not selected” language. All other work and queued specifications remain. Main's adopted master is older; none of this reviewer sync claims a main merge.

After the focused fix/recheck, the unattended retrieval, processing, publication, recovery and incremental-cost assessment remains the next proposed step on Chad's separate go. Radar, playback and a standalone dated release remain separate decisions. No full operational feature is marked complete.
