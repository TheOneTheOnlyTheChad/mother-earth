# SIGNALS section 7 — independent review of assessment rev 1

4 December 2026 · GPT · docs-only review.

**Feasibility: PASS. Proposal: REVISE R1–R2 before Chad's decisions/build go.** The retained sample supports a bounded historical panel. Neither revision needs new source acquisition, another product/station, an account or provider correspondence.

## Reviewed identity and scope

- Reported main: `937ca389b2ebc0f36dcaa2e0414cfc99df5cd234` (Claude/Chad's identity and mirror comparison). GPT could not independently confirm GitHub: shell DNS failed and web retrieval of the frozen raw document failed. This is a disclosed identity limitation, not a finding that the mirror differs.
- Independently frozen assessment: `docs/concepts/SIGNALS-SECTION7-ASSESSMENT-AND-PROPOSAL.md`, rev 1, **29,124 B**, SHA256 `ac80d2d1a835b2819b3f7710ddb72c4c7c94b0a4fd9f0cd153a1c8a9da486843`.
- Input-freeze clock reading: **12:00:05 SAST / 10:00:05 UTC**, 4 December. Exact paths, bytes and hashes of the assessment and three evidence inputs are in `review-inputs.json`.
- Read the assessment, analysis script, analysis results, acquisition record, retained README/MATLAB reader, master-spec §7/shared contract, and relevant publisher full-text passages. Independently parsed the retained scientific file and ZIP index. No new scientific source files downloaded.
- No implementation, UI execution, live sweep, production/hub action or provider contact. Existing release/orientation verification reused. The three reported hub jobs remain separate and uninvestigated.

## R1 — describe the plotted summary accurately

Assessment §8.1's intro calls these the “strongest detections”. This can imply amplitude selection, particularly beside the deliberate amplitude exclusion. Replace it with **detections from the dominant arrival direction**, explaining that the direction is chosen by accumulated PMCC family size. The aggregate does not rank entries by amplitude.

The chart also needs two visible qualifications, including in its static explanation:

1. A horizontal span is the **30-minute aggregation window**, not a claim that a signal persisted continuously throughout it. Keep the summed dominant-detection duration separate.
2. A spread bar is **family-size-weighted dispersion of all detections in the window about the dominant-direction mean**. It is not a confidence interval, measurement-error bound or source-location uncertainty. Use the total count `n_all` to decide whether this spread is available; a dominant count of one can coexist with several detections and a nonzero spread.

The selected file gives a concrete acceptance example: **15 February 08:00**, dominant/all **1/2**, spread approximately **6.4°**. Its spread must remain visible; it remains unattributed. A window with only one detection should retain the proposed “spread not available (one detection)” wording.

Add these meanings to the proposed display contract and later acceptance checks. This closes an interpretation problem without changing D1–D11's basic scope.

## R2 — round once from source to the declared readout precision

The sizing derivative rounds speed to 0.1 m/s, while the proposed readout rounds to whole m/s. That sequence changes a real selected value:

| IS26 label | Source mean speed | Sizing derivative | Direct whole-m/s result | Rounded again from derivative |
|---|---:|---:|---:|---:|
| 16 Feb 2013 20:30 UTC | 491.45829000000003 m/s | 491.5 m/s | **491 m/s** | **492 m/s** with JavaScript `Math.round` |

The draft is sizing-only, so no shipped value is wrong. Fix the **proposed transformation contract before copying it into a builder**: round once from the retained source value to the approved display precision, or retain enough source precision and format once in the reader. Declare the rounding/tie policy. Check the static table and interactive readout against direct source-derived expectations for all ten entries. Include the example above and a deliberate control for premature rounding. Do not silently replace near-half source values with presumed exact physical values; document any tolerance policy if one is needed.

The proposed credit “changed nothing in the values” also needs correction if the derivative quantizes them. Say that Mother Earth selected the station/interval and rounded numeric fields to the stated display precision. Keep source data and derivative hashes distinct.

## Independent findings accepted

**Acquisition and integrity.** GPT independently parsed all **1,018** central-directory records and the retained end record; the directory was consumed exactly. The three retained members match its uncompressed sizes and CRC-32 values. All five `SHA256SUMS` entries pass. This checks retained custody; GPT did not witness the original HTTP transfers or independently re-fetch ranges. The claimed **305,675 B** acquisition is consistent with the recorded index ranges, compressed member sizes and three 30-byte local-header reads.

**Time and coverage.** The file has **17,520** labels at **1,800 s** spacing. The candidate contains **144** windows, **10** entries, **134** windows without an entry and **0** unavailable windows; every candidate flag is 1. End-labelled aggregation agrees with the publisher's §4.1.1. The chosen coverage bounds are correct.

**`num` order.** Accepted for this pinned file: first array component = dominant count; second = all-window count. The second is at least the first everywhere and strictly greater at **432** steps. Positive-count labels match all **1,029** `time_p` labels in order. The file attribute agrees; the paper's prose reverses the order. Record the discrepancy without generalizing the correction to uninspected products/files.

**Amplitude exclusion.** Independently reproduced **157/1,029** ratios above 50, the full histogram **1 / 854 / 17 / 0 / 157**, **152** suspect values between 13 and 110, and **53 exact** equalities with a period field. Exclusion is justified. A period-field substitution is a hypothesis; the cause remains unresolved. No conclusion about every other parameter's scientific validity follows from these checks.

**Published entry and attribution.** The retained 07:30 row reproduces the direction, spread, duration, counts and Q quoted in publisher §5.2 at their stated precision. Keeping only that entry's published attribution is appropriate. The 08:00 entry receives no inferred event identity.

**Quality and separation.** Q without a threshold is appropriate. Preserve that the product contains a maximum Q, and that the second `sens` component is the maximum contributing-sensor count in the dominant detections, not necessarily every sensor contributing throughout the window. No audio, amplitude, source map or automatic classification is required.

## Clerical and source-record corrections

1. **Period discrepancy:** source `p_max` mean is **24.87276302851524 s**; the paper states **24.8 s**. Truncation reproduces that printed number, but the authors' reason is unverified. Replace “truncated, not rounded” and the blanket “reproduces exactly / all matching at the paper's precision” with an explicit discrepancy. It does not block the selected display because `p_max` is omitted.
2. **Compression:** independently reproduced candidate **2,316 B**, SHA256 `4e80172311162d6a96e6945333f4f510eeb92127b8e7693cd17ed5d2faf9efac`. The script's **605 B** comes from `zlib.compress`, not gzip. Actual gzip at level 9 is **617 B** for these bytes. Correct the labels or compute gzip. The data/module/first-open/static caps remain estimates pending implementation.
3. **maw-specific rights evidence:** GPT directly read the government NUMIS record **2c6e73de-ddf2-45bf-b049-aa127bd27769**, supplied from BGR's GeoDaK catalogue. It identifies the maw DOI, CC BY 4.0, both required citations, unrestricted public access, and dataset revision **25 November 2025**. This corroborates the retained product-specific README without relying on mb_lf metadata. Its **98.0 MB** download label is stale relative to the measured ZIP size and must not replace the acquisition measurement. The actual maw Geoportal application still did not yield readable metadata to GPT; do not say that page was read successfully.
4. **Directions:** keep arrival bearing distinct from a reconstructed straight source ray; propagation/refraction can alter direction. The proposed compass is acceptable with its source-location warning. Prefer “arrival bearing alone does not determine the source or distance” over suggesting a unique geographic line.

## Evidence and practical limits

Evidence archive: `SIGNALS-SECTION7-ASSESSMENT-REVIEW-EVIDENCE-2026-12-04.zip`. It contains the reviewed assessment snapshot, input hashes, independent reader/check script, results and source-reading notes, with a member manifest.

The local Python environment lacks netCDF4/h5py. GPT used a restricted independent HDF5 reader adapted from its earlier review helper, with NumPy; unsupported layouts fail. It checks complete dataset chunk coverage and the numeric datasets used here. It is not a generic NetCDF implementation and does not parse dense global attributes. No verbatim rerun of Claude's netCDF4 script is claimed. The run passed **1,018 index-signature checks and 132 further assertions**; these are data/identity checks, not UI tests. The preserved input hashes and source CRCs bound the result to this exact file.

The scientific sample corroborates internal consistency and the published example; GPT did not reproduce PMCC processing from restricted raw detections or validate the full scientific pipeline. Device, engine, accessibility, lifecycle, retry and performance checks remain for a later authorized implementation. Keep the complete accepted section 2/8 loading/failure contract, including through drawing, in that implementation.

After R1–R2 and the small record corrections, return a focused docs-only revision and changed evidence. Reuse the unchanged source/ZIP/value checks. No further download, broad pack, Animals pin extension, hub work or correspondence is needed. Chad still chooses D1–D11 and gives the build go; production later requires his own exact-candidate `Approve:` line.

## Source-reading references

- Hupe et al. (2022), publisher full text, §3.3, §4.1–4.3 and §5.2: https://essd.copernicus.org/articles/14/4201/2022/essd-14-4201-2022.html . Targeted passages read, not an entire-paper validation. No paper images copied.
- Product-specific government catalogue: https://numis.niedersachsen.de/trefferanzeige?docuuid=2c6e73de-ddf2-45bf-b049-aa127bd27769 . Rights, citation and revision fields read directly; BGR GeoDaK identified as metadata source.
- Retained product README and MATLAB reader; scientific file, central directory and tail identified in `review-inputs.json` and `independent-results.json`. No provider contact or source binary is republished in the review archive.
