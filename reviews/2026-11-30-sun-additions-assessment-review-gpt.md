# Mother Earth — Sun additions assessment review

30 November 2026 · GPT independent review · assessment only

**Recommendation: pursue A (radial proton temperature), then C (one dated inner-camera WISPR still). B (IS☉IS) is technically promising, but its release proposal needs revision and its use instructions need resolving. Overall: REVISE the assessment before treating it as a build brief.** These are bounded corrections and validation gates, not a request to repeat the assessments or reopen the live Sun release.

| Slice | Feasibility verdict | What remains before implementation |
|---|---|---|
| A — temperature | PASS | A1: qualify the averaging and record-population claims; preserve the partial-hour uncertainty. |
| C — WISPR | PASS for one dated still | C1: correct processing provenance. C2: complete orientation and version checks and transfer direct rights/credit evidence into the record. |
| B — IS☉IS | PASS for the sampled day's technical feasibility; REVISE the proposed release scope | B1–B4: resolve use instructions; reconcile dates, timing and input count; specify category-aware quality rules; correct energy/uncertainty wording. |

No implementation, merge, production push, provider contact or deployment is authorised by this review. Chad chooses the next work. Sky, Tides and the hub remain outside these additions. Animals remains parked under Chad's current sequence.

## Review identity and checks performed

Reviewed the actual Mac packet at `~/Documents/Mother Earth/_review/sun-additions/`, supplied as branch `sun-additions-assess` at `3d6d13a`, with main reported as `684f03f`. The Mac packet identifies those commits; this review does not independently certify the current remote branch or main head.

- Packet `SHA256SUMS`: `879b01a1867277a36be11bcf2434d5aa6606752210991cec989ad6e24e965085`; **10/10 listed files match**.
- Assessment SHA256: `475660ccac6dfd5d26802ecb4e61c25b1372fea5baf57d9112e9c657afb34da4`.
- Retained IS☉IS source hashes: **2/2 match**; retained WISPR source hashes: **2/2 match**. Read acquisition checkpoint records.
- Rechecked the retained COHO CSV hash (`68ead111…05fd`) and step-2 response tar hash (`a0762e9d…2252`). Independently recomputed temperature coverage and the four hourly comparisons with standard-library Python. Claude's numpy/pandas script was read, but was not executed as supplied in this environment.
- Independently read selected CDF variables from the retained file using its descriptor/index records, following NASA's CDF internal-format documentation. The 24 reported bin-3 fluxes, uncertainties and counts match the supplied CSV exactly. Checked actual record limits rather than treating allocated storage as additional observations. Confirmed all 24 × 10 quality flags are zero, the midpoint epochs, half-width, energy edges and flux fill pattern.
- Extracted the retained IS☉IS user guide and visually checked its quality-flag guidance (PDF page 74, printed page 67). Read the CDF's embedded use instructions directly.
- Read retained WISPR FITS headers and HISTORY, and visually inspected both supplied PNG stills. Did not independently rebuild the PNG/WebP encodings or certify their orientation.
- Consulted primary provider documentation and NASA-published product records listed below. No additional science files were acquired; no broad test sweep or live verification was run for this assessment review.

## A — radial proton temperature

The proposed fourth chart is a sensible, small extension of the existing COHO view. The retained CSV has 240 rows. In the released 121-row window, temperature has **24 valid values and 97 fills**, matching the speed/density fill pattern exactly. The reported 182,754 K value at 22 December 12:00 UTC and the resumed 198,392 K value at 26 December 14:00 UTC agree with the retained file. Observation timestamps here remain UTC to match the scientific sources.

Independent recomputation reproduces the assessment's four comparisons: the mean of per-record converted temperatures exceeds COHO by approximately **0.11771%, 0.11418%, 0.12477% and 0.12133%**. This supports feasibility and Claude's numerical work. It does not prove COHO's exact reduction algorithm.

### A1 — revise categorical averaging and same-record claims

The assessment says both that COHO temperature **is** the start-of-hour mean of good per-record temperatures and that temperature uses the **same hours and records** as speed/density. Those statements exceed the evidence, especially when §6 correctly says the archive-wide pipeline is not established and temperature's partial-hour exposure was not sampled.

Use wording such as: “The four sampled hours are consistent with averaging per-record radial temperatures over available good-quality records. The precise conversion constant and record-selection rule were not established.” The joint-population comparison is useful evidence, not proof that the joint population is used everywhere. Keep the 60.5 coefficient explanation explicitly unconfirmed; do not promote it to the established or likely cause without evidence.

For the page, identify this as the **published hourly radial proton temperature from the SPC 1-D fit**, use the published values, and keep temperature's partial-hour support explicitly unverified. Do not give it density's measured exposure duration. This needs a wording correction, not a new acquisition campaign. The derivation comparison belongs in Sources/research evidence; it need not burden the chart's main label.

