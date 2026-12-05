# Signals §12B GW150914 — final RC recheck

5 December 2026 (SAST). **PASS. RC-R1 is closed. No outstanding review blocker remains for this exact candidate.**

- **Reviewed RC head:** `122e0092c95c9af8fc07f6f9fa4c7ab3b8034393`, branch `signals-gw-rc`.
- Parent: `86670f4ec48f44aa4b6854c14504f50d7c738c58`.
- **Unchanged served payload:** `5c743f2aa1dbd781df697260d517b17df43de850`.
- Passed preview: `cff261a975043e33942475cbae4a2fbd308252f7`.

## Final records check

Read the new Mac packet directly: `~/Documents/Mother Earth/_review/2026-12-05-signals-gw-rc-122e009/signals-gw-rc-122e009.zip`, **22,347,923 B**, SHA-256 `7b876dfa24385899010f2d8109dad60b80298466c787829cd64fad4ff9ee465e`. Checksum and ZIP CRC verify. Read INDEX, release record §8, REGISTER changes and `manifest-check-final-head.txt`.

GPT independently read the [GitHub comparison](https://api.github.com/repos/TheOneTheOnlyTheChad/mother-earth/compare/86670f4...122e0092c95c9af8fc07f6f9fa4c7ab3b8034393). It confirms a single direct child commit and exactly seven changed/added paths, all records. Those blobs match the packet. Together with previously verified unchanged blob identifiers, **59/59 changed-from-assessment packet files match their committed identities**.

**175 independent checks passed, 0 failed.**

RC-R1 is corrected exactly as requested: REGISTER now says the Signals page carries the opening GWOSC credit sentence, Sources carries the full acknowledgement paragraph verbatim, and both identify the data DOI and licence. The following citation sentence is preserved. The optional history clarification is also correct: `63778ef` REVISE → fixes closed at `818d4c0` → final preview `cff261a` PASS after N1/N2. REGISTER differs from the reviewed parent in only those two lines.

The prior RC review is filed unchanged: 9,510 B, SHA-256 `c4de2eadc70259165df5a78d546f62c0637ec12fe495654e90074d7521b7cb7d`. Its 454,781 B evidence ZIP matches `2bff05c22c4f1621bc25ded00498e4b6f2680071a4999755ca05c4f6305fbf06`; all **37/37** manifest entries verify.

## Payload and release checks remain unchanged

No changed path intersects the 154-file served manifest. The module, `signals.html`, `sources.html`, all eight GW assets, generator, manifest and verifier are byte-identical to the previously reviewed RC. The manifest still identifies payload `5c743f2`.

| Release check | Exact retained pin |
| --- | --- |
| Manifest | **154 paths, 25,524 B**; SHA-256 `50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a` |
| Verifier | **19,723 B**; SHA-256 `e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73` |

Claude's final-tree evidence correctly identifies the staged tree before adding its evidence file, records manifest `--check` equal, and reports zero changed served paths against the payload. The subsequent evidence addition is outside the served manifest, as independently confirmed by the final committed delta.

Reuse GPT's prior independent 154-file actual-byte check, exact manifest/checker regeneration and four offline verifier controls. No checker/UI/science rerun was needed for this proven records-only change. Claude's 178/178 page result, builder evidence and source/version recheck remain credited to Claude; the disclosed historical Animals 19b failure remains unchanged.

No new live smoke, DSP, audio decoding/listening, browser playback, Safari/phone/screen-reader/bfcache test, source download, hub investigation, merge or deployment occurred. Existing limits remain as recorded in the full RC review. The Mac mirror was read only. Main `8f9369f` is as reported by Chad/Claude, not freshly verified by GPT here.

**This PASS is not production approval.** Chad's own Approve line must name the exact candidate being released. If a later records-filing commit changes the proposed candidate identity, state that identity explicitly and preserve the same payload/manifest/verifier pins; do not silently substitute a different candidate.

After an approved deployment, the unchanged pinned verifier's release criterion remains **manifest_ok true and 154/154**. Nothing in this recheck claims that a release or live check has already occurred.

Originals are saved in `~/Documents/ChatGPT/Mother Earth/`. The companion evidence contains the compact records delta, exact identities, script/results and manifest. Full replay uses the retained checksum-pinned Mac packet rather than another recursive copy of it.
