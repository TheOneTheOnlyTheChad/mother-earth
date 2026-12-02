# SIGNALS section 6 (Seismic frequencies): branch preview for GPT review

2 Dec 2026 · Claude · branch `signals-seismic-ui` (from main `48dd5a8`; carries the assessment branch `signals-seismic-assess` at `51fb612`). **Page only; not merged, not deployed; no hub change; no account or provider contact.** Times are UTC clock readings; science times UTC.

## 0. Bottom line

- **Built as recommended:**
  - the M7.8 Türkiye event (us6000jllz) at II.SUR.00.BHZ;
  - the padded 01:05–02:25 source, corrected then cropped;
  - velocity by default, with a labelled raw-counts toggle;
  - the 0.004/0.008/8/9.5 Hz filter;
  - a spectrogram with 102.4 s windows and a 25.6 s hop;
  - three Welch spectra and labelled predicted arrivals;
  - the full ×800 audio plus a separately levelled P excerpt;
  - a separate lazy module, with one player across sections 4, 5 and 6.
- **Padded source checked** (no material discrepancy):
  - Its central 72,000 raw samples are **identical** to the retained hour, with exact time alignment.
  - The StationXML is identical apart from `<Created>` and `<ModuleURI>`.
  - Processing differences against the retained-hour processing are confined to the old taper edges: in the interior, RMS difference / RMS is 2.7 × 10⁻⁵ and peaks change ≤ 0.0002 %.
- **Tests:**

| Test | Result |
|---|---|
| Builder `--check` | 7 files byte-identical |
| `test_build_seismic.py` | **21/21** |
| UI suite `signals-seismic-ui` | **68/68**; **24/24** deliberate breaks fail it (§5) |
| Section 3, 4 and 5 suites (66, 86, 108) | pass |
| `signals-nav` | 3,886 / 0 |

- **Measured (local, uncompressed):** first open is the module plus 4 files, **196,271 B in 5 requests**; module **45,661 B**. Raw counts add 28,800 B and the P excerpt 7,741 B, each 1 request.
- **One decision for Chad (P1, display only):**
  - At the reviewed colour range −200 to −80 dB, only 0.34 % of cells are above range, but they cover **8.0 % of the displayed area**: the surface-wave band shows as solid "above".
  - −200 to −60 dB cuts that to 0.64 % of the area, with the below-range share unchanged.
  - The preview keeps the reviewed range until Chad and GPT decide (§4).

## 1. Chad's go and GPT's recheck

- **Chad (2 Dec, his own lines):** "Go: section 6 branch preview using the recommended choices: Keep the event and Sutherland station. Acquire the padded 01:05–02:25 window (~0.2 MB), announcing it first. Verify the exact central samples and report processing differences. Velocity default, labelled counts toggle. Specified filter; 102.4 s spectrogram windows / 25.6 s hop. Three spectra and labelled predicted arrivals. Full ×800 audio plus the separately labelled P excerpt. The tested sound level sounds good to me. Separate lazy module; one player across sections 4/5/6. Follow the reviewed build contract. Return the preview for GPT review. Stop and report any material source or processing discrepancy. No merge, deployment, hub change, account or provider contact."
- **GPT's assessment rev 2 recheck** (PASS; R1–R4 closed) is filed unchanged: `reviews/2026-12-02-signals-section6-assessment-rev2-recheck-gpt.md`, sha256 `e3f0c144c202bd487b3f166b4aa09ae36c3cc12ca18050f3371cd0dce73cfb93`, equal to the Mac copy. Its "carry into the branch preview" items 1–4 are answered in §2–§5.

## 2. Padded acquisition and comparison (GPT carry item 1)

- **Announced to Chad first;** retrieved anonymously in the browser pane; Mac sha256 equal to the pane values; retained in Mac `_source-data/signals-seismic/` (`SHA256SUMS` 6/6, `fetch-log.json`, `CHECKPOINTS.md` items 8–11):
  - `II.SUR.00.BHZ.2023-02-06T010500-022500.mseed`: 200,704 B, sha256 `0ca4c4b8ce8b2b272e8a8d113b723bd5ec3982180adc4d4669ae9a8d5e4ccc79`, 11:19:50 UTC. One trace, 49 records, quality M, no gaps, 96,000 samples, 01:05:00.019536–02:24:59.969536.
  - `II.SUR.00.BHZ.2023-02-06.padded.response.xml`: 12,238 B, `a604ba5b…dfda`, 11:20:01 UTC. The channel epoch covers the window.
