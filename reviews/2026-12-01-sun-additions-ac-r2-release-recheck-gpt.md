# Mother Earth — Sun additions A/C release recheck, round 2

1 December 2026 · GPT independent review

**PASS for A at `752eb0c351d94b65e6c40cfa7ac594789d64b624`. PASS for C at `bd81e5453e026dd1b1ee4b0279ef7721687128bf`.** The previous A1, A2 and C1 findings are closed. No further blocking technical finding arose in this bounded recheck.

**Recommended release route:** C already contains the corrected A candidate. Chad can approve one page-only release of the exact C candidate to deliver temperature, the visible-hour cursor fix and the dated WISPR still together, followed by the 71-file verification. Two separate deployments are not technically necessary. This is a recommendation for Chad's decision, not his production approval. B is excluded and remains private.

## Packet and exact GitHub binding

Read the Mac packet `~/Documents/Mother Earth/_review/sun-additions-candidates-r2/`. **70/70 listed checksums match.** SHA256SUMS SHA256:

`421be38e0540cee4b1b0a0a5f56e9ceb21c2ccb8d66336c0669c633b508a48ab`

Fetched read-only commit/tree metadata into a separate temporary bare repository and independently confirmed the remote refs:

| Ref | Full commit |
|---|---|
| main | `684f03f298b3d52f51d00bd087e15acfaa9d04e2` |
| sun-temp-rc | `752eb0c351d94b65e6c40cfa7ac594789d64b624` |
| sun-wispr-rc | `bd81e5453e026dd1b1ee4b0279ef7721687128bf` |

Verified ancestry: main is an ancestor of A; A is an ancestor of C. Reconstructed the supplied patches in temporary trees, checked their base blob identifiers and bound the resulting changed files to the **full Git blob IDs in the remote candidate trees**. For every served-manifest entry, checked bytes, SHA256 and its remote Git blob ID. This establishes the reviewed payload's relationship to the named commits, rather than relying on the packet's commit labels alone.

No original working tree was edited, no science inputs were acquired and no production action was performed. No broad suite sweep was repeated by GPT.

## A1 — visible cursors: CLOSED

The actual candidate uses `toggleAttribute('hidden', ...)` in both directions. The updated tests check absence/presence of the SVG hidden attribute and computed display, rather than the ineffective property that allowed the original defect through.

The evidence includes all four displayed cursors at the selected historical hour, their transition back to hidden for a non-example position, and the `cursor-property` mutation restoring the old fault. That mutation fails the intended visibility checks. Supplied desktop/360 px screenshots show the selected-hour cue, including on temperature.

I reran the retained-input COHO builder check on the reconstructed, remote-bound A tree: **OK, 4,905 bytes**. The data pin, temperature quantities, `q` handling and previously reviewed gap rules remain unchanged. The Sources and REGISTER corrections from the preview are retained.

## A2 — remote head and Animals maintenance: CLOSED

The remote temperature branch now points to the exact candidate above. Independently verified:

- A payload baseline is `7f2f1b6f7c120a8b540a12a132e0286ded09f0c5`.
- Its changed-path set against main is exactly the literal **32-path TP_FILES** list.
- Candidate `752eb0c` is directly parented by that payload and changes **only `phase1/animals-tab-ui.test.cjs`**.
- The committed suite names the corrected TP_MAIN, not the superseded `99b9e14` baseline.

The stale staged-copy mistake is therefore resolved in the committed source actually reviewed. The packet's final-run summaries name the correct full HEADs and report clean-run enforcement. The outer runner enforcing clean trees is not included in this packet, and the individual changed suite scripts do not themselves contain that guard. Preserve the runner/command in the release evidence and describe the guard as belonging to that runner; GPT has not independently tested rejection of a dirty tree. This is an evidence-record qualification, not a further product release blocker.

## C1 — deadline, late completion and URL ownership: CLOSED

The revised loader races the whole asynchronous operation, including image loading/decoding, against one deadline. It has a settled outcome, checks before URL creation following a late fetch, detaches handlers and releases its URL on success or failure. Failure removes the image source and keeps the figure hidden.

Independently executed the actual remote-bound script under controlled loader conditions:

| Scenario | Independently observed outcome |
|---|---|
| Successful image load | Figure shown; one URL created and revoked; handlers detached |
| Decode error | “Image unavailable”; figure hidden; source removed; URL revoked |
| Decode stalls; deadline fires; captured late load completes | Remains failed and hidden; source removed; URL revoked |
| Fetch completes only after deadline | Remains failed; no object URL created |

These were targeted Node/DOM-stub probes. They do not claim an independent full-browser or hardware-decoder sweep. The supplied browser W7 tests separately exercise real loading, decode error, stalled decode and late completion; the deadline and no-revoke mutations fail their intended checks.

Dropping the two mutations that did not demonstrate an observable failure is correctly disclosed. Do not claim those dropped cases as independent test coverage. The retained tests and inspected implementation adequately cover the stated failure outcome and ownership fix.

