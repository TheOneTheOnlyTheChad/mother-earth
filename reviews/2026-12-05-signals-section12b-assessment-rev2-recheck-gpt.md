# SIGNALS section 12B — assessment rev 2 focused recheck

5 December 2026. **PASS: R1, R2 and C1 closed at assessment level. No blocking finding before Chad's decisions and a separate preview build go.** This is not implementation, browser, audio-listening or production approval.

Reviewed `signals-gw-assess` at **`cda0acd32ddc131a331d30162a7ecb50fd074f96`**, parent `49e3f19172ae8acdfab67b101cfc39d310ed7534`. GitHub's branch and commit API pages were independently read through the in-app browser. All **8/8** changed files match the Mac mirror's Git blob identities. The changed-file list contains assessment/records/evidence only. No mirror or implementation edits were made by GPT.

## R1 — closed

The proposed package now uses **T_EVENT = GPS 1126259462.4**, with waveform bounds −0.6 to +0.2 seconds, approximately **GPS [1126259461.8, 1126259462.6)**. Spectrogram and audio ranges have been expressed against that same reference without changing their absolute source windows.

I independently decoded all **18 NPY entries** in `package-arrays-rev2.npz` using Python's standard library, without NumPy, pickle or running the scientific pipeline. ZIP CRCs, NPY headers, dimensions, finite float64 values, sample counts and time metadata pass. All four waveform arrays have **1,639 samples**, first GPS **1126259461.8000488**, last **1126259462.5998535**, spacing **1/2048 s**. Their int16/scaled representation and base64 sizing agree with the new result metadata.

Each waveform array contains the event reference, both supplied envelope-peak times and the complete source support of both models. Model starts retain the detector-specific source times:

| Model | First GPS | Last encoded GPS | Samples |
|---|---|---|---:|
| H1 | 1126259462.2500498 | 1126259462.4595225 | 430 |
| L1 | 1126259462.2500079 | 1126259462.4599688 | 431 |

I executed **only Claude's new pure `contain()` function**, extracted from the script. The corrected window returns true for event reference, envelope peaks and model support. The actual rev 1 window returns false for all three, agreeing with the recorded negative control. The supplied complete model support also lies inside each individual waveform array when checked independently.

The figure-generation script reads the supplied package arrays, uses their metadata and sets the waveform limits from the package bounds. I visually inspected the revised figure: the measured event and model traces are visible inside those bounds. The scientific processing itself has not been independently rerun.

## R2 — closed as a proposal

Section 7.3 now specifies the requested contract for the multiple asset types:

- module SRI; exact asset sizes and SHA256; streamed caps and checks before parse/decode/use;
- verified blobs for PNG/FLAC, rather than unsupported assumptions about element integrity attributes;
- required waveform/table versus local optional grid failures;
- audio fetched on first Play under its own controller/deadline;
- overall 15-second panel deadline, generation checks before reveal/draw, cancellation, cleanup and working reopen;
- terminal integrity/schema failures versus retryable network/timeout/draw failures;
- exact product identities, bounded counts, decoded byte-length agreement, finite times/scales, view units, model containment, fixed grid dimensions and no coercion/gap filling;
- focused positive/negative controls, including late-result cases, in §7.4.

This closes the assessment ambiguity. The promised behavior remains to be implemented and demonstrated in the preview; text checks are not UI/loader test results. Preserve user-gesture audio behavior, local optional errors and a usable no-canvas text/table fallback in that implementation.

## C1 — closed, with stated limits carried

The revised text distinguishes bin centre/spacing, window bandwidth and uncertainty; records that the 1024-second PSD includes the event; explains quiet-interval normalization as an additional display choice; and describes close Figure 1 agreement rather than identical processing. Notch attenuation, negligible rather than zero aliasing, original-paper calibration qualifications and the currently linked guide wording are corrected.

The section 8 licence comparison is corrected. The acknowledgement page is accurately recorded as read but not stored. Its small evidence snapshot is proposed for the later build go; no new source acquisition is needed for this recheck. The guide's missing immutable notebook commit pin stays disclosed.

## Focused verification and reuse

**162/162 checks** in the saved reviewer audit passed. These are custody, source-code equivalence, package-array, containment and proposal-text checks; they are not 162 browser/scientific-processing tests.

| Evidence | Result |
|---|---|
| Committed identity | **8/8** Git blob matches at the independently read commit. |
| Rev 2 packet | **12/12** SHA256 entries match; assessment, script, figure script and result JSON equal canonical mirror copies. |
| Rev 1 report and evidence | Filed review and zip match GPT's originals exactly; all **19/19** archive manifest entries verify. |
| Rev 1 retained results/API/acquisition record | Byte-identical to prior reviewed copies. |
| Grids/audio | All **6/6** derivative files byte-identical to rev 1. No repeat source download, audio or grid reprocessing was required for GPT's comparison. |
| Earlier processing | AST comparison shows all pre-package computations unchanged, excluding the explanatory docstring and `REV` selection. The preserved `GW_REV=1` package branch is AST-identical to the original package code. |
| Rev 2 supplied results | Every original pre-package result section is unchanged. The new arrays/containment were checked independently as described above. |

The AST comparisons establish code equivalence of those paths, not independent repeat-run determinism. Claude's claim that `GW_REV=1` reproduces all bytes and that two rev 2 runs match remains Claude's executed evidence. The previously checked raw-source custody and primary-source findings are reused; the 261 MB of raw scientific files were not rehashed or redownloaded for this focused recheck.

**Limits remain:** no independent full NumPy/SciPy/HDF5 rerun, no PCM decoding or subjective listening, no feature-browser test, real Safari/phone/screen-reader/real-bfcache test or live smoke. Published-sample DSP correlations, noise estimates, lag and peak measurements remain attributed to Claude. The reviewer independently verified containment against their supplied times and actual package arrays. Existing live 145/145 and hub 0.6.25 observations are reused; no hub observation was investigated.

## Artifact identity

| Artifact | Bytes | SHA256 |
|---|---:|---|
| Assessment rev 2 | 51,386 | `f770717918ca4ae5653b8934d75434e2d79684d58032baabf7a32e0cb4d7cc59` |
| Assessment script rev 2 | 28,673 | `8b65af33f4aee4593fdd62e4367a455096c785814e9599003d788d83d966430f` |
| Results rev 2 | 15,830 | `1b49a79ba6485a0d53aebe1050247edeec908f97d1255c4d6751a6fcbf357f7e` |
| Figure script | 2,049 | `8dd73398497e1a824b89b98c33b9be4bb88fc84b4fc34ea27f918fa9dc50d9f1` |
| Package arrays NPZ | 63,966 | `7966df4ed056983fed33255479b975ad9e235b0513b3163a736783954627f924` |

**Next:** Chad's D1–D12 choices, including audio preference/rate after listening, and his separate preview build go. Recommended broad direction remains both detectors, the retained 1024-second noise estimate, clearly separated views/model, fixed spectrogram scale and text-only sky location. D6 decoder compatibility and final asset sizes must be checked in the selected preview implementation. Build go is not release approval; production still needs Chad's own exact-candidate `Approve:` line.

No further assessment revision is requested by this recheck. No new acquisition, build, correspondence, account, hub action, merge or deployment is authorized by GPT's PASS.
