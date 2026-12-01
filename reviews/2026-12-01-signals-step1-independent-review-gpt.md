# SIGNALS step 1 — independent review
1 December 2026 · GPT · assessment branch only.

**Ocean-wave feasibility: PASS. Bounded implementation proposal: REVISE before a build go.** NDBC 41025 is a defensible first station. No need to unblock CDIP or switch to another SIGNALS section. The requested corrections are bounded documentation/check-script work, not a new acquisition programme.

Reviewed head: `a1fedbd1b24ab5856d332083f6824cfc72f269d9` (`signals-assess`).
Packet: `signals-step1-2026-12-01/`, proposal rev 1.
No production approval, implementation, merge, hub change, account creation or provider enquiry is authorised by this review.

## What I actually verified

All eight packet checksum entries passed. The master spec, scope, proposal and script match their actual Git blobs at the named head. The branch diff against fetched main contains only the three concept documents, assessment script/output and STATUS.

All three retained source files pass the script's pinned hashes. I reran it on the Mac's retained inputs. Every output field agrees with the supplied output **except compressed byte count**: 21,683 B here versus the recorded 21,673 B. The uncompressed derivative is exactly 80,585 B. This is a small reproducibility qualification, not a science discrepancy; compression-environment differences have not been investigated.

I also independently parsed the archive, checked row lengths, duplicate timestamps and finite nonnegative values, and recomputed:
- 1,481 monthly rows; 335 selected rows out of 336 expected timestamps.
- The missing selected timestamp: 20 October 2026 14:10 UTC.
- Maximum computed Hm0: **4.908930637 m**, at 19 October 19:10 UTC.
- Maximum density: **46.47 m²/Hz**, at that time in the 0.0775 Hz bin.
- Three ordinary archive values of 9.99 at exactly the locations identified in the proposal; no values >=999 in the retained monthly density grid.
- The proposed midpoint period-density integration discrepancy: **0.1202788%** for the tested record.

The rolling/archive checker reproduces 714 +10-minute pairs, median Hm0 ratio 1.018 and the reported comparison statistics. I did not independently establish that each pair is the same physical acquisition.

Read primary documentation directly in Chrome after search fetches returned 403:
- https://www.ndbc.noaa.gov/faq/wavespectra.shtml
- https://www.ndbc.noaa.gov/data_spec.shtml
- https://www.ndbc.noaa.gov/faq/measdes.shtml
- https://www.ndbc.noaa.gov/faq/wavecalc.shtml
- https://www.ndbc.noaa.gov/station_history.php?station=41025
- https://www.ndbc.noaa.gov/station_history.php?station=41120
- https://www.weather.gov/disclaimer

The provider table supports the retained 46 WPM band centres/widths and exclusion of the noise band. The station-history pages support the archive choice: 41025 lists October spectral density; 41120 lists no spectral-density archive there and points to CDIP. Phrase that as **no archive listed on this NDBC station-history page**, rather than proving none exists anywhere within NOAA.

The NWS public-domain statement, its third-party exception and derivative/non-endorsement conditions support the proposed NOAA-owned 41025 route. CDIP terms and access were not independently resolved, and need not be for this chunk.

## Numbered findings

### R1 — Revise printed-zero and missing-value semantics

The proposal currently turns a source value of 0.00 into “below 0.01” and says it is not a measured true zero. Decimal formatting alone establishes neither an instrument detection threshold nor whether the underlying value is strictly positive.

Use wording such as **“reported as 0.00 m²/Hz; finer detail is not resolved in this printed file”**. Preserve numerical zero in the derivative, distinguish it from missing/null, and give reported-zero cells a separate display class on a log scale. Do not assign a censoring threshold or substitute an epsilon unless the source's rounding/truncation rule is established. The requirement is to avoid claiming zero physical wave activity, not to claim that a printed zero must be nonzero.

The 9.99 finding is sound for these retained records: do not discard them using an all-nines pattern. However, `999.00` is only an example in the proposal, not a demonstrated density-column sentinel. The provider page's examples include directional products with their own conventions. State the exact selected-product rule and what remains unknown. For the fixed retained sample, documenting no identified density fill cells and refusing unrecognised input rather than guessing is sufficient. Keep absent timestamp rows missing.

Also fix `WPM_CENTRE[0] = 0.0201`: NOAA shows **0.020 with superscript footnote 1**, not a centre of 0.0201 Hz. This did not affect the calculations because band 1 is excluded.

### R2 — Revise D7: the chosen archive has no separation frequency

The monthly archive contains timestamps and density columns, not Sep_Freq. The proposed static derivative also omits it. D7 cannot presently promise an NDBC separation line “where present” on the archive view.

**Recommended correction: leave the line out of the first archive build.** Explain that the archive product does not provide that field. Its absence is not the same thing as a 9.999 sentinel.

If retaining D7 as a real option, name the additional source and resolve the time association, processing-product mismatch, rights, derivative schema and failure rules before implementation. Do not silently borrow rolling Sep_Freq using the inferred +10-minute pairing or derive a split and label it NDBC's.

Retain the section's exact “Ocean swell” catalogue name, but describe the actual observation as the **non-directional surface-wave spectrum, potentially containing both swell and locally generated wind waves**.

### R3 — Make the period-axis implementation explicit

