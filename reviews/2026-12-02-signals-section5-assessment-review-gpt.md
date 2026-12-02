# SIGNALS section 5 — independent assessment review

2 December 2026 · GPT · **REVISE before a build go.**

Reviewed assessment rev 1 on `signals-animals-assess` at `cb2e755de874770657c5492fac0fce640ec35af6`. NOAA SanctSound is a viable route and the retained sample is sound. The revisions concern the display/processing contract, strength of claims and bounded build proposal; they do not require more science acquisition.

## Evidence actually checked

- Packet `SIGNALS-SECTION5-ASSESSMENT-PACKET-2026-12-02/`: SHA256SUMS 4/4. Assessment, Python script and evidence JSON match their Git files at the stated commit.
- Remote main is `aae04b036068710f92f62016b850778656f13c5e`; intervening main changes since section 4 release records are close-out documents. Assessment branch differs from this main in five assessment/records/script paths only. No implementation or hub change.
- Retained SHA256SUMS 29/29. Independently checked every retained object's size, SHA256 and MD5 against the pane's fetch log/provider MD5 record: all 29 match, total 5,456,858 bytes. This confirms consistency with the retained provider records, not a fresh acquisition from NOAA.
- Ran the unmodified `animals_step1_check.py` against the retained inputs. Every numerical/result field reproduces exactly, including encoded-size estimates; only five software-version fields differ. Reviewer environment: NumPy 2.0.2, SciPy 1.13.1, pandas 2.3.3, soundfile 0.13.1, libsndfile 1.2.2, Pillow 11.3.0. Submitted versions remain as originally recorded.
- Read the four retained detection ISO abstracts, deployment quality records and clip-package processing/citation fields. Precision/recall wording, detection granularity, the blue-whale time offsets, empty processing statements and the clip packages' 2021 raw-data citation agree with the assessment.
- No listening, browser playback or derivative validation was performed in this assessment review. The provisional PNG-size routine is not a validated scientific display builder.

## Findings requiring revision

### R1 — Specify an honest spectrogram grid before using its estimated geometry as a build plan

`grid_png_bytes()` fills empty time columns using `ffill().bfill()` and substitutes the nearest FFT centre where a logarithmic frequency row has no centre. These are disclosed here as an estimate, but §11 proposes the same 584 × 407 geometry without defining how the final builder avoids presenting the filled areas as separately observed cells.

For the current estimate, the blue-whale STFT has 465 occupied time columns out of 584; midshipman has 239; dolphins 233. The remaining 119/345/351 columns are filled. At 48 kHz with 4096-sample windows, FFT spacing is 11.71875 Hz and 163 logarithmic rows contain no FFT centre. Merely labelling each narrow row with its log edges would overstate frequency resolution. The blue-whale STFT's first/last centres are 0.256 and 59.648 s, so its boundaries also require an explicit support convention.

**Required revision:** distinguish the provisional size estimator from the intended display algorithm. Define FFT/window/detrend/overlap/PSD normalization, real time and frequency cell bounds, display resampling or pooling, readout support and no-cell treatment. Display stretching of a documented source cell is acceptable; inventing additional independent measurements is not. Readout precision must reflect the contributing source cells. Keep uncovered edges honest, as in section 4. Quantization, below/above-scale codes and their thresholds need an explicit contract.

Also distinguish **not recorded in the supplied source clip** from **removed by Mother Earth's resampling**. Humpback's original 48 kHz clip does contain content above 4 kHz; if D5 selects 8 kHz, that display band is removed, not unrecorded. Native Nyquist is not proof of a flat usable instrument band. Carry the blue-whale 20–50 Hz compromised flag and disclose that quality below 20 Hz is not established by the quoted deployment quality ranges. Showing relative digital structure does not repair an unknown frequency response.

### R2 — Separate measured signal properties from inferred processing history

Three peaks reported as −10.00 dBFS are strong evidence consistent with peak normalization, but do not prove NOAA's exact procedure. The package processing statements are empty. Likewise, the 6× correlation of 0.9945 and measured RMS gain of about 21.45 dB support an approximate relationship to one tested resampling method; they do not establish NOAA's algorithm or a documented exact gain setting.

**Required revision:** replace categorical statements such as “NOAA normalised”/“NOAA made it 21.45 dB louder” with the measured peaks and a clearly identified inference. Treat the gain as an estimated level ratio under the stated comparison method. Relative-only levels remain the right recommendation regardless. A provider-processed, uncalibrated clip cannot be compared with section 4's underwater PSD.

The 0.06% humpback figure is the source Welch estimate above 4 kHz, not the measured energy removed by a particular resampling filter. Anti-alias filtering also affects its transition band and can slightly change passband gain. As a cross-check, the stated default polyphase resampling gives a mean-square change of approximately +0.090% after DC removal in my environment; that is not a physical gain claim, but demonstrates why “drops 0.06% of its energy” is not the established transformation result. Label the source high-band fraction accurately and specify/validate the chosen filter separately. “Lossless FLAC encoding after resampling” is correct; resampling itself is not lossless preservation of the original.

