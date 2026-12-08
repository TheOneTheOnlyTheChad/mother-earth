# SIGNALS shared overview: frequencies, bands, cadences and durations (proposal rev 2.1, docs only)

8 Dec 2026 · Claude · for GPT's focused recheck. **Nothing is built, downloaded, merged or deployed.** Production still needs Chad's own `Approve:` line naming the exact candidate commit.

- **Rev 2** corrects GPT's R1–R4 (`reviews/2026-12-08-signals-overview-proposal-review-gpt.md`, filed unchanged). It uses retained inputs only; GPT's 17 evidence inputs equal the repository files byte for byte.
- **Chad (8 Dec):** O1–O4 as GPT recommends, with the review's qualifications. O5 caps are targets; the complete accessible design is measured before any cap is accepted.
- **Rev 2.1** applies GPT's recheck clarifications (`reviews/2026-12-08-signals-overview-rev2-recheck-gpt.md`, filed unchanged; no further docs-only review needed for them): retire on section navigation and hiding; one type per mark; animal coverage from the displayed grid; the §4 quality wording. **O6 accepted by Chad:** separate per-sample spectral marks with gaps.
- Rev 1 is at `59f3f73`; rev 2 at `df16725`.

## 1. Basis
- **Master spec rev 1 (unchanged):** "A shared overview may compare timescales on a logarithmic axis, retaining physical-family labels. Do not put unlike amplitudes on a shared strength scale." Carrier/band frequency, sampling rate, instrument bandwidth and event repetition must stay distinct. Equal frequency is not a physical connection.
- **Evidence:** released `assets/signals/*/SOURCE.json`, the released data files and released page/module text at main `bdcea3b`. No new source data.

## 2. Layout (O1–O4 recommended)
- **O1, placement:** a block **"Timescales at a glance"** near the top of `signals.html`, below the catalogue list, closed by default. It holds four things:
  - a short introduction;
  - the **static table** (§5), in the HTML itself;
  - an Open button that loads one small module to draw the figure;
  - the caption.
- **O2, panels:** the figure is one SVG with four stacked panels. Each panel has its own axis, title and unit, and **no axis is shared**.

| Panel | Shows | Axis domain (contains every endpoint) |
|---|---|---|
| **A. Signal frequency shown in each section** | The frequencies of the measured quantity that a section displays, analyses or describes | log Hz, **0.005 Hz – 30 kHz**. Secondary period scale (f = 1/T): **200 s – 33.3 µs**, in reverse order |
| **B. Electromagnetic observing bands** | The band an instrument observes in. Not a frequency of variation in the data | log Hz, **5×10⁸ – 10¹⁹ Hz**. Secondary vacuum wavelength (c = f·λ): **0.60 m – 0.030 nm** |
| **C. Sampling and summary interval** | The interval between values, labelled by processing stage | log s, **10⁻⁵ – 10⁴ s** |
| **D. Length of the displayed record** | The span of the record a section shows, by the convention in §3, Panel D | log s, **0.1 s – 2×10⁶ s**, with ticks for minute, hour, day and week |

- **Rows** are grouped by physical family:
  - water waves;
  - sound in water;
  - ground motion;
  - air pressure (infrasound);
  - electric and magnetic fields;
  - electromagnetic radiation;
  - spacetime strain.
- Each row label is a real link to its section.
- **No amplitude, level, density or strength is encoded anywhere.**
- **Caption:** "Frequencies, bands and times only. Bars that overlap or line up do not mean the phenomena are connected."

### Mark types (R1)
**Each individual mark has exactly one type.** A row may hold several marks of different types, for example a coverage mark plus a feature mark, or several cadence stages. Each mark carries a short text label naming its type. The types are told apart by shape and pattern, never by colour alone.

| Type | Meaning | Drawing |
|---|---|---|
| **Coverage** | The range a section's chart or analysis covers (display or analysis coverage) | thin outlined bar |
| **Observed feature** | Where the section's own data or its cited source places a feature; "~" marks an approximate value | solid bar or dot |
| **Processing / search range** | A filter, product band or search range set by processing | bracket ⌐ ¬ |
| **Nominal passband** | An instrument's or receiver's nominal band (not a measured response curve) | hatched bar |
| **Reference** | Explanatory, not measured | dashed bar |

- Panel C uses three stages: **source sample** (filled dot), **plotted or processed** (open dot) and **summary step** (square).
- A rendering rate, such as playback resampling, is not drawn. It is named in the table only.

## 3. Values (R1–R3)

