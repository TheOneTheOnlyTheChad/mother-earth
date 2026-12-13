# SIGNALS C6 spectra — independent R1 recheck, 13 December 2026

**PASS. R1 is closed; the final result/preview evidence hold from the real-run review is cleared.** Preview preparation can proceed on Chad's separate go. This is not a preview acceptance or production approval.

Candidate records commit: `7f74e26804aef1177c0499323222da0a0670818d`, on the reported `signals-c6-assessment` branch. GitHub pane independently confirms the named commit, parent `8ad19a9959c90d6aa433fb0069bc28db0dc84f11`, records-only changed-file inventory and corrected wording. The full spectra are provided privately in the Mac packet, not committed files.

## Fresh independent checks

All eight manifested packet files and the nested evidence manifest match their hashes. The unchanged real-run JSON is `4c9d1f83fe1c9fb13259fef4854cc4440d786a1d7ccd0bc7e8cd8c542314920d`. The fixed mode bands retain SHA-256 `4d8086139b6e5616fbc10c6c731f9b3b281c951e13b2ecd24a4091741cb8db30`.

GPT parsed both NPY files using only the standard library, without NumPy or candidate classifier imports. Each has C-order little-endian float64 shape (2, 1832), 29,440 container bytes and 29,312 payload bytes. All amplitudes are finite and nonnegative. Both frequency rows agree exactly and contain every 4N-grid point from index 329 to 2160: 0.1903935185–1.25 mHz, including the full flanks.

| Spectrum | Container SHA-256 | Raw float64 payload SHA-256 |
|---|---|---|
| Event | `a334ccef51f5f73a0d7a5892c0b76cfef8ffb96324c22f397146a2f3ad8d2f61` | `6471f01fdb5865c1e31b1882703810db44f05f63c7182cfc0d4fc37aceb44092` |
| Background | `647aa4e81b8213f81d0c0afee95058290e6c1f7fc0228270d68510128602d16b` | `54db28dd593f0ac0d314881c6f6d578901955a00e37951a830708fe3fa8abae6` |

Independent code selected each maximum over the inclusive frozen band, used the lower-frequency tie rule, formed the two 25 µHz flanks excluding every mode band, computed the local median and background amplitude at the event peak, and recomputed both 20 log10 ratios. Every peak frequency and amplitude matches the supplied JSON; both dB values agree within 1e-12 dB. Each band has at least 66 valid flank points, above the required 20.

| Band | Peak mHz | Peak nm/s² | C1 dB | C2 dB | Independent decision |
|---|---:|---:|---:|---:|---|
| 0S2 | 0.313657 | 0.483532 | 16.7951 | 17.1612 | Enhanced peak consistent with 0S2 |
| 2S1 | 0.405093 | 0.094835 | 11.9008 | 5.0287 | Not established by this test |
| 0S3 | 0.464120 | 0.780110 | 24.0916 | 23.3296 | Enhanced peak consistent with 0S3 |
| 0S4 | 0.648148 | 0.648376 | 22.3374 | 25.8114 | Enhanced peak consistent with 0S4 |
| 1S2 | 0.677083 | 0.178590 | 9.7953 | 13.7448 | Not established by this test |
| 0S0 | 0.814815 | 0.964527 | 34.7914 | 26.3073 | Enhanced peak consistent with 0S0 |
| 3S1 / 1S3 region | 0.943866 | 0.430666 | 22.8223 | 21.9017 | Enhanced peak consistent with the ambiguous region |

Five regions pass both thresholds. The two failures remain failures; no threshold, band or processing choice needs changing.

## Carried limits and next step

This independently checks the full stored spectra and their seven-row reduction. It does not independently rerun ObsPy response removal or FFT. The earlier accepted method/synthetic evidence and independently checked acquisition, assembly and A4 evidence remain applicable, with their stated limits.

The revised record correctly says A4 found no flags under its criteria and identifies Python 3.13.18 as coming from the earlier environment record and a post-run check, rather than claiming the driver checked it. Those wording points are closed.

Recommend preview preparation from this candidate, on Chad's go: use these exact results and reviewed provenance, keep all seven rows and the ambiguous label, distinguish mechanical Earth modes from Schumann, retain the one-station/window/background limitations and no prediction claims, and respect the agreed 16,000 B module / 45,000 B first-open budgets and no-audio choice. Return the exact preview candidate and measured checks to GPT before any release. No further acquisition or numerical retuning is needed.

Keep original data and the full spectra private and outside Git. Preserve the verified private spectrum copies through close-out; removal of cloud copies is a later cleanup action, not part of this review. The filing-safe evidence archive includes code, recomputed results and packet hash/addendum records, but excludes both NPY spectra and raw waveforms. Full private spectra remain at `~/Documents/Mother Earth/_review/signals-c6-real-run/spectra/`.
