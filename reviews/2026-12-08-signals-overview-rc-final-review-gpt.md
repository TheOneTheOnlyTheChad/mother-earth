# Signals overview — final RC review, 8 December 2026

**Verdict: PASS for frozen RC head `295330830de7c8c2684d54e3cc0408455390c9ef`, with the release identity clarification below.** No served-code revision or further preview cycle is required. This review is not Chad's production approval.

## 1. Exact identity and approval

- Branch: `signals-overview-rc`.
- Actual reviewed merge head: `295330830de7c8c2684d54e3cc0408455390c9ef`.
- Manifest payload candidate: `19374f74f3179fbf2a3027361c2bb89b48476568`.
- Passed preview: `19b6c95ab6b70023c6e899721073d07abc36c0cd` (code `5a1884abe0cd771ed607934216228298d94e03b3`).
- Base main: `bdcea3b858a9c5d7cee23be4b5c52d14d464297d`.

**Release-instruction correction:** RC record §7 asks for approval naming `19374f7…` but proposes merging the branch whose actual head is `2953308…`. Approval must explicitly include the actual merge head. `19374f7…` stays correctly named in the manifest as the payload candidate. This is resolved by the explicit two-identity approval wording below; it does not require changing served bytes or regenerating the manifest.

Suggested wording for Chad to issue himself, if he approves:

> Approve: merge and release Signals overview RC head `295330830de7c8c2684d54e3cc0408455390c9ef` from `signals-overview-rc`, with manifest payload `19374f74f3179fbf2a3027361c2bb89b48476568`. Keep ionosphere disabled.

Keep that head frozen for approval. File this review unchanged in the release close-out, or return the new exact head if filing it beforehand advances the branch. Do not silently substitute a later head. Before merging, ensure main has not acquired conflicting changes; the approved merge tree must equal the reviewed head's tree.

## 2. Independent checks performed

1. **Packet: 10/10 checksums match.** Inputs frozen in this review's evidence directory.
2. **Remote scope:** GitHub's exact comparison from passed preview `19b6c95…` to RC head `2953308…` shows two commits, 12 changed files, 988 additions and three deletions. They are REGISTER, test scope, manifest-generator comments and review/release records. No served file changed. The test change expands only the release-record allowlist; the generator change is explanatory text.
3. **Manifest extension:** base G8 manifest has 158 paths and the expected SHA. RC has exactly one addition (`signals-overview.js`), one change (`signals.html`), no removals and 157 unchanged path/size/hash tuples. All 159 paths are unique safe relative paths; no ionosphere payload path is included.
4. **Actual local bytes: 159/159 match.** Independently reconstructed from the 157 unchanged files in the read-only project mirror plus the two frozen passed preview files. This is a local byte reconstruction, not a fresh Git checkout or a production verification.
5. **Pinned verifier:** all 159 embedded tuples exactly equal the manifest. Site, manifest path, manifest SHA and payload candidate pins agree. Ran the exact verifier text in a Node VM with real SHA-256 and intercepted local-file responses; its SITE constant was unchanged and no network request was sent. Four of four cases behaved correctly:
   - Correct bytes: `manifest_ok true`, 159/159.
   - One `signals.html` byte flipped: 158/159; exactly that page fails.
   - Manifest byte flipped: `manifest_ok false`, even though all 159 files match.
   - Module returns HTTP 404 with otherwise correct bytes: 158/159; exactly the module fails.
   Each case requested the manifest first, then all 159 paths, with no-store and abort signals.
6. **REGISTER:** the added derived-summary row adds no source or rights grant; underlying sections' credits, terms and limits remain applicable. It records rebuild/recheck when section inputs or wording change.

| Frozen file | Bytes | SHA-256 |
|---|---:|---|
| `signals.html` | 100,395 | `fcc2d11ca203ddcd2e819bc6f1191505de4c910208b39aa847cca6abb8d06c39` |
| `signals-overview.js` | 13,312 | `fc0976d795f219243a0525f3474bdb2f7af8a9c8fe1ef3a588c0066fe56ddddf` |
| RC manifest | 25,833 | `5a24a022482fbd84dd393021f43f6b149d15d925e04983328b2f8ab79c3011dc` |
| Pinned verifier | 20,264 | `d7ddeecfdabc60215534a6474575a2fd2334ca20ea65b1b3b7e21314ceb0ba17` |

Module/first Open is 13,312 ≤ 13,500 B (188 B spare). HTML growth is 15,902 ≤ 16,000 B (98 B spare). No `signals.css` change. These are uncompressed file sizes, not measured compressed transfers.

## 3. Reused and attributed evidence

- **GPT's unchanged r1 PASS:** review SHA `e5d94b76321d7cabe0cd0227320d14c70679fc2dc71b822268833cad96909f34`; evidence ZIP SHA `c21ac1982c202f7f93cbad96c5a8e00d92e8f923e59dc0b47f5388153a087404` (49 files). This retains the independent date-quality, lifecycle and rendered-width checks. No behavior or number recheck was repeated because the served bytes are identical.
- **Claude at payload candidate:** overview 44/44; local verifier 159/159 and page-byte negative control 158/159. Logs inspected, not relabelled as GPT runs.
- **Claude's private exclusion evidence:** nine forbidden hashes; disabled scan passes; re-encoded pixel-identical ionogram negative control fails; private-reference disabled suite 10/10. Logs inspected. GPT did not repeat private staging/removal or independently audit the workspace cleanup.
- **Claude's unchanged preview evidence:** 18/18 deliberate faults detected; shared `signals-ui` 66/66 and public disabled check 10/10. Reused, not rerun.
- Existing production baseline remains Claude's attributed `manifest_ok true`, 158/158, 06:14:06–06:14:56 SAST on 8 December. GPT's earlier focused G8 live smoke is separate. No GPT full production 158/159-file run is claimed here.

## 4. Release and limits

After Chad's exact approval and deployment, check the live manifest SHA first, then run the pinned verifier unchanged and detached: require **`manifest_ok true` and 159/159**. Confirm the private ionosphere routes remain 404. A focused live overview Open/close/reopen and section-link check is appropriate; repeat broader checks only if new changes or failures justify them.

Safari, physical phones, VoiceOver, real back/forward cache, real hidden-page lifecycle and compressed-transfer measurements remain unverified. The VM transport tests do not establish real network behavior or timeout performance. No full section regression was repeated.

SANSA permission does not activate the ionosphere in this RC. Activation is a separate candidate based on the current released page, preserving the required acknowledgement, LGDC link, pixel-identical image, separate overlays and autoscaled/not-manually-verified labels. Receiver capture remains cancelled; OpenSky pause remains accepted. No hub, Pi, travel, email, merge or deployment action was performed as part of this review.

The exact previously sent SANSA thank-you is supplied separately as a **private correspondence record**, excluded from this review's public-fileable evidence. Future emails must be shown to Chad first and sent only after his explicit send instruction.