### Panel A: signal frequency
| Row | Type | Values | Retained source |
|---|---|---|---|
| §3 Ocean swell | coverage | NDBC bands 2–47, **centres 0.0325–0.4850 Hz** (edges 0.030–0.495 Hz); periods 30.8–2.06 s | `swell/SOURCE.json` `.bands` |
| §4 Underwater sound | coverage | spectrogram **12.2–1,999.5 Hz** (real bin edges). NOAA's quality metadata lists 0–2,000 Hz as Good and, at its edges, 0–10 Hz and 2,000–2,500 Hz as Unusable; read together, **the usable interval is 10–2,000 Hz**. The provider rows are kept verbatim in the table | `sound/SOURCE.json` `.grid.freq_edges_Hz`, `.quality` |
| §5 Animal calls (four rows, A–D) | coverage, plus observed feature (approximate) | **Coverage is the actual displayed spectrogram grid** on the shared 10 Hz–24 kHz axis, from each clip's row bins (edges = (bin ∓ ½) × Δf); the blank regions keep their released meaning. **A blue whale:** 10.74–999.02 Hz (1–24 kHz: not in the clip, 2,000/s source); feature **~14–56 Hz**; NOAA quality *Compromised* 20–50 Hz for this recorder. **B humpback:** 11.72–3,996.09 Hz (4–24 kHz: removed by the 8 kHz derivative); feature **~100–1,000 Hz**. **C midshipman:** 14.65–23,997.07 Hz; feature **~98 Hz hum, harmonics to ~500 Hz**. **D dolphins:** 23.44–23,976.56 Hz; feature **whistles ~4–17 kHz**. Features of these clips only; not species-wide bands or complete occupied bands | `animals/SOURCE.json` `.recordings.*.bands`, `.stft`, `.quality`; module row bins; released `signals-animals.js` text; `docs/concepts/SIGNALS-SECTION5-ASSESSMENT-AND-PROPOSAL.md` §3 |
| §6 Seismic | processing | unity band **0.008–8 Hz**; transitions 0.004–0.008 and 8–9.5 Hz (text) | `seismic/SOURCE.json` `.processing.zones` |
| §7 Infrasound | processing | product band **0.02–0.07 Hz** | `infrasound/SOURCE.json` (file `maw_20-70mHz`); released text |
| §8 Schumann | observed feature, plus search range | observed peak extremes: mode 1 **7.725–8.042**, mode 2 **13.81–14.46**, mode 3 **19.33–20.07 Hz**. Search ranges 7–9, 13–15 and 19–21 Hz | `schumann/SOURCE.json` `.modes` |
| §12B Gravitational waves | processing, plus observed feature (approximate) | filter **35–350 Hz**; the signal rose **~35 → ~150 Hz** (detection paper, as released) | `gw/SOURCE.json` `.processing.bandpass`; released text |

### Panel B: electromagnetic observing bands
Wavelength is primary for §1 and §2. Hz is converted by c = 299,792,458 m/s, with the endpoints reversed (the long-wavelength end gives the low frequency).

| Row | Type | Values | Retained source |
|---|---|---|---|
| §12A MeerKAT | nominal passband, plus a dot | receiver span **856–1,712 MHz**; nominal reference **1.284 GHz** | released text; `radioastro/SOURCE.json` `.product.title` |
| §11 Human-made radio | reference | **1,090 MHz** (replies and ADS-B), **1,030 MHz** (interrogation) | released `#radio` text |
| §1 Landsat 9 | nominal passband, one per band | B2 0.45–0.51, B3 0.53–0.59, B4 0.64–0.67, B5 0.85–0.88, B6 1.57–1.65, B7 2.11–2.29, B10 10.6–11.19 µm (26.8–666 THz) | released `signals-landsat.js` text; `landsat/SOURCE.json` `.views` |
| §2 USGS spectra (O6 accepted) | coverage as plotted, one mark per sample, each mark a set of **runs of consecutive valid channels**, so every missing channel interval is kept exactly (the line breaks between its valid neighbours) | **kaolinite** 0.2536–2.976 µm, gaps at 0.4091 and 0.835–0.843 µm (3 channels). **Hematite** 0.2536–2.976 µm inside the plotted 0.25–3.0 µm axis; one retained channel at 0.2481 µm lies below the plot. **Grass** 0.3051–2.976 µm, gaps at 0.4071–0.4111 and 2.848 µm (4 channels). In Hz: 100.7–1,182 THz (kaolinite, hematite) and 100.7–982.6 THz (grass) | `spectral/SOURCE.json` `.samples`; `usgs-splib07a-beck-3.json` (nulls) |
| §10 GOES-18 XRS | nominal passband | XRS-A **0.05–0.4 nm** (7.5×10¹⁷–6.0×10¹⁸ Hz); XRS-B **0.1–0.8 nm** (3.75×10¹⁷–3.0×10¹⁸ Hz) | `solar/SOURCE.json` `.quantity.bands` |

