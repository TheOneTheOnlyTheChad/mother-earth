# SIGNALS section 4 — independent assessment review

1 December 2026 · GPT · assessment/proposal review, not build or release approval.

**Verdict: REVISE before a build go.** NRS11 and the proposed 60-second clip are feasible. The numerical results reproduce, and NOAA supplies a stronger reuse policy than the assessment found. The required changes concern the claims and the implementation contract; they do not require another science-file acquisition or provider enquiry.

## Reviewed identity and verification

- Branch: `signals-sound-assess`, `c4a1583579314e2a09f2f51521148c8661bc5351`.
- Fetched main: `1d165442af8f0ebf7bf65112126996bd9adf893e`.
- Compared branch with main: five assessment/script/evidence/record files changed; no website or hub files changed.
- Read all three files in the Mac packet `2026-12-01-signals-section4-assessment-rev1/`. Their Git blob identities match the corresponding files at the branch commit. The packet has no own `SHA256SUMS`; direct comparison with Git establishes its identity.
- Checked the retained source folder's `SHA256SUMS`: **7/7**. Independently recomputed every file's size and MD5 against the provider MD5 recorded in `CHECKPOINTS.md`: **7/7**. This verifies the retained bytes against the recorded acquisition evidence; I did not refetch the 85 MB from NOAA.
- Read the raw calibration text, deployment metadata, HMD method/quality metadata and workbook, and inspected the analysis script.
- Reran `sound_step1_check.py` against the retained files. Its complete parsed output is **identical** to the submitted JSON.
- Independently computed the clip's windowed one-sided PSD using NumPy FFTs, rather than the script's SciPy spectrogram call. Maximum: **118.5004681707 dB re 1 µPa²/Hz, 385.7421875 Hz, 42.7008 s**; grid **584 × 407**. This agrees with the reported rounded values.
- Read NOAA's raw/HMD dataset landing pages, passive-acoustic guidance and PAD use policy. Sources are linked below.

Packet SHA256:

| File | SHA256 |
|---|---|
| Assessment | `b296c05f981854befa6d359a1ffcc807c200e2a7613debe0c5dd1ab750de6cd2` |
| Script | `8f2a29acf8c21ca79c37fb6124edfbdf13851f4be4777089a51066382b847fb6` |
| Output | `2db357115004a0233ef19de3468b138c31d8482d5eaf3f7505c54affce70dab9` |

## Required revisions

### R1 — Describe the calibration comparison as strong consistency, not exact method proof

The reproduced comparison is useful: 239 minutes × 426 bins at 10–435 Hz, median approximately zero, 5th–95th percentiles −0.045/+0.045 dB, worst **0.179 dB**. The clip-minute worst is **0.065 dB**. These results support using the specified MANTA calibration route for a clearly attributed computation.

However, “within its 0.1 dB printing” and “proves our window, overlap ... match” go beyond the evidence:

- Rounding to the nearest 0.1 dB alone permits at most 0.05 dB error. The observed larger residuals are not all explained by that rounding.
- The script's exact 60-second segment, 1-second window and half-second hop yield **119 complete windows**. NOAA's metadata describes 120 estimates. The precise provider treatment of boundaries/aggregation has therefore not been reproduced or established.
- The direct provider-value comparison covers **10–435 Hz**, whereas the proposed display extends to 2000 Hz.
- Rejecting an extra 12 dB in this calculation establishes which interpretation matches the published product. It does not establish why the deployment text differs or independently settle the physical hardware gain.

**Required:** soften the assessment, proposed page text and STATUS consistently. Separate (a) provider calibration and quality declarations, (b) the verified 10–435 Hz comparison, and (c) Mother Earth's differently resolved 10–2000 Hz computation using the supplied calibration curve. Record the unexplained residuals and 119/120 distinction. A full-band equality claim would need an appropriate additional comparison, but is unnecessary if the narrower validation scope is stated honestly. Preserve the unverified absolute calibration accuracy and metadata conflicts as limits.

Acceptance checks should include independent calibration/reference values across the displayed frequency range and a stated residual check, rather than relying only on the median, which can conceal local errors. Do not claim a newly established calibration accuracy.