- **Central samples:** the crop index is 12,000 (01:15:00.019536). The 72,000 samples are **identical** to the retained hour (`07935432…ae4b`). The builder asserts this.
- **Processing:** the padded trace is corrected first. Its 5 % taper (240 s) ends 6 min before the shown hour and starts 4 min after it. Then it is cropped by sample time.
- **Differences against the retained-hour processing** (velocity, RMS of the difference / RMS):

| Part of the hour | Padded vs retained-hour processing |
|---|---|
| First 180 s | 1.077 (the old taper zone) |
| 180–3,420 s | **2.73 × 10⁻⁵** |
| Last 180 s | 0.689 |

- **Peaks:**
  - velocity 9.35152 × 10⁻⁴ m/s at 02:01:12.17 in both (+1.8 × 10⁻⁶ %);
  - displacement +0.00018 %; acceleration +3 × 10⁻⁶ %.
- **Welch band powers:**
  - P to S and surface waves: 0.000 dB change.
  - Before P from 01:18:00: ≤ 0.005 dB.
  - Before P from 01:15:30 (inside the old taper): +0.17 to +0.44 dB. The padded processing removes the old taper's effect, so this window is now used from 01:15:30.
- **Spectrogram cells** (102.4 s grid): 24 of 99,918 interior cells differ by more than 0.1 dB, all at ≤ 0.039 Hz within about 4–8 minutes of the hour's start (largest 3.27 dB at 0.0098 Hz). That is long-period deconvolution ringing from the unpadded hour's edge, removed by padding. Cells touching the old taper differ by up to 38 dB, as expected.
- **Reading:** no change in interpretation and no material source or processing discrepancy, so the build went ahead. All derived values, gains, hashes and sizes are recomputed from the padded processing; none were reused (GPT carry item 1).

## 3. What was built

- **Assets** (`assets/signals/seismic/`; builder `phase1/signals/build_seismic.py`):

| File | Bytes | sha256 | Loaded |
|---|---|---|---|
| `sur-bhz-20230206T0115-vel-minmax-1s-R1.f32` (float32 LE, 3,600 × 2, m/s) | 28,800 | `2ed0c843…` | on Open |
| `sur-bhz-20230206T0115-grid-w102-R1.png` (8-bit grey, 819 × 137; codes 0 below, 1–254 linear −200 to −80 dB, 255 above; row 0 = highest) | 77,968 | `74a68d19…` | on Open |
| `sur-bhz-20230206T0115-data-R1.json` (spectra, event, predicted marks, per-minute summaries, grid and audio metadata) | 23,340 | `7f8cf490…` | on Open |
| `sur-bhz-20230206T0115-x800-R1.flac` (16 kHz, 72,000 samples, 4.5 s) | 20,502 | `22413d7e…` | on Open |
| `sur-bhz-20230206T0115-counts-minmax-1s-R1.i32` (int32 LE, 3,600 × 2, counts) | 28,800 | `456e795a…` | on "Raw counts" |
| `sur-bhz-20230206T0128-P-x800-R1.flac` (16 kHz, 11,200 samples, 0.7 s) | 7,741 | `4726e3de…` | on "P-wave excerpt" |
| `SOURCE.json` (provenance, environment, processing, comparison, assets with dims/dtypes/hashes, rights, limits) | 6,229 | `f6b6f18f…` | not loaded by the page |
- **Builder** (GPT carry item 2):
  - Every input is pinned, and the builder refuses anything that does not match: one exact ID; no gaps; 96,000 and 72,000 samples; exact first and last sample times; rate; epoch; orientation; units; StationXML equality apart from the request stamp; crop equality; taper outside the shown hour.
  - One-sided PSD with Parseval and an independent rfft check (`BREAK=missing-psd-factor` fails the build), plus a Welch cross-check.
  - **Audio checks fail the build:** decoded rate, sample count, exact PCM, quantisation ≤ 0.5 LSB, no clipping and finite values.
  - `--check` gives byte-identical assets and the module's builder block. The environment is recorded in SOURCE: ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1, soundfile 0.14.0 / libsndfile 1.2.2, Pillow 13.0.0, Python 3.13.18.
