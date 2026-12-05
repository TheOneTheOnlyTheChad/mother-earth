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