### R2 — The timing check establishes agreement with the provider product, not ±1-second absolute UTC accuracy

The shift experiment reproduces: mean absolute difference 0.025 dB at zero shift, about 0.12 dB at ±1 second, and about 3.5 dB at ±60 seconds. This supports alignment of the filename-based sample timeline with NOAA's minute product. Both can share the recorder's time anchor and clock error.

No independent UTC clock/drift evidence or uncertainty analysis establishes the claimed ±1-second absolute bound. NOAA's own timekeeping guidance explicitly discusses accumulated recorder drift. It does not prove a particular error for this deployment either.

**Required:** replace “timing proven”, “right to about a second” and the proposed “±1 s” label with nominal/source timestamp wording and **absolute UTC accuracy not established**. Keep exact sample offsets and clip-relative timing separate from absolute UTC accuracy. The player and spectrogram can still synchronise to the same clip timeline; no new clock investigation is necessary for this bounded view. Correct STATUS too.

### R3 — Correct the spectrogram geometry and specify the encoded value states

The proposal combines two different extents:

- STFT centres: **0.1024–59.8016 s**.
- Drawing cells at centre ±0.0512 s gives edges **0.0512–59.8528 s**, leaving **0.0512 s before** and **0.1472 s after** the displayed cells.
- The final analysis window ends at **59.904 s**; its 0.096-second trailing remainder is not the trailing remainder of the proposed drawing cells.

**Required:** choose and document the actual cell-edge convention, distinguish it from the overlapping analysis windows, and test leading/trailing readouts so empty display regions are never presented as measured cells. On a log-frequency axis, use the real frequency-bin edges mapped through the logarithm; equally spaced PNG rows stretched into a rectangle would misplace frequencies.

The sizing script also clamps values below 40 dB into the same code as 40 dB. It does not yet implement the proposed separate below-scale state. This is acceptable as a sizing experiment, but not as evidence that the proposed encoding is validated. Specify code assignments for valid values, below/above scale and unavailable/masked cells, including endpoint rounding, orientation and readout precision. A 0.5 dB quantised grid must not imply finer amplitude information. Test state distinction and numeric round trips in the future builder/UI.

### R4 — Replace the incomplete rights conclusion with NOAA's actual PAD policy

