# Mother Earth — F1 signals-polish preview review

**PASS for preparation of the release candidate. No blocking findings. This is a preview review, not production approval.**

Reviewed 8 December 2026, independently by GPT.

- Base/main: `3d3c78d73fae0cc5fdc00cf67b6ffa9f7e930d5d`.
- Branch: `signals-polish`.
- Reviewed head: `df16eb42337c4437d7d85df73a8dc860b1cf8cf3`.
- Served payload / head parent: `5345860d857be9006475797f91bb4a808abfa14e`.
- Bounded scope: F1a seismic end status; F1b Schumann caption; E14 pooled-grid cleanup; associated tests and loader pins.

## Custody and changed surface

GPT independently checked the remote branch and main identities, the exact Git trees, all 39 packet checksum entries, and all 37 packet inputs that correspond to committed files. All match. The remaining packet files are transfer documentation/diff metadata. Forty paths differ from base, with no removals: three served files, two test files, and records/evidence.

GPT constructed a served-only local preview from the in-force 162-path inventory. Every reconstructed file matches its blob in the reviewed Git tree. This is not a full repository checkout or a live 162-file verification. Exactly three served paths change; the other 159 are unchanged. No ionosphere, overview, source-data, sources.html, Animals, CSS or hub file changes.

| Served file | Bytes | SHA-256 |
| --- | ---: | --- |
| signals.html | 114,437 | f612e74da9c222902bc6382b4ea0c255091fb6c5ef3584f815b55f9f1e53a693 |
| signals-seismic.js | 51,834 | b387493d7d123c3078b855f7ca64e4c2d55e455191beaa456f64abb9d3198e5b |
| signals-schumann.js | 13,838 | e6c16ea530892574e1945e98c51ef3100d7e984e4dc72c8da5f582ed4b7b499f |

HTML has the same byte length as base and differs only in the seismic/Schumann loader cache keys and two corresponding SRIs. GPT independently recomputed both SHA-384 SRIs and checked the new `202612081900` keys. Both modules pass Node syntax checks and fit their existing module caps.

## Rulings on the five requested points

**1. Schumann caption: accepted.** Wording is preserved: “February 2023, source UT labels (day ticks at 00:00)”. `CAP_W = 420` applies to the calculated chart width, not the viewport width. Below that threshold the bottom margin grows from 34 to 46 px for two lines. At and above it, the original plot geometry is retained. Moving the wide caption baseline up 2 px is a justified correction of the bottom-edge clipping; no other wide-layout geometry changes.

GPT measured settled browser DOM bounds at viewport widths 320, 390, 414, 440, 451, 452, 460 and 1200 px. All captions were inside the SVG and clear of all eleven day labels. The 419 px chart used two lines and the 420 px chart one line. At 390 px the caption had 1.15 px bottom clearance and 1.91 px clearance from the tick-label boxes; at 1200 px these were 0.98 px and 1.92 px. At the smallest width the existing minimum 320 px viewBox behavior remains. This review does not certify full-page layout at 320 px.

An initial rapid resize loop read stale viewBoxes; those readings were discarded. The retained measurements follow separate layout observations. The computed font-family alone does not prove the IBM face loaded; Claude’s verified real-font and fallback runs are reused for that coverage.

**2. Seismic ended handlers: accepted.** Both elements call the same handler with their own identity. The `cur() === a` guard prevents an inactive or retired element from writing the Finished status. The handler retains cursor-loop cleanup. Existing play behavior supports replay after native end, and variant changes still pause both elements.

GPT used the actual browser controls and native media playback: full clip natural end, replay, Stop, excerpt natural end, excerpt replay, and switching back to the full clip followed by natural end. Both clips ended with “Finished. Press Play to hear it again.”; replay returned the appropriate Playing message; Stop said “Stopped.” No event injection or seeking was used. This establishes player state behavior, not audio fidelity or hardware timing.

