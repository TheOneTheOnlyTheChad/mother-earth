# SIGNALS C13 (§11 band chart) — branch preview, for GPT's preview review

11 Dec 2026 · Claude · times SAST unless marked UTC. **Branch preview only: no merge, REGISTER filing, deployment, acquisition or provider contact.**

## 1. Identity and authority
- **Branch `signals-c13-ui`**, preview commit **`2d3bcab693188b43ab121b66d30fba5e0327b41f`** (this record follows it as a records-only commit). Built on `signals-c13-assessment` `45bc9f0` (main `c1d4fae80f225c52ebaaed1e1e24356335500bdb` plus the docs-only assessment), so the diff against main carries only C13, its tests and records.
- **Chad's decisions (11 Dec 2026):** "d1-10 i am happy with your recommendations" — **D1–D10 accepted as GPT recommended** (assessment rev 2 §12). **Chad's go (11 Dec 2026):** build the bounded C13 branch preview from current main under rev 2 and the recheck's implementation notes; preserve the released radio module and unrelated loaders; measure the compact data representation early; retain required content and disclose any cap overrun; run the focused checks and meaningful fault controls; return the measured preview for GPT review.
- **Filed unchanged:** GPT's rev 2 recheck `reviews/2026-12-11-signals-c13-assessment-rev2-recheck-gpt.md` (sha256 `6b26b3d44017e08cb00e9004e0b8e93125c0def273dcfd436b8d9fcb43a1b411`) and `reviews/evidence/2026-12-11-signals-c13-assessment-rev2-recheck-gpt/SIGNALS-C13-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-11.zip` (`8ee7a98cc40e29b3a2ae8a1fcacac345724c823a20affbcd3227a6dda042f12d`), both equal to GPT's originals.

## 2. What was built
| File | What |
|---|---|
| `signals-bandplan.js` (new, 19,505 B, sha256 `223d37d2…c16b`) | Compact data: 12 entries, 20 source rows, 21 application records (16 ranges, 1 point, 4 text only), integer Hz, explicit status, qualifiers, footnote IDs, page triplets; a service dictionary deduplicates repeated services. Chart: true log geometry 0.5 MHz–3 GHz in five editorial lanes; solid allocation bars, outlined application segments placed independently; E7 as a 1090 MHz point marker with no bar; ▾ carets above rows narrower than 2 px (separate layer); 24 × 30 px hit targets in their own layer; overlap chooser; 12-button entry list (arrow keys, Enter); detail panel; full table; limitations. Lifecycle as §11's radio module. Global `window.__sgBandPlan` (`open` only); reserved prefix `bp-`. |
| `signals.html` (+1,782 B) | In §11, after "Where 1090 MHz sits": heading `#bp-h`, button `#bp-open`, status `#bp-status`, view `#bp-view`; one inline loader (SRI `sha384-DS6LnuZj…otrU`, `?v=202612110600`, one 15 s deadline, Retry, pagehide). Everything else byte-identical to `c1d4fae` (check 0h). |
| `sources.html` (+856 B) | `#signals-bandplan` paragraph inside the §11 entry: source pin, method, limits, terms route, last checked 11 Dec 2026, recheck cadence. |
| `phase1/signals-bandplan-ui.test.cjs` (new) | Hand-authored fixture (typed from assessment §5 and the page reads, not imported), checks 0a–5g, 19 fault controls. |
| `phase1/signals/historical-gates.cjs` + `.test.cjs` | Three growth gates frozen to their reviewed pairs (§5); proof suite extended. |
| `phase1/signals-radio-ui.test.cjs`, `signals-schumann-longterm-ui.test.cjs`, `signals-soundscape-ui.test.cjs` | Each growth check now reads its frozen gate; every other check unchanged. |

**Decided at preview (recheck note 2): in-page (hash) navigation during a load** is a **bounded same-page completion**: the load continues on the same page within the one 15 s deadline and reveals the chart; no other module's state changes (check 4j). A real page leave (`pagehide`) retires the load (4i) or clears a shown chart (4e).

