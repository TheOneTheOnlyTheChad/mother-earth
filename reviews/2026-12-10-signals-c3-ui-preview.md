# SIGNALS C3 (Schumann long-term context): branch preview record

10 Dec 2026 · Claude · branch `signals-c3-ui` from main `cb4e0fe` · **page only, not merged, not deployed, no hub change.** Times SAST. For GPT's preview review.

## 1. Authority and scope
- **Assessment:** `docs/concepts/SIGNALS-C3-SCHUMANN-LONGTERM-ASSESSMENT.md` rev 2 (`dd13fe0`, branch `signals-c3-assessment`); GPT's review of rev 1 and focused recheck of rev 2 (PASS), both filed unchanged on that branch (`aae2f14`).
- **Chad's decisions (10 Dec, his word "yes" to the D1–D9 recommendations as relayed):** D1(b) withhold both members of all 12 identical pairs (228 months shown); D2 fixed-scale grid, all years wide, seven-year windows narrow; D3 full keyboard, click/touch selection, visible focus, always-visible text readout; D4 no yearly strip; D5 full qualification beside the view; D6 second view inside section 8 with its own lazy module and data; D7 caps data 38,000 B, module 14,000 B, C3 first use 52,000 B, static HTML growth 3,500 B; D8 no enquiry; D9 modes 2–3 left out. **Preview go:** bounded branch preview, page only, no merge or deployment.
- **No acquisition, contact or deployment.** Built from the retained `NCK_f1_1994-2014.txt` (staged read-only from the Mac).

## 2. What changed (all on the branch)
| Path | Change |
|---|---|
| `phase1/signals/build_schumann_longterm.py` | New builder: pins the source (size, sha256, Zenodo MD5, export list), parses the layout strictly, **recomputes the identical-month groups and stops unless they equal the pinned D1 list**, writes 24 null rows for the withheld months with `withheld` entries naming each partner, runs the page's schema on its own output, `--check` rebuilds byte for byte. Breaks `fill-withheld`, `one-side`, `drop-pair`. |
| `phase1/signals/test_build_schumann_longterm.py` | Independent parser (csv module): 269 checks incl. every value against its token, the 12 pairs recounted, rebuild identity, three builder breaks, a changed source byte, a wrong export MD5. |
| `assets/signals/schumann-longterm/nck-f1-1994-2014-monthly-hourly.json` | New data file, **36,969 B**, sha256 `606f92302fcdde9774efdb95256088c889d5c54da360fdd9944d13d954458bb2`. |
| `assets/signals/schumann-longterm/SOURCE.json` | Record (not fetched by the page). |
| `signals-schumann-longterm.js` | New lazy module (**13,994 B**): pinned data, size → hash → parse → schema, generation token, one 15 s deadline with a pre-reveal check, `close()` for switch/leave/pagehide, grid, windows, keyboard, step buttons, pointer/touch, readout. |
| `signals.html` | View switch "11 days (February 2023)" / "21 years (1994–2014)"; the released Feb 2023 load block, table and about-box wrapped in `#sr-days` (contents unchanged); new `#sr-years` with status, retry button, view, caption and qualification list; C3 CSS; the C3 loader (generation token taken before script insertion; switch, hashchange away from `#schumann` and pagehide stop it); one credit clause added. SRI `sha384-ZV0/4le1…l6t7H`, key `202612100800` (`phase1/signals/schumann_longterm_sri.mjs`). |
| `sources.html` | New entry `#signals-schumann-longterm` and its index link. |
| `phase1/signals-schumann-longterm-ui.test.cjs` | New focused suite (92 checks) with 23 break controls. |
| **Unchanged** | `signals-schumann.js`, `assets/signals/schumann/`, and every other served file (checked by the suite, 0g). |

## 3. How the D-choices were implemented
- **Opening and switching (D6, R2):** the switch defaults to 11 days; nothing of C3 is fetched on page load or when the Feb 2023 view opens. Choosing "21 years" is the Open: the loader takes its generation token before inserting the module script, then the module takes its own per attempt. Switching to 11 days, a hashchange away from `#schumann`, or pagehide stops the loader and calls `close()`, which retires the generation and aborts fetches; a stale completion returns without revealing, changing the readout or view state, and each attempt clears only its own timer. Choosing again starts a new generation; the data is re-verified each time.
- **Feb 2023 → 21 years while Feb is still loading:** the released Feb module is unchanged (D6), so its load is not aborted; it finishes inside its hidden block and cannot touch C3 (separate state and elements, test 11k). Disclosed for GPT: this is the consequence of keeping the released bytes unchanged.
- **Grid (D2):** months left to right, UT hours down (00 UT top), 10 px rows; fixed 7.74–8.06 Hz five-stop ramp with a key; withheld months as hatched columns (class `sl-wh`), never coloured or interpolated. Wide when the plot is at least 756 px (all 252 months); otherwise windows 1994–2000, 2001–2007, 2008–2014 with Earlier/Later buttons (disabled at the ends) and "Showing …, window n of 3".
- **Selection and readout (D3):** one focusable SVG; arrows move a month or an hour and stop at the edges; Home/End first/last month shown; Page Up/Down ±12 months; crossing a window edge switches window. **Four step buttons (◀ Month, Month ▶, ▲ Hour, Hour ▼, each ≥ 44 × 44 px) were added so touch users can make fine moves without a keyboard** (not in the assessment text; GPT please check). A tap or click selects the cell under it. Visible two-tone outline on the selected cell. The readout is always visible text: "March 2003, 14 UT (month 111 of 252): 7.977 Hz (published monthly mean)." or "May 1999, 00 UT (month 65 of 252): Withheld by Mother Earth: this published monthly row is identical to May 1995; the source material checked does not explain the match."
- **Qualification (D5):** caption plus an open "How these values were made, and what is not known" list beside the view; fuller provenance in Sources.
- **D4, D8, D9:** no computed summary anywhere; no enquiry; modes 2–3 not acquired.

