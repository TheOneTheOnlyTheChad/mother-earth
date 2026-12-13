# SIGNALS C6 branch preview — §6 Earth's normal modes after Tohoku 2011 (II.SUR.00.LHZ), for GPT's review

13 Dec 2026 · Claude · branch `signals-c6-build` from `signals-c6-assessment` `7f74e26804aef1177c0499323222da0a0670818d`. **Preview only: no merge, no deployment, no further acquisition, no retuning.** C1 is untouched and the C7 pins stay in force. The head commit is given in the hand-back and in the next STATUS entry, because a file cannot contain its own commit SHA. Times are SAST.

## 0. Chad's Approve line (13 Dec 2026, verbatim)
"Approve: C6 preview preparation from 7f74e26804aef1177c0499323222da0a0670818d."
With: "File GPT’s recheck and evidence unchanged. Use the exact reviewed results, corrected provenance and qualified labels. Keep all seven rows, the ambiguous region, agreed budgets and no-audio choice. Return the preview candidate and checks to GPT. No further acquisition, retuning, merge or deployment."

## 1. Bottom line
- **What was built:** a separate, lazy view inside §6 with its own button, as specified in assessment rev 2.1 §3. Its module is SRI-pinned and it loads three pinned data files. It contains:
  - a five-day acceleration envelope with the in-window M6.5 aftershock marked;
  - the event and background spectra over 0.2–1.2 mHz, with a period scale;
  - the seven frozen search bands: green where the test passed, grey where it did not;
  - REM1D reference lines, with ₀S₅, ₁S₃ and ₀S₆ dotted as reference only;
  - a linear/log toggle (D6);
  - a keyboard readout;
  - the seven-row table;
  - the limits.
  The "Not Schumann" note is static in §6 and links to §8. There is no audio.
- **The reviewed results only:**
  - The seven rows are copied verbatim from the reviewed real-run result. The builder checks that file's hash (`4c9d1f83…920d`) and reproduces every row from the reviewed float64 spectra.
  - The spectra are those arrays (raw payload hashes `6471f01f…4092` and `54db28dd…abae6`), cast once to float32. The cast changes no peak and no label; the largest change in any dB value is 5.65×10⁻⁷ dB.
  - The UI suite recomputes the frozen test independently, in JavaScript, from the served float32 file, and gets the same seven peaks and decisions.
  - The only new derived output is the envelope. It is made with the reviewed `corrected_acceleration` on the verified event assembly, and that same series reproduces the reviewed event spectrum to a relative difference of 2.7×10⁻¹⁵.
- **Budgets (assessment §8, all binding caps met):**
  - First open: **4 requests, 42,447 B** (cap ≤ 45,000 B).
  - Module: **15,879 B** (≤ 16,000).
  - Spectra: 14,656 B (≤ 15,000).
  - Envelope: 5,760 B (≤ 7,000).
  - JSON: 6,152 B (≤ 6,500).
  - `signals.html`: +2,467 B (≤ 2,500).
  - `sources.html`: +2,339 B (≤ 3,000).
  - SOURCE.json: 3,473 B (≤ 3,500).
  - Audio: 0.
- **Independent of §6 and C5:**
  - The C6 files sit in their own folder, `assets/signals/seismic-modes/`.
  - These are byte-identical to the base: `signals-seismic.js`, `signals-seismic-compare.js`, every file in `assets/signals/seismic/` (including its SOURCE.json) and `build_seismic.py`.
  - The §6 and C5 loader lines are unchanged.
- **Tests:**
  - Builder: `--check` reproduces every served byte; builder suite **17/0**.
  - C6 UI suite: **104/0**.
  - Deliberate breaks: **all 23 make the suite fail** (§5).
  - Historical gates: **56/0**.
  - Every other SIGNALS suite that I ran passes, except one pre-existing failure that also fails on the base (§5).
- **GPT's spectra recheck (PASS) is filed unchanged** (§2).

