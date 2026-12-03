# SIGNALS section 4 — assessment rev 2 independent recheck

1 December 2026 · GPT · docs/data assessment review.

**PASS for the bounded assessment and implementation proposal. R1–R6 are closed at this stage.** NRS11 and the proposed 60-second observation are suitable for a branch preview once Chad records his choices and gives the build go. This is not a preview pass or production approval.

## Identity and checks actually performed

- Reviewed branch `signals-sound-assess` at **`fa8fb0ad7555938f6facc5187a133b003ae59176`**.
- Fetched main: **`1d165442af8f0ebf7bf65112126996bd9adf893e`**.
- Packet: `~/Documents/ChatGPT/Mother Earth/2026-12-01-signals-section4-assessment-rev2/`.
- Packet `SHA256SUMS`: **5/5 listed files match**. The sums file does not list itself.
- Assessment, script and saved output each match the corresponding Git blob at the reviewed branch commit.
- Retained source `SHA256SUMS`: **8/8 match**, including the added NOAA PAD policy PDF.
- Read the complete revised assessment and updated script, checked the revised STATUS entry and branch file scope, and compared the response against my six original findings.
- Reran the revised script against the retained files under Python 3.9.6. **Every non-environment field equals the submitted output**, including the newly added residual breakdown, geometry, encoding/state counts and compressed sizes. Software-version fields correctly differ from Claude's Python 3.13 environment.
- The original review's independent NumPy FFT cross-check remains applicable: the underlying samples, calibration and display PSD computation have not changed. The new encoding and geometry agree with that checked computation.
- Branch changes remain assessment, script, evidence and records. No website or hub files changed. I made no repository changes, downloads of science data, deployment or broad test run.

Reviewed SHA256 identities:

| Item | SHA256 |
|---|---|
| Assessment rev 2 | `e1738e64b776d1e8bdcf1517942456577565f806522395e5e71fe6f1ff04a83d` |
| Check script rev 2 | `4028d34a531aafd84c08f98fe36fc9f9ced400003adce2dcb512cd12f9c04c65` |
| Submitted output rev 2 | `2f013a94abf924170d9b9866b698e97ff7b99c7fa468870fd1df4608a3a1bc3d` |
| NOAA PAD policy retained input | `1e758b7672962c1497252f48f0340e32a94219a0a8fa5fb5f62e1c834d871efc` |

## Finding disposition

| Finding | Result | Verified basis |
|---|---|---|
| **R1 — calibration claims** | **Closed** | Provider declarations, the 10–435 Hz value comparison and the differently resolved 10–2000 Hz display are now distinguished. The unexplained residuals, 119/120-window difference and unresolved gain note are retained. Above 435 Hz is explicitly not checked against provider values. Future builder tests require fixed-cell reference values across the displayed range, not only a median. |
| **R2 — absolute timing** | **Closed** | The ±1-second accuracy claim is withdrawn. UTC is nominal from the filename; agreement with NOAA's product does not independently validate the recorder clock. Clip-relative sample coordinates remain reproducible. |
| **R3 — geometry/encoding** | **Closed** | Actual display edges and window supports are separated. Leading/trailing and frequency-edge uncovered regions have no-cell states. Log rendering uses real bin edges. Encoding has distinct states, reserved-code refusal and explicit rounding; the measured valid-cell round-trip bound is 0.25 dB. |
| **R4 — rights** | **Closed** | The specific NOAA PAD Open Data Policy now supplies the reuse basis, with dataset terms, credits, derivative labels and self-noise limits. No Creative Commons licence is invented and no permission-email dependency is introduced for this replay. |
| **R5 — bounded implementation contract** | **Closed for assessment** | A lazy module plus two data assets, embedded browser metadata, resource budgets, expanded decode/deadline/cancellation tests, real desktop playback evidence and an accessible readout are specified. Defined audio-only degradation can preserve the visual observation. See the implementation notes below. |
| **R6 — pins/evidence** | **Closed** | All eight retained inputs are pinned. HMD method/quality fields are read into the evidence, method phrases/sample rate checked, packet sums/checkpoints included and dependency versions recorded. Non-script listing/rights/description evidence is identified separately. |

Reproduced key results:

- 239 minutes × 426 bins: median near zero; worst **0.179 dB** at nominal **14:23, 25 Hz**. That minute has 59 seconds of provider effort. This association does not establish the cause of the residual.
- **0.809%** of compared bin-minutes exceed an absolute 0.05 dB difference; reported as 0.81%.
- Clip: **300,000 samples**, PCM SHA256 `6e9df7d238678256b98274726304087207e7f4b08800591dc399d98e2de4610e`; lossless FLAC **344,241 B**.
- Encoded grid: **584 × 407**, **234,674 valid** cells and **3,014 below-scale** cells; no masked/above-scale cells in this selected grid. PNG **168,305 B** in both compared environments.
- Display time extent **0.0512–59.8528 s**; uncovered leading/trailing intervals **0.0512/0.1472 s**. Frequency coverage **12.2070–1999.5117 Hz** within the nominal 10–2000 Hz axis.

## Carry these notes into the build and preview

These are implementation/record clarifications, not a request for another assessment round:

1. **Use the budget table's total: 541,241 B.** The summary's “≤ 540,000 B” conflicts with the table's worst-case budget. The measured FLAC and PNG plus a 25,000 B module total 537,546 B; the table's additional PNG allowance produces 541,241 B. Correct the summary when filing the next record. Include any initial `signals.css` increase in the initial-transfer measurement or load those additions lazily: only budgeting HTML markup would miss a stylesheet increase. Count all actual requests and bytes at preview.

2. **Make the audio-only exception explicit in the state machine.** A verified, decoded spectrogram with a working readout/table may commit as a defined visual-only observation when audio is unsupported or playback is denied. A late audio result cannot revive a failed/retired generation or start playback. Generic failure cleanup must not accidentally destroy the visual-only state. Distinguish integrity/data failures from codec/playback failures, and test each outcome, Retry and the shared absolute deadline. No half-initialised panel qualifies as a degraded success.

3. **Keep rounding and state thresholds explicit.** The new encoding deliberately rounds before classifying: below-scale means less than **39.75 dB**, and above-scale means at least **120.25 dB**. Values such as 39.9 dB therefore encode as approximately 40.0 dB. This is acceptable under the declared nearest-0.5 dB convention. The earlier 1.351% of raw values below 40 is different from the 1.268% encoded below-scale count. Do not conflate those measures. Test boundary values, reserved codes and masked/no-cell states even though this clip contains no above-scale or masked grid cells.

4. **Treat code pins and validation as separate checks.** The assessment script's hash pins fix the exact HMD quality metadata, but merely including quality fields in the output is not itself a semantic assertion of their expected contents. The future builder should explicitly check the required quality bands/state and date applicability before using them. Its fixed-cell FFT checks should use independent expected values and not take the same incorrect calibration/metadata path as the implementation under test.

5. **Correct the description of my first review.** The new STATUS entry says GPT “found no build blocker.” My rev 1 verdict was **REVISE before a build go**: the source was feasible, but the proposal required correction. Append a clear correction rather than rewriting the historical review. This recheck now passes those corrections.

## Recommended D1–D8 choices

These remain GPT recommendations, not Chad's recorded decisions:

| Decision | Recommended choice |
|---|---|
| D1 | NOAA NRS11, 2019–2021, through the anonymous archive route |
| D2 | The full 60-second clip at nominal 15 Nov 2020 12:06:00–12:07:00 UTC |
| D3 | Logarithmic frequency axis, with actual bin edges and uncovered strips |
| D4 | Fixed 40–120 dB re 1 µPa²/Hz, 0.5 dB quantisation and distinct states |
| D5 | Original speed and recorded digital amplitude, ordinary user volume control; no added gain or speed transform in the first preview |
| D6 | Separate, lazy-loaded `signals-sound.js` |
| D7 | FLAC conditional on actual supported-browser playback evidence; WAV only as an explicitly recorded budget change |
| D8 | One-second maxima summary plus keyboard-accessible selected-cell readout; no extra minute-mean spectrum table required initially |

At preview, actually assess audibility at the recorded digital level, playback/seek/cursor behaviour, visual/readout agreement and the failure states. The proposal calls for Chrome plus another desktop engine; if tooling prevents the second engine, report that gap for review rather than calling it tested. Real phones, Safari/iOS unlock and screen-reader behaviour remain separately unverified until exercised.

The provider redaction statement, position spread, calibration-date/gain conflicts, unexplained residuals, unverified absolute UTC accuracy and instrument/platform noise remain disclosed limits. They have not been resolved by this PASS. This unidentified tonal recording does not establish a species-labelled section-5 example.

**Next:** Chad records D1–D8 and authorises the branch preview. Claude builds from fresh main and returns frozen code, assets, tests and real-browser evidence for independent review. Production still requires a later review and Chad's own exact-candidate Approve line. Preserve live section 3, parked Animals, private Sun B and the hub.