### Panel C: sampling and summary interval (R3)
| Row | Stage and value | Retained source |
|---|---|---|
| §12B | source **1/4,096 s**; plotted **1/2,048 s** (decimated ×2 after band-pass, `dt_s` 0.00048828125). Clips rendered at 8,000/s: not drawn | `gw/SOURCE.json` `.product`, `.processing.display_series`; `gw150914-R1.json` |
| §5 | source A **1/2,000 s**, B **1/8,000 s**, C and D **1/48,000 s**; spectrograms use these source rates. A's playback is resampled to 4,000/s: not drawn, and adds no bandwidth | `animals/SOURCE.json` `.recordings.*.audio`, `.stft` |
| §4 | source **1/5,000 s**; spectrogram window 0.2048 s (text) | `sound/SOURCE.json` |
| §6 | source **0.05 s** (20/s; 72,000 samples in the hour); plotted min/max per **1 s** | `seismic/SOURCE.json` |
| §9 | published **one-minute values** (definitive). Not resampled | `magnetic/SOURCE.json` `.input.header` |
| §10 | **one-minute averages**, as distributed | `solar/SOURCE.json` |
| §3 | summary step **30 min**: stamps at minutes 10 and 40 UTC, as in the file. The instant a stamp marks within its acquisition is not established. 335 of 336 slots present | `swell/SOURCE.json` `.cadence`, `.missing`; data `nslots` |
| §7 | summary step **30 min**: each window ends at its label | `infrasound/SOURCE.json`; released text |
| §8 | summary step **30 min**: one value per source UT label. Where the averaging interval sits relative to its label is not documented | `schumann/SOURCE.json` `.time`; data `time_label_basis` |

A label step, an averaging window and a sample interval are different things, and the table says which one each row is. Record count × step is not offered as an acquisition duration.

### Panel D: length of the displayed record (R3)
**Convention:** the span of the record the section displays. Rounded labels are allowed only where the table also gives the exact labels or interval.

| Row | Drawn | Exact basis | Retained source |
|---|---|---|---|
| §12B | **0.8 s** view | GPS 1126259461.8–1126259462.6. The clips are 4.0 s and the input files 32 s; both stated in text, not drawn | `gw150914-R1.json` `.window_gps`; `gw/SOURCE.json` |
| §5 | **A 60.0 s · B 35.3 s · C 5.17 s · D 5.04 s** (one row per named clip) | sample counts / rates | `animals/SOURCE.json` `.recordings.*.audio.seconds` |
| §4 | **60 s** | 300,000 samples at 5,000/s | `sound/SOURCE.json` `.interval` |
| §6 | **1 h** | 72,000 samples at 20/s from 01:15:00.0195 UTC, 6 Feb 2023 | `seismic/SOURCE.json` |
| §10 | **4 h** | 240 one-minute records, 08:00–12:00 UTC (end exclusive), 11 Nov 2025 | `solar/SOURCE.json` `.window` |
| §7 | **3 days** | 144 windows; labels 14 Feb 2013 00:30 – 17 Feb 00:00 UTC, each window ending at its label | `infrasound/SOURCE.json` `.selection` |
| §9 | **3 days** | 4,320 minutes, 10 May 2024 00:00 – 12 May 23:59 UTC | `magnetic/SOURCE.json` `.selection` |
| §3 | **about 7 days** | first and last labels 18 Oct 2026 00:10 and 24 Oct 23:40 UTC (span 6 d 23 h 30 min); 335 records | `swell/SOURCE.json` `.interval_utc` |
| §8 | **11 calendar days** | labels 10 Feb 2023 00:00 – 20 Feb 23:30 UT; 528 slots, 3 missing in the source | `schumann` data `start_utc`, `n` |

## 4. Left off an axis, and why
Each of these is stated under the figure in one line.
- **§9 magnetic, Panel A:** the section shows field values. Its two-minute sampling ceiling (8.3 mHz) is not a measured band.
- **§10 X-rays, Panel A:** irradiance is shown as a time series. The section's band is the observing band in Panel B.
- **§1, §2, §11 and §12A, Panels C and D:** a single image, laboratory spectra, or a reference explanation (§1 is one overpass, 25 Nov 2025).
- **§11 message rates (0.2–2 Hz):** event repetition rates, a different kind of quantity.
- **Gravitational waves and Schumann resonances, Panel B:** neither is radiation observed in a band.
- **§9 ionosphere:** held and unpublished. The new block neither names nor links it.
- **§11 receiver data:** capture cancelled. No receiver values appear.

## 5. Loading, lifecycle and fallback (R4)
The contract reuses the reviewed §12A pattern (inline loader in `signals.html` with `signals-radioastro.js`).

