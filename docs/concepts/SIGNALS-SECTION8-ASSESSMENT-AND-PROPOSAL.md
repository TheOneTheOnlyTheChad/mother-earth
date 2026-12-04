# SIGNALS section 8, Schumann resonances: assessment and bounded proposal (rev 2.1: GPT recheck PASS; ready for Chad's decisions)

4 Dec 2026 · Claude · docs only, nothing built. Rev 1 at `edd82c5`; rev 2 answers GPT's review (feasibility PASS, proposal REVISE R1–R2, source-record corrections), filed unchanged as `reviews/2026-12-04-signals-section8-assessment-review-gpt.md` (sha256 `781072a0f230d298ab3f3031f394e53a5b1cb78373cd165bfd47615f2c63cb85`) with its evidence zip `reviews/evidence/2026-12-04-signals-section8-assessment-review-gpt/SIGNALS-SECTION8-ASSESSMENT-REVIEW-EVIDENCE-2026-12-04.zip` (`fa1ac9d4049812d19738b092456be461622265631e0d4fad94b45cc8f619a359`; both equal to the Mac copies; 10/10 members equal to its MANIFEST). No new source bytes in rev 2. Times are UTC clock readings from tool output (SAST = UTC + 2).

- **Brief (Chad's go, 4 Dec):** a bounded docs-only assessment of the historical Nagycenk measurements in master spec §8, starting from Zenodo record `13220677`. Establish dataset/version, licence, provenance, measured versus modelled files, mode definitions, units, timestamps and time zone, cadence, aggregation, quality flags and gaps. Propose one historical measured example centred on peak-frequency series. Amplitude only if its definition and units are verified. Keep summary series apart from raw waveforms and spectra; no spectrogram made from peak-frequency columns; no live feed; any cavity diagram labelled illustrative. Small bounded sample, announced first; no whole-dataset acquisition, account, provider contact or build.
- **Evidence folder:** `reviews/evidence/2026-12-04-signals-schumann-assessment/` (`analyse_schumann.py` rev 2, `schumann-assessment-results.json` (rev 1 output, unchanged), `schumann-assessment-results-rev2.json`, `delivery-and-retrieval.json`).
- **Retained sample:** Mac `_source-data/signals-schumann/` (not in git; source data stays on the Mac as in earlier sections).

## 0. Bottom line

- **Source is clean and open.** Zenodo record `13220677` is **version 2.0** (the latest of two; v1.0 lists no files), dataset "Modeled and measured SR frequency data (Ez, NCK, Hungary)" by Sátori, Bozóki and Prácser (HUN-REN Institute of Earth Physics and Space Science), **CC BY 4.0**, 14 files, 278,161 B. It is the data record cited by Sátori et al. 2024, JGR Atmospheres 129, e2024JD041455.
- **Measured and modelled files are separate by name and by the record's own text.** `model_f1/f2/f3.txt` are schupy model outputs (peak frequency against source–observer distance). The `NCK_*` files are measurements. The model files were not downloaded and are not proposed.
- **Retained:** 8 measured files (172,848 B) plus the record's metadata export (22,180 B), each MD5 equal to Zenodo's listed checksum, SHA-256 recorded.
- **Recommended example (D1): 10–20 February 2023, the first three Ez modes' peak frequencies at Nagycenk, one value per 30 minutes in UT, 528 slots per mode,** three stacked line panels each with its own Hz axis. The source marks **3 missing slots** (19 Feb, 18:30, 19:00 and 21:30 UT, written `nan` in all six files); they are shown as breaks.
- **Amplitude is not proposed (D2).** The files carry no unit; the paper's Figure 9 labels amplitude **"a.u." (arbitrary units)** (GPT's direct reading); no physical calibration or normalisation is documented. The WMO variable is a power spectral density (pT² Hz⁻¹ / V² m⁻² Hz⁻¹), which does not resolve this. The amplitude files are retained only as evidence of that check. *(Rev 1 said "no units in the file, record or paper" and "dimensionless"; corrected in rev 2.)*
- **What this is not:** not raw waveforms, not spectra, not a spectrogram, not live, not global (one station). No health, mood or consciousness claims.
- **Delivery:** in Claude's single measured run Zenodo served identical bytes but slowly (6.2–17.9 s per 5.7 KB file) and its record API answered HTTP 500 once after a 200; one run, not a general property of Zenodo. A pinned static derivative is the route proposed. A candidate JSON in a draft format measured **9,652 B (2,487 B gzip)** in rev 2 with the `time_label_basis` field (rev 1, without it: 9,563 B; GPT reproduced 9,563 B and sha256 `79139826…f12b` independently).
- **Paper reading resolved by GPT:** GPT read the publisher full text of Sátori et al. 2024 §2.1 and §7 (and the relevant introduction) directly and inspected Figure 9 (review, 4 Dec). Claude's own reading was a summarising fetch. Corrections from that reading are in §4 and §6.1.
- **Still not documented by the source:** where each 30-minute averaging interval sits relative to its UT label; the 1996 file's time base; per-month counts behind the long-term file. Details in §11.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Documentation read | Master spec §8, access-audit row "Nagycenk/Zenodo", shared implementation contract, chunk order. Zenodo record page metadata via the API (raw JSON, description read in full, including the method text). WMO OSCAR variable page (Claude: summarising fetch; GPT: read directly). Sátori et al. 2024: Claude via a summarising fetch of the NSF PAR copy; **GPT read the publisher full text §2.1, §7 and the relevant introduction directly and inspected Figure 9** (review, 4 Dec; https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2024JD041455). |
| Responses read | Zenodo `/api/records/13220677` (200, 06:39:47 UTC; 500 at the later delivery check), `/versions` (2 versions). |
| Bytes fetched | With Chad's "yes download": 8 measured files + record export via Chad's Chrome into Downloads (06:43:14–06:44:19 UTC), copied to `_source-data/signals-schumann/` (06:44:52 UTC). Re-fetch of the 3 frequency files + export for the delivery measurement (06:47:26–06:48:34 UTC), same approved files, not retained again. |
| Data parsed (cloud workspace, Claude Science compute; staged read-only copies from the Mac) | All 8 files parsed in full by `analyse_schumann.py` (standard library); every token checked against the format `d.ddde±dd` or `nan`. Rev 2 of the script computes each data file's MD5 from its bytes and compares it with the Zenodo export (rev 1 compared the `MD5SUMS` text; GPT's actual-byte check closed that gap first). Rev 2 results equal rev 1 for every data section. GPT also ran the frozen rev 1 script and an independent checker (review). |
| Derivative validated | A candidate JSON for the recommended example was generated in memory and checked equal to the source values (528 per mode, 3 nulls each at indices 469, 470, 475; valid runs 0–468, 471–474, 476–527). **Not written to the site; not a build.** |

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
- **Licence deed:** https://creativecommons.org/licenses/by/4.0/ (GPT read it directly): reuse with attribution, a licence link and an indication of changes.
- **The article is licensed separately (CC BY-NC-ND 4.0)** (GPT's reading of its licence link). No article figure or text is rehosted; the cavity diagram is drawn separately (§8.1).
- **Proposed credit (page and Sources):** "Schumann-resonance peak frequencies measured at the Széchenyi István (Nagycenk) Geophysical Observatory, HUN-REN Institute of Earth Physics and Space Science. Data: Sátori, G., Bozóki, T., Prácser, E. (2024). Modeled and measured SR frequency data (Ez, NCK, Hungary), version 2.0. Zenodo. https://doi.org/10.5281/zenodo.13220677. Licence CC BY 4.0. Values reformatted by Mother Earth (text to JSON); numbers unchanged."
- **Paper to cite for method and context:** Sátori, G., Bozóki, T., Williams, E., Prácser, E., Herein, M., Albrecht, R. I., & Beltran, R. P. (2024). How do Schumann resonance frequency changes in the vertical electric field component reflect global lightning dynamics at different time scales? J. Geophys. Res. Atmos., 129, e2024JD041455. https://doi.org/10.1029/2024JD041455. *(Rev 2: the fifth author is **Herein, M.**, per the publisher's author list (GPT); rev 1 had "Mátyás, H." from the summarising fetch.)*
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
- **Aggregation:** the paper calls these "30-min mean" values (Figure 9). The files hold a UT label and a value. **Where each averaging interval sits relative to its label (start, centre or end) is not documented**, nor how many 35.8 s windows go into each value. *(Rev 2: rev 1's caption in §8.1 said the source labels each half hour "by its start hour", which asserted the undocumented convention; corrected under GPT R1.)*
- **Number format:** every value `d.ddde±dd`, i.e. 4 significant figures. That gives **0.001 Hz steps for mode 1 but only 0.01 Hz for modes 2 and 3** (f2: 65 distinct values; f3: 63). The readout must not show more decimals than this.
- **Gaps:** the token `nan` in **the same 3 slots in all six files: 2023/02/19 at the source UT labels 18:30, 19:00 and 21:30** (zero-based day-major indices 469, 470, 475). Each series therefore has **three valid runs: 0–468, 471–474, 476–527 (lengths 469, 4 and 52)**. The four valid values at 19:30–21:00 stay drawn: the gap is not one continuous 18:30–21:30 span. No other missing value, no zero, no negative.
- **Values (Hz):**

  | Mode | Min | Max | Mean of 525 values | Values outside its demodulation range | 11-day mean daily cycle: min (UT) / max (UT) |
  |---|---|---|---|---|---|
  | f1 | 7.725 | 8.042 | 7.8991 | 0 (7–9 Hz) | 7.815 (8.5) / 7.962 (14.0) |
  | f2 | 13.81 | 14.46 | 14.1563 | 0 (13–15 Hz) | 13.880 (14.0) / 14.365 (2.0) |
  | f3 | 19.33 | 20.07 | 19.8061 | 0 (19–21 Hz) | 19.611 (0.5) / 19.987 (12.5) |

- **Amplitudes a1–a3:** values 1.628–6.273 (a1), 1.731–4.122 (a2), 1.658–4.000 (a3); no unit in the files or the record; **the paper's Figure 9 labels them "a.u."** (GPT's direct reading); physical calibration or normalisation not documented; same gap slots. *(Rev 1 wrote "dimensionless" and "no units in … paper"; corrected.)*
- **Source-value spot checks** (token as printed → parsed): f1 `0.0` UT 2023/02/10 `7.967e+00` → 7.967; f2 `12.0` UT 2023/02/15 `1.391e+01` → 13.91; f3 `23.5` UT 2023/02/20 `1.984e+01` → 19.84; a1 `0.0` UT 2023/02/20 `3.952e+00` → 3.952. The first was also seen in the raw response read in the pane at 06:43:14 UTC.
- **Paper cross-check:** the paper's **Figure 9** shows the 10–20 Feb mean diurnal frequency and amplitude variations; **Figure 10e** compares the 15 Feb third-mode frequency at 00–09 UT with the 10–20 Feb mean (GPT's direct reading; rev 1 relied on a summarising fetch). In the data, 15 Feb f3 minus the 11-day mean over 00:00–08:30 UT ranges from −0.063 Hz (08:00) to **+0.146 Hz (06:30)**, mean +0.035 Hz (the 11-day mean includes 15 Feb). This shows the column is the one the paper discusses; it is **not** a reproduction of Figure 9 or Figure 10e, nor a validation of the paper's event interpretation.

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

