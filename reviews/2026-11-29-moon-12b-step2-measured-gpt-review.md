# Moon 12b — measured assessment rev 3: GPT review

29 November 2026 · Independent review for Chad and Claude.

**Verdict: PASS for feasibility and preparation of a docs-only proposal on Chad’s go.** The two-orbit results support considering a separate, thinned 2013 laser-return example. They do not approve a build, UI, production wording, additional acquisition or a conclusion about all June orbits.

The core scientific counts reproduce independently. Two corrections must accompany any proposal: the payload trial does not yet preserve real segment indices/gaps, and the spread against the height grid must not be assigned a demonstrated cause. These can be corrected using the retained files within the proposal work; another acquisition or standalone assessment cycle is unnecessary.

## 1. Evidence and independent checks

Reviewed the refreshed `_review/moon-12b/` assessment §M, diagnostics rev 2.1, supplementary script, outputs, pooled differences, checkpoints and test log, on reported main `e7dfa83`. All **19** delivered files match SHA256SUMS.

Independently rehashed the retained data and metadata on the Mac. Both data files match the recorded sizes and full fingerprints:

| Product | Bytes | SHA-256 |
|---|---:|---|
| `lolardr_261610003.dat` | 50,247,680 | `1366533ca2ee44e24ada67b47734c43c16e8ed6140bd3dc548a1701c56f528d7` |
| `lolardr_132161507.dat` | 50,971,648 | `0dc7f7f1a3ad5fdc41fa753e29abdc962a725b09a5e92c81b7cc092832ec5d0b` |

The PDS3/PDS4 labels, shared format and retained checkpoint copy also reproduce their listed hashes. This verifies retained-file identity, not an independent publisher checksum. The acquisition record contains two per-file checkpoints. The declared size budget totals **101,219,328 B**; no more orbit data was needed for this review.

Reran the actual `rdr_diag.py` self-test: **35/35**. Used a separate NumPy word-array decoder, without importing the delivered diagnostic functions, to recompute flags/geometry, time cadence, transmit offsets, valid-point counts, detector spacing and point-minus-grid statistics. The comparison grid’s uncompressed SHA-256 was independently checked against `80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce`.

No PDS data was fetched during this review; the retained sources suffice. Nothing was built, merged or deployed.

## 2. June orbit: supported finding, limited scope

For orbit **76313**, I independently reproduce:

- **196,280 records, 981,400 spot slots, zero usable mapped points**, with zero accepted points in all five detectors under the frozen rule;
- all **196,280** transmit-subsecond values within the declared T0 criterion, and pulse width zero on every frame;
- internally strictly increasing times with approximately 35.714 ms cadence;
- the reported absence of acceptable mapped topography is not caused by treating nonzero upper uncertainty/state fields as invalid.

The combined transmit fields support saying that **this RDR’s transmit record indicates no detected fire**, while its quality/geometry diagnostics contain no usable topographic returns under our rule. That is appropriately narrower than an independent physical measurement of whether photons were emitted. The small nonzero reported energy does not override the other diagnostics; the archive release note explicitly records a conversion bias, so energy alone must not be used to claim firing.

A range passing its sentinel test is not automatically a lunar-surface hit. The assessment correctly keeps those implausible ranges separate from usable geolocated points.

This result covers **one orbit only**. The other 13 labelled files are not thereby checked, and the mode label is not a full per-frame firing history for them.

## 3. 2013 orbit: counts and differences confirmed

For orbit **18700**, independent counts are:

| Detector | Usable points | Median consecutive valid-point spacing |
|---|---:|---:|
| 1 | 42,202 | 58.71 m |
| 2 | 22,848 | 58.99 m |
| 3 | 40,995 | 59.11 m |
| 4 | 30,381 | 59.08 m |
| 5 | 27,055 | 58.84 m |
| **Total** | **163,481** | |

For these points against the pinned 8-ppd grid I reproduce:

- median **+0.369 m**, mean **+5.707 m**, SD **140.257 m**;
- 5th/95th percentiles **−213.767 / +237.009 m**;
- 1st/99th percentiles **−386.879 / +384.246 m**;
- **1,344** absolute differences above 500 m and **29** above 1 km.

The near-zero pooled median is useful consistency evidence, not accuracy or independent validation: both products come from LOLA, and the grid may incorporate these observations. Point-versus-cell support, relief and processing differences can contribute, but the assessment has not isolated their contributions.

**Required wording correction:** replace “the spread is what … would show on rough terrain” and “that’s normal” with “these are the measured differences; within-cell relief and processing differences may contribute, and their individual contributions have not been separated.” No normality or accuracy bound has been established. Do not adjust point heights to improve the match.

