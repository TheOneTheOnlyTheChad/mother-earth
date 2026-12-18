# Moon tiles — independent post-release review

18 December 2026 · GPT · post-release check

**PASS — Moon release identity, live pins and bounded functional smoke. No rollback recommended. Proceed with scoped Moon close-out and handover.**

Availability qualification: the independent full HTTP passes were 205/206 and 204/206, with recovered HTTP 503/timeouts on unchanged SIGNALS files. Every one of the 206 paths matched in at least one fresh full-pass response. That is composed coverage, not an uninterrupted 206/206 run.

## Release identity and deployment

| Item | Verified identity |
| --- | --- |
| Approved served candidate | `0f40780dcc0fff0b7a3a7bbd199ee4179e341dad` |
| Release merge | `ea84d3119f96ce3f36910208a115f428c2055ef2` |
| Reviewed current main | `6716f54c7ab4f7b952624239dc5cd4eefea3a58a` |
| RC head at merge | `455e312299fc4ac0651c914aecf23e4a2782a8ab` |
| Live manifest, 206 paths | `c158d77f22fca9848d58634df0b409a90e9e2dc6bdb7a927816c361ca070a012` |
| Live verifier | `0ba4f2b2e738b99d9b27247ce3d8743922ecd61533b5392bd71e3f4b6d4d079a` |

Fresh Git checks find all 206 served blobs identical at the approved candidate, release merge and current main. The last commit changes records only. The owner’s exact-candidate approval is recorded in §9 of the release record. GPT’s final RC review and evidence are filed byte-identical to the originals. The supplied release packet’s five committed review/evidence files match main; its zip SHA256 is `2e01dd1aa28752d3de3fc8328ee0c236ed203d76d4ba1cdaae45fae1c89c544c`.

Fresh public GitHub Actions API reads confirm both Pages runs completed successfully at their expected heads: `50254895802` for the release merge (10:14:09–10:15:37 SAST), and `50256131579` for the records commit (10:22:09–10:23:38 SAST). The remote main recheck is saved in the evidence. No production, hub, Worker or settings operation was performed by GPT.

## Independent live file evidence

Both live pins were fetched and hash-checked before the per-file reads. GPT’s checker records actual HTTP status, response byte count, SHA256 and observation times for each path. It uses direct HTTPS rather than running the browser’s pinned verifier, and it makes no claim to be Claude’s earlier browser run. Response bodies for site assets were hashed in memory; the bundle includes no provider image copies.

GPT run 1 (10:39:41–10:42:07 SAST) returned 205/206: `assets/signals/gw/gw150914-grid-L1.png` returned HTTP 503. A targeted fresh recheck at 10:44:47–10:44:57 SAST returned 200 and matched its expected bytes and hash. The first failure report is retained unchanged. Git blobs prove this file, and Claude’s earlier failed humpback image, are unchanged from pre-release main.

GPT run 2 (10:44:53–10:54:40 SAST), reduced to two concurrent reads, returned 204/206. Its failures were 20-second timeouts on the blue-whale and humpback FLAC files named in the actual report; both had returned 200 with matching hashes in GPT run 1. The previously failed GW image matched in run 2. Git blobs prove the two audio files are also unchanged from pre-release main.

`composed-path-coverage.json` explicitly records the union: every one of the 206 distinct paths has a successful actual response measurement across the two full passes. No expected manifest entry is substituted for an actual response, and neither failed full-pass report is relabelled as a complete pass.

The final targeted check of both FLAC files (10:55:09–10:55:19 SAST; sequential reads, 60-second timeout) returned **2/2**, status 200 with matching byte counts and SHA256. Both pins again matched before these reads. No persistent failed path or served-byte mismatch remains in this bounded observation; intermittent availability remains qualified above.

These observations establish what was returned during the checks. They do not establish uninterrupted availability, the source of the intermittent 503s, or a performance result. The error responses remain visible in the evidence; a successful retry does not erase them.

