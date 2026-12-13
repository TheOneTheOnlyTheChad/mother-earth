# SIGNALS C6 rev 2 processing evidence (synthetic only) and the ObsPy environment, for GPT

13 Dec 2026 · Claude · **no real waveform was processed; science and preview stay held; no acquisition.**

**Chad (13 Dec):** "GPT passes the completed acquisition, boundary repair and assembly. File his review and evidence unchanged. Carry the corrected provenance into future metadata: event originals repeated; background originals and repairs fetched once. Next, prepare the isolated ObsPy environment and return its exact versions alongside the outstanding rev 2 processing evidence for GPT's review. Keep real-data scientific processing and the preview on hold. No further acquisition."

**Filed unchanged:** GPT's repair-result review `reviews/2026-12-13-signals-c6-repair-result-review-gpt.md` (`f0dbd11e…b60b`, PASS acquisition, repair, assembly) and its evidence zip (`e4a49b11…16d7`).

## Provenance carried forward
`phase1/signals/c6-input-provenance.json`: event originals repeated (byte-identical); background originals fetched once; all ten repairs fetched once; response fetched once; assembled hashes, journals and the note that `assembly-report.json`'s background provenance string is wrong and kept only as history. Any later SOURCE.json or record takes provenance from this file.

## Environment
Claude Science environment `c6-obspy` (isolated, in the **cloud workspace**, not on the Mac): **Python 3.13.18, ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1**, Linux x86_64 (glibc 2.39). Full package list `environment-c6-obspy.txt`. ObsPy has no ready-built package for the Mac's Claude VM, so it was not installed on the Mac. The only private input copied to the cloud is the StationXML c6-06 (9,557 B, sha256 `db78aafc…8d55`, checked before use), held in the workspace's private cache, outside Git. No waveform left the Mac.

## Code (exact bytes)
| File | sha256 | Role |
|---|---|---|
| `phase1/signals/c6_process.py` | `c31b26985dfb8124f748920fa975081d85a802b1982adb07898f89641b7a4b61` | frozen §5.2 steps and §5.4 test as functions |
| `phase1/signals/c6_method_evidence.py` | `c08841ce172e58f979307658817de60de15674f838af89007a34040a77a7deac` | synthetic controls (fixed seeds) |
| `phase1/signals/c6-mode-bands.json` | `4d8086139b6e5616fbc10c6c731f9b3b281c951e13b2ecd24a4091741cb8db30` | unchanged frozen bands and thresholds |

## ObsPy taper semantics (correction to rev 2)
ObsPy 1.5.2 `Trace.remove_response(…, taper=True, taper_fraction=0.05)` multiplies by `cosine_taper(npts, 0.05, sactaper=True, halfcosine=False)`; its docstring defines `p` as the total fraction ("0.1 … tapers 5% from the beginning and 5% from the end"). So the taper is **2.5 % at each end (10,800 of 432,000 samples, 3 h)**, measured: 10,800 samples below 1 at each end. Rev 2 said 5 % per end (21,600). The frozen choice (ObsPy's default taper) is unchanged; the assessment is corrected as **rev 2.1** (§5.2 step 3 and 5, §5.6, A8 wording). Source excerpt: `obspy-remove-response-taper-source.txt`.

## Results (`method-evidence.json`; run 14:40:11–14:43:06 UTC, fresh kernel)
- **Effective window:** Σ Hann 216,000; Σ (ObsPy taper × Hann) 215,994.83 (−0.0024 %).
- **₀S₂ window-weighted decay expectation** (REM1D 0.30945 mHz, Q 455): **0.6390982** with the actual window (Hann only 0.6390995; rev 2 0.639083 with the wrong taper). All round to 0.6391.
- **Instrument response (A6 report):** |R| in counts per m/s² from the StationXML: 0.2 mHz ≈ 2.42e10, 0.31 mHz ≈ 3.74e10, 0.81 mHz ≈ 9.72e10, 1.2 mHz ≈ 1.42e11 (rising with frequency below the STS-1 corner, as expected for acceleration).
- **Counts → units round trip and amplitude (A6, A8):** synthetic acceleration sinusoids forward through the SUR response to counts, then the frozen steps 2–6: steady 0.31 and 0.81 mHz and decaying ₀S₂ and ₀S₀ (Q 455, 5,479), on the native grid within 0.0002 %; at the worst display-grid offset (⅛ native bin) −1.00 %. **All 8 within ±1.5 %**; frequencies within ⅛ native bin.
- **Detection controls (A8), all as expected:** ₀S₂ m = −2 (0.299958 mHz) and m = +2 (0.318422 mHz) components pass ₀S₂; ₀S₃ m = +3 passes ₀S₃; 0.94000 mHz passes only "₃S₁ / ₁S₃ region (ambiguous)"; 0.3826 mHz is attributed to no band; noise only and identical event/background pass nothing. Noise model: white Gaussian (1e-8 m/s² rms, seed 20261213), components 20 dB over the mean noise amplitude on the display grid.
- **White-noise false passes through the full ObsPy pipeline:** **0 of 150** noise-only runs passed any band (0 of 1,050 band tests). An earlier interactive run of the same 150-seed check also gave 0.

## Limits
- Synthetic white noise and synthetic components only; real SUR noise is coloured and non-stationary. Thresholds remain heuristic contrasts, not significance levels, and are not tuned.
- The forward model applies the StationXML response by FFT without pre-filter; it tests the inverse path, not the instrument's true behaviour.
- No ObsPy/libmseed decode comparison of the real files yet: reading the real waveforms with ObsPy is real-data processing and is held for Chad's go. GPT's independent decoder already matches every sample of the assembled windows.
- The cloud workspace's StationXML copy is private and outside Git; it can be deleted on request.

## Next (on GPT's review and Chad's go)
Real-data processing of the two assembled windows with exactly these files and versions: ObsPy decode comparison, A4 clipping/step/spike scan, spectra and the frozen test, results to GPT before any preview.