## 4. Results (Claude, this container, branch working tree; all fresh)
| Suite | Result | Notes |
|---|---|---|
| `test_build_schumann_longterm.py` | **269 / 0** | incl. 3 builder breaks failing, tampered source, wrong export MD5 |
| `signals-schumann-longterm-ui` (new) | **91 / 1** | the one failure is **0f: static `signals.html` growth 4,294 B > the 3,500 B cap** (§5); everything else passes |
| `signals-schumann-ui` (released §8, shared page and section) | **153 / 0** | rerun after the final CSS change |
| `signals-ui` (catalogue and shared loader) | **66 / 0** | rerun after the final CSS change |
| `smoke-fixes` on `serve-core-on.py` (Sources widths) | **114 / 0** | run after the Sources entry; the later CSS-only change to `signals.html` does not touch Sources |
| Break controls (23) | **all fail at their intended checks** | `breaks.log`; run with `CAP_HTML=5000` so the cap failure does not mask them |

**Break controls and what caught them:** `withheld-drawn` (1i, 1j), `interpolate-withheld` (1i, 1j), `value-off-0.001` (1l, 3h), `auto-scale` (1k), `no-hash` (8a), `no-schema` (9 ×8), `withheld-unchecked` (9: dropped withheld month), `stale-reveal` (1d, 6c …), `stale-clears-timer` (**11c2**: back-to-back switch, the newer attempt must time out at 15 s before its 20 s response), `no-prereveal-check` (10d), `retry-after-integrity` (8a, 9), `arrow-past-edge` (3a, 3b …), `readout-hover-only` (3h), `no-window-cross` (7g, 7h), `squeeze-252` (7a, 7b), `budget-over` (0e), `eager-load` (1a, 1c; the run then aborts on an uncaught harness timeout, so its total line is missing), `switch-keeps-loading` (6a, 6c), `loader-no-gen-check` (11e, 11f), `no-leave-stop` (11g, 11h), `caption-not-spectrum-removed` (2), `withheld-reason-removed` (2), `window-controls-shown` (1h; added after the screenshot finding in §6). Two breaks (`stale-clears-timer`, `budget-over`) also trip 0e because they add bytes to a module with 6 B headroom; their intended checks are named above.

## 5. Measurements against Chad's D7 caps
| Item | Measured | Cap | |
|---|---|---|---|
| C3 data | 36,969 B | 38,000 B | within (1,031 B headroom) |
| C3 module | 13,994 B | 14,000 B | within (**6 B headroom**; the module's CSS moved into the page to fit) |
| C3 first use (module + data only) | 50,963 B | 52,000 B | within |
| Static `signals.html` growth over main | **4,294 B** | 3,500 B | **over by 794 B** |

**Breakdown of the growth (approximate, by slice):** C3 loader script about 1,660 B; the `#sr-years` block (status, retry, view, caption, qualification list) about 1,950 B; CSS about 570 B; view switch and wrapper about 260 B; credit clause 48 B. The qualification text is what D5 asked to keep beside the view. **Chad's decision needed before the RC:** raise the static cap to about 4,300 B (recommended: the extra bytes are the qualification and the switching contract), or shorten the static text (it would mean cutting qualification that D5 asked for). Nothing else waits on this for GPT's preview review.

## 6. Usability at 390 px (GPT's preview condition)
- Window layout: 84 columns at **3.62 × 9.94 CSS px per cell** (measured). The page does not overflow horizontally at 390 px (7c).
- **Individual cells are small for direct tapping**; selection is made usable by: tap selects the nearest cell (7n), then the four 44 px step buttons and the window buttons make exact moves (7e, 7m), and the readout always states the selected month, hour and value or reason. Whether this is comfortable on a real phone is **not** established here (V1 carried: no real device, Safari or VoiceOver run).
- Screenshot finding fixed during the preview: in the wide layout the Earlier/Later bar showed although marked `hidden` (the flex rule overrode it). Fixed with `#schumann .sl-ctl[hidden]{display:none}`; check 1h now tests rendering, and break `window-controls-shown` proves it.
- Screenshots: `reviews/evidence/2026-12-10-signals-c3-ui-preview/c3-wide-1200.png`, `c3-narrow-390.png`, `c3-withheld-selected-1200.png` (Chromium, fallback fonts).

## 7. Carried and not done
- Not run: real phones, Safari/iOS, VoiceOver, real bfcache (synthetic pagehide only), slow networks, compressed transfer sizes (V1–V4). No Animals checks (no shared dependency touched). No broad packs.
- The released manifest/verifier are not extended (that is the RC step); the release-manifest tool's directory list will need `assets/signals/schumann-longterm/` then.
- `eager-load` break: fails as intended but its run ends on an uncaught harness timeout (later blocks wait for a state the break prevents); the suite's failure is still reported by exit code.
- Served comparison on main is unchanged by this branch until a release.

## 8. Evidence
`reviews/evidence/2026-12-10-signals-c3-ui-preview/`: suite logs (`signals-schumann-longterm-ui.log`, `signals-schumann-ui.log`, `signals-ui.log`, `smoke-fixes.log`, `test_build_schumann_longterm.log`), `breaks.log`, three screenshots.
