# Timeline tiles — independent post-release review

**PASS. No rollback recommended. Ready for records-only Timeline close-out.** The released served files match Chad's exact approved candidate. Device smoke remains explicitly deferred and untested; no next task is selected.

19 December 2026, SAST · GPT · ME-045

## Release identity and authority

- Approved RC: `e486786b18cfa8750bf3491bd443212ae7e0cf89`.
- Release merge: `e18856ac96fa91bf18ac99cef5c66f45e703b070`.
- Checked current main: `13bb9bc4b224b3ea5b4fbf88285aac2a15d9eb19`, confirmed by fresh `ls-remote` and fetched by GPT. Its two post-merge commits are records only.
- The merge tree is **identical to the RC tree**. All **210 served Git blobs** and both pins at checked main equal the RC; no later served modification is hidden in the records commits.
- The release record includes Chad's own exact-RC Approve line and his Timeline-specific deferral verbatim. Safari, real-phone touch/rotation, VoiceOver or another screen reader, physical wheel and true browser zoom are explicitly **untested**, not passed and not inherited from Sun's deferral.

## Fresh independent live audit

GPT fetched the live manifest and verifier and verified their pinned SHA256 values before checking the 210 listed files. Every path returned **HTTP 200**, with exactly the manifest length and SHA256:

**210/210 PASS, no failed paths.**

Run: **18:21:59–18:26:32 SAST, 19 December 2026** (16:21:59–16:26:32 UTC).

| Pin | Bytes | SHA256 |
|---|---|---|
| Manifest, `reviews/evidence/2026-12-19-timeline-tiles-rc-manifest.json` | 34,349 | `670a11eaf2b1837cebc6dcaf5d4ea42ab567c357b04941320d5d1243a5589c11` |
| Verifier, `reviews/evidence/2026-12-19-timeline-tiles-rc-live-verify.js` | 26,053 | `9239ce6ba704af570db7c35daaffa76d22ce7271bd5eb02e2c493e8241a0f711` |

This is a fresh independent **HTTP length/hash audit**, not a claim that GPT executed the pinned verifier in a browser. Full path results, times, response status and hashes are preserved in `live-http-results.json`; the two fetched pin files are retained. The four Timeline files match the approved RC and the previously passed preview code.

## Fresh native Chrome functional smoke

GPT used the connected native desktop Chrome at its normal **1470 px** content width, with no viewport/device override and no injected app state. A temporary live tab exercised:

1. Initial host with four tiles, the axis, R4 source/coverage information and build `202612192100`.
2. Humans tile → only its list shown, correct `#finds` fragment and current full-page link.
3. Omo I card → open detail as the released desktop panel under BODY; its evidence/age-limit wording remains present.
4. Close → return to the exact Omo card link; Forward restores the entry; Back closes it and restores the link.
5. End-Cretaceous axis mark → entry, then its change-record link → the correct `#change-tl-2026-11-R3-1` record and Changes list; Back restores the entry and focus to the same change link.
6. All on one page → `?design=full` with the current entry fragment retained, no host tiles, all four lists visible and the desktop entry still open as a panel.

A provisional `offsetParent`-based visibility reading on the change target returned false. A focused repeat in a fresh temporary tab confirmed the target in the accessibility tree, focused, unhidden, with positive on-screen rendered bounds (about 691×219 px, top 195 px). The initial predicate was therefore not treated alone as proof of a visibility failure or a visibility pass. Both observations are retained.

Both temporary tabs were closed; pre-existing tabs were left alone. These are **bounded functional desktop Chrome observations**, not a full visual inspection, accessibility certification, performance measurement, cache retest or device pass. No tablet inline path, physical wheel, true zoom, Safari, real phone or screen reader was tested in this smoke. The owner deferral remains intact.

## Packet, filing and record checks

- **14/14 release-packet payload hashes** verify; **13 committed payloads** match exact-main Git blobs. README is packet metadata. The separately committed cumulative evidence checksum list verifies seven entries, using the prior RC packet for unchanged earlier files.
- GPT's exact-RC review and evidence are filed byte-for-byte unchanged. The zip's internal **29 hashes** all verify.
- Candidate repository backlog differs from GPT's then-current master **only in ME-045's released status**, as Claude reported. ME-010/SPEC-013/014/015 and ME-020 were preserved.
- GPT now reconciles release/post-release PASS into the same register, updates its stale pre-release Timeline sync/selection wording, and carries the explicitly deferred Timeline device checks in ME-014. No second queue or new feature item is created. The prior register is preserved intact.

## Claude's deployment evidence and attribution limit

Claude reports the initial Pages deploy succeeded at **17:25:04 SAST** after merge `e18856ac`. His browser execution of the pinned verifier reports **210/210, manifest_ok true**, 17:25:24–17:26:33. His second unchanged run after the first records deployment reports the same at 17:30:30–17:31:39.

GPT checked the supplied report summaries and the manifest-derived ordered path/length/hash digest, including the four Timeline file identities. The digest equals the manifest's expected list. These two earlier browser runs and the exact Pages job timestamps remain **Claude's supplied evidence**, not newly repeated GPT browser-verifier or Actions API checks.

The reported second Pages run lists merge `e18856ac` as its Actions head although Claude observed newer records content. Keep that discrepancy attributed as recorded; do not infer a cause or relabel the API head. It does not undermine the now-independent served-file audit. GPT additionally fetched the public RC record and backlog: both return 200 and are byte-equal to checked main `13bb9bc4`. This establishes those published file identities now; it does not independently resolve which commit the earlier Actions run represented.

## Limits, disposition and close-out

No new blocker was found. Retain the previously reviewed implementation and scientific qualifications, container-only preview/cache evidence, carried regression failures, D9(b) toolbar fallback and historical layout measurements. This review does not repair unrelated tests or establish that the first phone screen improved. No further broad test run is needed solely because records are filed.

Proceed with records-only close-out:

- File this review and evidence unchanged, verifying hashes.
- Use GPT's reconciled latest master for ME-045/ME-014 and preserve all other rows/specs; correct current-main/pin/selection pointers, retaining dated history rather than rewriting old events.
- Record Timeline layout work closed under Chad's explicit device deferral, preserve the remaining evidence/limitations, and keep no next implementation selected.
- Retire only scoped Timeline branches proven fully merged after recovery/custody checks; preserve unrelated blocked/paused branches and unique evidence. Do not treat this as whole-folder cleanup or permission to remove non-ancestor work.
- Return the exact records head and paths so GPT can synchronize the same master. Hold for Chad's next choice.

This report authorises no new served change, hub deployment, provider contact, spend, account change or next tab. Production remains at the exact approved release.
