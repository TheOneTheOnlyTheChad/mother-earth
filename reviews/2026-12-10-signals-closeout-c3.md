# SIGNALS C3 close-out (§8 Schumann long-term context), 10 Dec 2026

10 Dec 2026 · Claude · times SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.0. **Records, branches and cleanup only: 0 of 168 served paths changed. No deploy, acquisition, contact or assessment.**

**Chad's go (verbatim, summarised list):** "Go: C3 close-out only, following the current workflow and close-out template." File GPT's post-release evidence check unchanged; recheck containment, then delete only the three completed C3 branches and preserve the seven older ones; finish preserve-first cleanup and report actual files/bytes, Project figures and blockers; verify Project/Mac documents against main; update the handover and produce the opener; carry every remaining Signals item and testing/privacy limit, with no next item selected; reuse the attributed C3 live PASS (recover run 2's actual output if available, otherwise disclose); carry Taryn's latest reply privately; the new thread orients, reports and HOLDS.

## 1. Release boundary
- [x] **Merge** `ca35c40515a0fa9b7dcc138de9d4f6f99dd07a4c`, parents `224ac8a394d63ccdef8e388f6782ad70bc81790d` (main) and `8a86c9d234dbe85de50d9b26470d16c17c035bdc` (approved RC head); payload `c4e4bd9a43c5088aa4bde272ae25d29ca2fe7f5c`. Merge served files equal the RC head; `release_manifest.mjs --check` on a clean export: equal, 168.
- [x] **Deployment:** Pages `pages-build-deployment` #1384, Active and Deployed by 10:48:56 (exact success time unavailable: the GitHub API path is refused by the session proxy). **Served paths changed since the release: 0 of 168** (records commits `c5685a1` and this close-out's; checked with `--check` equal 168 at `c5685a1` and again at the close-out commit).
- [x] **In force:** manifest `reviews/evidence/2026-12-10-signals-c3-rc-manifest.json` (168 paths, 27,651 B, sha256 `859f77e962382b0e63ea373dd04e62cf0b33f139b1f77e6f22efafe794736816`); verifier `reviews/evidence/2026-12-10-signals-c3-rc-live-verify.js` (21,323 B, sha256 `66d6acfd99bd0bc733a04cf17aad8cae5836fd3cee72bc721b7ca993f6a33099`). **Rollback:** `git revert -m 1 ca35c40`, on Chad's authority (C2's `e199a154…f667` / `7f9af5b6…b3e1` then apply).
- [x] **Final live run: reused, attributed to Claude** (Chad: no additional full run solely for the records). Pins equal; pinned verifier unchanged, `manifest_ok` true, 168/168: run 1 10:49:29–10:50:21, run 2 10:51:57–10:52:53. Run 1's raw report was lost on reload (summary only). **Run 2's raw report was recovered** from the still-open page: 35,433 B, sha256 `bdff87db…9018`, rebuilt in the workspace and proven byte-identical by hash (release record §7). Records commits since then changed no served path.