Finally, the 6× file is 20,000 samples at 2 kHz, lasting 10 s. At nominal sixfold frequency mapping, its 1 kHz playback Nyquist corresponds to about 166.7 Hz on the original-frequency axis. It cannot preserve all original content up to 1 kHz at six times frequency. Define which original-frequency region the sped-up sound represents, label the speed/frequency mapping as nominal, and do not imply that every visible original-frequency cell is audible in that version. Preserve original-speed access and text alternatives.

### R3 — Pin and validate the metadata that supports the proposed labels

The numerical script pins nine inputs (five WAVs, four detection CSVs). It does not check the retained ISO methods, clip citations/processing fields, deployment coordinates or quality flags. Those are load-bearing scientific/display inputs even though the current numerical results do reproduce.

**Required revision:** extend reproducible evidence to pin the supporting metadata and extract/assert the specific fields used by the proposal. A complete pinned source manifest may cover all 29 objects, with semantic checks limited to fields actually relied on; unread calibration PDFs do not need to be interpreted or republished. Keep personal contact information out of public output. Include the already-retained PAD policy by exact reference/hash without another download.

Keep the evidence hierarchy explicit: NOAA's clip filename supplies the exemplar label; the separate detection product provides surrounding context from the same underlying deployment, not independent identification of that exact excerpt. Do not describe −0.864 s as inside the nominal clip. The +51.36 s detection is within the nominal minute, but the 39–50 s energy offset remains unresolved. No detection overlay is the correct first scope. Daily humpback presence must not become a clip-specific analyst-verification claim. Dolphins may remain group-labelled, with the automatic hour-level evidence disclosed.

### R4 — Complete the bounded implementation and acceptance contract

The source assessment is detailed, but §11 does not yet identify all affected files or the acceptance work needed for a build go. D8 leaves the principal code choice open while carrying a module estimate based on section 4. The final proposal must be reviewable before implementation begins.

**Required revision:** provide the exact proposed new/changed files, asset naming and records, builder/input manifest, module/loader/metadata placement, Sources/REGISTER changes, narrow Animals maintenance and manifest/release path. Recommend one D8 route with its scope and costs; a separate lazy section-5 module is a reasonable first choice if it preserves section 4 without a broad refactor. Shared code changes need explicit section-4 regression evidence.

State initial and optional byte/request budgets per recording and for opening all chosen recordings, including the blue-whale variants, summary/provenance and code. Use final intended resampling/grid methods to update estimates; estimates are not hard guarantees. Define malformed/hash/unsupported-code/timeout/decode failures, partial audio failure, retry, rapid recording switches, stale completion, cancellation, object-URL ownership, hidden-page pause, Back restore and one-player enforcement across sections 4 and 5. Include keyboard, narrow layout, no-audio/no-canvas text alternatives, actual rendering of quality/unavailable/removed bands, original/played cursor mapping, source-value checks and deliberate-break evidence. Browser/device checks not possible remain explicit gaps. No production approval follows from those plans.

## Record corrections and non-blocking notes

**N1 — Acquisition checkpoints:** the pane recorded each object's response size and SHA before proceeding, but the retained record puts the Mac/provider-MD5/copy verification at 03:14:05 UTC, after the initial 29 fetches and re-saves. Do not describe that as completed per-file Mac verification before the next acquisition. Preserve the true sequence and state this distinction against the standing checkpoint rule. All final checks pass; do not repeat the acquisition to rewrite its history.

**N2 — Contact status:** Chad has confirmed sending the Watkins and Orcasound enquiries. Record “sent; replies pending; no additional permission assumed.” Watkins is excluded under the current reposting terms pending an explicit exception. Orcasound is licensed with conditions and is not proposed for this chunk, rather than unusable. Neither enquiry blocks the NOAA assessment. Do not send further correspondence without Chad's instruction.

**N3 — Location/access wording:** site ID and deployment coordinates are the proposed authoritative source, with the conflicting portal caption retained as a discrepancy, not a proved portal defect. Rounding the sensor position is a display choice, not evidence of animal-location precision. Replace “no quota” with “no quota encountered/established in this bounded anonymous check” unless there is an explicit provider guarantee.

## Recommendations after revision

The proposed NOAA route, historical labels, relative-only level display and absence of detector overlays are appropriate. A, B and C make a good first set; D can add a useful high-frequency example if labelled “Dolphins — species not identified” with the evidence limits. The unidentified section-4 clip must stay unidentified. NOAA's own accelerated blue-whale version is a reasonable option with the revised processing/bandwidth disclosure. Section 4 should remain stable.

Return a docs-only rev 2 answering R1–R4, with updated reproducible evidence and record notes. No new science download is needed to address these findings. Chad's D1–D9 choices and a separate build go come after the revised proposal is reviewed. Nothing in this review authorises implementation, production, accounts, schedules or correspondence.
