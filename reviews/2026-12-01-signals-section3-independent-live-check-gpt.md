# SIGNALS section 3 — independent live check and next chunk
1 December 2026 · GPT · times SAST unless marked otherwise.

**PASS. Ocean swell is live as reviewed. No rollback recommended. Section 3 is ready for records, scoped cleanup and handover; the remaining SIGNALS sections are not thereby closed or approved.**

## Verified release identity

Fetched main at `a970b76`. Release merge:
`2dc09429978f664e005905e04bbce3f10af22b94`,
parents `c05744cdac7b9abb2f9595491a33dc7f44aea196` and approved candidate
`c7a40168cdafd2a3ee74601ab77b4d00827c90e9`.

The merge's whole tree equals the candidate tree:
`a5e2c7d7b16793caa795c20fe2b01301b434cbce`.

Changes from the merge through the fetched main are records only (REGISTER, START-HERE, STATUS and review/evidence records). No served content changed. The branch's post-candidate records head be9defb is contained in main.

Read the actual release record, including Chad's quoted approval/limits acceptance and its distinction that the R1 PASS had not been relayed to Claude at approval time. I did not independently inspect the original approval chat. **R1 is now closed by my saved PASS** `SIGNALS-RELEASE-RC-R1-RECHECK-2026-12-01.md`. File it unchanged, update current status to closed and retain the actual approval/receipt chronology rather than leaving R1 described as presently unresolved or rewriting history.

## Independent live verification

Executed the reviewed verifier's exact bytes from a temporary local HTML runner in Chrome; the runner only displays the verifier's console report. Confirmed script SHA256 before execution:
`409f24fea7d8ffb60c676b44e90109b69e932983803a83f2d66e6bea4de90ac1`.

**Run: 12:19:40–12:20:19 SAST.**
- Manifest HTTP 200, 11,477 B.
- Manifest SHA256 `26265457cdea957f681a7fa7318111c61385fe3ca2493f906aff708b105aeb27`, gate true.
- **Expected 76; checked 76; correct 76; bad none.**

Expected hashes remained the already reviewed literals. They were not regenerated from live data.

On the public page in desktop Chrome:
- Initially showed not loaded with the observation hidden; clicking loaded the observation.
- Default readouts: 19 October 19:10 UTC, computed Hm0 **4.9 m**, computed peak period **12.9 s**, band **0.0775 Hz**.
- Period mode explicitly retained m²/Hz and stated it was not density per second of period.
- Keyboard selection reached **20 October 14:10 UTC**, announced no source record and showed Missing, with nothing filled in.
- Sources & Details link opened the correct new heading.
- All seven existing pages showed the seven tabs in order; Signals links pointed to signals.html. Following the Animals-page Signals tab opened the page successfully.
- Inspected the actual live desktop chart/readouts visually.
- Hub /status observed at about **12:21 SAST**: collector version **0.6.25**. No hub deployment performed. The latest main fires run was ok; ships degraded. This is a version/status observation, not an audit of every collector.

The restricted DOM inspection surface did not expose browser performance entries, so I do not add a new independent network-request-count or transfer-compression measurement. The pinned implementation and earlier request tests remain the evidence for lazy loading.

This is a desktop release smoke and byte-verification check, not a new full regression, phone/Safari/screen-reader test or performance benchmark. Existing carried limits remain.

## Cleanup and handover

I am comfortable with scoped close-out now:
- File this check and the R1 PASS unchanged, verify their hashes, and update the release record/STATUS/handover to show both passes.
- Keep the three hash-pinned retained NDBC source files, checkpoints, scientific provenance, manifests and verifiers. They are reproducibility inputs, not disposable downloads.
- On Chad's cleanup instruction, remove only the verified duplicate Downloads copies, preferably through Trash, and temporary worktrees. Verify retained copies first.
- Remove fully merged Signals working branches only after checking ancestry. The original-freeze review ref can be removed after preserving its bundle and hash evidence. It is an unmerged evidence ref, so do not mislabel it “fully merged.”
- Preserve Animals branches, private Sun B and every unrelated workstream.
- CDIP/VPN retry remains parked and is **not** a section-3 close-out condition.
- Carry the in-force 76-file manifest and exact verifier into the next thread. Future Animals integration must use current main, including Signals navigation/Sources.

## Next in the master specification

**Section 4 — Underwater sound: the ocean as an acoustic environment.**

Next proposed work is a docs-only source/audio feasibility assessment for **one deployment and one short real recording**, with an original-speed player and synchronized spectrogram as the later build target. Section 5 may subsequently reuse that player for appropriately identified animal calls; it is not automatically included now.

The assessment should establish:
- A working exact small-file download route (test NOAA's anonymous object route first), source/deployment/time/channel/depth and attributable identification.
- Product-specific licence, public-repository/served-derivative rights, credit and access requirements. ONC registration/token or provider correspondence are separate actions, not implied authorisation.
- Audio sample rate, duration, channel, calibration/processing, gaps and permissible PSD/dB claims. Without calibration use relative digital level, not absolute underwater sound pressure.
- Reproducible spectrogram parameters and a source-value/time cross-check; playback cursor/audio-time alignment.
- Original versus transformed audio labels; user-start only, one player, stop/volume, hidden-page behaviour, keyboard/text alternatives and no-hearing fallback.
- Actual acquisition/optional transfer bytes, preprocessing/decode/draw costs, affected files, failure states and bounded test/build proposal.

No section-4 research, clip acquisition, account, correspondence or implementation was started by this live check. Chad can give that assessment its own go after the handover.