## Independent live browser smoke

GPT used native desktop Chrome on the live site at approximately 10:43–10:44 SAST. This is a bounded functional check, with no viewport override. Temporary review tab closed afterwards.

- Default URL: viewer active, globe ready, 11 tiles, Picture selected.
- Temperature: choosing its panel initially leaves the globe on Picture; Show enters Loading then draws the noon map (`temp-noon`) and displays the correct dated key and visible legend.
- Scene Off with keyboard Enter: map becomes `none`, the Picture entry returns, and focus lands on the visible `On the globe now` heading (`mt-sk-h`).
- R3 round trip: start at July 1 with `keep=1`; choose the dated example, then press ArrowRight twice on the real slider. The full-page href independently reads 12:00, 12:01 and 12:02 on June 10 without interacting with that link first. Each preserves `keep=1` and adds `design=full`.
- Follow that link: full page arrives at June 10, 12:02 UTC with `keep=1`, no viewer shell and no viewer active class.

`browser-observations.json` is an explicit transcription of the tool observations, not a raw browser trace. The map state/legend and accessible UI were checked; this is not a pixel, GPU-memory or image-correctness measurement.

## Historical evidence qualification

Claude’s run-1 raw browser report was not saved. His run-2 summary is reported as verbatim, but its 206 per-file rows were reconstructed from the expected manifest with eleven live spot checks. The packet and release record disclose this. Those rows are expected-derived evidence, not independently recorded measurements of every response; they must not later be relabelled as a raw trace. Claude’s browser results and smoke remain attributed to him.

The fresh GPT response reports provide separate current observations. They do not recover either lost original browser object or retroactively strengthen its provenance. No additional RC tests, memory runs or deliberate-break runs were needed because the deployed served bytes equal the previously passed candidate.

## Close-out scope and carried limits

Chad’s conditional instruction can now proceed: Claude should file this review and evidence unchanged, finish Moon records, perform scoped cleanup, preserve-first Mac sync and a complete handover. Keep the 206-path manifest and reviewed served bytes unchanged. Classify Moon branches before retirement: the assessment and preview histories are not ancestors of the squash candidate, so preserve unique commits and evidence in a verified recovery archive with an explicit restore pointer before retiring any branch in the authorized cleanup scope. Preserve the older paused Moon proof unless separately resolved; do not include unrelated or protected branches in the sweep. Return exact final main, branch inventory and measured cleanup/sync results. Do not claim cleanup complete merely because this review passes.

Preserve the historical reconstructed-row disclosure and all failed/recovered response reports. Carry the intermittent HTTP availability observations without asserting a provider/origin cause or treating them as a Moon code regression. Carry the separate texture-count finding (1 → 9 → 17 also on exact old main; real-device impact unproven), phone tile position, 900px globe size, idle rendering and earlier test/input limits. This review adds desktop Chrome functional and direct-HTTPS evidence only; it adds no real phone, Safari, screen-reader, slow-network, GPU-performance or broad regression coverage.

The 18,000 B host cap remains approved; the unchanged host is 17,827 B (173 B spare), CSS 4,138 B, page growth 1,304 B, four module additions +723 B. SIGNALS stays closed, C1 public remains blocked with its protections and gates, Unified Workspace and its six branches stay paused/preserved, and GloTEC/hub 0.6.26 remain outside this change. Raise the due NOAA XRS recheck in the handover without treating this Moon review or a Sun assessment as approval to perform it.

Close Moon before beginning Sun. The next Sun step is its own bounded layout assessment, informed by the current Sun page rather than assuming Moon’s globe host can be transferred unchanged.

## Evidence

The companion zip preserves this report, the fresh live-response reports and pin reports, the checker source, Git identity/provenance checks, public Pages status fields, browser observations, and the exact reviewed release record. `SHA256SUMS.txt` covers every payload member; zip integrity and every member hash are checked before delivery. Original Claude release packet remains at its original Mac review path and is identified by its hash above.
