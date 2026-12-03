# SIGNALS section 5 — independent branch-preview review

2 December 2026 · GPT · **REVISE. Do not advance this freeze to a release candidate yet.**

- Branch: `signals-animals-ui`.
- Freeze: `cae6ab590a40e3e673fbddb19bdbb5a7a76b0373`.
- Base/current remote main checked: `aae04b036068710f92f62016b850778656f13c5e`.
- Reviewed packet: `SIGNALS-SECTION5-PREVIEW-PACKET-2026-12-02/`.

The four-recording design, separate lazy module and shared axis are sensible. The new playback workaround has an unintended gain error, and the accelerated version needs stronger control/ownership handling. Passing the submitted suites does not cover the reproductions below.

## Evidence actually reviewed

Packet SHA256SUMS pass 3/3. All 36 files extracted from the screenshots/logs archive match their frozen Git blob identities. Reviewed the module, page loader, builder, builder tests, relevant UI-test logic, SOURCE record, supplied logs and narrow screenshot. The frozen branch is retrievable, and main has not moved. Section 4's implementation and shared CSS are unchanged; the two earlier UI suites have the disclosed catalogue maintenance edits.

Submitted evidence is 98/0 UI, 18 applied/caught breaks, builder 17/0, section 4 86/0, section 3 66/0, navigation 3,886/0. GPT did not independently rerun that complete browser sweep. I rebuilt the scientific assets against the retained inputs and independently checked the playback conversion and summary selection, plus targeted browser probes in Mac Chrome.

For browser probes, the frozen module and SRI remained unchanged. A reviewer-only local HTML fixture delayed the accelerated-file fetch by 4.5 s and exposed read-only player/fetch observations in a test `<pre>`. The delay exercises a normal slower-network ordering, without changing the application module. No production site, source file or project branch was changed.

## Required findings

### R1 — Playback-only upsampling adds an unintended +6.02 dB

`build_animals.py:up2()` passes `window=h * UP['up']` to `scipy.signal.resample_poly(..., up=2, down=1)`. The resampler applies its own interpolation gain; multiplying the custom filter by two again doubles the signal amplitude.

Independent results:

- A 100 Hz test tone gains **6.02066 dB** away from edges.
- Served original-blue-whale FLAC versus NOAA's retained original: **+6.02044 dB** RMS.
- Served accelerated FLAC versus NOAA's retained accelerated file: **+6.02060 dB** RMS.

This contradicts the original/NOAA clip-level labels and makes the accelerated sound approximately 6 dB louder again beyond NOAA's own measured difference. The current filter-response tests check the design coefficients, not end-to-end conversion gain, so they miss this.

**Fix:** remove the duplicate interpolation gain, rebuild both playback files and their metadata/hash pins, then remeasure sizes. Check actual end-to-end passband gain on synthetic tones and the real low-frequency material; also retain duration, image suppression and clipping checks. A deliberate break restoring the duplicate multiplier must fail an amplitude check. Account for filtering/quantization and exclude edge transients in the tone check. Do not describe the converted playback as byte-identical to NOAA's PCM.

### R2 — Newly loaded 6× audio ignores the volume control

Reproduction in Mac Chrome:

1. Open A, set Volume to **0.15**.
2. Choose NOAA's 6× version and let it finish loading.
3. Slider remains **0.15**, original audio volume is **0.15**, but the new 10-second audio element has volume **1.0**.

The input listener applies volume to elements already created; `prepareAudio()` never applies the existing slider setting to a later element. Selecting the deliberately louder version can therefore override the visitor's chosen attenuation.

**Fix:** apply the current user volume when each audio element is created/adopted and when switching variants. Test actual `audio.volume`, not just the range input, for a non-default setting before and during delayed accelerated loading. A mutation removing volume inheritance must fail. Keep the chosen slider and every playable variant consistent.

### R3 — Delayed 6× completion overrides newer intent and is not cancelled when retired

Two independent reproductions with the delayed-file fixture:

**Changed speed choice:** Open A → choose 6× → immediately choose Original. When the delayed file completes, the Original radio remains checked, but the clock changes to **“0:00.0 / 0:10.0 played (original 0:00.0)”** and the message says NOAA's accelerated version. Internally, playback was switched to 6× by the unconditional `setVariant('x6')` in `loadX6()`. The UI now describes a different choice from the one it will play.

**Changed recording:** Open A → start loading 6× → choose B while it is pending. The accelerated fetch's signal is not aborted; the fixture records `x6started:1, x6aborted:0, x6done:1` after B has loaded. `loadX6()` owns a local AbortController which `retire()` cannot reach. Its early stale returns also do not consistently clear its timer. Stale-generation checks prevent the observed fetch from replacing B, but the promised cancellation/cleanup is incomplete.

