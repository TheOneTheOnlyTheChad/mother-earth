# SIGNALS frozen historical gates: merge record (9 Dec 2026). Tests and records only

9 Dec 2026 · Claude. Operational times are SAST, read from the clock or from GitHub's timestamps.

**Chad (9 Dec):** "Approve: merge `signals-histgates` at `d411e77ca490bffd27e0fa6538fbfa1e2703d972` as tests and records only. Recheck main and the approved head, preserve all 162 served files, and file GPT's review and evidence unchanged. Clarify the eight proof controls versus six real-suite runs in the follow-up records. Sync changed files to the Mac preserve-first with hash checks, then return the resulting main and scope verification. No new release manifest or broad tests. Keep sound 1c, Animals separation, C2 and the handover held."

## 1. Identities
| | |
|---|---|
| Rechecked before merging (`git ls-remote`) | main `29873603cf57060003b60ae9de9b2d5f987f6a51`; `signals-histgates` `d411e77ca490bffd27e0fa6538fbfa1e2703d972`; main is an ancestor of the approved head; container tree clean |
| Merge | **`982dbd6bcf9e8da1ba18d8f803c9a307f1a842fd`**: parents `2987360` (first) and `d411e77` (second); **tree `b718c48d…` = the approved head's tree**, so the reviewed test bytes are preserved exactly. Pushed 08:53:01 SAST. |
| Pages | Deployment `8402085654` for `982dbd6`: created 08:53:49 SAST, success at 08:54:09 SAST |
| Served files | `git diff --quiet 2987360 982dbd6` over the 162 paths of the in-force S12 manifest exits 0, so all 162 are byte-identical. The S12 manifest (`6c6197ec…5643`) and verifier (`5d3e9d3b…4a08`) stay in force. No new manifest. Live result: §4. |
| Rollback | `git revert -m 1 982dbd6` (tests and records only; nothing served changes either way) |

## 2. GPT's review, filed unchanged
- `reviews/2026-12-09-signals-histgates-preview-review-gpt.md`: 7,706 B, sha256 `d58688fb87de43234a0514111b7c68ed164f10a5b5e2ce83c1e35d3c04f6dd5d`.
- `reviews/evidence/2026-12-09-signals-histgates-preview-review-gpt/SIGNALS-HISTORICAL-GATES-PREVIEW-REVIEW-EVIDENCE-2026-12-09.zip`: 24,614 B, sha256 `797ec4dc316f33ca7a8d8fd2713bddffdaa05e6f059911bc92bcd17d40a9f62a`; 19 members; the zip's integrity test passes.
- Both match the originals in `~/Documents/ChatGPT/Mother Earth/`, read by sha256 on the Mac before staging.
- **Verdict:** PASS at `d411e77` (change `09a16a1`), with no blocking finding.
- **GPT's own checks:**
  - 15 commit objects retrieved and the parents of all six merges checked;
  - the 7,493 B and 3,195 B growths reproduced;
  - 13/13 helper probes run in its own Git fixtures (missing history, shallow clone, malformed id, unknown control, `treeWith` leaving the working file, index and refs untouched);
  - the 25/25 packet checksums matched.
- **Reused from Claude:** GPT did not rerun Claude's 22/22 proof run or the suite results.

## 3. N1 clarification: eight proof controls, six real-suite runs
The preview record (§3.1) and the message to GPT can be read as if all eight `HIST_FAULT` controls were run inside the real suites. **That is not what was run.**

- **Eight controls in the proof suite** (`phase1/signals/historical-gates.test.cjs`, checks 2; log `historical-gates-09a16a10.log`). Each fails exactly its own gate and no other:
  - `activation-0g-inverse`
  - `activation-0k-scope`
  - `overview-0g-payload`
  - `radioastro-0b-over`
  - `radioastro-0b-nogrowth`
  - `animals-19b-over`
  - `tooling-2a-served`
  - `tooling-2a-manifest`
- **Six real-suite control runs**, one per replaced assertion id (activation 0g, activation 0k, overview 0g, radio astronomy 0b, Signals Animals 19b, tooling 2a). Each failed with exactly that one check:

  | Control | Suite | Result |
  |---|---|---|
  | `activation-0g-inverse` | activation | 54/1 |
  | `activation-0k-scope` | activation | 54/1 |
  | `overview-0g-payload` | overview | 45/46 |
  | `radioastro-0b-over` | radio astronomy | 56/57 |
  | `animals-19b-over` | Signals Animals | 107/1 |
  | `tooling-2a-served` | tooling | 13/1 |

- **Proof suite only:** `radioastro-0b-nogrowth` and `tooling-2a-manifest` were not run inside their suites. Following GPT, no extra suite runs were added just to make the earlier wording true.
- **Activation local mode** (private inputs) was not run for this change. Its last local result stays 54/2 at the S12 RC `85bf85a`, where the 2 failures were the old 0g/0k. No fresh local result is claimed.
- **When the private comparison is next run,** name the trusted baseline explicitly (`CANDIDATE_BASE`). A green historical gate does not replace a current private-material scan (GPT).

## 4. Live check after deployment (served identity only; not a broad test)
The pinned S12 verifier was fetched from the site, its sha256 checked first, and run unchanged in the browser pane: **`manifest_ok` true, 162/162, 0 bad, 08:54:20–08:55:12 SAST** (after Pages success at 08:54:09).

## 5. Mac sync (preserve-first) and scope
- **Range:** the 38 paths changed from the last mirror sync (`8b53daa`) to records head `fe5f4be`. Before writing, each existing mirror copy was hashed and compared with every Git version of that path in the range.
- **What was found:** 11 paths already existed in the mirror. 2 were already identical to `fe5f4be` (the close-out record and the handover). The other 9 each matched an earlier committed version, so local edits are ruled out and none needed preserving: **0 preserved**.
- **What was written:**
  - 9 overwrites, each guarded by the modification time read just before;
  - 26 new text files;
  - GPT's zip, copied on the Mac from its original in `~/Documents/ChatGPT/Mother Earth/` rather than sent through the bridge.
- **Hash check:** on the Mac, `sha256sum -c` against `fe5f4be`'s hashes gives **38/38 OK**. The list is at `_review/2026-12-09-signals-histgates-preview/sync-fe5f4be-SHA256SUMS`.
- **Scope:** `2987360` → `fe5f4be` changes only `phase1/` tests (7 files) and records. None of the 162 served paths changed, and the live check passed 162/162 (§4).

## 6. Carried, unchanged
- **Held:** sound `1c` (it keeps its "historical recording" assertion), the Animals 13\* preservation/stale-mutation separation, C2, and the handover.
- **Still open:**
  - Chad's two privacy decisions;
  - the older Sources overflow at 320 px;
  - cleanup;
  - untested surfaces: device, VoiceOver, bfcache, network, audio timing and transfer sizes.
- **What the historical gates prove:** they are evidence about those past releases. They do not certify the scope of any current release; a later served change still needs its own scoped review and manifest verification.
