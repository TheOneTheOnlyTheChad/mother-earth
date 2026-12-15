# SIGNALS C7 radar — final RC review

15 December 2026 · GPT independent reviewer · **PASS**.

The preview findings are resolved. This exact RC is suitable for Chad's production approval. This review is not itself permission to merge or deploy.

## Frozen identity

| Role | Commit / SHA-256 |
|---|---|
| Main checked | `3b0b531dc7a39b425926ce5badec4750e2b173ce` |
| Served candidate, `signals-c7r-build` | `b6835f35f066fd9cd654dd9daea67bec7b38916a` |
| RC head, `signals-c7r-rc` | `b786c8db0f4c7fba7ac1b3636f53fdbaf5708219` |
| Prior reviewed served build | `9bf13f25d6f7a8d8d0b201e6c71de410d4e83db1` |
| Manifest, 32,862 B | `8e3d8f2894a36be68a2b1be21834acf06406e84944c29a9d2ee2876c0d3873f7` |
| Pinned verifier, 24,986 B | `bc821c1369a86ca2a4a43bc3a5ffda74cbd0e392f03e6fa1757e68e4e05b7175` |

Manifest: `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json`. Verifier: `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js`.

Fresh remote branch reads matched all three heads. Main is an ancestor of the candidate, which is an ancestor of the RC. Only REGISTER and release/review records change after the served candidate. Every one of the 199 manifest-covered served blobs is identical between the candidate, the previously reviewed build and the RC head.

## Findings closed

- **R1:** C4's historical `c4-r1-390.png` is restored exactly to main: 105,003 B, SHA-256 `1bd5ab080f4a7729b2048326bb75120d8979dd256b4bfb48eb7e3cb939606c59`. The RC record identifies the screenshot-writing test and accidental staging. No need to rerun that unchanged suite and overwrite its historical capture again.
- The generated manifest description now names Sentinel-1A radar, the correct seven additions and two changed pages. Its candidate and C6 base pin are correct.
- The preview packet pointer abbreviation is corrected to `b216891b`.
- The builder comment now qualifies the stand-in `log-before-mean` mutant correctly. No processing change accompanies it.
- GPT's preview review and evidence ZIP are filed byte-identically to the local originals (SHA-256 `6db3089f…c47a`, `7df705d9…4f5a`). P1's previously accepted C6 historical gates remain unchanged.

## Fresh independent checks

**15 RC checks passed, 0 failed**, plus the following complete manifest/verifier checks:

1. Read and hashed **all 199 committed candidate files**, not just the earlier sparse checkout's subset: 199/199 match their manifest sizes and SHA-256. Independently enumerated coverage from the Git tree, root page files, covered Signals directories and in-force base; no missing or duplicate covered path. Change set is seven additions, two changes, no removals.
2. Ran the exact candidate manifest tool's `--check` on the materialized covered-file tree: `equal: 199 paths; added 7, changed 2, removed 0`.
3. Regenerated both manifest and verifier at their exact relative paths with the candidate's own tool: both outputs are **byte-identical** to the pinned RC files, including candidate identity and manifest description.
4. Executed the **unchanged pinned verifier source** in a Node VM with a local fetch adapter returning the committed candidate files as HTTP-200 Response fixtures. The normal case gives **manifest_ok true, 199/199**. Nine separate file tamper controls each fail only their own path (198/199); manifest tampering fails manifest_ok with the served files still 199/199. **11 cases passed, 0 failed.** The adapter also checks the allowed destination/path set, cache policy and manifest-first order. This is a local harness result, not browser or live-site verification.

The new REGISTER entry accurately describes the source, acquisition, A1 processing, separate scales, original VH cap failure, owner-approved replacement caps, credits, residual clipping bias, time separation, layover, relative-offset diagnostic and dated coverage. The release record has approval/deployment/live sections pending, a bounded procedure and a separately approved rollback path. No production completion is falsely recorded.

## Reused evidence and practical limits

Served bytes did not change. GPT's fresh foreground Chrome preview smoke therefore remains applicable: VV first; VH's own scale; keyboard controls; CBD and False Bay readouts; 390 px layout; Sources; navigation release and reset to VV on reopen. Its own local server observed the 4/2/3 radar request sets. Exact payload budgets remain 251,988 / 255,000 / 237,179 B; module 14,809 B; VV/VH 234,252 / 253,062 B, all within accepted caps.

Claude's RC builder 14/0 and UI 59/0 are attributed evidence, not fresh GPT executions. No new raster rebuild or full browser regression was necessary for unchanged served bytes. Physical phones, Safari, VoiceOver, bfcache-persisted instrumentation, slow networks and live Pages transfer remain outside this review. Scientific/source-terms conclusions are carried from the earlier accepted assessments and A1 review. No live deployment has been tested yet.

## Release recommendation

Chad may approve **only the candidate and RC head above**. Before merging, read this review at its exact path and recheck main and both branch heads; if they have moved, stop and reconcile instead of approving a floating branch. Merge the RC with `--no-ff`, require its merge tree to equal the frozen RC tree, and confirm served blobs equal the candidate.

After Pages succeeds, hash-check the live manifest and fetched verifier against the full pins above, then run the pinned verifier unchanged in **foreground Chrome**. Require manifest_ok true and **199/199**, then the release record's focused live checks and GPT's post-merge check. Keep failed attempts as history; do not combine retries into a claimed clean run.

Cleanup and Claude's handover wait until release verification and the post-merge review pass. Preserve Mac source originals and unique paused UI work; close-out should reconcile current programme records and carry C1's protection and outstanding gates. This review authorizes no new feature, provider contact, acquisition, hub change or cleanup. Unified Workspace stays paused; C1 stays protected.

Suggested owner line (Chad must choose to send it):

> Approve: release SIGNALS C7 radar served candidate b6835f35f066fd9cd654dd9daea67bec7b38916a, including its REGISTER filing, by merging signals-c7r-rc at b786c8db0f4c7fba7ac1b3636f53fdbaf5708219 into main with --no-ff after confirming main is still 3b0b531d. Deploy Pages, verify the pinned manifest and verifier in foreground Chrome (manifest_ok true, 199/199), complete the focused live checks, and return for GPT's post-merge review. Keep cleanup held until those checks pass. C1 stays protected; Unified Workspace stays paused.