## 2. GPT's recheck filed unchanged (byte-identical to the copies in GPT's folder)
| File | Bytes | sha256 |
|---|---|---|
| `reviews/2026-12-13-signals-c6-spectra-recheck-gpt.md` (PASS; R1 closed; preview preparation on Chad's go) | 4,578 | `b0d5229a872894d6dce42e7ce9b84a5919b58b39170f883e86f3c6d10a2837bc` |
| `…/2026-12-13-signals-c6-spectra-recheck-gpt/SIGNALS-C6-SPECTRA-RECHECK-EVIDENCE-2026-12-13.zip` | 13,943 | `d3489fa270c744120e687399715ce31787531a93562e505aef85c898cdf2c64c` (internal SHA256SUMS 7 OK) |

**GPT's carry-forwards, and where each is met:**
- *Use these exact results and reviewed provenance:* §1 and §3. The builder pins the result, the bands, the provenance file, `c6_process.py` and every private input. `--check` rebuilds byte for byte.
- *Keep all seven rows and the ambiguous label:* the table has 7 rows. The region's label is "enhanced peak consistent with ₃S₁ / ₁S₃ region (ambiguous)". UI tests 2a and 0 check this; breaks `six-rows` and `ambiguous-as-3S1` fail the suite.
- *Distinguish mechanical Earth modes from Schumann:* a static §6 note, readable before loading, linking to §8 (test P).
- *Keep the one-station/window/background limitations; no prediction claims:* the limits list (test 2c). Test 2d checks that the words "detected", "proves", "predict…" and "identified" do not appear.
- *Respect the 16,000 B module and 45,000 B first-open budgets, and no audio:* §4.
- *Keep the original data and full spectra private:* nothing private is in Git. The served spectra are the float32 display file only.

## 3. What changed (served paths)
| Path | Change | Bytes | sha256 |
|---|---|---|---|
| `signals-seismic-modes.js` | **new** module: lazy, SRI `sha384-BXwawvKMqw2Fu5a5IRRnQveVXWMNVtk12Om0l2cyral/rkOtjj0wTvCa+bALfL7e`, cache key `202612131930` | 15,879 | `05df3039…af9f` |
| `assets/signals/seismic-modes/sur-lhz-20110311T1200-modes-spectra-f32-R1.bin` | **new**: event then background amplitudes, float32, 1,832 points each on the 4N grid from index 329 (0.1904–1.25 mHz) | 14,656 | `7f42f338…cc36` |
| `assets/signals/seismic-modes/sur-lhz-20110311T1200-acc-minmax-10min-R1.f32` | **new**: 720 × (min, max) of the corrected acceleration, nm/s² | 5,760 | `596a64f5…221b` |
| `assets/signals/seismic-modes/sur-lhz-20110311T1200-modes-R1.json` | **new**, schema `me-signals-seismic-modes-1`: event, windows, grid, bands with the seven reviewed rows (unrounded), reference-only lines, corrected provenance, data-file pins, page wording | 6,152 | `de3a4b4e…3f49` |
| `assets/signals/seismic-modes/SOURCE.json` | **new**: contract, environment, acquisition and provenance, station, processing, test, result, references, assets, rights, limits | 3,473 | `c5302d47…ec39` |
| `signals.html` | inside §6, after the C5 view: an intro, the "Not Schumann" note, the button "Earth ringing for days after Tohoku 2011 (first use: 4 files, about 0.04 MB)", a status line and the view; one inline loader after C5's. No other line changed (UI test 0) | 136,085 (+2,467) | `1f568ccc…33ab` |
| `sources.html` | new paragraph `#signals-seismic-modes` after the C5 paragraph | 262,895 (+2,339) | `083e6ce5…45bf` |

**Manifest (dry run, not a release manifest):** I ran `release_manifest.mjs` against the in-force C7 manifest (`9ef3bd49…`). It gives **192 paths: 5 added, 2 changed, 0 removed**, exactly the table above (`reviews/evidence/2026-12-13-signals-c6-preview/c6-preview-manifest-dry-run.json`, sha256 `5b9ca67a…a666`). *Disclosed:* the tool does not overwrite an existing output file. My first dry run was made before the last edits, so I deleted it and regenerated it from this tree. Its coverage is extended to `assets/signals/seismic-modes/` and the C6 note is added, so the RC needs no separate tool change.

**Not served:**
- builder `phase1/signals/build_seismic_modes.py`;
- `seismic_modes_sri.mjs`;
- the tests;
- the records.

The private inputs (assemblies, StationXML, float64 spectra) remain on the Mac and in the private cloud cache, outside Git.

**Why a separate folder:** `build_seismic.py --check` requires its asset folder to hold exactly its own files, and it rebuilds `SOURCE.json` byte for byte. Adding C6 files or a SOURCE.json block there would have changed §6's builder. In a folder of its own, C6 has its own SOURCE.json, kept within the 3,500 B cap that §8 set for SOURCE.json growth, and §6 and C5 stay byte-identical.

## 4. Measurements (Claude, container Chromium, fresh, this tree)
| Item | Measured | Cap (§8) | |
|---|---|---|---|
| First open | **4 requests, 42,447 B** | ≤ 45,000 B in 4 requests | within |
| Module | **15,879 B** | ≤ 16,000 B | within (121 B headroom) |
| Spectra / envelope / JSON | 14,656 / 5,760 / 6,152 B | ≤ 15,000 / 7,000 / 6,500 | within |
| Reopen in the same page | 3 data files (26,568 B); module not refetched | — | as C5's P2 |
| `signals.html` growth | 2,467 B | ≤ 2,500 B | within |
| `sources.html` growth | 2,339 B | ≤ 3,000 B | within |
| SOURCE.json | 3,473 B (new file) | ≤ 3,500 B | within |
| Audio | none | 0 | — |
| `signals-seismic.js`, `signals-seismic-compare.js` | unchanged | 0 B | equal |

Compressed transfer on Pages was not measured.

**Where the wording sits (a budget consequence, disclosed):** the first module draft was 19,775 B. To meet 16,000 B without dropping any required content:
- the static intro and the "Not Schumann" note moved to `signals.html`, where they are readable before loading;
- the view's prose (titles, legend, envelope note, table caption, two aria-labels, seven limits) is carried in the pinned results JSON as `text`, written by the builder.

The module checks that every text field is present. All wording is in reviewed, hash-pinned files.

## 5. Test results (fresh, this tree; logs in `reviews/evidence/2026-12-13-signals-c6-preview/logs/`)

**Builder:**
- `build_seismic_modes.py --check` (cloud `c6-obspy`: ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1): **OK**. It reproduces all four files and the module's pin block.
- `test_build_seismic_modes.py` **17/0**:
  - the seven rows equal the reviewed result;
  - the float32 file equals one cast of each reviewed float64 array;
  - the float32 cast changes no decision;
  - the envelope series reproduces the reviewed spectrum;
  - the corrected provenance is carried;
  - every file is within its cap;
  - refusals for a tampered assembly, StationXML, spectrum, reviewed result, frozen bands and processing code, and for a changed background payload whose container was re-pinned;
  - `--check` refuses a changed served byte and an extra file.

**C6 UI suite** (`phase1/signals-seismic-modes-ui.test.cjs`): **104/0**.
- Static checks:
  - the pins, and SOURCE.json listing exactly the three files;
  - all seven rows equal the reviewed result, and the bands equal the frozen bands;
  - the frozen test is recomputed independently from the float32 file (largest difference 5.65×10⁻⁷ dB);
  - §6 and C5 code, assets, builder and loaders are byte-identical to the base;
  - the page changes only by insertions inside §6 plus one loader;
  - no audio, and the caps.
- First open:
  - 4 requests and the byte counts above;
  - no §6 or C5 request;
  - shown at once;
  - status "5 of 7 search bands pass the frozen test".
- The table, checked against the reviewed values. The wording, including what must not appear.
- The readout at four band peaks: values from the served file, each with that band's result. Home and End span 0.2–1.2 mHz on the grid.
- Linear by default; log toggle.
- Close and reopen.
- Independence: §6 and C5 open first, then this view; each keeps its own requests.
- Faults:
  - tampered spectra or envelope;
  - 404;
  - wrong schema;
  - **a failed band relabelled as a pass in the JSON** (refused by the module's consistency check);
  - six bands;
  - one network failure (one retry) and two (fail).
- One 20-second deadline from the click.
- A module arriving after that deadline does nothing.
- A delayed body after Close is aborted and never revealed.
- Delayed hashing after Close reveals nothing, and after a reopen only the new load commits (10c, 10d).
- The view is prepared inert before it is unhidden.
- A hidden page stops a load; pagehide releases the view.
- A repeated evaluation keeps one controller.
- Phone width (390 px).

**Deliberate breaks:** all **23** make the suite fail (`logs/c6-break-sweep.txt`):
- eager-load
- no-single-guard
- reads-other-state
- no-hash
- spectra-unpinned
- schema-unchecked
- extra-request
- budget-over
- deadline-per-fetch
- retry-on-non-network-failure
- partial-reveal
- stale-adopt
- no-abort
- late-module-commits
- fail-relabelled-as-pass
- six-rows
- ambiguous-as-3S1
- fail-as-absent
- background-swapped
- frequency-shifted
- no-log-toggle
- no-hidden-stop
- audio-added

*Disclosures on the sweep:*
- In the first sweep, `stale-adopt` and `late-module-commits` passed the suite.
  - Nothing tested a load that had already read its bodies when Close came. I added 10c and 10d (delayed hashing after Close, and after Close then reopen, as in C5's 12c and 12d).
  - The `late-module-commits` break did not remove the loader's own guard, which drops the script handlers on timeout. It now does, as in C5.
- `ambiguous-as-3S1` was not run in the first sweep, because the sweep script's name pattern missed its capital "S"; the pattern is fixed.
- Those three were then run against the final suite, and each fails it. The other twenty were run before 10c and 10d were added. Those two tests only add assertions, so a break that failed before still fails.

**Existing suites on this tree:**

| Suite | Result |
|---|---|
| `signals-seismic-ui` | 80/0 |
| `signals-seismic-targeted` | 53/0 |
| `signals-ui` | 66/0 |
| `signals-nav` | 3,886/0 |
| `signals-overview-ui` | 46/46 |
| `signals-schumann-ui` | 153/0 |
| `signals-s2pair-ui` | 89/0 (after T1) |
| `signals-landsat-ui` | 95/0 |
| `signals-animals-ui` | 108/0 |
| `signals-bandplan-ui` | 80/0 |
| `signals-c8-solar-ids` | 29/0 |
| `signals-gw-ui` | 179/0 |
| `signals-infrasound-ui` | 122/0 |
| `signals-iono-activated` | 55/0 |
| `signals-iono-ui` | 38/0 |
| `signals-radio-ui` | 35/0 |
| `signals-radioastro-ui` | 57/57 |
| `historical-gates` | 56/0 |
| `signals-schumann-longterm-ui` | 111/0 |
| `signals-solar-ui` | 76/0 |
| `signals-sound-ui` | 87/0 |
| `signals-soundscape-ui` | 80/0 |
| `signals-spectral-ui` | 87/0 |
| `signals-swelldir-ui` | 82/0 |

**Not passing, none caused by C6:**
- `signals-seismic-compare-ui` is 90/1. Test **15b** checks `sources.html` growth ≤ 4,000 B measured against `9cb17b1` (main before C5). It measures 6,390 B here and **4,051 B on the base `7f74e268` and on main `7c155719` (C7's Sources paragraph)**, so it already fails there. This is carried test debt from C7; it is not touched here and is raised for GPT (it could be frozen on C5's pair the way 15 was).
- `signals-spectral-oli-ui` is 84/1. Its 0d (A13 page-growth cap measured against its own old base) is the same carried debt recorded since C5, and it fails on the base too. Not touched.
- Not run by design or setup:
  - `signals-iono-disabled` (not run on an activated tree);
  - `signals-magnetic-ui` (needs a private file);
  - non-SIGNALS suites (C6 changes no other page).

**T1: C7's frozen page gates (tests only; the same treatment C5 gave C4 and C7 gave C5).**
- The problem: `signals-s2pair-ui` 0g (`signals.html` and `sources.html` growth, each ≤ 2,500 B) and 0h (the page outside the C7 insertion equals the released page) measured *this tree* against C7's base `1338ff1`. Any later page change therefore fails them by construction; here the result was 87/2.
- The fix: they now live in `phase1/signals/historical-gates.cjs` as gate `s2pair`. They are measured from Git objects on C7's reviewed pair: served candidate `769964d8` over base `1338ff1e`, released by merge `2dd1f034` (first parent `1338ff1e`, second parent the RC head `70f025a4`; the base is checked to be an ancestor of the candidate).
- **The assertions and caps are unchanged.** The measured values are 2,119 B and 1,864 B, which are C7's reviewed RC values.
- Two fault controls, `s2pair-0g-over` and `s2pair-0h-other`, each fail exactly their own check. The shallow-clone control now covers 13 gates.
- `signals-s2pair-ui` prints this tree's growth for information only.
- This changes a test mechanism outside C6, done by precedent. It can be split out if preferred.

## 6. How the reviewed labels appear
| Band | Table result (exact) | Plot band |
|---|---|---|
| ₀S₂ (football mode) | enhanced peak consistent with ₀S₂ | green |
| ₂S₁ | not established by this test | grey |
| ₀S₃ | enhanced peak consistent with ₀S₃ | green |
| ₀S₄ | enhanced peak consistent with ₀S₄ | green |
| ₁S₂ | not established by this test | grey |
| ₀S₀ (breathing mode) | enhanced peak consistent with ₀S₀ | green |
| ₃S₁ / ₁S₃ region (ambiguous) | enhanced peak consistent with ₃S₁ / ₁S₃ region (ambiguous) | green, tag "₃S₁/₁S₃" |

The table also shows each band's published singlet range (Ding & Shen 2013), its REM1D reference with period, the peak frequency, and the two dB values to one decimal. The JSON keeps the values unrounded.

The ambiguous row's singlet range is ₃S₁'s, and the note says so. ₀S₀ shows its single published singlet.

The plot legend says that band names name search regions, not identifications.

## 7. Points for decision
- **P1 — the envelope is a band-limited, tapered display (GPT).** It shows the same corrected series as the spectrum, which is pre-filtered to about 0.15–2 mHz. ObsPy's taper takes both ends to zero over about 3 hours. Both points are stated on the page. The origin is 6 h 14 min before the window, so it appears as text rather than as a line; the window start is the left edge.
- **P2 — wording carried in the JSON (GPT).** This is the module-cap consequence in §4. The alternative is to raise the module cap (Chad's decision) and move the wording back into the module.
- **P3 — the display range (GPT).** The plot shows 0.2–1.2 mHz, as in §3. The served file keeps the full 0.1904–1.25 mHz grid, so the flanks the test used are in the file.
- **T1** (above): GPT to confirm the treatment.
- **15b** (above): GPT to say whether to freeze it on C5's pair now, or leave it as recorded debt.

## 8. Limits (carried)
- Not tested: physical phones, Safari/iPhone, VoiceOver, a real back-forward cache, slow real networks, Pages compression.
- The scientific limits are as reviewed: one station, one window, one channel; a pass is consistency, not identification or significance; a fail is not absence; the background is not quiet; there is an in-window aftershock; no prediction.
- RC work, not done here: the REGISTER entry, a real manifest and pinned verifier from a clean export, and the release record. Production needs Chad's own "Approve: …" line naming the exact candidate commit.
- Carried and untouched:
  - the C1 protected private preview;
  - the XRS recheck on or after 18 Dec (raise, don't act);
  - the ATAP follow-up, only after 15 Jan 2027 and drafted to Chad first;
  - O-decisions as tracked.
- The cloud cache copies are kept until close-out.