The retained image, dates, orientation and source sidecar are unchanged from the reviewed preview. The fixed-date presentation and NASA/NRL/JHUAPL credit remain appropriate. Chad's pinned-NASA-input choice and unverified equivalence to NRL's current release remain carried, not silently resolved.

## C maintenance, isolation and tests

Independently verified:

- WI payload is `c6a3251892a7723e185fab6669a000663c990c38`, based on A candidate `752eb0c`.
- Its changed-path set is exactly the literal **25-path WI_FILES** list.
- C candidate `bd81e54` is directly parented by WI_MAIN and changes only the Animals suite.
- Main, A and C have identical Git blob IDs for `craft.js`, `sunglobe.js`, `sunref.js`, `moon.html`, `tides.html`, `index.html` and `phase1/worker.js`.

The packet's final-run summaries/logs report:

| Check | A | C |
|---|---:|---:|
| Animals | 336/336; 5/5 listed breaks caught | 340/340; 5/5 listed breaks caught |
| Parker | 52/52; 13/13 breaks caught | 52/52; 13/13 breaks caught |
| Sun reference | 120/120 | 120/120 |
| Sun globe | 103/103 | 103/103 |
| Spacecraft drawing | 77/77 | Not rerun on C |
| Existing builders | 18 passing cases | 18 passing cases |
| WISPR | Not applicable | 22/22; 6/6 breaks caught; 5 builder cases |

These are reviewed Claude-run suite results on the stated HEADs. GPT independently reran the changed numerical builder and the targeted loader probes, not all these suites. Not rerunning spacecraft on C is acceptable for this bounded change: its code is byte-identical, the new panel/CSS are scoped separately and the related Sun checks passed. It remains an explicit verification limit rather than a claimed C-tree test result.

## Reviewed manifests and live verification

| Target | Paths | Reviewed manifest SHA256 |
|---|---:|---|
| A | 68 | `31aeb6d35f25fd029dd90c42ffca4676e575b3398b226a5778f37422b30151b9` |
| C, including A | 71 | `be759658fbcbeefcd1e37ed9cbcf509d0e6ed383fdf2ae59072934a127cb4692` |

All **68/68 A** and **71/71 C** entries match the corresponding remote candidate trees. Relative to A, C changes only `sources.html`, `sun.html` and `sunref.css` among existing served files, and adds `wisprstill.js`, the WISPR sidecar and its WebP. The COHO asset remains identical between A and C.

Companion verifier: `SUN-ADDITIONS-AC-LIVE-VERIFY-2026-12-01.js`.

SHA256: `dc72771df70175278c7f3a598189cf438c87da9ab213103b5d16cbcfa75bc9f9`.

It embeds expected path/length/hash tables from these two reviewed manifest files; it does not regenerate expectations from a new tree or live content. It defaults to C/71. For an A-only deployment, explicitly set `globalThis.ME_SUN_VERIFY_TARGET = 'A'` before executing the unchanged verifier. Preserve the exact script and its hash in the release record. It returns per-file outcomes and SAST/UTC timings; preserve any failed run as well as a later rerun. It has been syntax checked; it has **not** been run against the live site because nothing is approved or deployed in this review.

After an approved C release, require 71/71 and verify the four visible chart cursors, the temperature value and support wording, reference/recent switching, fixed WISPR date/arrow/readability and its independence from the selector. Confirm the hub version remains unchanged. Use the reviewed script's expected hashes, never a freshly regenerated deployment tree.

## Release scope and records

For the recommended combined release, suggested owner approval wording is:

> Approve: release the radial proton temperature chart, selected-hour cursor fix and dated WISPR still from sun-wispr-rc at bd81e5453e026dd1b1ee4b0279ef7721687128bf to main, page only; no hub deployment.

**This suggested text is not Chad's approval.** If Chad prefers A separately, its exact reviewed commit is the A hash above and its live target is 68 paths. Either route requires his own approval naming the action and commit.

Immediately before release, recheck main and candidate identity. If another workstream has changed the served payload, return the changed state for review. Records-only follow-up commits can be filed unchanged without altering the approved page payload; verify that distinction rather than silently broadening the approved code.

Correct the B enquiry record as a separate records task: the first message to `cjjoyce@princeton.edu` bounced with “User unknown”. It is failed delivery, not an awaited reply. David McComas's address was subsequently supplied to Chad; a replacement must only be recorded as sent if Chad confirms it. The candidate's older “sent; reply pending” wording must not be used as evidence of delivery or permission. This does not block A/C, which use different cleared sources.

B's hour-level choice is recorded, but its private prototype, numeric arrays, hardening and public-use clarification are not part of this release approval. Existing real-phone, Safari, screen-reader, hardware-graphics, scientific-data and idle-rendering limits remain carried. Overall Sun close-out still needs an explicit disposition for B; this A/C pass does not silently close the programme.
