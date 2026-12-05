# SIGNALS section 12B (gravitational waves): branch preview `signals-gw-ui`, for GPT's preview review

5 Dec 2026 · Claude · page only. Not merged and not deployed. No hub change. No new scientific source downloaded (the only acquisition was the GWOSC acknowledgement-page snapshot that rev 2 proposed and Chad's go included; announced first, saved by Chad 07:13 SAST). No account, correspondence or hardware change. The four hub observations remain uninvestigated. Times are UTC clock readings from tool output (SAST = UTC + 2).

- **Authority:** Chad's go (5 Dec): "D1–D12 accepted as recommended in assessment rev 2, with D6 settled below. Go: bounded §12B branch preview." The go also included:
  - **D6:** all four clips (H1 and L1 at original pitch, plus their labelled +400 Hz versions), resampled to 8 kHz without changing duration or pitch, each fetched on its first Play, sharing the one-player contract; browser decoding checked; sizes measured; accepted caps kept, with any proposed increase reported against measured figures.
  - **D3 wording:** the 1024 s noise estimate is computed from the retained 4096 s files, which are never served.
  - **D10 wording:** "GWTC-2.1 values for GW150914, with event version and check date", not "latest catalogue".
- **Branch:** `signals-gw-ui`, from `signals-gw-assess` `5cdcd06` (records commit filing GPT's rev 2 recheck PASS); main is still `8f9369f`. **The frozen candidate is the commit that carries this file**; see `git log -1 -- reviews/2026-12-05-signals-gw-ui-preview.md`.
- **Contract:** `docs/concepts/SIGNALS-SECTION12B-ASSESSMENT-AND-PROPOSAL.md` rev 2: §7 (display, loading and failure contract, validation set), §6 (sizes) and D1–D12 as accepted. 12A (radio astronomy) stays separate and not assessed.

## 1. What was built

| File | What it is | Bytes | sha256 |
|---|---|---:|---|
| `phase1/signals/build_gw.py` | Builder. Reads only the retained files in `SIGNALS_GW_SRC` (S1, S2 32 s at 4096 Hz; N1, N2 4096 s files for the noise estimate; F1–F6 Fig. 1 files; ACK snapshot), each pinned by size and sha256. Checks DQ and injection masks per second (L1 continuous-wave injections disclosed, nothing else); Welch PSD over 1024 s from the 4096 s files; whitening; band-pass 35–350 Hz; notches; containment of event, peaks and models in the window (rev 1 crop kept as a negative control); Fig. 1 correlation ≥ 0.9 (H1 0.986, L1 0.943); H1–L1 lag 6–8 ms with sign inversion. `--check` rebuilds byte-identically; `--stamp-module` writes the PINS block. 8 BREAK definitions. | — | `f1a9c5e4…f86d` |
| `assets/signals/gw/gw150914-R1.json` | Data: fixed keys in order; identity (event, version GW150914-v3, GWTC-1, DOI, detectors, T_EVENT, GPS−UTC); source shas; window [T_EVENT−0.6, T_EVENT+0.2); per detector filtered strain and whitened series (1,639 int16 samples each, base64), model (own t0, n 430/431), peak, grid and audio metadata; quiet interval; alignment (6.9 ms, inverted). | 24,031 | `950f8875…5842` |
| `assets/signals/gw/gw150914-grid-{H1,L1}.png` | Spectrograms, 615 × 32 greyscale; codes 0 below, 1–254 linear over 0–25, 255 above. Byte-identical to the assessment grids. | 9,639 / 9,252 | `9f9b5aab…1273` / `72be52a0…9d60` |
| `assets/signals/gw/gw150914-{H1,L1}-orig-8k.flac` | 4.0 s, 8,000 Hz, 16-bit, whitened and band-passed, original pitch and speed. | 15,106 / 16,044 | `a429ff1a…be51` / `47dc49ff…4eca` |
| `assets/signals/gw/gw150914-{H1,L1}-ssb400-8k.flac` | The same, every frequency raised by 400 Hz (single-sideband shift), timing unchanged; labelled as transformed. | 19,469 / 21,498 | `3e92ed69…ddaa` / `5335de53…f7d0` |
| `assets/signals/gw/SOURCE.json` | Record (not read by the page): licence CC BY 4.0, acknowledgement paragraph and ACK snapshot pin, processing, notch lists, Fig. 1 correlations, containment, GWTC-2.1 parameters labelled "GW150914-v4 (GWTC-2.1-confident)" checked 2026-12-05, asset pins. | 6,753 | `83f692be…4f80` |
| `signals-gw.js` | Module, loaded on Open and SRI-pinned: §7 contract, two panels, views, model, alignment, readout, keys, pointer, spectrogram, four-clip player, leave. | **29,772** | `7e2c7cda…2875` |
| `phase1/signals/gw_sri.mjs` | Stamps and checks the loader's cache key and SRI (adapted from `magnetic_sri.mjs`). Key `202612050700`. | — | `64cd091c…dfb8` |
| `signals.html` | Catalogue 12B live and linked ("available: historical replay (one event, two detectors)"); 12A still "not yet assessed". `<section id="gw">` after section 10: static explanation, where, how to read it, Open button, an 8-row static table ("The event at a glance"), "What this is, and what it isn't", credit; loader. | 70,008 (+9,095 vs main) | `93ebd075…9860` |
| `sources.html` | `#signals-gw`: source, processing, sound, files with sizes and shas, limits, credit with the full acknowledgement paragraph. | 230,562 (+7,602 vs main) | `46191f0c…74d1` |
| `phase1/signals/test_build_gw.py` | Builder tests (§3.2). | — | `da3c201a…5062` |
| `phase1/signals-gw-ui.test.cjs` | UI suite with 47 break definitions (38 module, 9 page) (§3.1). | — | `e0e58fd0…7f9c` (cap update, 5 Dec; `4775b727…f1d0` at `50f0a91`) |
| `phase1/signals-ui.test.cjs` 1d, 1e; `phase1/signals-sound-ui.test.cjs` 1c | 1d now pins 12B as available and 12A as not yet assessed; the catalogue-control pins extended by `#gw`, with dated wording as for sections 7–9. | — | — |

**REGISTER:** not changed in the preview; written at the release candidate, as for sections 7–9.

### 1.1 Display (D1–D12 as accepted)

- **Reference.** One reference time, T_EVENT = GPS 1126259462.4 (09:50:45.4 UTC). Every window, axis and readout is relative to it (the rev 1 T_REF crop is corrected; the builder keeps it as a failing control).
- **Traces.** H1 and L1, −0.6 to +0.2 s, 1,639 samples each at 2048 Hz, two equal panels on one shared scale.
  - **Default:** measured strain, filtered 35–350 Hz with selected narrow peaks attenuated, in units of ×10⁻²¹.
  - **Whitened:** units of σ, the noise level in the quiet stretch −12 to −4 s; the text says σ is not the detection significance.
  - **Align (whitened only):** L1 shifted 6.9 ms and inverted, labelled "(inverted)".
- **Model.** Off by default; dashed and separate; drawn from each model file's own start time (H1 1126259462.2500498, L1 1126259462.2500079); never shown on the whitened view (the checkbox is disabled there); described as a calculation, not a measurement.
- **Readout.** Seconds from T_EVENT, UTC to the millisecond, GPS, sample k of 1,639, both detectors' values (and the model's when shown). Default selection is the H1 envelope peak (sample 1280). Arrows move one sample, Page Up/Down 41 samples (20 ms), Home/End go to the ends; a pointer click selects the nearest sample.
- **Spectrogram.** −2.0 to +0.4 s, 16–512 Hz, fixed scale 0–25 (white above 25), H1 or L1.
- **Sound (D6).** Four 4.0 s clips at 8 kHz, levelled to their own peak (relative loudness only), labelled "not a recording". The +400 Hz clips state both the original band and the band heard ("35–350 Hz heard as 435–750 Hz; timing unchanged").
- **Static alternative.** The explanation and the 8-row table are present without loading anything. The peak times in the table equal the assessment's.
- **D10 wording.** "GWTC-2.1 values for GW150914, event version GW150914-v4, checked 5 December 2026". The phrase "latest catalogue" appears nowhere.
- **Not present.** No map marker or source coordinates (the direction is described as a long arc of sky), no live claim, and no 12A content.

### 1.2 Loading and failure contract (rev 2 §7, as implemented)

- **Lifecycle (as sections 7–9).**
  - Nothing is fetched before Open.
  - Each Open has one generation and one AbortController.
  - One overall 15 s deadline, rechecked before reveal.
  - The hidden, inert build and draw happen before reveal.
  - `pagehide` releases the panel, every clip element and object URL, and any job in flight.
- **Loader.** Generation-checked script load with SRI, its own deadline, and `pagehide` retirement.
- **Open fetches four files.** Module, data and both grids; no audio.
- **Order of checks.** Capped read (Content-Length, then the streamed total), then exact length and sha256, then parse, then schema and decoding, then build and draw.
- **Terminal, no retry:** integrity and schema. **Retryable ("Try again"):** network, timeout and draw.
- **Schema:**
  - exact key order at every level;
  - identity and source shas equal to the pinned values;
  - window, series start, dt, n, scale and units equal to the pinned values;
  - decoded byte length exactly 2n;
  - model t0 and n equal to the pinned per-detector values;
  - peaks inside the window and finite;
  - grid metadata equal to the pinned values, with codes checked field by field;
  - audio rate, transform label and window equal to the pinned values, keys in order;
  - quiet interval and alignment pinned;
  - no coercion anywhere (`Number.isSafeInteger`, exact `===`).
- **Grids fail locally.**
  - The panel opens without waiting for them.
  - Each grid is capped and hashed, decoded with `createImageBitmap`, and checked for its dimensions.
  - Integrity and decode failures are terminal for that grid; network and timeout failures get "Try the spectrogram again", which refetches only the failed grid.
  - With no 2D canvas, the chart still opens and the spectrogram says it can't be drawn.
- **Clips fail locally.**
  - Each clip is its own job: its own AbortController, a 15 s deadline, a generation check, capped and hashed, its duration checked (4 ± 0.05 s), and only then adopted as the element.
  - Integrity and decode failures are terminal for that clip; pressing Play again does not refetch it.
  - A network failure is retried by Play.
  - Choosing another clip, or leaving, cancels a clip that is still loading.
  - Under a strict autoplay policy the clip plays from the press, or asks the visitor to press Play again.
- **One player.** Starting a clip pauses every other `audio` element on the page (`pauseOthers`). A capture-phase `play` listener on `document` pauses this section's clips when anything else starts.
- **Change during the build.** `signals-gw.js` lost a redundant model-window check. It could never fail, because the model start, its count and the window are pinned exactly on the line before, so no test could reach it. The model's containment is asserted in the builder.

## 2. Measured sizes, and the caps as amended by Chad (5 Dec 2026)

**Chad's decision (5 Dec):** "P1 and P2b accepted." Caps set to module 30,000 B, first open 80,000 B, audio total 75,000 B, each clip 22,000 B. The four 16-bit, 8 kHz clips are kept unchanged. This accepts the size budgets only; no merge or deployment. P2a (12-bit) is not taken.

| Item | Measured | Original D9 cap | Overrun against D9 | Cap now | Status |
|---|---:|---:|---:|---:|---|
| Data JSON | 24,031 | 30,000 | — | 30,000 | within |
| Grids (two) | 18,891 | 24,000 | — | 24,000 | within |
| Module | 29,772 | 20,000 | +9,772 | **30,000** (P1) | within (228 B headroom) |
| First open (module + data + 2 grids; 4 requests) | 72,694 | 70,000 | +2,694 | **80,000** (P1) | within |
| Audio, four clips | 72,117 (15,106 / 16,044 / 19,469 / 21,498) | 60,000 total | +12,117 | **75,000** (P2b) | within |
| Largest clip (L1 +400 Hz) | 21,498 | 20,000 each | +1,498 | **22,000** (P2b) | within (502 B headroom) |
| Each clip | 1 request, only on its first Play | — | — | — | — |
| `signals.html` | +9,095 vs main | — | — | — | Animals 19b historical gate (≤ 3,500) exceeded; disclosed, not raised (as for section 9 at +7,814) |
| `sources.html` | +7,602 vs main | — | — | — | — |

Measured with the UI suite's request log (bytes served) and `wc -c`; first open counted from the module request to the last grid.

**What the decision chose between (kept for the record):**

- **P1: module and first open.** The module carries two views, the model, alignment, a spectrogram, a four-clip player with per-clip jobs, and the grid and clip failure paths. The alternative, a second on-demand module, was not taken.
- **P2: audio.**
  - **P2a (not taken):** 12-bit clips, measured 50,852 B in total (`audio-12bit-measure.txt`).
  - **P2b (accepted):** keep 16 bits and raise the caps.

**Cap checks.** The suite now enforces the amended caps: 0e for data and grids, 0f for audio total and per clip, 1h for the module, 1i for first open. It prints the original D9 figures beside each measurement. Only the cap constants, these checks' labels and the header comment changed in `phase1/signals-gw-ui.test.cjs`. The module, assets, builder, processing and behaviour are byte-identical to `50f0a91`. Run with the amended caps: **143 passed, 0 failed** (`gw-ui-caps.txt`).

**Headroom.** The module is 228 B under its cap and the largest clip 502 B under. A review fix that adds code would need a new size decision.

## 3. Tests (focused, by the testing rule)

Local Playwright Chromium 158.0.8127.88; static server on 127.0.0.1:8899; fonts and external hosts blocked.

### 3.1 UI suite `phase1/signals-gw-ui.test.cjs`: **143 passed, 0 failed** (at `50f0a91`, and again with the amended caps)

What it checks:

- **0. Pins and integrity.**
  - Module pins equal every committed asset (bytes and sha256).
  - Loader SRI equals the module.
  - Window and peaks agree with `gw-assessment-results-rev2.json`, with containment PASS.
  - No autoplay, and no static audio element.
  - Measured sizes against the caps as amended on 5 Dec (§2).
- **1. Before and on Open.**
  - Catalogue: 12B live, 12A not yet assessed.
  - Nothing is fetched before Open.
  - The static explanation and the 8-row table are present without loading; the table's peak times equal the assessment's.
  - 15 required wording checks, including D10, "not a recording", σ, the model, "not identical to Figure 1", the L1 injections, 12A separate, and the credit with DOI and licence.
  - 4 forbidden ones: "latest catalogue", "sounded like", source coordinates, "live feed".
  - Open makes exactly 4 requests (module, data, 2 grids; no audio) and reaches ready at generation 1.
- **2. Default view.**
  - Filtered strain, model off, align off, H1 spectrogram, selection at sample 1280.
  - The exact readout string is computed independently from the committed bytes.
  - Both panels have 1,639 points each, equal heights and one scale.
  - Every point sits at its sample time relative to T_EVENT and its committed value (±0.06 px).
  - The axis reads T_EVENT.
  - Keys (Home, Page Up, arrow, End) and five sampled indices give exact readouts; a pointer click selects ±1 sample.
- **3. Model.**
  - Dashed, on both panels.
  - Each curve starts at its model file's own time, not a nominal +0.25 s, and carries its values (±0.06 px).
  - The readout includes the model; the note says it is not a measurement.
- **4. Whitened.**
  - The model is hidden and its checkbox disabled; align is enabled.
  - Exact σ readout with the caveat.
  - With align on, L1 is 6.9 ms later and inverted, and the readout says "(inverted)".
- **5. Spectrogram.**
  - H1: 39 above-scale cells, white. L1: 1, on the same fixed scale.
  - Each code maps to one colour, and the 127 distinct in-scale codes map to 127 distinct colours (catches any rescaling).
  - The text gives the fixed scale and the axes.
- **6. Audio.**
  - Nothing is fetched until Play; each clip is fetched once, on its first Play.
  - All four decode in Chromium at 8 kHz with a 4.0 s duration.
  - Exactly one plays at a time.
  - Playing a loaded clip again does not refetch it.
  - Another recording starting pauses ours (6h). Pressing Play here pauses another recording on the page (6h2).
  - Stop pauses and rewinds.
  - The labels give original and heard frequencies.
- **7. Leave after ready.**
  - Panel, clips and object URLs are released; the static text stays.
  - Open again works.
- **8. Data integrity.**
  - Tampered data fails terminally with nothing drawn.
  - An over-length body is not read to the end.
- **9. Schema: 29 negatives (each re-pinned so only the schema can catch it) plus a positive control.**
  - Identity and sources: extra key; event version v4; detectors reversed; a different raw sha.
  - Window and series: window relative to T_REF (rev 1); series start shifted; n as a string or 1638; scale null or negative; units changed; decoded length short; data not base64; dt 1/4096.
  - Model and peaks: model at nominal +0.25 s; model start outside the window; model n unsafe; model units; peak outside the window; σ as a string.
  - Grids: pin mismatch; autoscaled hi; c0 relative to T_REF.
  - Audio: rate 4096; transform mislabelled; window shifted; keys reordered.
  - Other: quiet interval changed; alignment not inverted.
  - Positive control: the same data re-encoded with whitespace and re-pinned loads.
- **10–12. Retryable failures.**
  - Data HTTP 503 offers Try again, and Try again loads.
  - The 15 s deadline fires.
  - A clock past 15 s after hashing is refused by the pre-reveal check.
  - A draw failure never passes through ready, is withdrawn, and Try again works.
- **13. Grids.**
  - Tampered grid: local integrity failure, terminal.
  - Undecodable grid: local decode failure.
  - HTTP 503: local, retried by the button, and only that grid is refetched.
  - Slow grid: the panel is ready without waiting, then that grid times out locally.
- **14. Clips.**
  - Tampered clip: local integrity failure; Play does not refetch it.
  - HTTP 503: local, and Play retries.
  - A clip of the wrong length is refused.
  - Leaving while a clip loads aborts it and leaves nothing behind.
  - Choosing another clip cancels the one loading.
  - A slow clip times out locally.
- **15.** Strict autoplay policy.
- **16. Leaving and reopening.**
  - Leaving while the data loads, before and after the module returns.
  - Leaving after the data arrived but before it is checked: the late result is not adopted.
  - A second Open cancels the first.
  - No page errors.
- **17.** No overflow at 390 px; without a 2D canvas the panel still opens.

**Break controls (47; each must apply, else exit 2, and the suite must fail):**

- **First full run:** 44 of 48 caught. The four that passed exposed gaps, each fixed and then shown to fail:
  - `stale-adopt`: added 16g (leaving during the hash).
  - `autoscale-spec`: added 5d (code-to-colour mapping).
  - `no-pause-others`: added 6h2.
  - `no-model-window-check`: the check was unreachable, so the check and its break were removed (see §1.2).
- **Final full run against the frozen module (`7e2c7cda…2875`):** **47 of 47 caught**, every one applied and exited 1 (`breaks.txt`). None of the 47 touches the cap checks. The cap update changes no module or page code, so this evidence is reused unchanged.

### 3.2 Builder `phase1/signals/test_build_gw.py`: **55 passed, 0 failed** (incl. fixtures and `--check`)

- **Expectations.**
  - The committed assets match the assessment rev 2 arrays (`package-arrays-rev2.npz`, pinned `7966df4e…f924`) and the 4096 Hz assessment clips. The 8 kHz H1 clip correlates 0.9999997 with the 4096 Hz clip; power bands are unchanged.
  - Grids are byte-identical to the assessment grids.
  - Top-level keys exact and in order (1d2).
  - The acknowledgement snapshot is pinned, and the paragraph appears in `SOURCE.json` verbatim (1g).
- **Fixtures:** NaN in strain; DQ bit cleared in 126; L1 injection mask changed to 31; a slice mismatch. Each fails the build.
- **Rebuild:** `--check --module` is byte-identical.
- **Builder breaks, all 8 caught:**
  - `no-notch`: build fails (Fig. 1 agreement 0.44 / 0.48).
  - `rev1-crop`: build fails (containment).
  - `speed-change`: build fails (audio self-check).
  - `psd-32s`: 13 test failures.
  - `model-nominal`: 2 failures.
  - `autoscale`: 4 failures.
  - `inj-unchecked`: fixture 7 fails. The fixture run now carries the caller's BREAK.
  - `keys-extra`: 1d2 fails (added for this).

### 3.3 Affected shared Signals suites

| Suite | Result |
|---|---|
| `signals-ui` (1d and 1e updated for 12B) | 66 passed, 0 failed |
| `signals-sound-ui` (1c updated for `#gw`) | 86 passed, 0 failed |
| `signals-nav` | 3,886 passed, 0 failed |
| `signals-magnetic-ui` (retained Hermanus files staged from the Mac, `SHA256SUMS` OK) | 110 passed, 0 failed |
| `signals-solar-ui` | 76 passed, 0 failed |
| `signals-animals-ui` | 107 passed, 1 failed: **19b** historical page-growth gate (+9,095 B against ≤ 3,500). Disclosed, not raised; no Animals pin extensions, per the go. |

## 4. Screenshots (local Chromium, sticky header unpinned for the capture)

`gw-desktop-filtered.png`, `gw-desktop-filtered-model.png`, `gw-desktop-whitened-aligned.png`, `gw-w390-filtered.png` in the evidence folder.

## 5. Carried limits and open items

- **Not tested:**
  - Safari and real devices (FLAC decoding in Safari is untested);
  - a second engine;
  - screen readers;
  - real bfcache (leaving is synthetic `pagehide`/`pageshow`);
  - slow real networks.
- **Decoding** was checked only in Playwright Chromium 158.
- **Source qualifications (assessment rev 2):**
  - agreement with the detection paper's Figure 1 is close but not identity;
  - the calibration uncertainty is quoted as the paper's;
  - the L1 continuous-wave injections are present (disclosed, far too weak to see);
  - the GWTC-2.1 parameters are labelled by event version and check date;
  - the acknowledgement custody is the 5 Dec snapshot (pinned, `e4383282…58e1`).
- **Sizes:** P1 and P2b accepted by Chad on 5 Dec (§2). The overruns against the original D9 caps are recorded there.
- **Test debt (unchanged):** Animals 19b (historical); `smoke-fixes`; the two stale Animals tamper definitions.

## 6. For GPT

Review the frozen candidate (this commit) against assessment rev 2 §7, §6 and D1–D12. Evidence:

- `reviews/evidence/2026-12-05-signals-gw-ui-preview/`: `gw-ui.txt`, `gw-ui-caps.txt`, `breaks.txt`, `builder-tests.txt`, `builder-breaks.txt`, `suites.txt`, `audio-12bit-measure.txt` and four PNGs;
- the retained sources on the Mac: `~/Documents/Mother Earth/_source-data/signals-gw/` (`SHA256SUMS`, `SHA256SUMS-ack.txt`).

No merge, deployment or release candidate is prepared. Production would need Chad's own Approve line, after GPT's preview and RC reviews.

## 7. Revision r1: GPT's preview review of `63778ef` (REVISE R1–R4; C1, C2)

5 Dec 2026 · Claude.

- **GPT's review**, relayed by Chad and read from GPT's folder on the Mac, is filed unchanged:
  - review: `reviews/2026-12-05-signals-gw-ui-preview-review-gpt.md` (14,796 B, `0f107cf7…1526`);
  - evidence: `reviews/evidence/2026-12-05-signals-gw-ui-preview-review-gpt/SIGNALS-GW-UI-PREVIEW-REVIEW-EVIDENCE-2026-12-05.zip` (6,990,954 B, `e7147f7b…c3cf`; CRC clean, 15/15 MANIFEST entries match).
- **Unchanged:** the data file, both grids, the four 16-bit 8 kHz clips, `SOURCE.json`, the builder and its tests, the scientific processing, and Chad's accepted caps (P1, P2b).
- **Changed:** `signals-gw.js`, one wording fix each in `signals.html` and `sources.html`, `phase1/signals-gw-ui.test.cjs`, and the records.

### 7.1 Fixes

- **R1: the aligned Livingston readout now reads the trace under the cursor.**
  - The readout is defined at the cursor's displayed time t.
  - With alignment on, L1 is looked up at detector time t − 6.9 ms, interpolated linearly between its two neighbouring samples (the same straight segments the chart draws), and inverted.
  - The readout labels it: "L1 (shifted 6.9 ms, inverted; detector time GPS …, interpolated)". The displayed time stays first, so the two times are distinguished.
  - Before the shifted record starts (samples 1–15, the first 6.9 ms), it says "no sample here (its record starts 6.9 ms later once shifted)". It never wraps, indexes outside the array or shows zero.
  - Unaligned readouts are unchanged (same-time values).
  - At zero-based sample 1280 it now reads −4.9 σ at detector time GPS 1126259462.4181, matching GPT's independent −4.86262526085047 σ. The old code showed +1.4 σ.
- **R2: hiding the page cancels a clip that is still loading, and nothing starts while hidden.**
  - `visibilitychange` to hidden cancels a pending clip job, whether it is still fetching or decoding. That aborts the request, drops the element and revokes its URL, and the note says "Stopped loading because the page was hidden. Press Play to load it."
  - `start()` refuses to play while `document.hidden` and asks for Play. This covers a late callback even if no visibility event arrived.
  - Becoming visible resumes nothing; Play is needed.
  - Clips already playing still pause on hide, as before.
  - Everything stays local to the sound: the chart, spectrogram and table stay ready.
- **R3: grids and clips check an absolute deadline after every asynchronous stage, not only the timer.**
  - **Each grid job** has `dl = t0 + 15 s` and checks it after the fetch, after the bitmap decode, and again before committing its codes.
  - **Each clip job** has `dl = Play + 15 s` and checks it after the fetch and in `canplay` before adoption.
  - **Expired results** become a local, retryable timeout. Late bitmaps are closed; late elements are dropped and their URLs revoked. The required panel stays ready.
  - **The watchdog timers stay** as the second guard and still cancel slow requests at the deadline.
- **R4: each grid is its own job.** Each has its own AbortController, timer and deadline.
  - A retry replaces only the slot it retries, so a healthy request for the other grid is neither aborted nor refetched, and gets no invented error.
  - Leaving (`pagehide`) and a new Open still cancel every outstanding grid request.
- **C1: narrow-screen labels.**
  - Below 480 px of plot width, the axis shows five tick labels (every 0.2 s) without the "s" unit, since the caption names seconds.
  - The caption drops its "(GPS 1126259462.4)" part, so it is no longer cut off at 390 px. That clipping was also present at `63778ef`, and I found it in my own screenshot. The GPS time remains in every readout.
  - Readout precision is unchanged.
- **C2: injection wording follows the source.** The static table now says Livingston "carried continuous simulated pulsar signals, which GWOSC describes as probably too weak to detect". `sources.html` gains the same "probably". The source finding and masks are unchanged.

### 7.2 Size (module cap raised by Chad to 30,500 B)

| Item | `63778ef` | Revised | Cap (accepted 5 Dec) | Status |
|---|---:|---:|---:|---|
| Module `signals-gw.js` | 29,772 | **30,456** | 30,000 → **30,500** (Chad, 5 Dec) | within (44 B headroom) |
| First open (module + data + 2 grids) | 72,694 | 73,378 | 80,000 | within |
| Data, grids, four clips | unchanged | unchanged | — | within |
| `signals.html` | +9,095 vs main | +9,123 vs main | — | Animals 19b historical gate, disclosed |
| `sources.html` | +7,602 vs main | +7,611 vs main | — | — |

- **Where the extra bytes go:** about 400 for the per-grid jobs and absolute deadlines (R3, R4), about 250 for the shifted lookup and its labels (R1), about 200 for the hide handling (R2), and about 150 for the narrow labels (C1). The fix also removed about 300 B of grid error strings that were never displayed, since the spectrogram message is chosen from the error kind.
- **No other reduction tried.** I did not strip comments or minify to get under the cap.
- **Chad's decision (5 Dec, after revision r1):** "we can raise the cap for this one i am happy with that". The module cap is now 30,500 B, for this section; the other caps are unchanged.
  - Only the cap constant, check 1h's label and the test header changed.
  - Run: **177 passed, 0 failed** (`gw-ui-r1-cap.txt`).
  - The break evidence (`breaks-r1.txt`) already counted only failures other than 1h, so it stands unchanged.

### 7.3 Tests

- **UI suite `phase1/signals-gw-ui.test.cjs` on the revised head: 176 passed, 1 failed at the 30,000 B cap.** The one failure was 1h, the module cap (`gw-ui-r1.txt`). With Chad's raised 30,500 B cap: **177 passed, 0 failed** (`gw-ui-r1-cap.txt`, §7.2).
- **New and changed checks.**
  - **R1:**
    - 4e and 4g check the aligned readout at samples 0, 14, 15, 16, 900, 1280 and 1638 against an independent oracle. The oracle searches the shifted sample times of the drawn trace for the cursor time and interpolates there. It does not use the module's index formula.
    - 4f reproduces GPT's −4.86262526085047 σ to 1e-9.
    - 4h checks the exact −4.9 σ string at detector time GPS 1126259462.4181.
    - 4i checks that the unaligned readouts are unchanged, with no shift wording.
  - **R2** (visibility simulated through `document.hidden` and `visibilitychange`; every `play()` is logged with the hidden state; `canplay` can be held):
    - 18a–c: hidden during the fetch; the request is cancelled and aborted; nothing starts when visible again; Play loads it.
    - 18d: hidden during decode; the late `canplay` adopts and plays nothing.
    - 18e–g: hidden with no event delivered; the start guard refuses, and Play starts it once visible.
    - 18h: positive control; a playing clip pauses on hide and does not resume.
  - **R3** (timers of 5 s or more are held back, as deferred watchdog delivery; a cleared timer never fires; the page clock is advanced after the panel is ready; bitmap and `canplay` completion are released before any watchdog):
    - 19a–a3: grids completing at 20 s time out locally, both bitmaps are closed, the late watchdog changes nothing, and a retry with a fresh deadline draws both.
    - 19b: grids completing just inside, at 14 s, are drawn.
    - 19c–c2: a clip ready at 20 s times out locally, its element and URL are released, nothing plays, and the late watchdog changes nothing.
    - 19d: a clip ready at 14 s plays.
    - 13g: the watchdog cancels a slow grid's request at the deadline.
    - Existing 13f and 14h are kept.
  - **R4:**
    - 20a: H1 fails while L1 is still loading. Retrying H1 leaves L1 alone: both end ready, L1 is fetched once, and no L1 error appears.
    - 20b: leaving with an H1 retry and the first L1 request both in flight aborts both.
  - **C1:**
    - 2g2: at desktop width, nine tick labels with units.
    - 17c: at 390 px, five labels and full readout precision.
    - 17d: at 390 px, every chart label fits inside the chart.
  - **C2:** 1e requires the cautious wording and forbids "far too weak to see".
- **The new checks fail on `63778ef`.** Running this suite against an untouched checkout of `63778ef` gives **24 failures**, every one in the R1–R4, C1 and C2 checks (`r1-new-tests-on-63778ef.txt`). 17d was added after that run; its break control `caption-overflows` shows it catching the clipped caption.
- **Break controls:** 57 in total, adding 10 new ones: `readout-same-index`, `readout-no-edge`, `hide-keeps-job`, `start-ignores-hidden`, `grid-no-late`, `audio-no-late`, `retry-aborts-sibling`, `leave-keeps-grids`, `ticks-crowded` and `caption-overflows`. `grid-gates-panel` and `grid-no-timeout` were re-anchored to the new grid code. Because 1h fails on every run while the module is over its cap, a break counts as caught only if it fails a check other than 1h. Results: `breaks-r1.txt`.
- **Builder:** unchanged. `--check --module` is byte-identical, and its 55/55 and 8/8 evidence is reused.
- **Shared Signals suites:** `suites-r1.txt`.
- **Harness note (disclosed):**
  - The first R3 run reported three failures. The cause was the test harness: held-back timers returned id 0, so `clearTimeout` couldn't cancel them, and releasing them later fired the panel timer that the module had already cleared. The harness now tracks ids, so a cleared timer never fires. The module was not changed for this.
  - Separately, the local static server stopped during the first fault run. Those runs were discarded and every fault was rerun with a server check before and after each run (`server=200/200` in `breaks-r1.txt`).

### 7.4 Revised files

| File | Bytes | sha256 |
|---|---:|---|
| `signals-gw.js` | 30,456 | `100cd44b…7eee` |
| `signals.html` | 70,036 | `ad66419e…7566` |
| `sources.html` | 230,571 | `a11a197c…54b1` |
| `phase1/signals-gw-ui.test.cjs` | 69,886 | `5edbc294…3b9f` (cap 30,500) |

- Loader key `202612050915`, SRI `sha384-fEE1zjiN3H5pLBEs/LTkV+V04VZga10tx4dfsqI6JRX4KiLW9/z7x6RbF7Xq0R5I` (`gw_sri.mjs --check` OK). Builder `--check --module`: CHECK OK, PINS unchanged.
- Assets are byte-identical to `63778ef`: data `950f8875…5842`, grids `9f9b5aab…1273` / `72be52a0…9d60`, clips `a429ff1a…be51`, `47dc49ff…4eca`, `3e92ed69…ddaa`, `5335de53…f7d0`.
- New evidence files in `reviews/evidence/2026-12-05-signals-gw-ui-preview/`: `gw-ui-r1.txt`, `gw-ui-r1-cap.txt`, `breaks-r1.txt`, `suites-r1.txt`, `r1-new-tests-on-63778ef.txt`, `gw-r1-w390-filtered-chart.png` (renamed in §8 to `gw-r1-w390-filtered-chart-SUPERSEDED-pre-caption-fix.png`: it was captured before the caption fix), `gw-r1-desktop-whitened-aligned-chart.png`. The earlier evidence files are kept as the record of `50f0a91` and `63778ef`.
- Shared Signals suites (`suites-r1.txt`): signals-ui 66/66, sound 86/86, nav 3,886/3,886, solar 76/76, magnetic 110/110; Animals 107/108, with 19b the disclosed historical gate at +9,123 B.

## 8. Records corrections after GPT's r1 recheck (N1, N2)

5 Dec 2026 · Claude.

- **GPT's recheck of `818d4c0`**, relayed by Chad and read from GPT's Mac folder, is filed unchanged:
  - recheck: `reviews/2026-12-05-signals-gw-ui-preview-r1-recheck-gpt.md` (12,531 B, `c62ffa9d…7915`);
  - evidence: `reviews/evidence/2026-12-05-signals-gw-ui-preview-r1-recheck-gpt/SIGNALS-GW-UI-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-05.zip` (10,655,587 B, `efa9e70d…88fb`; CRC clean, 23/23 MANIFEST entries match).
- **Result:** R1–R4 and C2 closed. C1's implementation and checks pass. Two records corrections are requested before RC.
- **Unchanged:** the module, the page, the data, the grids, the four 16-bit clips, `SOURCE.json`, the builder and all caps.

### 8.1 N1: stale data fingerprint printed in Sources

- **The defect.** `sources.html` §12B printed `6cedad7a…8bc8` for `gw150914-R1.json`, a fingerprint from an earlier build of the same 24,031 B file. The committed file, `SOURCE.json`, the module pin and the test pin all agree on `950f8875ce709314ee6a343d74630e2a681ac131f8ec4de6f6266d1ce74f5842`, which is now printed. The other six printed fingerprints were already correct. It was wrong from `50f0a91`; my preview audits checked the working pins but not this printed text.
- **The check.** New check **0g** in `phase1/signals-gw-ui.test.cjs` builds the expected "file (size bytes, sha256 …)" text for all seven assets from the committed bytes, not from a literal, and requires each to be printed in Sources §12B. It also requires that no other fingerprint is printed there.
  - Against `818d4c0`'s `sources.html` it fails and names the stale hash: 177 passed, 1 failed (`n1-sources-check-on-818d4c0.txt`).
  - Against the corrected file it passes: **178 passed, 0 failed** (`gw-ui-n1.txt`).
  - `GW_SOURCES_HTML` points the check at another copy of the page, which is how the negative run was made.

### 8.2 N2: narrow screenshot replaced by a final-code capture

- **The old image.** `gw-r1-w390-filtered-chart.png` was captured before the caption fix, and its caption still ends in a clipped "(GPS". It is kept, renamed `gw-r1-w390-filtered-chart-SUPERSEDED-pre-caption-fix.png`.
- **The new capture.** `gw-final-w390-filtered-chart.png` (48,364 B, `f8513010…03fc`) was taken at 390 px from the final module. The module served for the capture was checked during it: 30,456 B, `100cd44b…7eee`. `gw-final-w390-capture.json` records the capture:
  - caption "seconds from 09:50:45.4 UTC, 14 Sep 2015", ending after the date;
  - five tick labels, −0.6 to +0.2;
  - no chart text outside the 358 px chart (bounds measured with `getBBox`).

### 8.3 Changed paths and reused evidence

| File | Bytes | sha256 |
|---|---:|---|
| `sources.html` | 230,571 | `65282e43…6420` |
| `phase1/signals-gw-ui.test.cjs` | 70,931 | `a3cf791e…3c7c` (adds 0g) |

- **Records and evidence added or changed:** this record, the filed recheck and its ZIP, `gw-final-w390-filtered-chart.png`, `gw-final-w390-capture.json`, `gw-ui-n1.txt`, `n1-sources-check-on-818d4c0.txt`, the renamed superseded image, checklist rev 64 and STATUS.
- **Reused unchanged:** the R1–R4 functional evidence (`gw-ui-r1.txt`, `gw-ui-r1-cap.txt`, `breaks-r1.txt`, `r1-new-tests-on-63778ef.txt`), the shared suites (`suites-r1.txt`), and the builder and scientific evidence. The module and `signals.html` are byte-identical to `818d4c0`, and `sources.html` differs by one fingerprint string.

## 9. Preview review complete: GPT's records recheck PASS at `cff261a`

5 Dec 2026 · Claude.

- **GPT's records recheck**, read from GPT's Mac folder, is filed unchanged:
  - recheck: `reviews/2026-12-05-signals-gw-ui-preview-records-recheck-gpt.md` (5,765 B, `fb201117…b1b5`);
  - evidence: `reviews/evidence/2026-12-05-signals-gw-ui-preview-records-recheck-gpt/SIGNALS-GW-UI-PREVIEW-RECORDS-RECHECK-EVIDENCE-2026-12-05.zip` (417,147 B, `5940a049…e40f`; CRC clean, 28/28 MANIFEST entries match).
- **GPT's result:** **PASS** at `cff261a975043e33942475cbae4a2fbd308252f7`. N1 and N2 are closed, R1–R4 and C1/C2 keep their earlier closure, and no preview-review blocker remains.
  - 46/46 candidate paths match their committed Git identifiers.
  - 124/124 custody and records assertions pass.
  - Check 0g, run in isolation, gives the expected result in all four cases: it passes on the corrected page and fails on the old page, an extra fingerprint and an altered byte count.
- **Scope:** this closes the preview review. The release-candidate review is a separate stage that has not started. Production still needs Chad's own Approve line naming the exact candidate, and this PASS is not that approval. Nothing was merged or deployed.