The dataset pages do contain liability disclaimers and requested citations, as reported. But NOAA also publishes [Fair Use of NOAA’s Passive Acoustic Data, Algorithms and Documentation](https://www.ngdc.noaa.gov/mgg/pad/docs/pad_fair_use.pdf). Its PAD Open Data Policy, pages 1–2, expressly describes PAD as nonproprietary and publicly available without restrictions on use. It covers recordings, metadata, algorithms and documentation, and requests responsible use and attribution.

**Required:** cite and record that affirmative policy alongside the exact raw/HMD dataset terms. Replace the reasoning “nothing stated forbids rehosting” and the incomplete proposed REGISTER line. Distinguish that policy from a named Creative Commons licence; do not invent a CC grant. Preserve the raw dataset credit, the HMD credit for the comparison, and the derivative label/no-endorsement wording.

The policy encourages scientific coordination and identifies problematic uses, including uncalibrated sound-level analysis and ignoring recording-system noise. For this limited, attributed replay, I find no new permission-email prerequisite. State that the plotted calibrated recording can include instrument/platform noise and is not a separated animal-source or environmental-only sound level. No species identification, source localisation or population inference is approved by this assessment.

### R5 — Make the lazy-load, failure and byte budgets internally consistent

The plan writes **three assets** (FLAC, PNG and `SOURCE.json`) but budgets two requests and describes fetching only two. The audio and PNG alone total **512,415 B**, before 5–8 KB of metadata and an estimated 15–25 KB module. Initial transfer is claimed unchanged apart from markup, but the module's loading mechanism is unspecified.

**Required:** choose where the browser obtains and validates its metadata—embedded or separately fetched—and give an explicit request/byte budget for every optional resource, including code. Specify lazy module loading if that initial-transfer claim is retained. State whether KB means 1000 or 1024 bytes. Keep measured codec/PNG sizes distinct from estimates and future frozen-build identity.

Extend the acceptance contract to include metadata/schema mismatch, malformed or stalled audio decode, decode beyond the absolute deadline, image decode failure, retry during a late completion, sibling cancellation, and ownership/release of object URLs and audio resources. Fetch-plus-decode-plus-preparation must share the terminal-failure/generation rules, rather than only the network stage. Actual desktop playback/seek/load evidence is needed at preview; a stubbed `currentTime` alone does not verify browser playback. Real-device/Safari checks may remain explicitly unverified under Chad's established practice.

Keep the spectrogram and text useful if audio is unsupported or denied. Describe D8's maxima table as a summary, not as carrying every spectral detail; provide a keyboard-accessible equivalent of the selected time/frequency/level readout. Playback at unchanged digital amplitude does not reproduce the original underwater sound pressure through a visitor's headphones; keep playback volume separate from the calibrated plotted units.

### R6 — Pin the seventh input and make the evidence package match its reproduction claims

`sound_step1_check.py` says it checks every retained file but its `EXPECT` contains only six. It omits the HMD metadata that supplies the method, quality bands and redaction statement:

`NRS_11_20191023-20211004_HMD_v3-metadata.json`

SHA256: `aa3145f5222238fc42e452e7ba5f4886d182cdcfbb04a18f982f1e728f6ac20c`.

**Required:** pin that input, use/validate the relevant method and quality fields, and include the retained source manifest/checkpoint record or a suitable public-safe extract in the next review packet. Provide the packet's own sums and the analysis dependency versions. Do not imply the script recomputes deployment-wide listing counts, rights or subjective listening judgements that it does not test. The future builder should pin all inputs on which its output/validation depends, not only the FLAC.

For reproduction, my successful rerun used Python 3.9, NumPy 2.0.2, SciPy 1.13.1, soundfile 0.13.1/libsndfile 1.2.2, openpyxl 3.1.5, pandas 2.3.3 and Pillow 11.3.0. The output still matched completely. Record the original environment too; codec/compressor byte identity should be verified in the chosen frozen build environment.

## What can stay, and decisions after recheck

Keep the source/deployment and 60-second interval as the recommended choice. The decoded 300,000 samples, PCM hash, full clip-minute effort, lossless excerpt and small derivative sizes all check out. The unresolved redactions, metadata position spread and calibration-date conflicts are properly disclosed as unresolved; absence of flat samples does not prove absence of redactions. Do not turn them into a clean-data guarantee.

I support original-speed playback without added gain for the first preview, a separate lazy-loaded module, and a fixed calibrated colour scale with distinct unavailable/below-scale states. Either frequency-axis choice is feasible once R3 is explicit. FLAC remains conditional on actual supported-browser playback, with any WAV budget change made explicit.

Use “repeated downward-sweeping tones/patterns; source not identified” rather than asserting biological calls without a source annotation. This first section-4 example does not establish the species-labelled recordings needed for section 5.

Return a docs-only revision addressing R1–R6 for recheck. Chad's D1–D8 choices and build go follow that recheck. No build, merge, deployment, account, correspondence, schedule or further acquisition is authorised by this review. Live section 3, parked Animals, private Sun B and the hub remain outside its change scope.

## Primary sources checked

- [NOAA raw NRS dataset and constraints](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ngdc.mgg.pad:NRS_Raw_Data/html), DOI `10.7289/V5M32T0D`.
- [NOAA NRS HMD dataset, method and constraints](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncei.pad:NRS_HMD), DOI `10.25921/tr4q-xa94`.
- [NOAA PAD use policy](https://www.ngdc.noaa.gov/mgg/pad/docs/pad_fair_use.pdf), especially the open-data and responsible-use provisions.
- [NOAA passive acoustic guidance](https://www.ncei.noaa.gov/products/passive-acoustic-data), especially calibration, timekeeping and quality. The retrieved page still carries a migration warning; record “not shown in that browser read” rather than inferring the warning has been withdrawn.

This was a retained-data and proposal review. I did not run broad website tests, deploy anything, or verify listening quality, real-device playback, Safari, screen readers or hardware audio timing.