## 3. Measurements (fresh, Claude, container Chromium, head `2d3bcab`)
| Item | Cap (D9) | Measured | Result |
|---|---|---|---|
| Module `signals-bandplan.js` | ≤ 12,000 B | **19,505 B** | **over by 7,505 B — disclosed for Chad's decision** |
| First Open (module only; nothing else requested) | ≤ 14,000 B | **19,505 B** | **over by 5,505 B — disclosed** |
| Static `signals.html` growth vs `c1d4fae` | ≤ 2,500 B | 1,782 B | within |
| `sources.html` growth vs `c1d4fae` | ≤ 1,500 B | 856 B | within |
| Network on Open | module only | 1 request, no external | within |

**Where the module bytes go:** data 5,639 B; fixed text (families, headline, five limitations) 1,436 B; CSS 1,000 B; header comment 294 B; code and HTML templates (chart, detail, table, chooser, list, lifecycle) 11,136 B. **The data itself is well inside the target** (GPT's 12,974 B literal JSON measurement was reduced to 5,639 B by a service dictionary and literal-Hz encoding). The overrun comes from the required UI (chart, detail, table, chooser, entry list) plus the required wording. For comparison (measurements only, not proposals): a standard minifier (terser, compress and mangle) gives 16,208 B, still over; gzip -9 transfer is about 8,186 B. **Nothing required was cut to approach the cap.** Options for Chad: (a) accept a cap of 20,000 B for the module and first Open; (b) ask for a compaction pass on code and templates with the same content (my estimate: perhaps 16–17 KB, readable); (c) a minified build step (a new tooling pattern for the Signals modules, which none uses today). My recommendation: (a), with the measured figure recorded.

## 4. Results (fresh runs on head `2d3bcab`, 11 Dec 2026, from 06:08:34 SAST (04:08:34 UTC, clock reading in `runs.txt`); raw run list and logs in `reviews/evidence/2026-12-11-signals-c13-ui-preview/`)
| Suite | Result | Notes |
|---|---|---|
| `signals-bandplan-ui` (default caps) | 62 passed, 2 failed | the two failures are 0b and 0c, the disclosed cap overruns only |
| `signals-bandplan-ui` (`CAP_MODULE=CAP_FIRST=20000`, measurement only) | 64 passed, 0 failed | every functional, data, geometry, lifecycle and isolation check |
| 19 fault controls (`BREAK=…`, cap override) | **19 of 19 applied and failed** | shifted-edge, omitted-service, wrong-status, missing-subrow, merged-imt900, clipped-glonass, min-width, missing-citation, qualification-removed, extra-request, no-prereveal-check, stale-adopt, duplicate-insert, no-leave-reset, swallow-error, duplicate-id, radio-roundtrip, loader-ignores-error, radio-module-edited |
| `signals-radio-ui` | 35 passed, 0 failed | released radio module bytes unchanged; 0b now its frozen gate (6,953 B on b232e15/fdf63f6) |
| `signals-radio-ui` with `HIST_FAULT=radio-0b-over` | 34 passed, 1 failed | the frozen gate bites at suite level |
| `signals-ui` | 66 passed, 0 failed | page shell and catalogue |
| `signals-nav` | 3,886 passed, 0 failed | section navigation |
| `signals-schumann-longterm-ui` (C3) | 111 passed, 0 failed | 0f now its frozen gate (4,462 B on 8a86c9d/cb4e0fe) |
| `signals-soundscape-ui` (C8) | 80 passed, 0 failed | 0f now its frozen gate (4,597 B on bba73d2/be06388) |
| `historical-gates.test` | 30 passed, 0 failed | nine gates pass; every HIST_FAULT fails exactly its gate; wrong-base and not-an-ancestor controls; shallow clone fails all eight pairs, none skipped |
| Served comparison against the C8 172-path manifest on a clean export | NOT EQUAL: `signals.html`, `sources.html`, `signals-bandplan.js` | exactly the three intended served files; expected for a preview (a release candidate gets its own manifest) |

**Checks, by contract item:**
- **K1/K2:** `2i` (all 20 source rows: edges, every service with status, page triplets) and `2j` (all 21 application records, kind and geometry) against the hand-authored fixture.
- **Qualifiers and notes:** `2k`–`2m` (qualifiers, footnote IDs, the 5.328AA/5.340/NF9 notes, primary/secondary words, page citations in every detail).
- **K3 geometry:** `3a`–`3d` at 320, 390 and 1280 px: every drawn edge within 0.5 px of an independent log computation, true widths with no minimum, carets exactly where the true width is under 2 px, E7 a point only, the IMT900 gap, GLONASS unclipped.
- **K4/K5:** `2d`–`2h` (headline verbatim, limitations, legend, no exemption/Wi-Fi/licensing/measurement claim, five lanes, frequency order).
- **K6:** `4a`–`4j` (network failure, SRI refusal, construction exception reported promptly, repeated Open, leave clears, deadline crossed during construction/reveal, Retry gives exactly one set, stale completion after leave, leave during load, hash navigation during load) and `5a`–`5g` (both §11 views together, whole-page duplicate IDs with §12A open too, `bp-` prefix, round trips, C13 actions never touch the radio view, the released radio behaviour after a leave).
- **K7:** `3e` (no sideways overflow at 320/390/1280), `3f`–`3g` (a tap on overlapping targets opens the chooser and choosing works), `3h` (all 12 entries by keyboard).
- **K8:** `0b`–`0e`.
- **Isolation:** `0f`–`0i` (no network call in the module, released radio bytes unchanged, other loaders byte-identical, no private source in the tree).

**Four controls first passed and exposed weak checks; the checks were tightened and the controls then failed:** duplicate-insert (the check now counts whole sets), swallow-error (the check now requires a prompt report naming the error, not the deadline), radio-roundtrip (the control now touches the radio view on a C13 selection), loader-ignores-error (the control now targets the C13 loader; the first pattern matched another loader's identical line).

**Visual check (Claude, screenshots at 390 and 1280 px, in the Mac review folder):** at 390 px the first build's axis labels collided and the "1090 MHz" label was clipped. Fixed in this head: a tick label is left out when it would overlap the previous one (the tick stays; at 390 px the 1 MHz and 1 GHz labels are left out) and the 1090 label flips left near the edge.

## 5. Disclosures and decisions for Chad
1. **Cap overrun (§3):** module and first Open 19,505 B against 12,000 / 14,000 B targets. Chad's decision; recommendation (a).
2. **Frozen gates beyond the radio pair GPT named:** C3's 0f (against `cb4e0fe`) and C8's 0f (against `be06388`, 3 B headroom) also measured "this tree against a fixed base" and would fail by construction with C13's growth. Under rev 2 §8.7 (historical gates keep their immutable pairs; no cap silently raised) they are frozen to their reviewed pairs, assertions and caps unchanged. C3's base is not the merge's first parent, so its pair is checked with a recorded merge chain plus an ancestor check (with its own control).
3. **Narrow-width axis labels:** at 390 px two tick labels are left out by design (ticks kept).

## 6. Not tested (carried)
Physical phones, Safari, VoiceOver, real bfcache, slow networks and compressed transfer sizes (V1–V4); the chart's legibility at 320 px is DOM-checked (entries reachable, no overflow), not judged on a device. Source completeness beyond the cited pages and later amendments stay as stated in the assessment.

## 7. Private material
The PDF, its OCR text and page images stay in `~/Documents/Mother Earth/_source-data/signals-c13/` (check 0i: none in the tree). Screenshots are in the Mac review folder only.

## 8. Next
GPT's preview review. Production would need, separately: a release candidate (manifest and pinned verifier extending the C8 172-path baseline, REGISTER entry) and Chad's own Approve line naming the exact candidate.
