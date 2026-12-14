# Unified Workspace — Stage 2.a expected changed-file list (14 Dec 2026)

**Go:** Chad, 14 Dec: "build only the internal Unified Workspace Stage 2.a proof from `b0b73a45189200443c05043da76a31bc73201c15`, incorporating GPT's recheck requirements … Change only the modules and loaders those proofs require—not all 21." This is a development go, not a production Approve line.

**Branch:** `uw-stage2a-proof`, from `b0b73a45` (the reviewed proposal head). Main is not touched and nothing is merged or deployed.

**How this list was made, and when.** I read the code first. This list was written in the same working session and is committed as the first commit of the proof branch, alongside the code drafts. It was not changed after the proof runs. The only file beyond the four named subjects' main modules is `signals-soundscape.js`, which is §4's whole-day view. I added it while reading the code: its redraw throws on zero size, and the proof then confirmed that failure on the baseline as well.

## Served files (the proof-local manifest diff against C6 must equal exactly this)

| File | Change | Why (proof case) |
|---|---|---|
| `signals.html` | 6 inline loaders: orphan-safe `cancel()` registered in `window.__uwLoaders` (§1 `em`, C7 `s2`, C4 `swd`, §4 `sound`, §4 whole day `sdd`, §12B `gw`); 5 SRI + key restamps; `signals.js` key; proof gate (loads the host only on `?uw=proof`) | T2 pending loader; R2 pins |
| `signals.js` | §3 adapter `window.__sgSwell` (pause/resume/release); zero-size redraw deferral; pagehide path factored, message unchanged | T4 §3 → C4, T10 |
| `signals-sound.js` | §4 adapter; Play refused while paused; zero-size deferral; idempotent init | T1, T10, T2 |
| `signals-soundscape.js` | zero-size deferral (RO and visibility redraw); idempotent init | T10 (the baseline withdraws the day view on a zero-size redraw) |
| `signals-landsat.js` | §1 adapter; pending view pictures cancelled on pause and requested again on resume; idempotent init | T5 §1 → C7 |
| `signals-s2pair.js` | C7 adapter; pending view switch cancelled on pause, wanted view re-followed on resume | T5 |
| `signals-gw.js` | §12B adapter: clip job cancelled, `start()` and `play()` refuse while paused (counterexample); grids cancelled to the retry state; zero-size deferral; idempotent init | T3 late GW audio |
| `uw-host.js` (new) | explorer host: one subject visible, dependants paused first, LRU retention (cap 3), hash routing and history, phone chooser sheet | all |
| `uw-host.css` (new) | host bar and sheet styles | sheet proof |

**Not changed** (15 loaders and modules): overview, swelldir (C4 module: the host uses its existing `close`), animals, seismic, seismic-compare, seismic-modes, solar, infrasound, schumann, schumann-longterm, magnetic, iono, spectral (+ OLI), radio, bandplan, radioastro. No `style.css`, no other page.

## Tools and tests (not served)

- `phase1/uw/stamp.mjs`, `phase1/uw/keys-check.mjs` and `phase1/uw/expected-keys.json`: key freshness and semantic consumer check (GPT recheck §2).
- `phase1/uw/proof/*.cjs`: the proof harness, preservation, sheet, measurement, SRI and baseline probes.
- Docs and evidence under `docs/concepts/unified-workspace/` and `reviews/evidence/2026-12-14-unified-workspace-stage2a-proof/`.
