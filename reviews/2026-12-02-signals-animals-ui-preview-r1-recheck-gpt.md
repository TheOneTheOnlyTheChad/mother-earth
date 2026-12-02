# SIGNALS section 5 — preview r1 independent recheck

2 December 2026 · GPT · **PASS for the frozen branch preview. R1–R4 closed. Not production approval.**

- Branch/freeze: `signals-animals-ui` at `21d7d7c01585fbcecbb398eb91725e79f1e8a0d8`.
- Tree: `1ed144727b02539261a3463d414861ca430b8002`.
- Prior reviewed freeze: `cae6ab590a40e3e673fbddb19bdbb5a7a76b0373`.
- Current remote main independently checked: `aae04b036068710f92f62016b850778656f13c5e`, unchanged.
- Packet: `SIGNALS-SECTION5-PREVIEW-R1-PACKET-2026-12-02/`.

## Verified evidence and finding closures

**1. Packet and freeze.** Packet SHA256SUMS pass 3/3. All 42 evidence-archive files match their frozen Git blob identities. Reviewed the code/builder/test diff and the fix-to-assertion/mutation mapping. Submitted results are UI 108/0, 23/23 applied/caught breaks, builder 25/0 and regressions section 4 86/0, section 3 66/0, navigation 3,886/0. These are inspected submitted runs, not a claim that GPT independently repeated the complete sweep.

**2. R1 closed — interpolation gain corrected.** The builder passes the custom filter without the extra factor of two. Independent decoding gives approximately −0.000091 dB RMS change for the original blue-whale playback versus its retained NOAA file, and −0.0000029 dB for the accelerated playback versus its retained NOAA file. A separate 100 Hz tone calculation gives approximately −0.000413 dB, comfortably within the ±0.01 dB gate; finite PCM quantization explains why different tone recipes need not print exactly the same last digits. The former +6.02 dB error is gone. End-to-end checks now supplement coefficient-response checks, and the submitted tests reject the duplicate gain. Upsampling remains a filtered playback derivative, not preservation of NOAA's exact original samples.

**3. R2 closed — volume inheritance.** Repeated the original reproduction in Mac Chrome with the frozen module/SRI and a reviewer-only delayed-fetch HTML fixture. Set the slider to 0.15 before requesting accelerated audio: when it arrives, the 60-second and 10-second elements both have actual volume 0.15 and the slider agrees. Creation and variant changes apply the current volume. The submitted mutation removes the combined protection and fails the actual-volume assertion; the packet correctly says neither individual assignment is independently proven necessary by that ordering.

**4. R3 closed — accelerated loading respects intent and ownership.** With a 4.5-second reviewer-only delay, choosing 6× then Original aborts its signal, leaves only the 60-second player, and keeps the original radio, message and 1:00 clock consistent after completion. Re-choosing 6× works and selects the 10-second version at the existing volume. In a fresh run, switching to humpback while accelerated audio is pending aborts its signal and leaves only humpback's audio and message. The fixture intentionally delays a wrapper, so its own delay can finish after abort; the application's actual fetch receives the aborted signal and the result cannot be adopted. The module now owns the job/controller/timer and guards late play-promise rejections. Inspected targeted logs: restoring stale selection/cancellation or unguarded rejection fails the intended assertions. No stale-generation assertion coverage is inferred beyond what the packet actually demonstrates.

**5. R4 closed — summaries use unquantized winners.** The builder selects the winning row/column from pre-quantization PSD, then pins its displayed code and indices in the SRI-protected module. The record retains the underlying level. Browser checks tie the summary to verified grid codes, valid per-second columns and the highest displayed code; the original unquantized choice is established by the builder rather than reconstructed from a clipped PNG. An independent direct NumPy FFT with explicit Hann/window-energy normalization confirms the midshipman fixes: second 2 is row 238, column 56, approximately −39.07 dB (96.680–102.539 Hz); second 4 is row 221, column 94, approximately −36.35 dB (196.289–202.148 Hz). Those indices match the module. Synthetic unequal above-scale and finite-code-tie cases are included in the submitted builder tests. The table caption now describes pre-rounding/capping selection.

**6. Rebuild and wording.** Independently rebuilt all nine FLAC/PNG assets: byte-identical. The embedded data block is byte-identical. SOURCE.json's non-environment fields match; its software-version fields differ in the review environment, as disclosed. This is not a full SOURCE byte-identity pass across environments. The revised scientific processing wording and visible byte accounting address the preview notes. Section 4's module and the shared stylesheet remain unchanged.

## P1, P2 and listening

**P1 recommendation: accept corrected 4 kHz playback.** It solves the measured Chromium compatibility problem without changing time or pitch or requiring further source acquisition. The unintended gain is fixed, and the filtering is disclosed. Other engines/devices remain unverified.

**P2 recommendation: accept the 55,000-byte module cap.** The module is 54,829 bytes. All four recordings plus the accelerated version and module total 1,195,942 optional bytes over 10 requests; the largest first opening is humpback at 492,221 bytes. Initial HTML growth is 3,195 bytes and shared CSS growth is zero. A later fix that exceeds an accepted cap must be disclosed; do not cut required labels or failure handling just to fit.

Chad reports that he listened and it sounded good. That is sufficient as his subjective listening feedback; no additional listening session is a release condition from GPT. The report does not establish which exact freeze he heard and does not substitute listening for numerical amplitude checks. The control bug mattered because the page could ignore its own volume slider; the targeted recheck verifies that it no longer does.

The browser pane's local-address limitation does not require publishing a branch for review: GPT's Mac Chrome extension successfully opened the localhost fixture. Use that existing local route if Chad later wants to inspect the page controls. No public preview deployment is required by this review.

## Next step

Once Chad accepts P1/P2, he may authorise release-candidate preparation from this passed preview: Sources and REGISTER, narrow Animals pins, frozen served manifest and pinned verifier, accurate affected checks and records. Return the exact RC commit for GPT's release review before Chad's production Approve line. This PASS authorises no merge, deployment, hub change, new science acquisition or correspondence.

Carried limits remain: other browser engines, real phones, Safari/iOS unlock, screen readers and hardware audio timing unverified; nominal source times; unidentified exact animal positions/individuals; NOAA exemplar labels with differing levels of same-deployment detection context; uncalibrated relative clip levels; unresolved blue-whale detector timing; source-quality and processing caveats. Watkins/Orcasound enquiries remain separate and imply no additional permission.