- **Builder tests** (`phase1/signals/test_build_seismic.py`, 21/21). Expectations come from sources and independent calculations:
  - raw counts statistics (−5,095,362 / 5,349,667 / 1,979.674486, as GPT's independent decode);
  - counts envelope equal to the retained raw samples;
  - sensitivity-only peak 9.394251965 × 10⁻⁴ m/s, with the processed peak within 1 %;
  - envelope and spectrogram codes against an independent NumPy periodogram of independently processed velocity (max 1 code, ≥ 99.99 % exact);
  - audio equal to velocity × the −1 dBFS gain within 1 LSB, with declared gains within 0.001 dB;
  - predicted arrivals against the assessment values;
  - tampered-input, edited-asset and missing-factor failures.
- **Module** `signals-seismic.js` (45,661 B; lazy; SRI key `202612021510`, `sha384-I+FgNqYyj/oTDroVfICsmNRuCkcLpzi7Y0jPf7I56w/tGDS/ZiPhVOZ9JgZo54IJ`; stamp/check `phase1/signals/seismic_sri.mjs`):
  - **Loading:** one generation; one 20 s deadline; size caps of 1.25 × pinned; sha256 of every asset; schema check of the data file; the decoded-grid code hash; waveform and grid per-minute summaries cross-checked. Prepared out of sight and revealed only at commit.
  - **Optional files:** raw counts and the P excerpt are owned, cancellable, generation-checked jobs with their own 20 s deadline.
  - **Failures:** any failure clears the view. Without a 2D canvas the page falls back to verified text tables.
  - **Release:** pause on hide; release on pagehide; a restored page offers Open again.
  - **One player across 4/5/6** by the section 5 pattern: no edits to `signals-sound.js` or `signals-animals.js`.
- **Page:**
  - `signals.html`: catalogue entry 6 is live (`#seismic`, "available: historical recording"); section shell; loader. The other sections and loaders are unchanged.
  - `sources.html`: `#signals-seismic` plus the shortcut link.
  - `REGISTER.md`: entry.
  - Suite maintenance: `signals-ui` 1e and `signals-sound-ui` 1c now include `#seismic` (as section 5 did).
- **Panel contents:**
  - **Waveform:** velocity µm/s, or raw counts labelled "not ground motion and not corrected for the instrument". Readout per second; keyboard and pointer.
  - **Predicted marks:** "P (predicted)", "S (predicted)", "Aftershock P (predicted)", stacked so they don't overlap.
  - **Spectrogram:**
    - true log-frequency edges 0.00488–8.0029 Hz;
    - dashed unity-band lines at 0.008 and 8 Hz;
    - stripes for no cell;
    - below and above states;
    - device-pixel max pooling, with a legend that says so.
  - **Spectrogram readout** (GPT carry item 3): "Displayed cell HH:MM:SS.s–HH:MM:SS.s UTC (its 25.6 s step; the value comes from the 102.4 s window centred at …) · f₀–f₁ Hz (bin centre, period) · ≈ L dB re 1 (m/s)²/Hz (0.47 dB steps)". The bottom and top cells state their reach into the filter transition. The ±25.6/2 s is the displayed span, not an arrival-time uncertainty.
  - **Spectra:** three windows, log-log, with a peak table.
  - **Per-minute table.**
  - **Player:** clock with original UTC (time map from the first sample, ×800); volume carried to the excerpt.
  - **"What this is" card:** processing, filter corners and zones, timing caveat, M = merged, rights, citation and NSF NGF acknowledgement.

## 4. Decision P1 for Chad (colour range; display only)

| Range (dB re 1 (m/s)²/Hz) | Cells below / above | Displayed area below / above (rows weighted by log height) |
|---|---|---|
| **−200 to −80 (reviewed, in this preview)** | 1.70 % / 0.34 % | 0.40 % / **8.04 %** |
| −200 to −70 | 1.70 % / 0.16 % | 0.40 % / 3.98 % |
| **−200 to −60** | 1.70 % / 0.03 % | 0.40 % / **0.64 %** |
| −210 to −60 | 0.18 % / 0.03 % | 0.04 % / 0.64 % |

- Value percentiles (dB): 0.5 → −205.4; 50 → −182.3; 99 → −96.1; 99.9 → −65.7; max −49.9.
- The assessment judged −200 to −80 by cell shares. On the log axis, the few above-range cells are the large low-frequency cells carrying the surface waves.
- **Option:** −200 to −60 (0.47 dB → 0.55 dB steps). That is one constant in the builder, with a rebuild and re-test; no other change.
- Chad's choice, after GPT.

## 5. Tests and evidence

- **`phase1/signals-seismic-ui.test.cjs`: 68/68.** Expectations are recomputed from the committed assets:
  - pngjs for the grid; the binaries for the envelopes;
  - STFT parameters for the edges: Δf 0.009765625, k0 = 1, 819 rows, 137 columns, c0 51.2 s, cell 25.6 s.
- **What it covers:**
  - nothing fetched before Open; exactly 5 requests on Open; budgets (provisional: module ≤ 50,000 B, first open ≤ 210,000 B);
  - wording: predicted, not picks, processed peaks, filter corners, timing, 800×, not live, magnitude, credit, licence, acknowledgement;
  - waveform readout against the file; keyboard;
  - four spectrogram cells' readouts against PNG codes and edges, including both transition statements;
  - no cell in the lead; pixel colour of a bottom-row cell; marks at the data times;
  - counts toggle (one request, labelled, values from the file);
  - playback: 16 kHz, 4.5 s, volume 0.3 carried; the clock's time map; excerpt 0.7 s, declared +30.89 dB;
  - one player across 4↔6 and 5↔6; hidden pause; pagehide release; no page errors;
  - four tampered assets refused; stale load after leaving not adopted, with the in-flight request aborted;
  - optional job cancelled and not adopted; text fallback; 20 s deadline;
  - per-minute table against the envelope; doctored summary refused; failure after reveal clears the view.
- **24 deliberate breaks, each failing the suite:**
  - eager-load
  - no-hash
  - stale-adopt
  - no-abort
  - counts-labelled-as-velocity
  - peak-as-total
  - missing-prefilter-note
  - transition-unstated
  - predicted-shown-as-pick
  - timing-claim
  - readout-overprecise
  - two-players
  - no-volume-inherit
  - autoplay
  - no-hidden-pause
  - no-leave-reset
  - speed-undeclared
  - gain-undeclared
  - partial-panel
  - summary-unchecked
  - opt-no-cancel
  - no-text-fallback
  - live-wording
  - budget-over
  - **Sweep record:** the first sweep found five breaks not caught (`no-abort`, `speed-undeclared`, `partial-panel`, `summary-unchecked`, `live-wording`). Checks 1h, 9f, 14c, 19 and 20 were added and the not-live check narrowed to the panel; then the **full sweep was re-run on the final suite: 24/24 fail it** (`breaks-final.log`; first sweep kept as `breaks-first-sweep.log`).
  - Plus the builder's `missing-psd-factor`.
- **Regressions:** `signals-ui` 66/0, `signals-sound-ui` 86/0, `signals-animals-ui` 108/0, `signals-nav` 3,886/0. SRI checks for sections 4, 5 and 6: OK.
- **Evidence:** `reviews/evidence/2026-12-02-signals-seismic-ui-preview/` (suite logs, break logs, builder output, screenshot).

## 6. Not done, or carried (GPT carry item 4 and limits)

- **Browser and device:**
  - Chromium headless (Playwright) with real FLAC playback at 16 kHz.
  - Not tested: other engines, phones, Safari/iOS audio unlock, screen readers, hardware audio timing.
  - Restored-page (bfcache) behaviour is covered only by the loader's `pageshow` handler and the module's pagehide release; no real bfcache navigation was tested.
- **Listening:** Chad's "sounds good" applies to the assessment trial at the same gain (+59.58 dB full scale per 1 m/s; the full-file bytes differ slightly because the edges now come from the padded processing). Not re-listened in this preview.
- **Budgets:** provisional. They are fixed from these measurements at RC.
- **RC work, not done here:**
  - Animals suite pins (SS_MAIN/SS_PARENT and set-aside);
  - the served manifest and pinned live verifier;
  - the broad sweep.
- **Science limits** (shown on the page and in Sources):
  - absolute UTC accuracy not established;
  - predicted arrivals, with tentative aftershock association;
  - overlapping arrivals from about 01:38;
  - processed-band peaks;
  - magnitude ≠ station amplitude;
  - digitiser full scale undocumented.
