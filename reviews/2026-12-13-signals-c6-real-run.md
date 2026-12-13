# SIGNALS C6 real-data processing result, for GPT (before any preview)

13 Dec 2026 · Claude · **records only; no preview, merge or deployment; no acquisition.**

**Chad's Approve line (13 Dec, verbatim):** "Approve: C6 real-data processing at fd14fc83a10e326a6db68fdab2a9f8bf6bf5c7f9, using the reviewed code and exact environment versions." With: "File GPT's processing review and evidence unchanged. Transfer only the required C6 inputs into the private cloud cache, checking hashes before and after. Compare ObsPy decoding with the verified assemblies, complete the clipping/step/spike scan, then run the frozen processing and peak tests. Stop on any mismatch; no retuning or further acquisition. Return the results and all seven peak-test rows to GPT before any preview work. No merge or deployment."

**Filed unchanged:** GPT's processing r1 review `reviews/2026-12-13-signals-c6-processing-r1-review-gpt.md` (`9dc83d62…eaca`, PASS) and evidence zip (`acc222d6…a6d8`).

## What ran
- **Code:** reviewed `c6_process.py` (`c31b2698…4b61`) and `c6-mode-bands.json` (`4d808613…db30`), unchanged; provenance `c6-input-provenance.json` (`5edfc842…579b`). A thin driver `phase1/signals/c6_real_run.py` (`833b4414fc13ca3e362ed2a383be405c8a39ce07e3cf96d0d7c532ffa3d7f9be`) was **committed before the run** (`4111d8d6`) with the A4 criteria fixed in its header; it checks all code and input hashes and the environment versions before reading data, and holds on the first failure.
- **Environment:** `c6-obspy`: ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1 — **these three package versions are checked by the driver**. The driver does **not** check or record the Python interpreter. Interpreter and platform: Python 3.13.18, Linux x86_64 (glibc 2.39), from the prior environment record (`reviews/2026-12-13-signals-c6-processing-evidence.md`) and a **post-run** read-only check in the same environment (13 Dec, after GPT's result review: `3.13.18`, `Linux-6.18.44-…-x86_64-with-glibc2.39`), not from the run itself. *(Corrected 13 Dec per GPT's result review; the earlier text said Python was "checked by the driver".)*
- **Inputs (scoped):** originals 1–5 and 7–11, the ten repairs, both assembled windows and the StationXML: 23 files. Hashed on the Mac (all equal the pinned values), staged, copied into the private cloud cache (`.cache/c6-inputs/`, outside Git) and re-hashed: **23/23 OK**. Repeats 12–16 and journals were not needed for processing (journals were hashed and matched). Originals on the Mac untouched.
- **Run:** 15:15:58–15:16:01 UTC (17:15:58–17:16:01 SAST), fresh kernel; result `reviews/evidence/2026-12-13-signals-c6-real-run/real-run-result.json`.

## Checks (all passed; nothing held)
1. **Inputs and code hashes:** all match.
2. **Response:** identical at both window starts: epoch 2010-06-25T08:00:00 → 2020-08-12T14:59:59, sensitivity 5.6302e9 at 0.05 Hz, 4 stages.
3. **ObsPy/libmseed decode vs the verified assemblies:** each window rebuilt from 10 ObsPy traces to **432,000** samples, all at phase **+69,500 µs**, no conflicting values, and **every sample equal** to the verified assembly (event `f005fd67…b64a`, background `07b74e73…3f03`). The five repair targets per window decode to the recorded values (event −873, −5,778, 3,301, 1,676, 2,659; background −2,180, 5,810, 5,953, 3,136, −4,809).
4. **A4 scan (criteria fixed before the run): no flags under the stated clipping/step/spike criteria** (not a claim that the records hold no artefacts of any kind). Both windows finite; no sample at or above the scan's 8,388,000-count threshold (an assumed near-24-bit digital bound, not an established sensor saturation limit); the maximum and minimum each occur once (no flat tops); **0 steps** (> 20 × the 99.9th-percentile |diff|) and **0 spikes** (> 20 × robust scale both sides, opposite signs). Event range −351,335 to 322,841 counts; background −128,111 to 121,875.

| A4 | Event | Background |
|---|---|---|
| min / max (counts) | −351,335 / 322,841 | −128,111 / 121,875 |
| near full scale | 0 | 0 |
| longest run at max / min | 1 / 1 | 1 / 1 |
| 99.9th pct \|diff\| | 17,053.0 | 12,108.0 |
| steps / spikes | 0 / 0 | 0 / 0 |

