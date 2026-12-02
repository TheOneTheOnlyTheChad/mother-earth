# SIGNALS section 5 — assessment rev 2 independent recheck

2 December 2026 · GPT · **PASS for the docs-only assessment and bounded proposal. Not a build or production approval.**

Reviewed `signals-animals-assess` at `bb1ecf0624d7272368819870138271839b8392cf`, using `SIGNALS-SECTION5-ASSESSMENT-REV2-PACKET-2026-12-02/` and the retained `signals-animals/` and `signals-sound/` inputs. Remote main remains `aae04b036068710f92f62016b850778656f13c5e`. Chad's D1–D9 choices and his separate branch-preview build go remain outstanding.

## Evidence verified

- Packet SHA256SUMS: 4/4. Assessment, check script and rev 2 JSON match their Git blob identities at the stated commit. GPT's rev 1 review is filed unchanged.
- Ran the unmodified rev 2 script against the retained source folders. All 29 input-object hashes and the previously retained PAD policy hash pass; metadata assertions pass. Every output field, including the four grid hashes/sizes and humpback FLAC hash/size, reproduces exactly except five software-version fields.
- Reviewer environment: NumPy 2.0.2, SciPy 1.13.1, pandas 2.3.3, soundfile 0.13.1, libsndfile 1.2.2, Pillow 11.3.0. Submitted versions remain recorded as submitted. The Pillow deprecation warning does not change the results.
- Independently checked a blue-whale analysis frame using a direct NumPy FFT with explicit Hann/window-energy normalization and one-sided scaling. PSD agrees with the reference STFT to maximum absolute difference approximately 2.65e-23 FS²/Hz.
- Independently checked the proposed 601-tap Kaiser filter on a dense frequency grid including exactly 4,000 Hz: its maximum stopband gain is approximately −61.273 dB, meeting the proposed ≤ −60 dB gate. See build note 1 below.
- Inspected section 4's existing pause listener: it stops the rendering loop and updates its cursor. The proposed cross-section player coordination is plausible without changing the released module, but its full behaviour still needs browser evidence.
- Read the appended acquisition-checkpoint note. The historical distinction between pane checks and the later batch Mac/MD5 verification is now stated honestly. No reacquisition is needed.

## Numbered finding closures

**1. R1 closed — real analysis cells and separate band states.** The reference implementation no longer fills empty time columns or substitutes nearest-frequency values. It records real FFT-bin unions, analysis-window and hop sizes, finite support, edge gaps, max pooling, fixed PSD units, code thresholds and quantization error. Frequency rows are never narrower than a contributing FFT bin. The display distinguishes no-cell regions, content absent from NOAA's supplied clip, content removed by the humpback derivative, filter attenuation and quality indicators. Below-20-Hz quality is not asserted as good. Native Nyquist is not treated as instrument calibration. The total measured grid size is 156,210 bytes; rev 1's estimator is withdrawn.

**2. R2 closed — processing claims match the evidence.** Peaks consistent with normalization and the accelerated file's estimated RMS ratios are distinguished from an undocumented NOAA processing recipe. The source's 0.066% high-band share is distinguished from the transformation's measured mean-square change (−0.091%). Resampling is explicitly lossy; FLAC preserves the selected PCM derivative. The nominal 6× version's represented original-frequency range ends near 166.7 Hz, with original-speed access retained. It is not promised to reproduce every cell in the original spectrogram.

**3. R3 closed — supporting metadata pinned and asserted.** The script pins all 29 objects plus the retained policy and checks the proposed citation, empty processing fields, method phrases, product DOIs, position/depth/sample-rate and quality information. Public output excludes contact fields. NOAA's filename is the exemplar label; same-deployment detections provide context, not independent identification of each excerpt. The negative blue-whale offset remains before the clip, the within-minute offset remains unresolved against the strongest energy, and no overlay is proposed. Humpback remains day-level context; dolphins remain an automatic, group-level example.

**4. R4 closed — bounded build path supplied.** The proposal identifies the new module, audio/grid/record assets, offline builder, tests, SRI tool, changed shell/CSS, Sources, REGISTER, Animals pins and release evidence. A separate lazy section-5 module preserves section 4's code. Loading ownership, terminal failures, audio-only degradation, switching/cancellation, hidden-page behaviour, Back restore, cross-section one-player enforcement, keyboard/narrow layout and text fallbacks now have acceptance checks. Eighteen deliberate breaks are proposed, not yet proven. The request/byte model is explicit: all four plus the accelerated version are 10 requests and 1,149,578 bytes at the estimated 30,000-byte module allowance, excluding the initial shell/CSS changes. Preview measurements must confirm actual totals.

N1–N3 are adequately addressed: checkpoint history preserved, enquiries sent/replies pending without additional permission assumed, and location/access wording qualified. Neither enquiry is a NOAA dependency.

## Small build notes — no further assessment round required

**1. Include the exact stopband boundary.** The reference script's sampled `freqz` grid gives −61.7 dB as the maximum for samples at/above 4 kHz, but omits exactly 4 kHz; the true boundary is approximately −61.273 dB. Both pass the ≤ −60 dB requirement. When implementing the builder gate, include 4,000 Hz explicitly and use a sufficiently dense sweep; describe −61.7 dB as the sampled-grid result, not the continuous-band bound. No filter redesign is needed.

**2. Playback remains unverified until preview.** Rev 2's “outside Chrome” wording must not imply that 2 kHz FLAC has already been proven in Chrome. The assessment explicitly did not perform listening/browser derivative validation. Test 2 kHz playback in the preview; report the actual browser result. If resampling for compatibility is needed, disclose the processing and changed costs before accepting a new budget. No new source download is required.

**3. Make the display and budget evidence complete in preview.** Resolve the two display descriptions (“cell at pixel centre” and “maximum where several cells overlap”) into one implemented rule, and ensure pointer readout says whether it represents one cell or a pooled pixel. Preserve the real cell bounds either way. Report initial HTML plus changed shared CSS bytes, embedded row tables/provenance/text summaries and per-recording optional bytes/requests; do not count only audio and PNG. Keep audio hash failures distinct from verified-audio decode/play failures when deciding whether a picture-only fallback is valid. One deadline must cover module acquisition and preparation through final adoption as scoped, and stale completions must not revive a failed or retired load.

These are implementation details and evidence expectations within the revised proposal, not reasons for another docs-only revision cycle.

## D1–D9 and next step

My recommendations remain: NOAA SanctSound; all four examples with dolphins explicitly species-unidentified; relative levels only; original and NOAA's nominal 6× blue-whale version with its limits; the specified 8 kHz humpback derivative; no detection overlays; sensor/site/depth/rounded coordinates with animal position unknown; a separate section-5 lazy module; and the shared 10 Hz–24 kHz log axis with honest band states and real-resolution readouts.

If Chad adopts those choices, he can give a branch-preview build go per rev 2 and these build notes. The preview returns for independent review. No merge, production deployment, hub change, extra science acquisition, account or provider correspondence is authorised by this PASS. Pending Watkins/Orcasound replies remain separate.
