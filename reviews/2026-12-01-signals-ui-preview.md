# SIGNALS section 3 (Ocean swell): branch preview for GPT review

1 Dec 2026 · Claude · branch `signals-ui` · candidate = the commit that carries this file (see `git log -1 -- reviews/2026-12-01-signals-ui-preview.md`); code and tests frozen at `132e33a`. Page only: nothing merged, deployed or changed on the hub. Times are UTC clock readings or labelled commit times.

## 1. Authority and scope

- **Chad's go (1 Dec 2026, his own line):** "Go: build the SIGNALS branch preview per proposal rev 2 with D1(a) seventh tab, D2(a), D3(a) 41025 October archive, D4 18–25 Oct, D5(a), D6 show, D7 omit, D8 fixed log + zero/missing states, D9 park CDIP, and GPT's recheck build notes. Branch from fresh main; page only; no merge, deployment or hub change; return the preview for GPT review."
- **Built against:** proposal rev 2 (`docs/concepts/SIGNALS-STEP1-ASSESSMENT-AND-PROPOSAL.md`, `1e9055f3…a123`) and GPT's recheck (`reviews/2026-12-01-signals-step1-rev2-recheck-gpt.md`, `4927747e…d59e`), both carried in by merging `signals-assess` (`8f14b0f`).
- **Base:** fresh main `c05744cdac7b9abb2f9595491a33dc7f44aea196` (`git ls-remote` at the start). Animals branches (`animals-assessment-rc`, `animals-prep`) and Sun B (`sun-isois-proto`) are untouched.
- **Not in this preview (release-candidate work):** `sources.html#signals-swell`, the REGISTER entry, the served-file manifest and pinned verifier, and moving the Animals suite's byte-identity pins (§5.3).

## 2. What was built

| File | Status | Notes |
|---|---|---|
| `signals.html` | new, 10,620 B | Header with seven tabs (Signals current) and an eight-item Menu; no clock (nothing here is current). Catalogue of the 12 numbered spec headings word for word, with 12A and 12B separate; only section 3 has a control (one link). Section 3 panel with the observation tag, where/platform text, load button, spectrogram, selection, readouts, axis choice, spectrum, table, "what this is and isn't" and a record card. Credit line. |
| `signals.js` | new, 18,662 B | One on-demand request; sha256 pin `1fb5fd1b…6bb` and shape validation before drawing; 20 s deadline covering fetch, body, hash and parse; token guard and abort, so a timed-out, cancelled or late load leaves nothing drawn; event-driven drawing (one rAF per event, no loop); keyboard and pointer selection; ResizeObserver redraw. No audio. |
| `signals.css` | new, 7,068 B | Page-scoped (`body.signals`). |
| `style.css` | changed | A `SIGNALS-NAV` block (5 media rules) after `TIDES-NAV`; nothing else. Key `?v=202612311100` (never used before) on all eight pages. |
| 7 existing pages | changed | Nav markup only: the Signals tab after Animals and the Signals Menu item before Sources & Details, plus the new stylesheet key. |
| `assets/signals/swell/SOURCE.json` | new, 4,156 B | Hand-kept metadata (every §5.3 field). Not fetched by the page: the builder embeds it in the asset (GPT build note). |
| `assets/signals/swell/ndbc41025-2026-10-18_24-R1.json` | generated, **79,960 B**, sha256 `1fb5fd1bf36798847e1e41c5eebbac3c90456a87c360974c972cb7fb390ab6bb` | format 1: `source` (embedded SOURCE.json), `slot0` 2026-10-18T00:10Z, `step_min` 30, `nslots` 336, `freq` (46 centres), `bw` (46 widths), `s` (336 rows of 46 printed values; `null` for the missing 20 Oct 14:10). |
| `phase1/signals/build_swell.py` | new | Strict builder (§3). `--check` rebuilds byte for byte. |
| `phase1/signals/test_build_swell.py`, `phase1/signals-ui.test.cjs`, `phase1/signals-nav.test.cjs` | new | §4. |
| `phase1/timeline-ui.test.cjs`, `phase1/tides-ui.test.cjs` (T1d), `phase1/animals-tab-ui.test.cjs` (1h, 1j), `phase1/timeline-mixed-assets.test.cjs` | changed | Tab-counting expectations moved from six tabs / seven Menu items to seven / eight; timeline-mixed-assets sets aside the `SIGNALS-NAV` block as it already did `TIDES-NAV`. |

Owner choices as built: D1(a) seventh tab; D2(a) all twelve labels as plain text, 12A/12B separate, only 3 live; D3(a) 41025 October QC archive; D4 18–25 Oct; D5(a) frequency default, optional period axis keeping m²/Hz (the spectrogram stays on frequency); D6 computed Hm0 (0.1 m) and source-bin peak period (0.1 s, with its band), labelled "Computed … by Mother Earth"; D7 no separation line; D8 fixed log scale 0.01–50 m²/Hz (viridis stops), reported 0.00 in grey `#5a6372`, missing as a striped pattern, both in the legend; D9 CDIP parked.

