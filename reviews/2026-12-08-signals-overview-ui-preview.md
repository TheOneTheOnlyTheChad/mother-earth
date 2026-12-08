# SIGNALS shared overview: branch preview record (8 Dec 2026)

Claude · for GPT's preview review. **Not merged, not deployed, nothing released.** Production needs Chad's own `Approve:` line naming an exact candidate commit, after a separate release candidate.

- **Spec:** `docs/concepts/SIGNALS-OVERVIEW-PROPOSAL.md` **rev 2.1**, on branch `signals-overview-assess` at `c40b2a7`. GPT's recheck (`reviews/2026-12-08-signals-overview-rev2-recheck-gpt.md`) is filed there unchanged. That branch also holds the completion plan; **neither the plan nor any parked work is in this payload.**
- **Chad (8 Dec):** accepted O6, separate per-sample spectral marks with gaps. "Go: apply GPT's specified document clarifications, then build the bounded overview preview … Branch the implementation from current main."

## 1. Identity
| Item | Value |
|---|---|
| Branch | `signals-overview-ui`, cut from main `bdcea3b858a9c5d7cee23be4b5c52d14d464297d` (the frozen integration base) |
| Code commit (payload, tested) | `31d14951942b18c76118ed9d46a1923abdb7ae8b` |
| Preview head | the records commit that carries this file. It adds only this record and its evidence folder |
| Cache key / SRI | `signals-overview.js?v=202612080906`, `sha384-vj/R+eVQ4qV5bEuUfHMt1qeQ7uSLF0mPx24bBipVG/KTAtZ8CJz3yE4P+4DbftPT` |

## 2. Changed files (payload, against `bdcea3b`)
| File | Change |
|---|---|
| `signals.html` | the head style line; the `#overview` block below the catalogue (collapsed `<details>`); static table between markers; inline loader |
| `signals-overview.js` | **new**; draws four SVG panels from its `ROWS` constant; no request of its own |
| `phase1/signals/build_overview.mjs` | **new**; the one row source. Derives every value from released files and writes the module constant, the static table, the SRI/cache key and `overview_rows.json`; `--check` |
| `phase1/signals/overview_rows.json` | **new**, repository only (not served); every row and mark, with its basis, for review |
| `phase1/signals-overview-ui.test.cjs` | **new** focused suite |

- **Not changed:** `signals.css` (0 B), every other module, every asset, the hub, the catalogue and the ionosphere state.
- **Records commit adds only:** this file and `reviews/evidence/2026-12-08-signals-overview-ui-preview/`.

## 3. Rows and marks, with sources
- **Totals:** 41 rows, 66 marks. **Each mark has one type**, and rows keep their combinations. The full list is in `phase1/signals/overview_rows.json`.
- **Where values come from:** `build_overview.mjs` derives every value. The suite then recomputes each one independently from the same released files (test 2d).