Before a build, retain the specific HAPI parameter-order evidence used to select `protonTemp` and carry the existing input-hash check into the builder. Preserve the existing three quantities and historical-position behaviour. The suggested value/fill checks and deliberate column-shift/fill-as-zero breaks are appropriate.

## C — WISPR still

The inner still visibly supports the proposed visual addition. The outer still is a much weaker choice at the supplied stretch; leaving it out is reasonable without claiming the outer instrument is generally unhelpful. One retained inner-camera image, served locally with an explicit date and processing description, is a bounded route. The 45,224-byte WebP is a measured sample cost, not a promise for every future frame.

### C1 — correct the exact processing provenance

“L2 minus an encounter background model” is incomplete for this file. Its HISTORY explicitly records:

- processing by `WISPR_mk_L3.pro 3.0`;
- a 0.10-percentile Grand Minimum Model using orbits 020, 021 and 022;
- brightness correction by spacecraft distance to the power 2.3, normalised at 0.200 AU;
- remnant-bias correction.

Include those facts in the source sidecar/research record, separate from Mother Earth's percentile/square-root display stretch. The short page description can say “processed, background-subtracted white-light image”; it must not imply untouched brightness, a direct local plasma measurement or a temperature map. No quantitative pixel-brightness readout is proposed or cleared here.

### C2 — make the existing pre-build gates explicit and complete

The assessment correctly discloses unverified orientation and SDAC version currency. Both must appear in the next-step gate list, alongside rights/credit, rather than presenting orientation and credit as the only remaining checks.

1. Verify the chosen file's orientation from its WCS and the actual FITS-to-image row transform. Record any rotation/flip and what “up” means. Simply setting FITS row 1 at the bottom does not establish solar north.
2. Establish that the selected SDAC file is an appropriate release input against NRL's current encounter/release records. `V1` alone does not mean obsolete: NRL says file version numbers can differ between orbits. Its generic page's old `VERS_CAL=20200915` statement also does not, by itself, invalidate this file's newer `20240215` header. Reconcile the records; do not downgrade to the older calibration value.
3. Transfer direct product-specific rights and credit evidence into the assessment. GPT could directly read NRL's data page and Encounter 22 page through its web tool; this does **not** establish that NRL is reachable from Chad's browsers. NASA's published WISPR L3 product record identifies public access and links a government-works licence route. NRL supplies the instrument/mission acknowledgements and Vourlidas reference. These are useful direct evidence; do not borrow COHO's rights entry or confuse metadata licensing with data licensing.

A suitable proposed credit for the derived still is “NASA/NRL/JHUAPL · display processing: Mother Earth”, with the product, instrument and calibration references in Sources. Record the basis for the final credit. Do not credit Mother Earth's still as if it were the NRL movie, or copy the movie compilers' processing credit onto this different derivative.

The still's `DATE-AVG` is **24 December 2024 11:50:47.507 UTC**; retain start/end too. A fixed dated panel is the simplest first version. If linked to the hourly selector, specify whether it remains fixed or becomes available near its acquisition time, and how any historical position is calculated. Do not silently relabel the frame as a selected COHO hour. Its image is a remote line-of-sight view, separate from the Sun reference globe and local measurements.

The eventual builder must pin the raw FITS hash, finite-value treatment, percentile/stretches, orientation and encoder dependencies. Acceptance should include image-load failure, readable narrow layout/caption and keyboard use for any added controls, in addition to byte reproducibility. These are proposal requirements, not tests to run on this docs-only packet.

## B — IS☉IS energetic protons

The sample supports technical feasibility. The independently checked flux fill pattern agrees: bins 3–11 are valid at all 24 epochs, while bins 0–2 and 12–14 are fill throughout this day. Zero quality flags mean no flagged issue in this sample, not proof of complete coverage or freedom from calibration uncertainty. The cause of the filled bands remains unproven.

### B1 — revise the rights decision path

The file explicitly requests “contact the ISOIS instrument team before publication” and says “Please do not distribute this file.” Keeping the raw CDF out of the public repository is appropriate. It does not, by itself, resolve the treatment of redistributed derived arrays.

Remove §5's route whereby Chad simply declares that personal-site use does not need contact and the chart proceeds. Chad controls project scope; that declaration would not settle the provider's intended meaning. Also avoid overstating the file instruction as a demonstrated blanket prohibition on all derived charts: it specifically names distribution of the file.

The public HET hourly product record identifies public access and a government-works licence route, while referring users back to the team's use guidance. Record that alongside the embedded instructions and resolve their application to the intended public chart and small derived JSON before calling B release-ready. The practical next step, if Chad wants B, is a short authorised enquiry/notification asking about that exact use and the applicable credit. “Contact before publication” is not automatically a requirement to wait for a permission letter; distinguish what the instructions actually ask from any unanswered clarification the project elects to resolve. Nothing has been sent by GPT.