- Claude's one sequential run from one network; not a general property of Zenodo or of every direct-access route (GPT made no new timing measurement). A pinned derivative is proposed regardless, as in every earlier section.
- **Candidate display derivative (measured, draft format):** compact JSON with source identity, `start_utc` 2023-02-10T00:00Z (the origin of the **nominal source-label axis**), `time_label_basis` "nominal source UT label; averaging-interval position not documented", `step_min` 30, `n` 528, `units` Hz, and three arrays of 528 numbers or `null`, values exactly as printed in the source: **rev 2 9,652 B (sha256 `d91ce6f9b9dabac8c049469372454cd42d736fe3aef761e33bb0bec955b65d3f`), 2,487 B gzip** (rev 1 without the field: 9,563 B, 2,411 B gzip here; GPT measured the same 9,563 B and 2,409 B gzip in its environment). Every value equals its source token; 3 nulls per mode. The final schema's size must be measured again before its pin is frozen.
- **Implementation sizes are estimates** (§8.5), not measurements.

## 8. Display contract (proposal)

### 8.1 What is shown (recommended D1, D3, D5)

- **Section title and framing:** "Schumann resonances: 11 days at one station". Intro: "Lightning around the world rings the gap between the ground and the lower ionosphere at a few natural frequencies. One observatory in Hungary measures how those frequencies shift through the day. This is a historical record, not a live feed."
- **Chart: three stacked line panels, one per mode, sharing the time axis** (10 Feb 2023 00:00 to 20 Feb 2023 23:30 UT). Each panel has **its own Hz axis**, fixed (proposed f1 7.70–8.10, f2 13.75–14.50, f3 19.30–20.10 Hz, covering every value with margin) and labelled; panels are not on a shared strength scale. Points at the 30-minute slots; lines only between consecutive valid slots; **breaks at the three `nan` slots**; nothing interpolated or smoothed.
- **Time labels (rev 2, GPT R1):** caption "Thirty-minute mean peak-frequency values, plotted at the source's UT labels. The averaging interval's position relative to each label is not documented." Points plotted at the supplied labels, not shifted (D3). The axis starts at the first label, 10 Feb 2023 00:00 UT, which is not a claim that the first averaging window begins at midnight.
- **Readout:** keyboard steps through the 528 slots: date, UT label, f1 to 0.001 Hz, f2 and f3 to 0.01 Hz (source precision), or "no value in the source" at a gap. Pointer hover does the same.
- **Static summary table** (in `signals.html`, works without the module): per mode, the demodulation range; min, max and mean, labelled "calculated by Mother Earth from the 525 supplied values" (not added source precision); the gap list. Separately, the source's stated standard deviations **of hourly frequency averages under locally undisturbed conditions** (±0.008–0.012, ±0.010–0.018, ±0.016–0.030 Hz), with exactly that qualification. They are **not** drawn as error bars and **not** presented as the accuracy of any 30-minute point. Display resolution (0.001 / 0.01 / 0.01 Hz, from the source's number format) is stated as resolution, not uncertainty.
- **Explanatory cavity diagram (D5, rev 2 per GPT R2):** a small static inline SVG, captioned **"Illustrative diagram, not to scale and not data"**: Earth, a lower-ionosphere boundary, a lightning flash and **a schematic propagation path** (labelled "schematic path"). **No wavelength count, no standing-wave or mode-shape pattern, no eigenfrequency values** on the drawing. The sample-mean peak frequencies (7.9, 14.2, 19.8 Hz) appear only in the text and table, as "mean peak frequencies at this station in this sample", never as the cavity's eigenfrequencies. An exact modal illustration would need a spherical-field model and is not part of this chunk. *(Rev 1 proposed "the first mode drawn as one wavelength around the planet"; withdrawn.)*
- **Required wording:** "Peak frequency is not loudness: these numbers say where each resonance peaks, not how strong it is." "Missing half hours are missing records at this station, not a pause in the resonances." **"Lightning excites the Earth–ionosphere cavity. The peak frequencies estimated at this station depend on the lightning-source distribution and on conditions in the cavity."** (rev 2, GPT R2; rev 1's "Shifts in these frequencies follow where and when thunderstorms are active worldwide" made lightning the sole cause and is withdrawn). "These values are not evidence of effects on health, mood or consciousness." "One station's view; not a global map." No attribution of individual excursions to events.
- **Not shown:** amplitude (D2), model curves (D6), any spectrum or spectrogram, the 15 Feb interpretation (D7), long-term series (D8), audio. No sonification is proposed: these are 30-minute summaries, not a recording.

### 8.2 Separation rules

- Summary series (30-minute peak frequencies) are labelled as such everywhere; the page never calls them a waveform, spectrum or recording.
- No colour or position shared with sections 9 (magnetic field) or 6 (seismic) suggesting the same quantity; section 6's "Earth normal modes" are not mentioned here.
- If model curves are added later, they go in a separate, labelled panel ("schupy model, theory") and never on the measured axes.

### 8.3 Data, loading and failure contract (reuses section 2's §8.4 pattern)

- **One data file** `assets/signals/schumann/nck-2023-02-10-20-freq.json` (name proposed). Module carries its sha256 and byte length; module SRI-pinned in `signals.html`.
- **Size before parse; then hash; then parse.** Mismatch, overrun or parse error is terminal: "Schumann data failed its integrity check; nothing is drawn." No retry loop.
- **Schema checks:** fixed `schema` string; `start_utc` exactly `2023-02-10T00:00Z` (origin of the nominal source-label axis, not a claim about the averaging window); `time_label_basis` exactly the fixed string; `step_min` 30; `n` 528; `units` "Hz"; mode keys exactly `f1`, `f2`, `f3`; each array exactly 528 elements; each element `null` or a finite number inside its demodulation range (7–9, 13–15, 19–21 Hz); `null` exactly at the pinned indices (19 Feb 18:30, 19:00, 21:30 UT → slots 469, 470, 475 counting from 0 in day-major order, computed from the candidate derivative) in all three arrays.
- **Lifecycle (rev 2): the complete accepted section 2 contract applies** (section 2 assessment rev 2.1 §8.4 and its preview r1): nothing loads until Open; the generation token is taken **before the module script is inserted** and checked when it loads **before the module activates**, after each await and before reveal; one 15 s deadline over module, data, checks and drawing, with **elapsed time rechecked just before reveal**; leave/close/`pagehide` invalidates the token and aborts fetches, and **late results are dropped without revealing or changing state**. States: **integrity, size or schema failure is terminal** (no retry button; reopening re-checks once); **network failure or timeout is retryable** ("Try again" starts a new generation); **drawing failure** withdraws the chart and readout, never shows ready, and keeps the static content. Static intro, wording, diagram and table stay when anything fails. These are obligations for the later preview, not tested behaviour.
- **The builder** reads the retained files, **enforces** their SHA-256 and MD5 (stopping on mismatch, not merely recording booleans), writes the JSON, and fails if its own output breaks any check above.

### 8.4 Validation set for the later build

- Builder test: every output value equals its source token; nulls exactly at the 3 slots; any other `nan`, a missing day, a changed header or a value outside its range fails.
- Page tests: lazy load (0 requests before Open, exactly module + data on Open), three panels with the three valid runs drawn and breaks only at indices 469, 470, 475, readout precision per mode and gap text, integrity/schema/timeout/abort/late-result states, static content without the module, keyboard and narrow layout.
- **Break controls (rev 2):** targeted at malformed values, gap placement, precision, size and lifecycle defects, each shown to catch its named defect. A whole not-yet-built feature failing against today's `signals.html` is not by itself evidence for any one control. For fixes, the actual previous implementation is the old-code control.
- Shared navigation regression only as the testing rule says (section 8 shares the Signals loader and page); no Animals checks.

### 8.5 Caps (estimates, D9)

- **Data ≤ 11,000 B** (measured candidate rev 2: 9,652 B, 1,348 B headroom; re-measured on the final schema before the pin is frozen).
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
| D2 | Amplitude | **Leave amplitude out: the paper reports a.u.; physical calibration/normalisation remains unverified** | Show as "relative amplitude (a.u.), calibration not documented" (not recommended; the spec asks for verified definitions) |
| D3 | Time label | **Plot at the supplied UT labels with the rev 2 caption ("averaging interval's position relative to each label is not documented")** | Shift by 15 min to an assumed centre (an assumption we can't verify) |
| D4 | Daily-cycle view (11 days overlaid by UT hour, with a mean computed by Mother Earth) | **Not in the first chunk** | Add as a toggle, mean labelled "computed by Mother Earth from the source values" |
| D5 | Cavity diagram | **Static inline SVG, labelled illustrative: Earth, lower ionosphere, lightning, schematic path; no wavelength count or mode shape** (rev 2) | None |
| D6 | Model files | **Not in the first chunk** | A later separate panel, labelled theory |
| D7 | The paper's 15 Feb interpretation | **Leave out of the first chunk on scope grounds** (the full-text reading gap is closed by GPT; the interpretation is the authors' and is not validated here) | A later cited, attributed sentence |
| D8 | Long-term 1994–2014 series | **Later, separate proposal** | — |
| D9 | Caps | **Data ≤ 11,000 B (measured 9,652 B draft), module ≤ 16,000 B (estimate), first open ≤ 27,000 B** | Tighter after the preview measures the module |

## 11. Open items and limits

- **Paper reading: resolved (rev 2).** GPT read the publisher full text of §2.1 and §7, with the relevant introduction, directly and inspected Figure 9 (review, 4 Dec; https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2024JD041455). Claude's own reading was a summarising fetch of the NSF PAR copy. This closes the reading gap for those sections; it does not reproduce the paper's figures or validate its event interpretation.
- **Position of each 30-minute averaging interval relative to its UT label** (start, centre or end) and the number of windows behind each value: not documented.
- **Amplitude:** labelled "a.u." in the paper's Figure 9; physical calibration or normalisation not documented (D2).
- **Long-term file:** no per-value counts; no gaps marked; ends 2014 while the paper's figure runs to 2015.
- **March 1996 file:** no time column; possibly smoothed.
- **No quality flags** in any file beyond `nan`.
- **Zenodo reliability:** slow and one HTTP 500 in Claude's single run; not a general claim; irrelevant to a pinned derivative, relevant to rebuild checks. GPT found the record page timed out once then loaded, and its versions widget failed, so latest-version discovery rests on Claude's 06:39 UTC versions-API read.
- **Chrome extension** navigation failed this session; Chad's Chrome through Control Chrome worked.
- **WMO OSCAR:** Claude's summarising fetch; GPT read it directly. Used only for the contrast that the WMO variable is a spectral density.

## 12. Sources

- Zenodo record 13220677 (v2.0): https://zenodo.org/records/13220677 ; DOI https://doi.org/10.5281/zenodo.13220677 ; API `https://zenodo.org/api/records/13220677` (read 06:39:47 UTC).
- Sátori et al. 2024, JGR Atmospheres, https://doi.org/10.1029/2024JD041455 ; publisher full text https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2024JD041455 (read directly by GPT: §2.1, §7, introduction, Figure 9; article licence CC BY-NC-ND 4.0); open copy https://par.nsf.gov/servlets/purl/10671457 (Claude: summarising fetch).
- Creative Commons CC BY 4.0 deed: https://creativecommons.org/licenses/by/4.0/ (read directly by GPT).
- WMO OSCAR, Schumann resonances: https://space.oscar.wmo.int/variables/view/schumann_resonances (Claude: summarising fetch; GPT: read directly).
- Method references named in the record: Sátori et al. 1996 (J. Atmos. Terr. Phys. 58, 1475–1481); Sátori 1996 (58, 1483–1488); Banks 1975; Beamish et al. 1979; Bozóki et al. 2019 (schupy). Not read.

## 13. Changes

- Rev 1, 4 Dec 2026 (`edd82c5`): first assessment for GPT's review.
- Rev 2.1, 4 Dec 2026: GPT's focused recheck of rev 2 at `45f0500`: **PASS, R1 and R2 closed**, filed unchanged as `reviews/2026-12-04-signals-section8-assessment-rev2-recheck-gpt.md` (`272a2678a459b69b288004bd5b84bae6a26a6caa848812b0fe9899275c05c63c`) with zip (`f901f8789247bcc036456cb44aa588cb1c6e6d67d9b0e1c18d2bfc494629320e`). Its one nonblocking tidy applied: the D2 row now matches the body (a.u.; calibration/normalisation unverified). Nothing else changed.
- Rev 2, 4 Dec 2026: answers GPT's review (feasibility PASS; REVISE R1–R2). **R1:** time caption no longer asserts a start-of-interval convention; `start_utc` defined as the nominal source-label axis origin; `time_label_basis` added (draft re-measured 9,652 B); hourly standard deviations kept with their "hourly" and "locally undisturbed" qualifications and never shown as per-point error bars; computed means labelled. **R2:** cavity diagram reduced to a schematic path with no wavelength count or mode shape; lightning sentence qualified (source distribution and cavity conditions). **Record corrections:** paper reading gap closed by GPT's direct publisher read (credited); amplitude "a.u." per Figure 9 (rev 1 "dimensionless/no units" withdrawn); fifth author Herein, M. (not Mátyás, H.); Figure 9 vs Figure 10e roles; article licence CC BY-NC-ND 4.0 noted separately from the dataset's CC BY 4.0; gap runs recorded (469/4/52); full section 2 lifecycle contract named; builder must enforce source checks; break-control scope; single-run Zenodo timing qualified. Script rev 2 computes MD5s from bytes. No new source bytes, no build.