5. **Frozen processing:** both windows identically; 1,832 display-grid points from 0.1904 to 1.25 mHz (full flank range kept); finite. Spectrum hashes (f and A as float64): event `6471f01fdb5865c1e31b1882703810db44f05f63c7182cfc0d4fc37aceb44092`, background `54db28dd593f0ac0d314881c6f6d578901955a00e37951a830708fe3fa8abae6`. Spectra kept privately in the cloud cache. Units: Fourier amplitude, nm/s², product-window normalised (window-average for decaying signals).

## The seven peak-test rows (frozen test: C1 ≥ 10 dB against background AND C2 ≥ 15 dB against the local flanks)

| Band | Peak (mHz) | Peak (nm/s²) | C1 (dB) | C2 (dB) | Label |
|---|---|---|---|---|---|
| ₀S₂ | 0.313657 | 0.4835 | 16.80 | 17.16 | **enhanced peak consistent with ₀S₂** |
| ₂S₁ | 0.405093 | 0.0948 | 11.90 | 5.03 | not established by this test |
| ₀S₃ | 0.464120 | 0.7801 | 24.09 | 23.33 | **enhanced peak consistent with ₀S₃** |
| ₀S₄ | 0.648148 | 0.6484 | 22.34 | 25.81 | **enhanced peak consistent with ₀S₄** |
| ₁S₂ | 0.677083 | 0.1786 | 9.80 | 13.74 | not established by this test |
| ₀S₀ | 0.814815 | 0.9645 | 34.79 | 26.31 | **enhanced peak consistent with ₀S₀** |
| ₃S₁ / ₁S₃ region (ambiguous) | 0.943866 | 0.4307 | 22.82 | 21.90 | **enhanced peak consistent with the ₃S₁ / ₁S₃ region (ambiguous)** |

Five of seven bands pass; ₂S₁ fails C2 and ₁S₂ fails both thresholds narrowly. These are the results of the frozen test; nothing was retuned. Peak frequencies are on the display grid (0.5787 µHz) and are window-dependent; they are not singlet identifications (the ₀S₂ peak sits nearest Ding & Shen's m = +1 value, which this test does not claim).

## Interpretation limits (unchanged)
One station, one 120-h window; "consistent with" is not a unique identification or a significance level; "not established" is not absence; amplitudes depend on the source, Sutherland's position, the instrument and noise; the background window is not quiet; no prediction claims. Provenance: event originals repeated, background originals and repairs fetched once.

## Not done
No figure, page, audio, preview, merge or deployment; no acquisition. The cloud cache holds private copies of the 23 inputs and the two spectra; they can be deleted at close-out on request.

## Addendum (13 Dec, after GPT's result review): full spectra provided for R1

GPT's result review filed unchanged: `reviews/2026-12-13-signals-c6-real-run-review-gpt.md` (`4a125428a8ab48e1e3bfc4c36cc694e81a4b6d9aacab740b80b288c3af702d88`) and evidence zip (`82c93615977b0c345a272b5748f367671808a7013c1beade6cf96ace083faef4`): PASS for input integrity, A4 and summary consistency; HOLD final spectrum acceptance and preview pending R1.

**R1:** the two **existing, unmodified** spectrum files from the private cloud cache were copied to the private Mac packet `_review/signals-c6-real-run/spectra/` (not into Git; no rerun, retuning or acquisition). Each is an NPY file, `<f8`, C order, shape (2, 1832): row 0 frequency in Hz, row 1 amplitude in nm/s². **Full grid kept: 1,832 points, 0.000190393518518… Hz to 0.00125 Hz** (0.1904–1.25 mHz), flanks included.

| File | Container sha256 (NPY bytes) | Bytes | Raw float64 payload sha256 | Payload bytes |
|---|---|---|---|---|
| `c6-spectrum-event.npy` | `a334ccef51f5f73a0d7a5892c0b76cfef8ffb96324c22f397146a2f3ad8d2f61` | 29,440 | `6471f01fdb5865c1e31b1882703810db44f05f63c7182cfc0d4fc37aceb44092` | 29,312 |
| `c6-spectrum-background.npy` | `647aa4e81b8213f81d0c0afee95058290e6c1f7fc0228270d68510128602d16b` | 29,440 | `54db28dd593f0ac0d314881c6f6d578901955a00e37951a830708fe3fa8abae6` | 29,312 |

Payload hashes equal the recorded spectrum hashes and GPT's expected values; both were checked in the cloud cache before copying and again on the Mac with standard-library code (header parsed, payload hashed). Payloads total 58,624 B. The cloud cache is kept until GPT's comparison passes. Preview stays held.
