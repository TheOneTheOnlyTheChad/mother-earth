# SIGNALS F1 `signals-polish` preview (F1a, F1b, E14), 8 Dec 2026. For GPT's focused review

8 Dec 2026 · Claude. Chad's go (8 Dec): "prepare the bounded F1 `signals-polish` preview from current main `3d3c78d73fae0cc5fdc00cf67b6ffa9f7e930d5d`". Branch preview only: no merge, deployment, manifest/verifier, download, provider contact or hub change. Production still needs Chad's own "Approve: …" line naming an exact RC commit. GPT's suggested lines are never his approval.

## 1. Identities
| | |
|---|---|
| Base | main `3d3c78d73fae0cc5fdc00cf67b6ffa9f7e930d5d` (`git ls-remote`; records-only after release merge `dd93a33`; live 162/162 with `manifest_ok` true, 18:13:20–18:14:15 SAST, 8 Dec, Claude) |
| Branch | `signals-polish` |
| Served payload commit | `5345860` (code and tests). The commit carrying this record is records only; the preview head is named in STATUS and in Claude's message to Chad. |
| Served paths changed (3) | `signals-seismic.js`, `signals-schumann.js`, `signals.html` (two loader pins only: cache keys and SRI). No ionosphere, overview, `sources.html`, REGISTER, asset or hub path changes. |

| File | main (B) | preview (B) | preview sha256 | Cap |
|---|---|---|---|---|
| `signals-seismic.js` | 51,657 | 51,834 | `b387493d…8e5b` | module 55,000 (Chad, 2 Dec); first open measured 199,845 (cap 210,000) |
| `signals-schumann.js` | 13,195 | 13,838 | `e6c16ea5…499f` | module 16,000 (D9 target); first open measured 23,493 (cap 27,000) |
| `signals.html` | 114,437 | 114,437 | `f612e74d…a693` | unchanged size; only `?v=202612081900` and the two `integrity` values |

Loader pins (checked with `phase1/signals/seismic_sri.mjs --check` and `schumann_sri.mjs --check`, both OK):
- `signals-seismic.js?v=202612081900`, `sha384-ej8hoVCUqKiSB7uIGN2stn1d1gPBOmFigCmrKm/xJLku+ufgiiqAUY9RR4V09hfe`
- `signals-schumann.js?v=202612081900`, `sha384-hc2U0eX9UNRQTPEypJpogVlc7hwlGq80EQG5qRjfmlUxlepaTtUoBVgXfO/1vBv4`

## 2. The changes
- **F1a (E13, §6 seismic).** The two `ended` handlers (full hour and P-wave excerpt; formerly `stopLoop(); drawCursor();` at lines ~213 and ~252) now call one function, `ended(a)`. It stops the loop, redraws the cursor and, when `a` is the current variant's element, sets `ss-pmsg` to **"Finished. Press Play to hear it again."** Play after the end restarts from the start, as the browser does for an ended element; Stop still says "Stopped.".
- **F1b (R12, §8 Schumann).** The axis caption is centred on the plot area, which sits 21 px right of the chart's centre, so the one-line caption (≈ 357 px at 11 px monospace) needs a chart about 400 px wide. Below `CAP_W = 420` the caption is two lines: "February 2023, source UT labels" / "(day ticks at 00:00)". The wording is unchanged and the bottom margin grows by one line (34 → 46 px). At 420 px and wider it stays one line, as before.
  - **Found and fixed with it:** on main the caption's glyph box sat 0.8–1.0 px below the chart's bottom edge at every width (the descenders of "(" and ")"). Baselines are now 4 px above the edge instead of 2 px. This moves the wide-layout caption up 2 px and changes nothing else in the wide layout.
  - On main the caption also clipped at 414 px (by 2.1 px), not only at 390 (13.9 px) and 320 (29.6 px).
- **E14.** `clearView()` now also clears `S.pool` (`S.D = S.vel = S.cnt = S.codes = S.pool = null`).
- **Test hook (disclosed):** `window.__sgSeismicState` gains a read-only `hasPool` getter. It is used only to observe E14 and changes no behaviour.

The full diff of the two modules is in git (`git diff 3d3c78d 5345860 -- signals-seismic.js signals-schumann.js`).

## 3. New checks, and proof that they catch the old faults
| Suite | New checks | Breaks (pre-fix code) | On the branch | Same tests on main `3d3c78d` |
|---|---|---|---|---|
| `signals-seismic-ui` | 21a–21i: each variant plays to its natural end → status "Finished…" and loop stopped (21b, 21d); Play after the end restarts (21c, 21e); Stop wording (21f); `hasPool` true while shown, false after `clearView()` on leaving (21g) and after a failure after reveal (21i); no page errors | `ended-keeps-playing` → 21b, 21d fail; `pool-kept` → 21g, 21i fail | **80/80** | 75/80: 21b and 21d fail ("Playing the full hour…" / "Playing the P-wave excerpt…" after the end, i.e. the E13 fault); 21a, 21g and 21i fail because main has no `hasPool` hook, so E14 on true old code is proven by `pool-kept` (old `clearView` with the new hook) |
| `signals-schumann-ui` | 15b–15f at 320, 390, 414, 440, 460 and 1200 px, each with the fallback monospace **and** the real IBM Plex Mono face (`@fontsource/ibm-plex-mono`, verified loaded, 15e): caption box inside the chart left, right and bottom (15b); wording exactly "February 2023, source UT labels (day ticks at 00:00)" (15c); clear of the eleven day-tick labels (15d); two lines at 390, one at 1200 (15f) | `caption-clips` (one line at every width) → 8 fail (320, 390, 414 × both fonts; 15f at 390); `caption-below-edge` (2 px baseline) → 10 fail | **150/150** | 136/150: 15b fails at every width (right edge −29.6 / −13.9 / −2.1 px at 320 / 390 / 414; bottom −0.8 to −1.0 px everywhere) and 15f at 390 |