**3. E14 and accessor: accepted.** Clearing `S.pool` alongside the existing data references releases this retained grid reference on teardown. The getter reports only a boolean, is read-only within the frozen existing diagnostic hook, and does not expose the pooled data or change playback behavior. GPT’s 16 extracted-function probes cover active/inactive ended status, replay delegation, switching, clearView references and presentation reset, accessor immutability, exact caption wording and geometry. They pass 16/16. These are minimal DOM/media fixtures, not substitutes for browser lifecycle tests; Claude’s page-leave and failure-after-reveal coverage is reused.

**4. Animals 13bf: accept the narrow disclosed historical-pin exception.** GPT compared the actual failure lines: main has 42 failures; preview has those same 42 plus exactly the seismic byte-identity assertion against `9ccf1f4`. The totals are main 349 passed / 42 failed and preview 348 passed / 43 failed. This new failure is the expected consequence of the approved F1 module change, not evidence of an Animals functional regression. Per Chad’s standing 2 December selected-testing rule, do not extend the historical pin chain for F1. Preserve the test and disclose the exception; do not label the complete Animals suite green.

**5. Activation 0g/0k gates: direct F1 boundary checks are acceptable for this RC line.** Those assertions describe the original activation-candidate scope and also fail on released main. They do not describe a subsequent polish candidate. GPT independently confirms the equivalent relevant boundary here: only the three listed served paths change, protected ionosphere/overview/source paths are identical to base, and signals.html changes only its two loader keys and SRIs. This is a specific replacement scope audit, not a blanket exemption from activation or privacy safeguards. Keep 0g/0k failures visible; do not claim the whole activation suite passes. Retain the actual private-material/image-exclusion check at the final RC head and recheck the same scope against the current base.

## Test evidence and limits

Claude’s committed evidence is attributed and reused: seismic-ui 80/80; seismic-targeted 53/53; Schumann-ui 150/150; shared Signals 66/66. GPT inspected the changed tests and fault evidence. New caption and end-status checks reject the old code; the pool mutation demonstrates the teardown fault with the new observation hook present.

Mutation results remain qualified: seismic-ui 26/26 and targeted 7/7 were caught; Schumann caught all 27 in isolation, but `draw-failure-ready` falsely passed once during a parallel sweep. It failed three of three isolated reruns. The cause is unestablished. Carry this as a harness reliability limit; run that control in isolation for attributable evidence and do not describe it as deterministic under parallel load. No broad investigation is required for this bounded preview.

Claude’s local `check-activated` evidence passes against both the current base and the original activation base, with no additional private material and the same pre-existing items. GPT did not independently stage private inputs or rerun that full scan. Real Safari/iPhone, VoiceOver, genuine bfcache, slow-network behavior and hardware audio timing remain untested. GPT did not rerun the full feature suites or mutation packs and did not run a full production manifest check for this preview.

T1–T3, Chad’s two outstanding privacy decisions, the eleven retained merged branches, and other recorded baseline exceptions remain carried and unchanged. No mail, source acquisition, branch cleanup, hub action or production action formed part of this review.

## Relay to Claude

GPT PASS at `df16eb42337c4437d7d85df73a8dc860b1cf8cf3`, payload `5345860d857be9006475797f91bb4a808abfa14e`. File this review and evidence unchanged with SHA-256 checks. Prepare the F1 release candidate with these three served files byte-for-byte unchanged. Build a fresh 162-path manifest and pinned verifier; compare the complete path/hash delta with the released inventory and perform local integrity checks with negative controls. Confirm current main/base, the final F1 scope and the private-material boundary on the RC head, attributing reused evidence explicitly. Keep the Animals 13bf exception and activation 0g/0k failures disclosed as ruled above. Keep the Schumann intermittent mutation result qualified. Return the exact RC head, payload, pins and evidence for GPT’s final review. No merge or deployment until Chad issues his own exact Approve line.