## 2. Records
- [x] Release record `reviews/2026-12-10-signals-c3-release-record.md`, with addendum §7 (GPT's post-release check; run 2 report recovery).
- [x] **GPT files filed unchanged:** RC review `f4882b02…b17b` and zip `fde2ce0a…ab81` (at release); **post-release evidence check** `reviews/2026-12-10-signals-c3-postrelease-evidence-check-gpt.md`, 3,373 B, sha256 `0687c46f50c03d7315fbae00153d8d54abeddc7639c1425d90d3f2b2e5a7dab9`, equal to GPT's original (PASS for the bounded evidence review; GPT ran no live run, browser smoke or private-input scan).
- [x] STATUS entry; plan rev 1.40; checklist rev 136; START-HERE (§0 handover pointer, §2 main and branches, §5, §6.1 O6, §6.2 C3, §6.3 C3 limits); `HANDOVER.md` pointer.
- [x] **Private correspondence:** Taryn Murray's latest reply, as relayed by Chad (the email text was not provided to Claude), is kept privately at `~/Documents/Mother Earth/research/animals-correspondence/2026-12-10-atap/NOTE-latest-reply-relayed-2026-12-10.md` (sha256 `28955c29…9507`, with SHA256SUMS). The public record (`ENQUIRIES-ANIMALS.md` rev 11, START-HERE O6) holds a factual summary only: she resumes in the new year and invited a follow-up from mid-January; permission still pending; nothing cleared; no festive chase, no email.

## 3. Branches
- [x] **Containment** (`reviews/evidence/2026-12-10-signals-c3-closeout/containment.txt`, 11:05:49): `signals-c3-assessment` `aae2f143fbfd38cf8e91b585c41e674673df4f24`, `signals-c3-ui` `d76d12499f7e4a469014fbb4520abf064813f866`, `signals-c3-rc` `8a86c9d234dbe85de50d9b26470d16c17c035bdc`: each an ancestor of main `c5685a1`, 0 commits outside it.
- [x] **Deleted** in the signed-in GitHub branches page (browser pane), each row "Deleted" (GitHub keeps Restore). `git fetch -p` at 11:06:59 shows main plus the seven older branches only.
- [x] **Kept, unchanged heads (Chad's decision, O3):** `animals-prep` `3760549`, `cape-town-public-proposal` `3608a5c`, `cape-town-station-rc` `8012a0f`, `earth-from-space-fixtures-rc` `9457622`, `earth-from-space-rc` `e9242a4`, `sun-isois-proto` `9511538`, `widths-preview-rc` `2b20b0a`; reasons in START-HERE §6.1 O3.

## 4. Mac and Downloads
| Action | Location | Files | Bytes |
|---|---|---:|---:|
| Review copies byte-identical (sha256) to a Git blob, deleted | `_review/2026-12-10-signals-c3-{assessment,ui-preview,ui-preview-r1,rc}/` | 38 | 1,140,147 |
| Unique review files moved, with `RETAINED-LOG.txt` (two diffs, a diff-stat, three SHA256SUMS, RC README; one diff present twice) | `_review/_retained-signals-2026-12-10-c3/` | 9 | 108,966 |
| Empty packet folders removed | `_review/` | 4 folders | — |
| Claude's own transfer scratch removed (content in Git) | `_to_delete/` | 4 | 2,421,437 |
| Left for Chad | `_to_delete/` (`lean-sync-2026-12-10.zip` from the lean close-out, `.DS_Store`) | 2 | 891,833 |
| Preserved earlier mirror copies (this thread), kept | `_sync-preserved/2026-12-10-c3-rc/` (4) and `…-c3-release/` (8) | 12 | in `_sync-preserved/` (9.0 MB total) |
| Private note added | `research/animals-correspondence/2026-12-10-atap/` | 2 | 2 small text files |
- [x] **Mirror** synced preserve-first at the close-out commit (counts in the close-out reply and STATUS; each copy checked by sha256).
- [x] **Downloads:** nothing from this thread was placed there; no duplicate of a preserved file found to remove; Trash untouched.
- [x] **GPT's folder** untouched (its `reviewer/` work folders are GPT's).

## 5. Container
- [x] Scratch removed (C3 tree exports, staged copies, transfer bundles): `/tmp` 69,900 files, 3,019,908,907 B; `/mnt/user-data/outputs` 13,096,635 B; `/mnt/user-data/uploads` 22 files, 1,965,265 B (staged copies only; the private ionosphere inputs had already been deleted after the RC scan). Free space 60,539,854,848 → 63,766,581,248 B (**3,226,726,400 B freed**). Clone `/home/claude/mother-earth` (305.7 MB) and toolchain `/home/claude/spike` (120.2 MB) kept.

## 6. Project (lean)
- [x] **Before:** 10 documents, knowledge 58,020 of 2,000,000. All 10 equal by sha256 to their Git sources at `c5685a1` (via the read-only mount, refreshed 11:08:20; `reviews/evidence/2026-12-10-signals-c3-closeout/project-before.txt`).
- [x] **Removed after proof (identical Git blobs):** `claude/concepts/SIGNALS-C3-SCHUMANN-LONGTERM-ASSESSMENT.md` (C3 released) and `claude/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md` (O4 resolved).
- [x] **Kept (current governing or active):** START-HERE, WORKING-RULES, MOTHER-EARTH-WORKFLOW, PROJECT-INDEX, HANDOVER-CURRENT (replaced in place with the new handover), SIGNALS-COMPLETION-PLAN, SIGNALS-CHECKLIST, the master spec.
- [x] **After:** 8 documents; knowledge figure and the final hash comparison are in the close-out reply and STATUS (a file cannot hold figures measured after its own commit).

## 7. Handover
- [x] `reviews/2026-12-10-signals-handover-c3-to-next.md` (Project `claude/HANDOVER-CURRENT.md`), with the complete opener.
- [x] Clean tree, everything pushed; the final main sha is in the close-out reply and the next STATUS entry.

## 8. Carried (nothing resolved, reopened or dropped by this close-out)
- SIGNALS **C1, C4–C16** each on Chad's go (START-HERE §6.2; plan §9); **C3b** optional, unselected; **no next item selected**.
- Owner decisions O1–O6 (START-HERE §6.1), O6 updated as above. V1–V4, G11, F11, L13, A12, the not-freshly-re-proven sets, Sources at 320 px, C2 and C3 headroom and the C3 limits (START-HERE §6.3). Source rechecks: NOAA GOES 18 Dec; Zenodo yearly (last 10 Dec); ScienceBase, ICASA yearly; SARAO before any rebuild.
- Chad's privacy decisions unchanged.