GPT's recheck build notes: (1) the <999 guard is this sample's input bound only (builder docstring and SOURCE.json say so); (2) SOURCE metadata travels inside the one asset; (3) the 20 Oct 14:10 slot keeps its place on the axis, is drawn last at ≥ 2 px so it survives narrow screens, and is announced by the keyboard slider; (4) roundoff-tolerant tests (no exact 1e-15 figure); (5) compressed sizes are not promised (budget = uncompressed); (6) preview evidence for colours, zero/missing states, deadline, cancellation/late completion and navigation (below).

## 3. Builder (`build_swell.py`)

- Refuses (never guesses): source sha256 ≠ the pin; header not exactly `#YY MM DD hh mm` + the 47 WPM labels; a row without 52 fields; a bad time, a time off the :10/:40 grid, a duplicate or out-of-order time; a cell that is non-numeric, non-finite, negative or ≥ 999; a blank line inside the data.
- Drops band 1 (0.020 Hz noise band); keeps the 336 half-hour slots from 18 Oct 00:10 to 24 Oct 23:40 UTC with `null` for absent records; values written as printed (2 dp) numbers; widths per NDBC's table.
- `python3 phase1/signals/build_swell.py <retained ndbc-41025-swden-2026-10-qc.txt> --check` → `check ok … 79960 B sha256 1fb5fd1b…`. Retained source: Mac `_source-data/signals-ndbc/` (`c540e00c…9563`).

## 4. Checks (frozen detached worktrees; static server on the frozen tree)