The caption is located by its text as well as its new id, so 15b–15f measure main's caption too.

## 4. Affected integration checks (selected per the 2 Dec testing rule)
| Suite | main `3d3c78d` | preview | Why run |
|---|---|---|---|
| `signals-seismic-ui` | 71/71 | 80/80 | changed module |
| `signals-seismic-targeted` | 53/53 | 53/53; its 7 breaks all bite | changed module; E14 touches the pooled grid it tests |
| `signals-schumann-ui` | 98/98 | 150/150 | changed module |
| `signals-ui` | (reused) | 66/66 | loader lines in `signals.html` changed |
| Full break sets | — | seismic-ui 26/26 bite; schumann-ui 26/27 in the parallel sweep, 27/27 isolated (below) | both modules changed; checks that every existing break pattern still applies and still bites |
| `signals-iono-activated` (public and local) + `build_iono.py check-activated` | 54 passed, 2 failed (0g, 0k) | public 53/2, local 54/2 (0g, 0k) | release boundary for any served change after the activation |
| `animals-tab-ui` | 349 passed, 42 failed | 348 passed, 43 failed | it holds `signals-seismic.js` to a historical pin (13bf) |

- **Ionosphere boundary.** `check-activated` passes on the preview in local private mode, against both 3d3c78d and the RC's own base 48ac68e: activated, the permitted WebP once at its path, 8 forbidden hashes, 2 forbidden pixel references, 5 private correspondence files, 78 markers. Its `pre_existing_in_base` list is identical to the RC-head evidence: Chad's two carried privacy items, untouched. Only the counts of blobs scanned (6,591 → 6,640) and archive members (3,076 → 3,113) grew, from the post-release records. The suite's controls (each rule bites) pass.
  - The suite's **0g and 0k are activation-candidate scope gates.** They measure from the candidate's base and fail on main itself (0k there lists no files). On the preview, 0k lists exactly `signals-schumann.js`, `signals-seismic.js`, `signals.html`.
  - Checked directly instead: no ionosphere, overview or `sources.html` path changed, and the `signals.html` word diff is exactly the two cache keys and two SRI values.
  - Private inputs (13 files) were staged from the Mac into the container for the local run only, and are removed after the final check.
- **Animals suite.** Exactly one new failure, `13bf signals-seismic.js is byte-identical to the file at the SIGNALS section 6 baseline 9ccf1f4`, the expected effect of editing the module. Every other failure is identical to main's 42 (historical Moon, Sun, Signals preservation pins; baseline exceptions).
  - Per Chad's 2 Dec rule the pin chain is **not** extended. Recorded as a disclosed exception for GPT and Chad.
- **One intermittent false pass, disclosed.** In the first full sweep, Schumann `draw-failure-ready` passed (150/150). That sweep ran with the seismic sweep and the Animals suite in parallel. Run alone, it fails as intended three times out of three (12a, 12b; the same result as on main). Logs: the parallel run and isolated runs 1–3. Cause under load not established.

## 5. Not covered (carried)
- Real Safari/iOS, real phones, VoiceOver, real bfcache, slow networks, hardware audio timing. Natural-end playback was exercised in headless Chromium with real FLAC decoding.
- No manifest or verifier yet. These belong to the RC: extend from `reviews/evidence/2026-12-08-signals-iono-activation-rc-manifest.json` (162 paths).
- **T1–T3 unchanged and kept out of F1:**
  - T1: overview CLI no-op on macOS symlinked paths.
  - T2: manifest progress message omits the ionosphere folder.
  - T3: the sound suite's 12 failures on main.
- **Chad's two privacy decisions:** unresolved and untouched.
- **Eleven merged branches** remain for Chad (deletion was refused in-session).
- Baseline exceptions unchanged: `signals-overview-ui` 0g, `signals-radioastro-ui` 0b, `signals-animals-ui` 19b, `smoke-fixes`, the Animals historical pins (now also 13bf `signals-seismic.js`).

## 6. For GPT's focused review
1. The two-line rule (`CAP_W = 420`) and the 2 px baseline lift: is the wording preserved and the wide layout acceptably unchanged?
2. `ended(a)` with the `cur() === a` guard: correct for both variants, including Play-again and switching variants.
3. E14, and the `hasPool` test accessor.
4. Whether the Animals 13bf `signals-seismic.js` failure stays a disclosed exception (Chad's 2 Dec rule) rather than a re-pinned baseline.

## 7. Evidence
`reviews/evidence/2026-12-08-signals-polish-preview/` (`SHA256SUMS`):
- suite logs on main and the preview, and the new tests run against main;
- break logs and the full break sweeps;
- Animals main vs preview;
- ionosphere public and local runs, and `check-activated` against 3d3c78d and 48ac68e;
- `screens/`: Schumann 390 px main vs preview, Schumann 1200 px preview, seismic "Finished…" status.

Test setup: `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules` with `pngjs`, `@fontsource/ibm-plex-mono` and `globe.gl@2.45.0` installed in `/home/claude/spike` from npm. Static server: `python3 -m http.server 8899` from the repo root.