### B2 — reconcile the acquisition budget and time contract

“Five day files for 22–27 Dec”, “4.4 MB more input” and “about 121 values” do not describe one consistent plan. Five complete days, 22–26 December inclusive, provide 120 nominal hourly records, and 24 December is already retained. That would mean four additional daily files, about 3.55 MB at this sample's size. Including 27 December as another daily file changes the count and acquisition budget.

Choose the actual measurement interval and endpoint behaviour first. The sample midpoints run from **00:30:11.901640 to 23:30:11.922738 UTC**, with 1,800-second half-widths. They are not COHO's timestamps. Specify a midpoint/interval mapping, position-time handling and the two ends of the existing trajectory. Do not invent a 121st IS☉IS observation to match COHO's array length, shift the epochs to round hours, or extend the trajectory without a reviewed choice. A separate time axis is acceptable if its relation to the historical position is explicit.

### B3 — replace the category-blind quality rule

The guide explains that flag categories affect different variables. Its pitch-angle category, for example, need not invalidate unsectored proton flux. The proposal's “any category ≥32 caution, ≥64 dropped” could unnecessarily discard otherwise usable flux and omit the meaning of low-level warnings.

Specify the relevant categories for this variable, preserve the flags, and document how informational, caution and invalid/removed states affect display. A deliberately conservative whole-record policy is possible, but must be labelled as Mother Earth's policy rather than the provider's exact validity rule, with a reason for extra withholding. The all-zero sample cannot validate behaviour on other days. The next retained files must be checked individually under the chosen rules, without filling or interpolation.

### B4 — correct band and uncertainty wording

The checked bin edges are approximately **11.3137–13.4544 MeV**. Use a clear rounded label such as **11.3–13.5 MeV**, with exact edges retained in the sidecar, rather than suggesting an exact 11–13 MeV channel.

The sample's relative published statistical uncertainty ranges from approximately **2.37% to 9.58%**, with median **4.59%**. Claude's informal “about 3% precision” summary is too broad; the assessment's approximate 3–10% description is much closer. These are counting-statistical uncertainties, not established total measurement accuracy. Preserve the published plus/minus values. Use a sigma interpretation only with its source documented. Define treatment of zero/nonpositive flux on the proposed log axis so that a valid zero-count observation is not silently reclassified as an archive gap.

## Recommended next instruction to Claude

“Revise the assessment to answer A1, C1–C2 and B1–B4. Keep A as the published-temperature fourth-chart route and C as one retained inner-camera still. Complete C's bounded orientation, release-version and rights/credit records, with no bulk fetch. Return a bounded implementation brief for A and C. Keep B private and unbuilt pending my decision about contacting the team and resolving the intended chart/derived-JSON use. No production action.”

This is suggested scope text for Chad to choose, not Chad's authorisation. A/C need not wait for an IS☉IS response. Existing Sun limits remain carried; this review does not claim new real-phone, Safari, screen-reader or hardware-graphics verification.

## Primary references consulted

- [NASA CDF internal format](https://cdaweb.gsfc.nasa.gov/pub/software/cdf/doc/latest_version/cdf39ifd.pdf), used for the targeted retained-file checks.
- Retained `ISOIS_Data_Glossary.pdf`, SHA256 `f4d49a71b889c6786524a7d4e264b5c8c9984ca7c5f712fc9b7188590c6cc87a`; especially telescope direction, counting uncertainty and §3 quality categories.
- [IS☉IS terms](https://spp-isois.sr.unh.edu/ISOIS_Terms_of_Use.html) and [release notes](https://spp-isois.sr.unh.edu/ISOIS_Data_Release_Notes.html).
- [NASA-published HET hourly product record](https://catalog.data.gov/dataset/psp-integrated-science-investigation-of-the-sun-energetic-particle-instrument-hi-isois-epi-37dfa), DOI [10.48322/ahkk-d044](https://doi.org/10.48322/ahkk-d044). Read the actual access/use record, not another telescope's entry.
- [NRL WISPR data and acknowledgements](https://wispr.nrl.navy.mil/wisprdata) and [Encounter 22](https://wispr.nrl.navy.mil/encounter22-summary).
- [NASA-published WISPR L3 product record](https://catalog.data.gov/dataset/parker-solar-probe-wispr-level-3-data), DOI [10.48322/4hzk-mn18](https://doi.org/10.48322/4hzk-mn18).

Provider pages were read on 30 November 2026. Raw science inputs and particle CSVs have not been copied into this review artifact or published by GPT. No files in Claude's review packet were modified.