**Fix:** give accelerated loading explicit owned cancellation and a request/variant-intent token. A newer Original choice must remain Original; the accelerated result may be cached only under a documented ownership policy or cancelled, but must not select itself. Recording switches, page exit and retries must cancel/release its pending work and timers. Do not let old audio callbacks, including a rejected `play()` promise, write into a later recording's status. Verify matching radio, actual chosen audio, duration/clock and current volume after each ordering. Add targeted breaks for stale accelerated selection and missing accelerated-fetch cancellation, not only the original-load generation checks.

### R4 — “Loudest cell” summaries select by clipped/quantized code, not actual PSD

The builder's `summary()` and browser's `summarise()` choose the first highest encoded code. All values above −40 dB map to 255, so ties lose the information needed to identify the actual loudest cell. Quantized finite codes can tie too. Recomputing expectations from the same PNG reproduces this convention but does not establish the claimed maximum.

Concrete midshipman examples from the retained PCM and stated STFT:

- At second **2**, the table selects **196.289–202.148 Hz**, whose highest unquantized value is about **−39.86 dB**; the actual maximum is about **−39.07 dB** at **96.680–102.539 Hz**.
- At second **4**, it selects **202.148–208.008 Hz** (about **−39.07 dB**), while the actual maximum is about **−36.35 dB** at **196.289–202.148 Hz**.

Both selections have code 255, so the display correctly says above scale but incorrectly calls the selected frequency the loudest. This also affects the no-canvas fallback's scientific meaning.

**Fix either way:** choose summary winners from unquantized PSD before encoding and pin those indices/values, with appropriate validation; or explicitly label the table as one representative cell at the highest displayed/quantized level, making ties and above-scale loss of ordering clear. Do not claim a unique loudest frequency when the encoded data cannot resolve it. Include an independent test with two unequal above-scale cells and a finite quantization tie. Pixel max-pooling may still show saturated colours, provided its description does not claim an exact unquantized winner.

## Wording and evidence corrections to carry with the fixes

- The module's “What this is” text again says **“NOAA adjusted the clip loudness”** categorically. Restore the assessed distinction: measured peaks are consistent with normalization; the processing procedure is undocumented. The 6× RMS relationship is an estimate, not a known NOAA gain setting.
- “Browsers do not play 2,000” overgeneralizes one tested Chromium build. Say the tested Chromium refused the supplied 2 kHz formats; other engines remain unverified. Likewise, an anti-imaging filter suppresses images; it does not create a mathematically absolute zero above 1 kHz after finite filtering and PCM quantization. Describe retained bandwidth and measured suppression, rather than “nothing above 1 kHz is added.”
- Initial shell wording currently says 0.13–0.47 MB per opening, whereas the current largest first opening is about **0.49 MB** including the module. Update visible costs after the corrected build.
- The existing `stale-adopt` break is caught at request-abort assertion 10b, while its adoption assertions continue passing under that mutation. The packet discloses this correctly. Keep that precise description; it is not evidence that those assertions independently detect stale adoption. New accelerated-load breaks must fail their intended assertions.
- My `build_animals.py --check` differs in `SOURCE.json` because it records software versions. The nine FLAC/PNG assets and embedded data block reproduce byte for byte; SOURCE's non-environment fields reproduce. Preserve this as an environment-specific record difference, not a full byte-identity pass in my environment.

## P1 and P2 — recommendations for Chad

**P1: yes to 4 kHz playback in principle, after R1 is corrected.** Upsampling for decoder compatibility is sensible, preserves time and pitch, needs no new source acquisition, and is preferable to withholding blue-whale audio in the tested browser. Keep the spectrogram at the supplied source rate and explain any softened high-end content. The current accidental gain is not part of that approval. Retest the corrected files in Chrome; other-device/engine gaps remain.

**P2: accepting a 55,000-byte lazy module cap is reasonable.** The current 52,533 bytes include four records, summaries, styles, validation and player logic; section 4 and the shared stylesheet stay stable. The disclosed approximate 1.22 MB total is optional across all recordings, not an initial-page download. There is no reason to cut scientific labels or failure handling merely to meet the old 30 KB estimate. Chad still owns the budget decision, and corrected assets plus any extra fix code need fresh accounting. Do not assume a larger cap if the fixed module exceeds 55 KB.

Human listening is worthwhile once the unintended gain and volume mismatch are fixed. It supplements numerical/browser checks; it does not validate species identification or calibration. Do not use a listening comparison of this freeze as evidence that NOAA's relative levels were preserved.

## Next

Return a new frozen branch preview with R1–R4 fixed, targeted regressions/mutations and corrected costs/wording. No new science acquisition is needed. RC work (Sources, REGISTER, narrow Animals pins, manifest/verifier and affected sweep) waits for the preview recheck and Chad's go. No merge, deployment or hub action is authorised by this review.