The Jacobian formula `S_T(T)=S_f(1/T)/T²` is correct. The supplied check then approximates a whole transformed band's density by its centre value, so its finite-bin integral does not exactly preserve variance. Calling the discrepancy discretisation is reasonable for an assessment; it is not yet a precise implementation contract.

The smallest first release is **frequency by default, with an optional period axis retaining m²/Hz and stating “per-Hz density on a period axis”**. That requires no transformed-density calculation.

If Chad chooses per-second-of-period density, specify either a correctly transformed within-bin curve/integration or a variance-preserving bin average. For a constant source-bin density:
`ΔT=1/f_low−1/f_high`;
`mean(S_T)=S_f·Δf/ΔT`.
This conserves each source bin's variance exactly; my independent calculation gives zero discrepancy at the checked record. Validate every selected record and cover width transitions, ordering and missing bins.

Define the optional peak-period readout as **the reciprocal of the maximum source per-Hz-density bin's centre frequency**. A maximum in per-period density need not occur at the same place. Do not silently change that physical definition when the display mode changes. Clarify whether D5 affects only the selected-time spectrum or also the spectrogram.

### R4 — Complete the bounded implementation and acceptance plan

The page/component outline is appropriate, but the proposal does not yet name a complete build/test contract. Add a short file-and-check table before a build go, covering:

- Exact proposed page/script/style, hand-kept observation metadata, builder, generated asset, focused UI/builder tests, Sources/REGISTER/STATUS updates and navigation/pin maintenance. Distinguish this assessment script from a strict production builder.
- Parsing assertions: column count, exact band grid/width provenance, UTC timestamps, ordering/duplicates, finite/nonnegative values, declared fills and preservation of the absent half-hour. The release derivative must carry the band widths or verified edges needed to reproduce calculations; the sizing-only JSON currently does not.
- Independent source-derived expected values, including the three 9.99 cells, printed-zero state, gap and maximum. Include malformed data, wrong hash, fetch/body timeout and cancellation/late completion checks; no partial or stale chart may survive a failure.
- Accessible keyboard time selection and a selected-record table; avoid eagerly creating a 15,000-cell DOM table just to provide a fallback. Preserve meanings without canvas, audio, animation or WebGL.
- Event-driven rendering with no permanent animation loop for this static chunk; pause any scheduled work when hidden and honour reduced motion. Preview measurements must replace “rendering is trivial” with actual evidence.
- Initial and optional transfer/request budgets and decode/draw measurements. **80,585 B is the measured uncompressed data payload.** A local gzip estimate is not a guarantee that GitHub Pages will serve that Content-Encoding. Verify actual transfer behaviour in preview/live evidence or budget the uncompressed size.
- Explicit shared-navigation regression scope, narrow layouts, exact main baseline, frozen test tree and final manifest. D1's chosen navigation determines which shared files/tests need maintenance. No hub code or polling.

Do not require another broad test sweep merely to revise the assessment. Actual build checks belong to the later authorised branch work.

### R5 — Keep observed differences, inferred pairing and unknown causes separate

The body qualifies the +10-minute association, but the bottom line and STATUS call these “same acquisitions” as fact. Soften all summaries to **“records paired at a +10-minute offset show closely matching spectral structure; exact acquisition equivalence is inferred.”**

NOAA documents realtime versus post-processed historical products. The measured 1.8% median Hm0 difference is reproducible, but its exact cause, the offset convention and any calibration change remain unestablished. No need to solve those causes to ship a plainly identified pinned archive sample. Do not move its timestamps.

Describe the scene as a **high-wave interval** unless a weather event source is retained for the word “storm”. The derived Hm0 is supported by NOAA's published formula; displaying it as Mother Earth's computation is reasonable without fetching WVHT. Such a comparison remains optional and would not by itself prove acquisition identity.

Qualify the “rerun identical” and compressed-size claims: scientific results and uncompressed serialization reproduce, while gzip length differs slightly on this Mac. Record the compression environment if exact compressed size matters; do not rewrite historical evidence to conceal the difference.

## Decisions: my recommendations after the corrections

| Decision | Recommendation |
|---|---|
| D1 | Seventh Signals tab, if Chad wants it alongside the existing major views; plan the width/pin work explicitly. |
| D2 | Preserve all 12 numbered labels as plain text, with 12A/12B independently marked; only the available chunk gets working controls. |
| D3 | 41025 quality-controlled October archive. |
| D4 | Keep 18–25 October: useful variation and one honest gap. |
| D5 | Frequency default; optional period axis retaining per-Hz density. Transformed density can wait or use the explicit contract above. |
| D6 | Show computed Hm0 and source-bin peak period, with rounding appropriate to the source and no forecast implication. |
| D7 | Omit from this archive-only first chunk. |
| D8 | Fixed log scale for positive values across the week; separate reported-zero and missing states. |
| D9 | Park CDIP. A future authorised connectivity retry is not a dependency. |

The future audio contract is appropriate as documentation only. No player or audio framework should ship with this chunk. A sensor location/readout is useful; no Earth globe or global coverage inference is required. Station coordinates read from today's station page should be identified as station-reference metadata, not a measured historical buoy position for each timestamp.

**Next: revise the proposal/check evidence for R1–R5 and return the bounded diff for recheck. No new data download is necessary to close the recommended path. Chad can then settle D1–D9 and authorise the specific build. Animals remains parked and Sun B private.**

