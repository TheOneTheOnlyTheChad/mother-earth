# SIGNALS C6 real-data result — independent review, 13 December 2026

**PASS for input integrity, independently reproduced A4 checks and summary consistency. HOLD final spectrum-result acceptance and preview pending one evidence addition (R1 below).** No numerical failure or reason to repeat acquisition has been found.

Candidate `8ad19a9959c90d6aa433fb0069bc28db0dc84f11`, branch `signals-c6-assessment`. GitHub pane confirms this result commit has parent `4111d8d6cfda290d5e7d0649c6cd325fa7b10041`, which introduces the runner/A4 criteria and has parent `fd14fc83a10e326a6db68fdab2a9f8bf6bf5c7f9`. This corroborates the recorded sequencing; commit ancestry alone cannot establish when a private computation executed.

## Independently verified

- Mac packet and nested evidence manifest hashes match. Runner SHA-256: `833b4414fc13ca3e362ed2a383be405c8a39ce07e3cf96d0d7c532ffa3d7f9be`.
- All **23 actual Mac input files** match the runner's pinned hashes, including both previously independently reconstructed assemblies. Cloud destination verification is Claude's recorded evidence, not a direct GPT inspection of that cache.
- Both assemblies remain exactly 432,000 int32 samples; all ten repair target values match the ObsPy result record. The ObsPy/libmseed comparison is implemented sensibly in the runner, which checks identity, 1 Hz, phase, completeness, conflicting values and exact equality against the pinned assemblies. GPT has not rerun ObsPy here.
- The retained StationXML contains one channel epoch covering both windows, with sensitivity 5,630,200,000 and the recorded epoch boundaries. This makes the response choice consistent for both starts and throughout both windows.
- GPT independently recomputed the entire A4 scan from the actual assembled integer samples, using separate standard-library code. Both results agree with the JSON: event min/max −351,335 / 322,841; background −128,111 / 121,875; longest extrema runs 1/1 each; zero near-scale, step and spike flags under the committed criteria. The independent 99.9th-percentile differences agree to floating-point rounding (17,053.02 / 12,108.008); robust difference scales agree (4,822.8978 / 2,948.8914).
- All seven reported peak frequencies are within their frozen bands and lie on the 4N frequency grid. All seven labels follow the reported C1 ≥ 10 dB AND C2 ≥ 15 dB decisions. Five passing regions are internally consistent; 2S1 fails C2 and 1S2 fails both. Nothing in this comparison warrants retuning.
- GPT's retained processing review and archive hashes match the values reported as filed: `9dc83d624374ed7eb34637c1866a130456f412346e80e9ff23ecb8d58980eaca` and `acc222d60baae807b929d18a55875086bd3bfd036e3a8a5d0dab0602e38ea6d8`.

## R1 — provide the existing full spectra for independent result checks

The packet contains only summary JSON and reported spectrum hashes. The two full arrays remain solely in Claude's cloud cache. A hash plus seven selected rows does not let GPT independently verify that the selected peaks are the band maxima, recompute the flank medians, check background amplitudes, reproduce C1/C2 or validate the stated array hashes.

Copy the **existing, unmodified** `c6-spectrum-event.npy` and `c6-spectrum-background.npy` into the private Mac review packet, with a fresh manifest and a short addendum. Preserve all 1,832 grid points, including the full flanks. No reprocessing, retuning, new provider request or public/Git waveform export is needed. The float64 array payloads total 58,624 B before their small NPY headers.

Expected hashes are of the raw little-endian float64 stacked frequency/amplitude arrays, **not the NPY container bytes**:

- event: `6471f01fdb5865c1e31b1882703810db44f05f63c7182cfc0d4fc37aceb44092`
- background: `54db28dd593f0ac0d314881c6f6d578901955a00e37951a830708fe3fa8abae6`

Record container hashes separately. GPT can then recompute all seven decisions without needing ObsPy or another scientific run. Keep the cache until this evidence is safely retained and the comparison passes.

## Wording and record qualifications

- Say **'no flags under the stated clipping/step/spike criteria'**, rather than claiming the records contain no artifacts whatsoever. The 8,388,000-count threshold is an assumed near-24-bit digital bound in the scan; it is not, on this evidence, an established physical sensor saturation limit. Do not call it the sensor's limit without support. This does not change the passing scan or require new data.
- The runner checks the three scientific package versions but does **not** check or record the Python interpreter version. The text 'Python 3.13.18 … checked by the driver' overstates the implementation. Carry the interpreter/platform record from the actual run session if available, explicitly identifying a post-run check as such; otherwise attribute it to the prior environment record. No need to rerun solely for this clarification.
- Preserve 'enhanced peak consistent with …', the ambiguous 3S1/1S3 region, 'not established' rather than absence, and the one-station/window/background limitations. Five passing bands are not five uniquely identified modes or a significance result.

After R1's bounded comparison, preview work can be considered on Chad's separate go. No preview, release, merge, deployment, additional acquisition or cleanup was performed by GPT.
