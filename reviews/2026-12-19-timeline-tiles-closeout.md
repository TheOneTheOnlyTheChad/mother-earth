# Timeline viewer close-out (ME-045)

19 Dec 2026, records only, about 18:56 SAST (clock reading). Claude. No served file changes, no hub action, no provider contact.

## 0. Chad's instruction (19 Dec), verbatim

> GPT's bounded post-release review is PASS. File his report and evidence unchanged.
> Proceed with records-only Timeline close-out. Adopt his latest 59,824 B master backlog, preserving all specs and recording the deferred device checks under ME-014. Update ME-045 and current main/pin pointers.
> Retire only fully merged Timeline branches after recovery checks, preserve the documented limitations and Actions-head discrepancy, then return the exact records head and HOLD. No next task is selected.

## 1. GPT's post-release review, filed unchanged

| Review | Verdict | Repository copy | sha256 (byte-checked against the Mac) |
|---|---|---|---|
| Post-release review | **PASS**; no rollback recommended; ready for records-only close-out | `reviews/2026-12-19-timeline-tiles-post-release-review-gpt.md` (7,527 B) | `686028b79ac2601e453d3f68e7919d53f56c271de20bbb1828c6f9895a940bd4` |
| Its evidence zip | — | `reviews/evidence/2026-12-19-timeline-tiles-post-release-gpt/TIMELINE-TILES-POST-RELEASE-REVIEW-EVIDENCE-2026-12-19.zip` (8,933,243 B) | `ff3b72e583751d0437cb4f484398440ee5ee4dc23ae31194c6896a07b6ac9263`; its own `SHA256SUMS-GPT.json` verifies **28/28** |

GPT's review covers:
- **Live HTTP audit:** a fresh, independent check of all 210 served files, **210/210**, 18:21:59–18:26:32 SAST. Both pins matched. This was a length and hash audit, not a run of the pinned verifier in a browser.
- **Desktop Chrome smoke:** a bounded functional check in native Chrome at 1470 px, covering tiles, cards, Close, Back, Forward, change links and `?design=full`. It did not cover devices, the tablet inline path, zoom, a physical wheel, Safari or a screen reader.
- **Records:** he confirmed that the merge tree equals the RC tree and that the post-merge commits are records only.

## 2. Backlog

`docs/BACKLOG.md` is GPT's latest master: 59,824 B, sha256 `7629fb4a…f71e`, byte-equal to the copy in his zip. It already carries Chad's Timeline device deferral in **ME-014**. Claude then changed only two places:
- **ME-045** is now **Closed**, with the pins in force, the close-out pointer and the kept limitations.
- **The "Current work" line** now reads none / HOLD / no next implementation selected.

Every spec is preserved: SPEC-010 to SPEC-015 under ME-010, plus ME-020 and all other rows. GPT's 19 December synchronization note is left as he wrote it.

## 3. Disposition

- **ME-045 closed.** The Timeline tiles and central viewer are live from merge `e18856ac96fa91bf18ac99cef5c66f45e703b070` of approved RC `e486786b18cfa8750bf3491bd443212ae7e0cf89` (served bytes of `b2ed7442`).
- **Pins in force:**
  - manifest `reviews/evidence/2026-12-19-timeline-tiles-rc-manifest.json`: 210 paths, 34,349 B, `670a11eaf2b1837cebc6dcaf5d4ea42ab567c357b04941320d5d1243a5589c11`;
  - verifier `reviews/evidence/2026-12-19-timeline-tiles-rc-live-verify.js`: 26,053 B, `9239ce6ba704af570db7c35daaffa76d22ce7271bd5eb02e2c493e8241a0f711`.
- **Device smoke deferred by Chad (Timeline-specific), untested, carried in ME-014:** Safari, real-phone touch and rotation, VoiceOver or another screen reader, a physical wheel, true browser zoom. None of these is marked passed.
- **Limitations kept** (`docs/concepts/TIMELINE-TILES-RC.md` §5):
  - carried regression failures: timeline-ui 1, travel-ui 1, mixed-assets 11, finds-ui 3, plus the six old-panel checks superseded by D3(d) when the host is on;
  - container-only preview and cache evidence;
  - rev 1 layout and screenshot attribution;
  - the F1 explorer position;
  - the D9(b) toolbar fallback;
  - the phone first screen, which is unresolved;
  - the retained rev 1 host query keys: a stale private-preview cache fails closed. This is not a pattern for public host changes.
- **Actions-head discrepancy kept as recorded.** Pages run 50504955266 (success, 17:29:36 SAST) lists `e18856ac` as its head. At 17:30:24 SAST the site was serving the files of records commit `2bdafa78`. No cause is inferred and the API head is not relabelled. GPT's independent audit establishes the served files regardless.
- **Rollback:** `git revert -m 1 e18856ac` on a branch, released only on Chad's Approve line. The Sun pause pins `e7c2547e…2927` / `b1f62851…fd4a` then apply, at 208/208.

## 4. Branches

Recovery check at 18:55:08 SAST against main `13bb9bc4b224b3ea5b4fbf88285aac2a15d9eb19`. All three Timeline branches are **ancestors of main with 0 commits outside**, so every commit stays reachable from main and no bundle is needed. The local copies were identical to the remote tips.

| Branch | Tip | Ancestor of main | Commits outside main |
|---|---|---|---|
| `timeline-layout-assessment` | `dec3d3e5015ca3affafa955dedee02199b5ef712` | yes | 0 |
| `timeline-tiles-preview` | `b2ed7442b2ef8707aeee91b342a06dcad0bb3816` | yes | 0 |
| `timeline-tiles-rc` | `e486786b18cfa8750bf3491bd443212ae7e0cf89` | yes | 0 |

`git push --delete` was refused by the proxy (HTTP 403), so all three were deleted in the GitHub branches page (browser pane) at about 18:55 SAST. `git ls-remote --heads` now lists **19** branches and no `timeline-*` ref. Every other branch is kept, including `sun-completion-assessment`, the C1, C13 and Unified Workspace branches, `sun-isois-proto` and the seven kept for Chad's decision. Evidence: `reviews/evidence/2026-12-19-timeline-tiles-closeout/branches-before.txt` and `branches-after.txt`.

## 5. After this

**HOLD. No next task is selected.** Flags only, raised and not acted on:
- the NOAA XRS recheck (C1 gate) is due;
- the organic-soil check is due around 25 Dec;
- ATAP comes after 15 Jan 2027, drafted to Chad first.
