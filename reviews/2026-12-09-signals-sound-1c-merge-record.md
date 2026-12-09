# SIGNALS sound 1c repair: merge record (9 Dec 2026). Tests and records only

9 Dec 2026 · Claude. Operational times are SAST, read from the clock or from GitHub's timestamps. This is a **separate repair** from the historical gates (merge `982dbd6`), not part of that integration.

**Chad (9 Dec):** "Approve: merge `signals-sound-1c` at `1cd4ea8fe11c391c0981fd038b9bd3dc182688e6` as tests and records only. Recheck identities, preserve all served files, file GPT's review and evidence unchanged, update the records, and sync changed files preserve-first with hash checks. Return the resulting main and scope verification. No new manifest or broad tests. Keep Animals separation, C2 and the handover held."

## 1. Identities
| | |
|---|---|
| Rechecked before merging (`git ls-remote`) | main `9c56cd50c40279bf1d163556da3d9f840f9f8626`; `signals-sound-1c` `1cd4ea8fe11c391c0981fd038b9bd3dc182688e6`; main is an ancestor of the approved head; container tree clean |
| Merge | **`c637dd9b1ed97dd8710133a9e1bade996aa725e0`**: parents `9c56cd5` (first) and `1cd4ea8` (second); **tree `52380925…` = the approved head's tree** (reviewed test bytes preserved exactly). Pushed 09:22:17 SAST. |
| Pages | Deployment `8402603050` for `c637dd9`: created 09:23:09, success 09:23:31 SAST (build, deploy and report checks all succeeded) |
| Served files | `git diff --quiet 9c56cd5 c637dd9` over the 162 in-force S12 paths exits 0 (byte-identical). The S12 manifest (`6c6197ec…5643`) and verifier (`5d3e9d3b…4a08`) stay in force. No new manifest. |
| Live (served identity only; not a broad test) | Pinned S12 verifier fetched from the site, sha256 checked first, run unchanged in the browser pane: **`manifest_ok` true, 162/162, 0 bad, 09:23:41–09:24:34 SAST** |
| Rollback | `git revert -m 1 c637dd9` (tests and records only) |

## 2. GPT's review, filed unchanged
- `reviews/2026-12-09-signals-sound-1c-preview-review-gpt.md`: 5,294 B, sha256 `f3ee988d68e8f564a297d4cf84ec47e10853a275cde583e9fb2e2607b4f2e1bb`.
- `reviews/evidence/2026-12-09-signals-sound-1c-preview-review-gpt/SIGNALS-SOUND-1C-PREVIEW-REVIEW-EVIDENCE-2026-12-09.zip`: 22,969 B, sha256 `bb7b1a9014cd89328dbb4fc3b5d60f5633874e9427b81b91335df6ad8c83c96c`; 13 members; the zip's integrity test passes.
- Both match the originals in `~/Documents/ChatGPT/Mother Earth/`, read by sha256 on the Mac before staging.
- **Verdict:** PASS at `1cd4ea8` (change `7cdb3d5`). No blocking finding and no record correction.
- **GPT's own checks:**
  - all 162 served blobs equal main;
  - the packet passed 9/9 checksums;
  - 13/13 native probes: seven entry-lookup fixtures (normal, reordered, missing, duplicate, missing state, changed label, another entry carrying the phrase) and six dispatch cases.
- **Reused from Claude:** the suite results. GPT ran no browser suite of its own.
- **GPT's limit, carried:** the existing module BREAK definitions are byte-identical to base, but this review does not freshly prove that pack beyond the routing probe.

## 3. Scope after the merge
- **`9c56cd5` → `c637dd9`:** 1 test file (`phase1/signals-sound-ui.test.cjs`), plus the preview's records and evidence.
- **These records** add GPT's review and evidence, this merge record, STATUS, START-HERE, checklist rev 115 and plan rev 1.18.
- **Served paths:** none changed.

## 4. Mac sync (preserve-first)
- **Range:** the 15 paths changed from the last mirror sync (`9c56cd5`) to records head `6dbb709`.
- **Before writing:** 5 paths already existed on the Mac, and each matched an earlier committed version. Local edits are ruled out, so **0 were preserved**. The other 10 were new.
- **What was written:**
  - the 5 overwrites, each guarded by the modification time read just before;
  - 9 new text files;
  - GPT's zip, copied on the Mac from its original in `~/Documents/ChatGPT/Mother Earth/` rather than sent through the bridge.
- **Hash check:** `sha256sum -c` against `6dbb709`'s hashes gives **15/15 OK**. The list is at `_review/2026-12-09-signals-sound-1c-preview/sync-6dbb709-SHA256SUMS`.
- **This follow-up commit:** its two record files (this record and STATUS) are synced the same way.

## 5. Carried, unchanged
- **Next, on its own go:** the Animals 13\* preservation-pin / stale-mutation separation.
- **Held:** C2 and the handover.
- **Still open:**
  - Chad's two privacy decisions;
  - the older Sources overflow at 320 px;
  - the activation local-mode limit (last 54/2 at `85bf85a`);
  - untested surfaces: device, VoiceOver, bfcache, network, audio timing and transfer sizes.