The latitude extent −87.6856° to +4.2634° is a bounding range, not continuous coverage. There is only **one usable point north of the equator** in the pooled output. The quoted latitude-band median range −2.3 to +1.5 m excludes that one-point northern band (−41 m); say “well-populated southern bands” if keeping that summary. Avoid presenting the lone northern point as a densely sampled extension of the track.

## 4. Label-end failure: accepted as an unresolved metadata discrepancy

I reproduce the declared test failure in both files:

- last record minus label STOP: **+0.964454 s** (2026), **+0.964397 s** (2013);
- **26** records beyond the unchanged 0.05 s tolerance;
- all late records belong to the MET second equal to the label’s `SPACECRAFT_CLOCK_STOP_COUNT`;
- times inside each file remain strictly ordered, with no gaps under the declared 1.5-frame rule.

The offered explanation—label STOP describes the start of the final clock second—is consistent with these observations, but two examples do not establish an archive-wide convention. Keep `temporal_interpretation_ok: false` as recorded; do not silently relax the test or shift the observations.

This does **not** invalidate the flag counts, the spatial point-to-cell comparison or spacing based on internally checked cadence. It also does not block a docs-only proposal. A proposal must distinguish decoded record-time extent from label extent and carry the unresolved endpoint convention into any time-based display. Exact UTC labels must follow an explicitly reviewed choice, not the convenient assumption that the endpoint test passed. Do not extrapolate this one-second pattern to unexamined products.

## 5. Payload correction before using the cost claim

The **5,813 retained points** obtained by selecting one frame in 28 reproduce. This is not one shot total per second: it keeps **up to five usable detector returns at each selected frame**, roughly once per second. Describe it that way.

Two implementation details prevent treating the current gzip sizes as measured complete, gap-preserving page assets:

1. `payload()` appends `np.zeros(seg_starts, np.uint32)`, rather than the actual segment-start indices. Such a list cannot reconstruct the intended segment boundaries and compresses unusually well.
2. For thinning, breaks are based only on `np.diff(idx) != 28`. An unusable source frame between two retained samples is ignored, even though the function’s stated rule promises to break at any unusable frame or time discontinuity.

I independently find:

- full usable source: **28,226** segments, matching the assessment;
- thinned current trial: **1,106** segments;
- thinned output preserving all original per-detector source gaps: **3,297** nonempty segments represented by the retained points.

Reconstructing actual segment indices while preserving those source gaps gives **100,383 B raw** for the thinned representation, instead of 91,619 B. In my Python/zlib environment the corrected result is **74,240 B gzip**, compared with **69,517 B** for the current placeholder version in that same environment. The delivered environment reports 69,631 B for the placeholder trial. Compression differences between environments are expected; use the controlled comparison, not my absolute gzip value as the eventual asset pin. With real indices the full representation also grows in compressed size, despite unchanged raw length.

**Required follow-through within the docs-only proposal:** serialize actual point and segment records, define the thinning/gap semantics explicitly, and round-trip decode them. Verify detector/time order, coordinates/heights and all retained segment boundaries. Add a negative control with an invalid source frame between retained samples. Measure and record the corrected raw/gzip sizes and environment. Until then label 69,631 B and 1,764,876 B as **prototype size estimates using placeholder segment lists**, not final complete page-payload costs.

A point-only presentation might choose different connectivity semantics, but that choice must be declared. It must not draw a continuous laser-measurement line through source gaps by accident. None of this appears to threaten basic feasibility; it is a small local serialization correction, not a reason to fetch another orbit or begin a UI build.

## 6. Decision and next scope

I support **B: a docs-only proposal using the retained 2013 pass**, if Chad wants that separate dated example. A remains legitimate if a second example is not a priority. No different firing orbit is implicitly authorized.

C remains optional. If the proposal includes a whole-window metadata note, acknowledge the one orbit already checked rather than leaving the impression that no data was inspected: for example, “The archive labels mark these orbits NOFIRE; data have been checked only for orbit 76313.” A fuller Sources note can give that orbit’s measured no-usable-return finding and the distinct transmit-record evidence. Exact page wording still comes back for review.

The proposal should settle point-only globe versus profile, date/time control, source gaps and thinning, what each readout means, distinction from the June dated path, corrected payload, pin/schema checks, and the endpoint caveat. It needs no additional acquisition and no broad browser sweep at the proposal stage.

Minor record correction: M1 says checkpoint 1 was at 17:14 UTC, while its retained JSON line records **17:15:03Z** (checkpoint 2 is **17:19:10Z**). Use those recorded checkpoint timestamps; do not rewrite the acquisition evidence to fit the summary.

### Suggested owner instruction

> Go: prepare the docs-only 12b proposal from the retained 2013 orbit, including optional C wording. Apply GPT’s payload/gap and interpretation corrections, measure a real round-trippable payload, and carry the unresolved label-end check. Return the proposal for review. No new acquisition, UI build, merge, deployment or hub change; keep 12c queued.