| Suite | Result | Tree |
|---|---|---|
| `test_build_swell.py` | **33 passed, 0 failed**: 21 value checks against expectations parsed independently from the raw text (335 records, the missing 14:10, all 15,410 values, three 9.99 cells kept, 1,944 reported-zero cells, maximum 46.47 at 19 Oct 19:10 / 0.0775 Hz, Hm0 4.91 / 1.63 m, contiguous edges, size ≤ 85,000 B, `--check`) and **11 refusal breaks**, each proven applied: wrong-hash, short-row, non-numeric, ge-999, negative, duplicate-time, out-of-order, changed-header, off-grid-time, nan-cell, asset-tamper; and a check that the asset is restored after the tamper | `cb32e1a` |
| `signals-ui.test.cjs` | **54 passed, 0 failed** (run alone) | `132e33a` |
| its breaks (each applied, each failed the suite) | eager-load (2 FAIL), no-hash (1), fill-gap (10), no-gap-draw (9), colour-scale (5), period-peak (1), late-wins = no abort at the deadline and no token guards (1, then the suite stops), raf-loop (1) | fill-gap at `132e33a`; the others at `fd9c62a` (same `signals.js`) |
| `signals-nav.test.cjs` (seven tabs, real and fallback fonts, all eight pages, 320–1920 px) | **3,886 passed, 0 failed** | `cb32e1a` (header and stylesheet unchanged since `d266421`) |
| its breaks | no-compact (121 FAIL), no-current (68), menu-order (304) | `d266421` |
| `desktop-overflow` | 286 pass, 0 fail (main: same) | `de8ab3e` |
| `timeline-ui` | exit 0, no FAIL (main: same) | `de8ab3e` |
| `tides-ui` | 59 passed, 1 failed: **T1a**, which fails on any branch that edits `tides.html` (the handover's listed baseline exception); T1d updated and passing | `de8ab3e` |
| `timeline-mixed-assets` | main: animals 205 differ at both widths (baseline exception). Branch: the same, plus **one new FAIL**: new `timeline.html` + new script + the **old** stylesheet at 390 px overflows. That combination needs the new page with a cached old `style.css`, which the new key `?v=202612311100` prevents; recorded, not fixed. | `de8ab3e` |
| `animals-tab-ui` | main 340/0. Branch 313 passed, **27 failed, all byte-identity pins** (13b 1, 13e 25, 13h 1) comparing page files with earlier baselines; every page's nav line and stylesheet key changed. 1h/1j (tab counts) updated and passing. The pins move at the release candidate, as on every earlier release. | `de8ab3e` |
| `tides-nav` (six-tab record) | fails by design now (2,434/448): it asserts six tabs; superseded by `signals-nav` | `d266421` |

What `signals-ui` covers: no request before the click; the twelve labels equal the spec headings; only section 3 has a control; no audio/video; Signals tab current and no clock; one request; default selection = computed maximum (19 Oct 19:10); readouts 4.9 m / 12.9 s / 0.0775 Hz labelled computed; 46-row table equal to the asset, with 0.00 marked as reported; slider value text; record card (source sha, licence, position note); **colours sampled from the canvas and recomputed independently** (46.47 m²/Hz; a second positive cell; a reported-zero cell = grey; the missing half-hour = stripe pattern at every tested width); keyboard reaches 20 Oct 14:10 (Home, Page Up ×2, → ×28), announces "no record in the source file", shows "Missing", empties the table and keeps focus; End; pointer selection; period axis keeps m²/Hz, says so, and leaves the peak period unchanged; no rAF calls while idle (1.5 s); failure states for HTTP 404, wrong fingerprint and five malformed assets served with a matching pin (missing row, negative, string, broken band edge, wrong id), each leaving nothing shown and offering "Try again"; the 20 s deadline (shortened to 1.2 s by the test) on a slow body, a late response afterwards drawing nothing, then a successful retry; without canvas the readings and table remain with a note; 320–1440 px with the table and notes open: no sideways scroll, chart drawn, no running animations (390 px with reduced motion).

**One run under parallel load failed:** at `cb32e1a`, with nine browsers running at once on one single-threaded static server, scenario 2 ended "failed" (reason not captured; the reason is now printed by 2a). The same suite passed alone at `cb32e1a`'s code at `fd9c62a` and `132e33a`. That log is kept (`signals-ui-cb32e1a-under-parallel-load.log`).

## 5. Measurements (container Chromium 158, software rendering; not a phone, not Safari)

- **Initial load of `signals.html`** (fonts blocked): 4 requests, 127,667 B uncompressed: `signals.html` 10,620, `signals.js` 18,662, `signals.css` 7,068 (page files 36,350 B, within the 40 KB budget) and the shared `style.css` 91,317 B (main: 90,153 B; +1,164 B for `SIGNALS-NAV`).
- **On demand:** exactly one request, the asset, 79,960 B (within the 85 KB budget). No third-party request. Transfer encoding on GitHub Pages is not measured here (static Python server, no compression).
- **Click to first drawn frame:** 192 ms (1280 px), 176 ms (390 px), including fetch from localhost, hash, parse, validation and drawing. **Per selection:** 1.46 ms (1280), 1.41 ms (390), averaged over 20 key presses.
- Other pages gain one tab and one Menu item; no other change to their initial transfer beyond the +1,164 B stylesheet.
- Screenshots (real fonts): `reviews/evidence/2026-12-01-signals-ui-preview/` — page at 1280 and 390, chart and selection at 1280 and 390, the period axis at 1280, headers of World View and Moon.

## 6. Header widths (`SIGNALS-NAV`)

Measured with the real fonts and with fallback fonts (Google Fonts blocked). Real fonts overflowed only at 481 px (472 px of tabs for 457 px). Fallback fonts overflowed at 320–600 and 721–761 px. Rules added, nothing earlier removed:
- 481–720 px: tabs 13 px, padding 3 px, no letter-spacing;
- 721–800 px: title 18 px, tabs 12 px, padding 1 px;
- ≤ 400 px: 11 px, padding 1 px; ≤ 350 px: 10.5 px; ≤ 340 px: 10 px, padding 0.5 px.

At 320–340 px the tab text is now 10 px (real fonts fit at larger sizes, but one rule serves both). Whether that reads well on a real small phone is unchecked.

## 7. Known limits and open points

- Not checked: real phone, Safari, screen reader, hardware GPU; GitHub Pages compression; behaviour with the live site's caching.
- The spectrogram canvas is `aria-hidden`; its text alternative is the slider's value text, the readouts and the selected-record table (by design, not a 15,000-cell table).
- Period mode places per-Hz bars at each band's period range. Bars at long periods are wide and short, which is correct for per-Hz density but can look emptier than the frequency view; the note under the chart says so.
- The spectrum's vertical scale fits each record (the top value is printed on the axis and stated in the note). Only the spectrogram's colour scale is fixed (D8).
- The `timeline-mixed-assets` mixed-cache case and the Animals pins (§4) are for the release candidate.
- No Sources section or REGISTER entry yet: the page's own card and "what this is" box carry the source, licence and limits in the preview.

## 8. How to reproduce

```
git fetch origin signals-ui && git worktree add --detach /tmp/sig <this commit>
cd /tmp/sig && python3 -m http.server 8899 --bind 127.0.0.1 &
NODE_PATH=<playwright + @fontsource> node phase1/signals-ui.test.cjs
NODE_PATH=… node phase1/signals-nav.test.cjs
SIGNALS_SRC=<Mac _source-data/signals-ndbc/ndbc-41025-swden-2026-10-qc.txt> python3 phase1/signals/test_build_swell.py
python3 phase1/signals/build_swell.py <same file> --check
```
Logs: `reviews/evidence/2026-12-01-signals-ui-preview/review-logs.tgz` (main-baseline and branch runs; tree named in each file name).

## 9. Next

GPT reviews this preview. After that, Chad decides on a release candidate (Sources section, REGISTER entry, Animals pins, served-file manifest and verifier, final affected validation). The release itself needs Chad's own Approve line naming the commit.
