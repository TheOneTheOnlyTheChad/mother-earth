# SIGNALS section 8, Schumann resonances: assessment and bounded proposal (rev 1, for GPT's review)

4 Dec 2026 · Claude · docs only, nothing built. Times are UTC clock readings from tool output (SAST = UTC + 2).

- **Brief (Chad's go, 4 Dec):** a bounded docs-only assessment of the historical Nagycenk measurements in master spec §8, starting from Zenodo record `13220677`. Establish dataset/version, licence, provenance, measured versus modelled files, mode definitions, units, timestamps and time zone, cadence, aggregation, quality flags and gaps. Propose one historical measured example centred on peak-frequency series. Amplitude only if its definition and units are verified. Keep summary series apart from raw waveforms and spectra; no spectrogram made from peak-frequency columns; no live feed; any cavity diagram labelled illustrative. Small bounded sample, announced first; no whole-dataset acquisition, account, provider contact or build.
- **Evidence folder:** `reviews/evidence/2026-12-04-signals-schumann-assessment/` (`analyse_schumann.py`, `schumann-assessment-results.json`, `delivery-and-retrieval.json`).
- **Retained sample:** Mac `_source-data/signals-schumann/` (not in git; source data stays on the Mac as in earlier sections).

## 0. Bottom line

- **Source is clean and open.** Zenodo record `13220677` is **version 2.0** (the latest of two; v1.0 lists no files), dataset "Modeled and measured SR frequency data (Ez, NCK, Hungary)" by Sátori, Bozóki and Prácser (HUN-REN Institute of Earth Physics and Space Science), **CC BY 4.0**, 14 files, 278,161 B. It is the data record cited by Sátori et al. 2024, JGR Atmospheres 129, e2024JD041455.
- **Measured and modelled files are separate by name and by the record's own text.** `model_f1/f2/f3.txt` are schupy model outputs (peak frequency against source–observer distance). The `NCK_*` files are measurements. The model files were not downloaded and are not proposed.
- **Retained:** 8 measured files (172,848 B) plus the record's metadata export (22,180 B), each MD5 equal to Zenodo's listed checksum, SHA-256 recorded.
- **Recommended example (D1): 10–20 February 2023, the first three Ez modes' peak frequencies at Nagycenk, one value per 30 minutes in UT, 528 slots per mode,** three stacked line panels each with its own Hz axis. The source marks **3 missing slots** (19 Feb, 18:30, 19:00 and 21:30 UT, written `nan` in all six files); they are shown as breaks.
- **Amplitude is not proposed (D2).** Neither the record nor the paper (as read, §1) gives amplitude units or a definition beyond "amplitude" from complex demodulation, and the WMO variable is a power spectral density (pT² Hz⁻¹ / V² m⁻² Hz⁻¹), a different quantity. The amplitude files are retained only as evidence of that check.
- **What this is not:** not raw waveforms, not spectra, not a spectrogram, not live, not global (one station). No health, mood or consciousness claims.
- **Delivery:** Zenodo served identical bytes but slowly (6.2–17.9 s per 5.7 KB file) and its record API answered HTTP 500 once after a 200. A pinned static derivative is therefore the only sensible route; a candidate JSON in a draft format measured **9,563 B (2,411 B gzip)**.
- **Not done and disclosed:** the paper was read through a summarising fetch only (discovery level); the half-hour label convention (start or centre) is not stated in the source; the 1996 file has no time column; the long-term file carries no per-month counts. Details in §11.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Documentation read | Master spec §8, access-audit row "Nagycenk/Zenodo", shared implementation contract, chunk order. Zenodo record page metadata via the API (raw JSON, description read in full, including the method text). WMO OSCAR variable page (summarising fetch). Sátori et al. 2024 via its open NSF PAR copy (**summarising fetch only**; see §11). |
| Responses read | Zenodo `/api/records/13220677` (200, 06:39:47 UTC; 500 at the later delivery check), `/versions` (2 versions). |
| Bytes fetched | With Chad's "yes download": 8 measured files + record export via Chad's Chrome into Downloads (06:43:14–06:44:19 UTC), copied to `_source-data/signals-schumann/` (06:44:52 UTC). Re-fetch of the 3 frequency files + export for the delivery measurement (06:47:26–06:48:34 UTC), same approved files, not retained again. |
| Data parsed (cloud workspace, Claude Science compute; staged read-only copies from the Mac) | All 8 files parsed in full by `analyse_schumann.py` (standard library); every token checked against the format `d.ddde±dd` or `nan`. |
| Derivative validated | A candidate JSON for the recommended example was generated in memory and checked equal to the source values (528 per mode, 3 nulls each). **Not written to the site; not a build.** |

## 2. Retained sample (Mac `_source-data/signals-schumann/`)

| File | Bytes | MD5 (= Zenodo) | SHA-256 |
|---|---|---|---|
| `NCK_f1_2023_02_10-20.txt` | 5,662 | `1d2417b6146266aa4168aa4c71a11818` | `62b793fc25918a7f532e93c037cacc74446fac556cabecfb139f5bac1b5a6db6` |
| `NCK_f2_2023_02_10-20.txt` | 5,662 | `a440d20d0155a8a84637d5180972d7de` | `20569ad6764b8318c7fc52e787e5e76d07c2a1223f6c91a72debf4d9ee76d2c8` |
| `NCK_f3_2023_02_10-20.txt` | 5,662 | `4dd4bf3f42fdfb1964ff869a177f65d9` | `b38c4174240ef9c4cf1a9d9a95bde25f46fec8173ee8bd7529c46a9558884c5e` |
| `NCK_a1_2023_02_10-20.txt` | 5,662 | `bca33ac10b17a142fd6beeb4f3a25df5` | `c662474cebf80821da39dac77aff94b08a862c90ddcd76e119e8ec261af9a7b9` |
| `NCK_a2_2023_02_10-20.txt` | 5,662 | `55d680eaafeb508d1c3792f9635dea84` | `39e363bd2dcfcf90918de6b0942a7a3db40e9fc63b385a8a1e15d53528e4bfc3` |
| `NCK_a3_2023_02_10-20.txt` | 5,662 | `978abb3c9181b654aa001ca0e29f210c` | `9a9592be42543c7bc8f55a5c184c35361c3b6477ac5bc85446a612c9808ab030` |
| `NCK_f1_1994-2014.txt` | 62,894 | `32a11369a58ad42a5848176b6d11211d` | `2e8bf7bfe41c5f7f470b33f178d415bb9e910c97ba59774f6caca5b811fad991` |
| `NCK_f1_1996_03_05-10.txt` | 75,982 | `ad4c0cfc2ce929006b2a0448e41736a2` | `3a33385048e89fbf020308dfe85ea06b5d5b9d9d56e4d61c3b50bf28259c2116` |
| `zenodo-13220677-export.json` (Zenodo's `/records/13220677/export/json`, saved by Chrome as `13220677.json`) | 22,180 | — | `1268154b5b514fb56c1780b27e6e870f2911d62456b6289f626288b8579a6e08` |

- Data 172,848 B; with metadata 195,028 B. `SHA256SUMS` and `MD5SUMS` sit beside the files. The export JSON's own file list also carries the 8 MD5s, and the script checks them.
- **Not acquired:** `model_f1.txt` (7,579 B), `model_f2.txt` (8,764 B), `model_f3.txt` (8,786 B), `NCK_f2_1994-2009.txt` (47,954 B), `NCK_f3_2000-2009.txt` (30,026 B), `NCK_f1_ENSO.txt` (2,204 B): 105,313 B.
- **Downloads copies** (and Chrome's duplicate `NCK_f1_2023_02_10-20 (1).txt`, byte-identical) are still in Downloads; they go at close-out after a byte comparison, as in section 2.

## 3. Source, version and access (checked 4 Dec 2026)

- **Record:** DOI `10.5281/zenodo.13220677`; concept DOI `10.5281/zenodo.11064817` (resolves to the latest version). Created 2024-08-05T10:02:43Z; record metadata updated 2026-04-30T13:21:50Z; `is_last` true. The 8 retained files' MD5s equal those in both the API response (06:39 UTC) and the export, so the files under v2.0 are the ones listed.
- **Access:** open, no login, no key, no account. CORS `*` on the file endpoints. Gzip transfer encoding; no `Cache-Control` header.
- **Routes from this setup:** the cloud workspace and the Mac shell cannot reach Zenodo; the browser pane can read it; the Chrome extension's navigation did not complete this session; Chad's Chrome (driven through Control Chrome) downloaded all files. Recorded in `delivery-and-retrieval.json`.
- **Rebuild check:** re-read the record's file list and MD5s before any rebuild and yearly (REGISTER), as for ScienceBase in section 2.

## 4. Rights, attribution and citation

- **Licence:** CC BY 4.0 (record `rights` id `cc-by-4.0`, "Creative Commons Attribution 4.0 International"; same on v1.0). Reuse and redistribution, including a reformatted derivative on a public page, are allowed with attribution and an indication of changes.
- **Proposed credit (page and Sources):** "Schumann-resonance peak frequencies measured at the Széchenyi István (Nagycenk) Geophysical Observatory, HUN-REN Institute of Earth Physics and Space Science. Data: Sátori, G., Bozóki, T., Prácser, E. (2024). Modeled and measured SR frequency data (Ez, NCK, Hungary), version 2.0. Zenodo. https://doi.org/10.5281/zenodo.13220677. Licence CC BY 4.0. Values reformatted by Mother Earth (text to JSON); numbers unchanged."
- **Paper to cite for method and context:** Sátori, G., Bozóki, T., Williams, E., Prácser, E., Mátyás, H., Albrecht, R. I., & Beltran, R. P. (2024). How do Schumann resonance frequency changes in the vertical electric field component reflect global lightning dynamics at different time scales? J. Geophys. Res. Atmos., 129, e2024JD041455. https://doi.org/10.1029/2024JD041455.
- **No provider contact** is needed for this route. The record lists a contact address; it is not copied into the repo (no personal contact data rule) and was not used.
- **No other restriction found** in the record (no embargo, no access conditions, no fee).

## 5. Provenance and what the measurements are

From the record's own description (read in full, raw JSON), which the paper repeats in its §2.1:

- **Station:** Széchenyi István Geophysical Observatory (Nagycenk, NCK), 47.6°N, 16.7°E, Hungary; Schumann-resonance recording since May 1993.
- **Quantity:** the **vertical electric field component, Ez**, first three modes (about 8, 14, 20 Hz).
- **Sensor chain:** ball antenna, high-input-impedance preamplifier, low-noise amplifier, PC with multichannel A-to-D converter; **sampling rate 100 Hz**.
- **Method:** time-domain **complex demodulation** (Banks 1975; Beamish et al. 1979) in pre-selected ranges **7–9, 13–15 and 19–21 Hz**; phase and amplitude of the complex wave vector are determined over the central period of each range, giving the peak frequency and an amplitude per mode.
- **Hourly evaluation:** under locally undisturbed conditions, **52 windows of 35.8 s per hour (60 from 2020)**, with sampling and filtering varied. Up to 298, 512 and 716 filtered vectors per window for modes 1, 2, 3.
- **Stated precision:** standard deviations of the **hourly** frequency averages ±0.008–0.012 Hz (mode 1), ±0.010–0.018 Hz (mode 2), ±0.016–0.030 Hz (mode 3) under undisturbed conditions.
- **Quality rule:** only "locally undisturbed conditions" are described. No per-value quality flag, count or disturbance mark is in the files.
- **Files prepared** by T. Bozóki, 5 Aug 2024 (record text).
- **Modelled files (not used):** schupy (Bozóki et al. 2019), uniform Earth–ionosphere cavity, extended sources of radius 1.5–3.0 Mm, spectra 1–48 Hz at 0.1 Hz, source–observer distance 20–140°; peaks searched in 6–10, 11–16, 18–22 Hz. These are theory, not observation.

## 6. What the files contain (all from `schumann-assessment-results.json`)

### 6.1 10–20 February 2023 (`NCK_{f1,f2,f3,a1,a2,a3}_2023_02_10-20.txt`)

- **Layout:** tab-separated text, LF line ends, a trailing tab on every line. Header `Time [UT]` then 11 day columns `2023/02/10` … `2023/02/20`. 48 rows, first column `0.0`, `0.5` … `23.5` (hours UT, step exactly 0.5 h). So **one value per 30 minutes per day, 528 slots per file**.
- **Time zone:** **UT**, from the header and the paper.
- **Aggregation:** the paper calls these "30-min mean" values (Figure 9). The source does **not** say whether a row label (e.g. `0.5`) marks the start or the centre of its half hour; nor how many 35.8 s windows go into each value.
- **Number format:** every value `d.ddde±dd`, i.e. 4 significant figures. That gives **0.001 Hz steps for mode 1 but only 0.01 Hz for modes 2 and 3** (f2: 65 distinct values; f3: 63). The readout must not show more decimals than this.
- **Gaps:** the token `nan` in **the same 3 slots in all six files: 2023/02/19 at 18.5, 19.0 and 21.5 UT**. No other missing value, no zero, no negative.
- **Values (Hz):**

  | Mode | Min | Max | Mean of 525 values | Values outside its demodulation range | 11-day mean daily cycle: min (UT) / max (UT) |
  |---|---|---|---|---|---|
  | f1 | 7.725 | 8.042 | 7.8991 | 0 (7–9 Hz) | 7.815 (8.5) / 7.962 (14.0) |
  | f2 | 13.81 | 14.46 | 14.1563 | 0 (13–15 Hz) | 13.880 (14.0) / 14.365 (2.0) |
  | f3 | 19.33 | 20.07 | 19.8061 | 0 (19–21 Hz) | 19.611 (0.5) / 19.987 (12.5) |

- **Amplitudes a1–a3:** dimensionless numbers 1.628–6.273 (a1), 1.731–4.122 (a2), 1.658–4.000 (a3); **no units in the file, record or paper**; same gap slots.
- **Source-value spot checks** (token as printed → parsed): f1 `0.0` UT 2023/02/10 `7.967e+00` → 7.967; f2 `12.0` UT 2023/02/15 `1.391e+01` → 13.91; f3 `23.5` UT 2023/02/20 `1.984e+01` → 19.84; a1 `0.0` UT 2023/02/20 `3.952e+00` → 3.952. The first was also seen in the raw response read in the pane at 06:43:14 UTC.
- **Paper cross-check (§7, Fig. 10e, as relayed by the summarising fetch):** a third-mode excursion on 15 Feb, 00–09 UT, against the 10–20 Feb mean. In the data, 15 Feb f3 minus the 11-day mean over 00:00–08:30 UT ranges from −0.063 Hz (08:00) to **+0.146 Hz (06:30)**, mean +0.035 Hz (the 11-day mean includes 15 Feb). This shows the column is the one the paper discusses; it is **not** a reproduction of the paper's figure or its explanation.

### 6.2 1994–2014, mode 1 (`NCK_f1_1994-2014.txt`)

- Header `year/month` then `0 UT` … `23 UT`; **252 rows, 1994/01 to 2014/12, every month present, 24 hourly columns, no missing values marked**. So each value is a **monthly mean for one UT hour** (a mean daily cycle per month).
- Range 7.747–8.044 Hz, none outside 7–9 Hz. Yearly means of the monthly means run from 7.857 (2009) to 7.926 (2002) (full list in the results JSON).
- **Not proposed first:** the file does not say how many days or hours stand behind each monthly value, and it shows no gaps, so missing days cannot be shown (the spec asks for aggregation and gaps to be visible). The paper's monthly figure (Fig. 3a) runs to 2015; this file ends in 2014. Kept as a later, separate option (D8).

### 6.3 5–10 March 1996, mode 1 (`NCK_f1_1996_03_05-10.txt`)

- Header `03/05` … `03/10` (no year in the file; the year is only in the name), then **1,245 rows with no time column**. If the rows span 24 h evenly they would be 69.4 s apart; the source does not say so. The paper shows these days "smoothed with a five-point (~6 min) running mean", so the file may already be smoothed.
- **Not usable as an example without a documented time base.** Retained only as evidence.

## 7. Delivery costs (measured; `delivery-and-retrieval.json`)

| Item | Decoded bytes | Transferred (gzip) | Time |
|---|---|---|---|
| f1, f2, f3 Feb 2023 files | 3 × 5,662 = 16,986 | 1,582 + 1,342 + 1,398 = 4,322 | 17.9 s, 6.2 s, 12.4 s |
| Record export JSON (metadata) | 22,180 | 5,724 | 13.3 s |
| Record API JSON | 228 (HTTP 500 body) | 528 | 17.6 s; it was 200 at 06:39 UTC |
| **Three files + metadata** | **39,166** | **10,046** | sequential, 06:47:26–06:48:34 UTC |

- One sequential run from one network; not a general performance claim. It is enough to rule out fetching from Zenodo at page time.
- **Candidate display derivative (measured, draft format):** compact JSON with source identity, `start_utc` 2023-02-10T00:00Z, `step_min` 30, `n` 528, `units` Hz, and three arrays of 528 numbers or `null`, values exactly as printed in the source: **9,563 B, 2,411 B gzip**; every value equal to its source token; 3 nulls per mode. The final field set may change the size slightly; it would be re-measured at build.
- **Implementation sizes are estimates** (§8.5), not measurements.

## 8. Display contract (proposal)

### 8.1 What is shown (recommended D1, D3, D5)

- **Section title and framing:** "Schumann resonances: 11 days at one station". Intro: "Lightning around the world rings the gap between the ground and the lower ionosphere at a few natural frequencies. One observatory in Hungary measures how those frequencies shift through the day. This is a historical record, not a live feed."
- **Chart: three stacked line panels, one per mode, sharing the time axis** (10 Feb 2023 00:00 to 20 Feb 2023 23:30 UT). Each panel has **its own Hz axis**, fixed (proposed f1 7.70–8.10, f2 13.75–14.50, f3 19.30–20.10 Hz, covering every value with margin) and labelled; panels are not on a shared strength scale. Points at the 30-minute slots; lines only between consecutive valid slots; **breaks at the three `nan` slots**; nothing interpolated or smoothed.
- **Time labels:** "30-minute values, UT. The source labels each half hour by its start hour (0.0, 0.5, …); it does not say whether that marks the start or the middle." Points plotted at the source label (D3).
- **Readout:** keyboard steps through the 528 slots: date, UT label, f1 to 0.001 Hz, f2 and f3 to 0.01 Hz (source precision), or "no value in the source" at a gap. Pointer hover does the same.
- **Static summary table** (in `signals.html`, works without the module): per mode, the demodulation range, min, max and mean over the 11 days (§6.1), the stated hourly precision (§5) and the gap list.
- **Explanatory cavity diagram (D5):** a small static inline SVG, captioned **"Illustrative diagram, not to scale and not data"**: Earth, a lower-ionosphere boundary, a lightning flash, and the first mode drawn as one wavelength around the planet. No measured numbers on it except the approximate mode frequencies taken from this sample's means (7.9, 14.2, 19.8 Hz), named as such.
- **Required wording:** "Peak frequency is not loudness: these numbers say where each resonance peaks, not how strong it is." "Missing half hours are missing records at this station, not a pause in the resonances." "Shifts in these frequencies follow where and when thunderstorms are active worldwide. They are not evidence of effects on health, mood or consciousness." "One station's view; not a global map."
- **Not shown:** amplitude (D2), model curves (D6), any spectrum or spectrogram, the 15 Feb interpretation (D7), long-term series (D8), audio. No sonification is proposed: these are 30-minute summaries, not a recording.

### 8.2 Separation rules

- Summary series (30-minute peak frequencies) are labelled as such everywhere; the page never calls them a waveform, spectrum or recording.
- No colour or position shared with sections 9 (magnetic field) or 6 (seismic) suggesting the same quantity; section 6's "Earth normal modes" are not mentioned here.
- If model curves are added later, they go in a separate, labelled panel ("schupy model, theory") and never on the measured axes.

### 8.3 Data, loading and failure contract (reuses section 2's §8.4 pattern)

- **One data file** `assets/signals/schumann/nck-2023-02-10-20-freq.json` (name proposed). Module carries its sha256 and byte length; module SRI-pinned in `signals.html`.
- **Size before parse; then hash; then parse.** Mismatch, overrun or parse error is terminal: "Schumann data failed its integrity check; nothing is drawn." No retry loop.
- **Schema checks:** fixed `schema` string; `start_utc` exactly `2023-02-10T00:00Z`; `step_min` 30; `n` 528; `units` "Hz"; mode keys exactly `f1`, `f2`, `f3`; each array exactly 528 elements; each element `null` or a finite number inside its demodulation range (7–9, 13–15, 19–21 Hz); `null` exactly at the pinned indices (19 Feb 18:30, 19:00, 21:30 UT → slots 469, 470, 475 counting from 0 in day-major order, computed from the candidate derivative) in all three arrays.
- **Lifecycle:** nothing loads until Open; one 15 s deadline over module, data, checks and drawing, rechecked before reveal; generation token checked after each await; leave/close/`pagehide` aborts and drops late results; "Try again" after timeout or network failure only; drawing failure withdraws the chart and readout. Static intro, wording, diagram and table stay when anything fails.
- **The builder** reads the retained files (SHA-256 checked first), writes the JSON, and fails if its own output breaks any check above.

### 8.4 Validation set for the later build

- Builder test: every output value equals its source token; nulls exactly at the 3 slots; any other `nan`, a missing day, a changed header or a value outside its range fails.
- Page tests: lazy load (0 requests before Open, exactly module + data on Open), three panels with gaps as breaks, readout precision per mode and gap text, integrity/schema/timeout/abort states, static content without the module, keyboard and narrow layout. New checks shown to fail on the current `signals.html` first (testing rule).
- Shared navigation regression only as the testing rule says (section 8 shares the Signals loader and page); no Animals checks.

### 8.5 Caps (estimates, D9)

- **Data ≤ 11,000 B** (measured candidate 9,563 B; headroom for final fields).
- **Module ≤ 16,000 B: estimate.** One chart with three panels and a readout; section 2's module (one graph, readout, error band) measured 14,324 B.
- **First open ≤ 27,000 B** (module + data).
- **Static growth of `signals.html`: estimate ≤ 7,000 B** (intro, wording, table, inline SVG diagram), outside the lazy cap as in earlier sections.

## 9. Bounded build proposal (for a later go; nothing is authorised)

- New `phase1/signals/build_schumann.py` (standard library) and its test; `assets/signals/schumann/` (one JSON); `signals-schumann.js` (lazy module); edits to `signals.html` (section 8 panel, static text, diagram, table), `sources.html` (`#signals-schumann`), REGISTER (Zenodo entry with recheck cadence), and the release-manifest tool's directory list.
- Branch preview only, page only, no hub change. Merge and release need Chad's own Approve line after GPT's review.

## 10. Decisions for Chad (after GPT's review)

| # | Decision | Recommended | Alternatives |
|---|---|---|---|
| D1 | Example | **10–20 Feb 2023, f1–f3, 30-min UT, 528 slots** | 1994–2014 monthly f1 (no counts or gaps, §6.2); March 1996 (no time column, §6.3) |
| D2 | Amplitude | **Leave out** (units and definition not stated) | Show as "relative amplitude, units not stated" (not recommended; the spec asks for verified definitions) |
| D3 | Time label | **Plot at the source label and state that start/centre is not stated** | Shift by 15 min to an assumed centre (an assumption we can't verify) |
| D4 | Daily-cycle view (11 days overlaid by UT hour, with a mean computed by Mother Earth) | **Not in the first chunk** | Add as a toggle, mean labelled "computed by Mother Earth from the source values" |
| D5 | Cavity diagram | **Static inline SVG, labelled illustrative** | None |
| D6 | Model files | **Not in the first chunk** | A later separate panel, labelled theory |
| D7 | The paper's 15 Feb interpretation (South American squall line) | **Leave out until the paper's full text is read** (§11); then only as a cited, attributed sentence | Cite now on the summarising fetch (not recommended) |
| D8 | Long-term 1994–2014 series | **Later, separate proposal** | — |
| D9 | Caps | **Data ≤ 11,000 B, module ≤ 16,000 B (estimate), first open ≤ 27,000 B** | Tighter after the preview measures the module |

## 11. Open items and limits

- **Paper read at discovery level only.** Sátori et al. 2024 was read through a summarising fetch of its NSF PAR copy (the cloud workspace and the Mac shell could not download it; the record's method text, which the paper repeats, was read in full). Before any wording that quotes the paper (D7, Sources), its §2.1 and §7 need a direct full-text read. GPT may be able to do this.
- **Half-hour label convention** (start or centre) and the number of windows behind each 30-min value: not stated.
- **Amplitude** units and calibration: not stated (D2).
- **Long-term file:** no per-value counts; no gaps marked; ends 2014 while the paper's figure runs to 2015.
- **March 1996 file:** no time column; possibly smoothed.
- **No quality flags** in any file beyond `nan`.
- **Zenodo reliability:** slow and one HTTP 500 in this session; irrelevant to a pinned derivative, relevant to rebuild checks.
- **Chrome extension** navigation failed this session; Chad's Chrome through Control Chrome worked.
- **WMO OSCAR** read through a summarising fetch; used only for the contrast that the WMO variable is a spectral density.

## 12. Sources

- Zenodo record 13220677 (v2.0): https://zenodo.org/records/13220677 ; DOI https://doi.org/10.5281/zenodo.13220677 ; API `https://zenodo.org/api/records/13220677` (read 06:39:47 UTC).
- Sátori et al. 2024, JGR Atmospheres, https://doi.org/10.1029/2024JD041455 ; open copy https://par.nsf.gov/servlets/purl/10671457 (summarising fetch).
- WMO OSCAR, Schumann resonances: https://space.oscar.wmo.int/variables/view/schumann_resonances (summarising fetch).
- Method references named in the record: Sátori et al. 1996 (J. Atmos. Terr. Phys. 58, 1475–1481); Sátori 1996 (58, 1483–1488); Banks 1975; Beamish et al. 1979; Bozóki et al. 2019 (schupy). Not read.

## 13. Changes

- Rev 1, 4 Dec 2026: first assessment for GPT's review.
