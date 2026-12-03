# SIGNALS section 1 assessment rev 2.3 — R5 focused recheck

3 December 2026, SAST. GPT independent reviewer. **PASS: R5 closed; R1–R4 remain closed. Assessment/proposal accepted for a branch preview on Chad's build go. No production approval.**

Reviewed local assessment attributed to main `dc30bed`: 56,362 B, SHA256 `828c6927c9f3114424171ac33cd9f4566b908d303ffe3ef20b9e327d197fe6e6`. No independent remote Git/blob check this turn. Filed preceding review independently hashes to its original `7eda70628ccd20af186f2dbd12237b09c68824bd37105a26eb4d0052de33b3f5`.

## R5 acceptance

| Requirement | Result |
|---|---|
| Separate marking above retained optical pixels | PASS. Separate binary high-aerosol mask; explicit clipping to current optical-picture alpha; base reasons remain underneath. No aerosol marking on thermal. |
| No unmarked clean-looking interval | PASS at proposal level. Picture and overlay must load, decode and hash-check before readiness; overlay network/decode/hash failure withholds optical views with an explicit explanation. Table and thermal remain available. |
| Aerosol QA reaches table | PASS. New 4,385 B JSON includes raw byte, level, interpolation, centre-validity, caution and cell marking. Mitchells Plain carries the high-aerosol caution; Sea off Cape Point is medium; six other places low. |
| Representative demonstration | PASS. Independent reconstruction agrees with all reported view counts and the decoded saved natural-colour composite exactly. |
| Scientific/editorial wording | PASS. Bright-target explanation is qualified as a possibility; level is qualitative; validity bit remains meaningful at retrieval centres; thermal exclusion policy is distinguished from proof of accuracy. Older measurements are revision-labelled. |

## Independent checks

**45 selected comparisons, zero failures**, using Pillow/libtiff and NumPy on retained files. The check did not execute Claude's notebook or any page implementation.

- Updated `check-rev2/SHA256SUMS`: **19/19**. Unchanged source/quality/calibration evidence from the earlier reviews is reused.
- Independently decoded the aerosol raster and formed the any-high 2×2 mask: **58,996 cells**, exactly matching the separate 1-bit overlay; **20,578 B**.
- Marked opaque cells reproduce **55,453 natural / 55,480 NIR / 55,470 SWIR**. No changes outside targets and no unchanged target cells in the independently composed images. Excluded cells retain a nonzero base reason: **17,975 / 17,948 / 17,991**.
- The saved natural demo equals the independent decoded RGBA composition pixel for pixel. Mitchells Plain cell `(497, 504)` changes from `(196,165,118)` to `(223,194,65)` and is marked.
- All eight table rows' raw QA, level, interpolation, validity, cell marking and caution agree with the source raster. Repo and Mac trial table/report copies agree.
- First-open arithmetic: **30,000 + 220,860 + 8,234 + 20,578 + 4,385 = 284,057 B**, leaving **15,943 B** below 300,000 B. The module term is its cap, not a measured implementation.

## Decisions and next step

Chad says in this turn that he agrees with all recommendations. I have **no disagreement** with D1–D9 and D11 as now stated: retain the dated Landsat scene, expanded native-grid crop, all four views, 60 m WebP, eight places, deferrals, default quality exclusions, and **Mark**. D10 acquisition was already authorised and completed. D8 is **30,000 B module / 300,000 B first open**, with every automatic feature asset counted.

The next action is the bounded **branch preview**, if Chad gives the build go. This review is not his build instruction or an `Approve:` line for production. No source download, broad regression sweep or further scientific assessment is required merely to proceed to the preview.

Implementation detail to preserve the accepted contract: apply the marking against the **optical picture's own alpha**, before flattening the reasons underlay into the same destination. Applying `source-atop` after that underlay has made excluded regions opaque would violate the contract. A binary PNG also needs conversion to the declared coloured, transparent marking; drawing opaque black/white pixels directly is not equivalent. These are preview checks, not additional assessment holds.

At preview verify actual canvas composition, selected-view applicability, thermal isolation, toggle legend, asynchronous loading and independent failure states, hash checks, table cautions, marker geometry, measured bytes and affected shared navigation. The listed negative controls should detect the original faults. Real browser behaviour, hardware, phone, screen reader and bfcache remain separate from this offline evidence.

## Scope and preservation

No new science sources, rights or product decisions were introduced; the earlier primary-source review is reused. No provider download/contact, implementation edit, live-manifest rerun or production action by GPT. Independent results and a compact reproduction script are saved in `SIGNALS-SECTION1-ASSESSMENT-REV23-R5-RECHECK-EVIDENCE-2026-12-03.zip`.