| Panel | Rows (marks and types) | Derived from |
|---|---|---|
| **A** Signal frequency, domain **0.005 Hz – 30 kHz**, period scale above | §3 coverage 0.0325–0.485 Hz · §4 coverage 12.207–1,999.512 Hz (usable 10–2,000 Hz per NOAA's rows, in the table) · §5 A–D: **coverage from the displayed grid**, plus an approximate feature (A 10.74–999.02 with ~14–56 Hz; B 11.72–3,996.09 with ~100–1,000; C 14.65–23,997.07 with ~98–500; D 23.44–23,976.56 with ~4–17 kHz; blank regions and A's *Compromised* 20–50 Hz in the table) · §6 processing 0.008–8 · §7 processing 0.02–0.07 · §8 search ranges 7–9, 13–15, 19–21 plus observed peaks 7.725–8.042, 13.81–14.46, 19.33–20.07 · §12B filter 35–350 plus ~35→150 sweep | `swell` `.bands`; `sound` `.grid`, `.quality`; `animals` `.recordings.*.bands` (row-bin edges), `.quality`, section "hear" text; `seismic` `.processing.zones`; `infrasound` file name; `schumann` `.modes`; `gw` `.processing.bandpass`, section text |
| **B** EM observing bands, domain **5×10⁸ – 10¹⁹ Hz**, wavelength scale above | §12A passband 856–1,712 MHz plus nominal 1.284 GHz · §11 reference 1,030 and 1,090 MHz · §1 seven nominal passbands B2–B7 and B10 · §2 per-sample coverage as plotted, as **runs of consecutive valid channels**: kaolinite 0.2536–0.4071, 0.4111–0.828, 0.851–2.976 µm; hematite 0.2536–2.976 µm (0.2481 µm valid but below the plot, not drawn); grass 0.3051–0.4051, 0.4128–2.816, 2.88–2.976 µm · §10 XRS-A 0.05–0.4 nm, XRS-B 0.1–0.8 nm | section text (§1, §11, §12A); `usgs-splib07a-beck-3.json` nulls; `solar` `.quantity.bands` |
| **C** Sampling and summary interval, domain **10⁻⁵ – 10⁴ s** | §12B source 1/4,096 and plotted 1/2,048 · §5 A–D source 1/2,000, 1/8,000, 1/48,000, 1/48,000 (A's 4,000/s playback named, not drawn) · §4 source 1/5,000 · §6 source 1/20 and plotted 1 s · §9 and §10 summary 60 s · §3, §7 and §8 summary 1,800 s, each with its label convention | `gw` `.product`, data `dt_s`; `animals` `.audio`; `sound` `.audio`; `seismic` (samples per hour); `magnetic` header; `solar` `.window`; swell and schumann data `step_min`; infrasound file name |
| **D** Length of the displayed record, domain **0.1 s – 2×10⁶ s**, named ticks for minute, hour, day and week | §12B 0.8 s · §5 A 60, B 35.33, C 5.172, D 5.041 s (in clip order) · §4 60 s · §6 1 h · §10 4 h · §7 3 days (144 windows) · §9 259,140 s (first to last label) · §3 603,000 s (first to last label, "about 7 days") · §8 948,600 s (first to last label, "11 calendar days") | `gw` data `window_gps`; `animals` `.audio.seconds`; `sound` `.interval`; `seismic`; `solar` `.window`; `infrasound` `.selection`; `magnetic` `.selection`; swell and schumann data |

**Left off, stated under the figure:**
- §9 magnetic and §10 X-rays in Panel A;
- images, laboratory spectra and the reference in Panels C and D;
- aircraft message rates;
- gravitational waves and Schumann resonances in Panel B.

The block names no ionosphere term (test 1e).

## 4. Loader and fallback (as specified in rev 2.1 §5)
- **Singleton script:** SRI-pinned and cache-keyed.
- **Deadline:** one **20 s** deadline from the press through module handoff and the synchronous draw. It is checked before **and** after drawing, and a watchdog timer also enforces it.
- **Generations:** each load has one. Stale callbacks are ignored.
- **Retired while loading** on any of these, with nothing revealed late:
  - closing the block;
  - a hash change to anything other than `#overview` (section navigation);
  - `visibilitychange` to hidden;
  - `pagehide`, which also releases a shown figure.
- **Failure:** names the reason, keeps the table, and offers Try again.
- **Without script:** the `<details>` block opens natively, and the static table (41 rows, units, links), the caption and the "not drawn" note are all there.

## 5. Measured sizes (against the frozen base `bdcea3b`)
| Item | Measured | Target (O5) | Proposed cap |
|---|---|---|---|
| `signals-overview.js`, which is also the whole first Open | **13,142 B** (ROWS 5,353 + code 7,789) | 12,000 | **13,500** |
| `signals.html` growth | **15,613 B**: table 11,235 · block text 1,499 · loader 2,185 · style 694 | 3,000 | **16,000** |
| `signals.css` growth | **0 B** | 600 | 0 |
| Requests on Open | the module only | module only | — |

- **Overrun and reason:** the complete accessible static table is about 72% of the HTML growth. It carries every value, its type, its basis and the qualifications GPT asked to keep: quality rows, blank regions, gaps, stages and label conventions. Shortening it would remove meaning. The module is 9.5% over target because of 66 marks across 41 rows.
- **Proposal for Chad:** module ≤ 13,500 B (first Open the same), and `signals.html` growth ≤ 16,000 B. `signals.html` would be 100,106 B. The `signals-radioastro-ui` 0b gate is not used.

## 6. Focused test evidence (at code commit `31d1495`)
- **`signals-overview-ui`: 38/38 PASS.** Log: `signals-overview-ui-clean.txt`. Coverage:
  - build agreement, SRI and payload bounds (0a–0g);
  - JavaScript off: table, links, units, caption and scoped exclusion (1a–1g);
  - one request; every mark's type and value against independently recomputed sources; domains and the reciprocal secondary scale; no amplitude encoding (unit set, fixed mark heights per type); spectral gaps; cadence stages; clip order (2a–2k);
  - lifecycle: second press, close, section navigation, hiding, watchdog, reveal-time deadline, failed module and retry, fingerprint mismatch, pagehide (3a–3j);
  - 390 px narrow layout with no overflow and no clipped text; keyboard-focusable figure links; no clipped text at 1,200 px (4a–4c).
- **Breaks: 14 of 14 fail the suite** (log `signals-overview-ui-breaks.txt`):
  - `value-drift` (2d)
  - `clip-domain` (2e)
  - `type-swap` (2d)
  - `merge-gaps` (2a, 2d, 2h)
  - `rate-substitution` (2d, 2i)
  - `clip-swap` (2d, 2j)
  - `amplitude-axis` (2g)
  - `no-static-table` (1a–1g, 3g)
  - `table-mismatch` (1g)
  - `iono-mention` (1e)
  - `late-reveal` (3f)
  - `no-retire-close` (3b)
  - `no-retire-nav` (3c)
  - `no-retire-hidden` (3d)
- **No break for the busy guard (disclosed):** a `double-load` break that removes only the loader's `busy` guard did **not** fail the suite. The button is disabled while loading. Even when a second press is forced through, the in-flight `drop()` and generations still give one figure and one request. The guard is redundant defence, so no break is claimed for it. Test 3a checks the observable contract.
- **`signals-ui`: 66/66 PASS** (shared page and loaders; log `signals-ui.txt`).
- **`signals-iono-disabled`** (public export of `31d1495`): **10/10 PASS**. The private pixel and hash comparison runs at the RC boundary, as for §12A and G8.
- **Not run, with reasons:**
  - `signals-nav`: the header, tabs, menu and CSS are unchanged; overview links are covered by 1b, 2c and 4c.
  - Other section suites: their modules and assets are unchanged.
  - Historical whole-page growth gates (`signals-radioastro-ui` 0b, `signals-animals-ui` 19b) measure other bases, and are carried as before.
- **Synthetic, disclosed:** hidden (3d) and pagehide (3j) use dispatched events in Chromium. Real devices, Safari, VoiceOver, real bfcache and slow networks are untested (verification track V1–V4).
- **Screenshots:** `overview-1200px.png` and `overview-390px.png`.

## 7. Notes for review
- **Type labels:** each mark's type is given by its shape and pattern, the panel legend, a per-row type line and the mark's `<title>`. Exact values are not repeated beside every mark; they are in the static table, which keeps the figure legible.
- **Spectral gaps are narrow on the log-frequency axis:** one or two channels. They are drawn exactly as runs break, and listed in the table.
- **Duration convention:** first-to-last label span where the stamp or averaging position is not established (§3, §8, §9). Sample-supported spans everywhere else.