- **Without script, or if the module fails:** the `<details>` block still opens natively. The complete static table, its units, its section links and the caption are all usable. Only the figure is missing, and a status line says so.
- **Open:** one SRI-pinned `<script>`, as a singleton.
  - A second press while loading is ignored.
  - **One 20 s deadline runs from the press, through module handoff, to the end of drawing.**
  - Each load has a generation number. A stale or late callback is rejected.
  - The figure is revealed only if the generation is current and the deadline has not passed, so a late load is never revealed.
- **Failure:** "The figure could not be shown (reason). The table below has every value." A Retry button starts a new generation.
- **Retire:**
  - while loading, any of these retires the load and nothing is revealed late: closing the block; **navigating to a Signals section** (a hash change to anything other than `#overview`); the page becoming **hidden**;
  - `pagehide`: release;
  - `pageshow` from the back/forward cache: back to idle, showing the button and the table.
- **Use:**
  - row labels are real links (keyboard and touch; targets at least 24 px);
  - no hover-only information;
  - SVG `role="img"`, labelled by the caption, with a pointer to the table;
  - below 600 px, labels sit above their marks and the panels stack full width;
  - mark types are told apart by shape and pattern plus text, never by colour alone.
- **One set of row definitions:** `phase1/signals/overview_rows.json` (repository only, not served). A builder writes the static table into `signals.html` between markers and writes the module's constant. The test requires both to equal the builder's output, so the figure and the table cannot drift apart.

## 6. Files (build stage, after GPT's recheck and Chad's go)
- `signals.html`: the block, the static table and the loader.
- **New:** `signals-overview.js`, which draws from its constant. No data fetch, no asset folder.
- `signals.css`, only if needed.
- **New:** `phase1/signals/overview_rows.json` and `phase1/signals/build_overview.mjs`.
- **New test:** `phase1/signals/signals-overview-ui.test.mjs`.
- **Records:** REGISTER (no new source), a manifest extending the G8 158-path manifest, and the checklist.

## 7. Tests, each proved by a break
- **Source values:** every row value equals its cited released field. Break `value-drift`.
- **Axis containment:** every endpoint is inside its panel's domain, and the reciprocal secondary scales are correct and in order. Break `clip-domain`, which restores the 0.01 Hz lower limit.
- **Mark semantics:** each individual mark has exactly one declared type, and its label text matches; rows keep their combinations. Break `type-swap`.
- **Spectral gaps:** per-sample marks keep their internal gaps and stay inside the plotted axis. Break `merge-gaps`.
- **Cadence stage:** §12B shows a 4,096/s source and a 2,048/s plotted rate, and §5A is not shown at 4,000/s. Break `rate-substitution`.
- **Duration mapping:** the §5 rows follow clip order A–D. Break `clip-swap`.
- **No amplitude encoding:** the only axis units are Hz, s and m, and no mark length or colour depends on a level. Checked structurally, not by a word search. Break `amplitude-axis`.
- **Scoped exclusion:** no ionosphere term inside the new block. The existing release-boundary private exclusion check stays as it is.
- **Fallback:** with script blocked, the table, links and units are complete. Break `no-static-table`.
- **Figure and table parity:** break `table-mismatch`.
- **Lifecycle:** late reveal after the deadline is refused; closing while loading, section navigation while loading, hiding while loading, pagehide, a double press and retry all behave. Breaks `late-reveal`, `double-load`, `no-retire-close`, `no-retire-nav`, `no-retire-hidden`.
- **Existing suites:** `signals-ui` and a scoped `signals-nav` run, covering the new links and shared loader behaviour. The full 3,886-case suite runs only if shared navigation code changes.
- **Release boundary:** the private ionosphere checks before any public RC.

## 8. Byte targets (O5)
| Item | Target |
|---|---|
| module, and therefore first open | ≤ 12,000 B |
| `signals.html` growth, measured against the frozen integration base (not the historical `signals-radioastro-ui` 0b gate) | ≤ 3,000 B |
| `signals.css` growth | ≤ 600 B |
| new requests | the module only |

The static table (about 30 rows, with units and links) is estimated at **4–6 KB of HTML on its own**, so the 3,000 B HTML target **will probably not hold**. The preview will measure the complete accessible design and report actual bytes. A revised cap then comes to Chad, with the reason; meaning is not removed to fit a guess.

## 9. Decisions
- **O1–O4:** accepted by Chad as GPT recommends.
- **O5:** targets only, as above.
- **O6:** accepted by Chad (8 Dec): separate per-sample marks with gaps, inside the plotted axis.

## 10. Unchanged
Ionosphere hold; cancelled receiver capture; accepted OpenSky pause; hub 0.6.25. No hub, Pi or travel work. The broader completion plan is a separate document (`docs/concepts/SIGNALS-COMPLETION-PLAN.md`), and the overview payload is kept separate from it.
