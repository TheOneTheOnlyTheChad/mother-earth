# Mother Earth close-out: F1, tooling, test repairs and S12 (9 Dec 2026)

9 Dec 2026 · Claude · times SAST (UTC + 2). Records only; no served file changed in this close-out. Handover: `reviews/2026-12-09-signals-handover-s12-to-testdebt.md` (Project `claude/HANDOVER-SIGNALS-S12-TO-TESTDEBT.md`).

## 1. Instruction
Chad (9 Dec, close-out instruction file "MOTHER EARTH CLOSE-OUT AND HANDOVER — F1, TOOLING, TEST REPAIRS AND S12"): fully close out this thread including cleanup, and prepare the next-thread handover; no further repair or feature. Delete permission was requested once, up front; Chad clicked both prompts (folder access for `~/Downloads`; delete permission for `~/mother-earth`, `~/Documents`, `~/Downloads`, granted for this session only).

## 2. Release conclusion: S12 is live
- `git ls-remote origin main` at the start of the close-out: **`b9e4cc5fe1c63b2008015d7a2d11a3b22fba4f70`** (the S12 release-record commit). The close-out commits are records-only descendants.
- **Distinct commits, each with its own role** (they are different IDs by design; what must match is trees and served bytes, shown below):

| Role | Commit |
|---|---|
| Reviewed preview (GPT PASS, incl. `<wbr>`) | head `6eb6ddd5aec3456f85e85273999a5f7ddccaec4c`; served change commit `08e31434c455f2ab6ecd24ae5fa3fd345e7c817d` |
| Manifest payload (candidate pinned in manifest and verifier) | `366571ac278f2adbb7dd99cfdc61fb928c30a228` |
| Approved RC head (GPT final PASS; Chad's Approve line) | `85bf85ab915b8dfa35093157f885ffa6336be4d8` |
| Release merge (deployed by Pages, success 07:13:53 SAST) | `e8622a26e8c2f926235424c74c9e4a1934976c94`, parents `fb19437` and `85bf85a` |
| Records after the merge (also deployed; records only) | `b9e4cc5` (release record), then this close-out's commits |

- **Proofs (rechecked at close-out):** the tree of `e8622a2` equals the tree of `85bf85a`. Against `85bf85a`, 0 of the 162 manifest paths differ at `e8622a2` and at `b9e4cc5`. The 162 served blobs are identical at `6eb6ddd`, `366571a`, `85bf85a`, `e8622a2` and `b9e4cc5`. Against the previous release base `fb19437` only `sources.html` differs.
- **In force:** manifest `reviews/evidence/2026-12-09-signals-s12-rc-manifest.json` (162 paths, 26,234 B, sha256 `6c6197ec18a0b98b51452cd29814087da793c231173691922cdb26c8ac575643`) and verifier `reviews/evidence/2026-12-09-signals-s12-rc-live-verify.js` (20,603 B, `5d3e9d3b5bc0571830d18d510aff805a6d90258c0a5ee93b0287d56cb3cb4a08`).
- **Live evidence (reused, attributed):**
  - Claude, manifest-first then the pinned verifier unchanged: `manifest_ok` true, 162/162 at 07:23:11–07:23:59 SAST (after the merge deployed) and 07:27:01–07:27:54 SAST (after `b9e4cc5` deployed). Per-file status, bytes and hash for the second run: `reviews/evidence/2026-12-09-signals-s12-release/live-verify-per-file-results-0727.tsv` (equality with the browser's table proved by sha256, release record §5a).
  - Narrow Sources live (Chromium emulation, real fonts): 360/390/430 px all fit; heading and hash paragraph without overflow, text and hash intact.
  - GPT, independent and read-only: the three live artifacts (`sources.html`, manifest, verifier) equal to the RC at 07:32:09 SAST; merge tree equal to the approved RC; 162 served blobs at `b9e4cc5` unchanged since the RC. Not a full 162-path live run, smoke or regression.
- **Rollback (Chad's authority):** `git revert -m 1 e8622a2`; the F1 manifest `30138af2…e2b8` and verifier `a186c7bb…af44` would then apply again.
- **Hub:** **0.6.25, untouched** this thread. Triage carried from GPT's 8 Dec read-only note (`reviews/2026-12-08-hub-status-readonly-triage-gpt.md`): `/status` shows the latest logged row per job, not layer health; old diagnostic rows (e.g. `history:drifter-fixes` 3 Dec, `opensky-bbox` 31 Oct) do not establish dead feeds; ships served usable cloud-fallback data while the Mac collector logged a connect timeout; no root cause beyond that timeout is claimed. No hub repair, no travel infrastructure work.

## 3. Reviews filed unchanged (all hashes equal to the originals in `~/Documents/ChatGPT/Mother Earth/`, hashed on the Mac at close-out)
| GPT review | md sha256 | evidence zip sha256 |
|---|---|---|
| F1 preview (8 Dec) | `c1670a78…c766` | `0602e790…b878` |
| F1 RC final (8 Dec) | `e9273b56…70bc` | `457ac928…f878` |
| Tooling preview T1/T2 | `104a275e…f43b` | `a329f3b8…13b1` |
| Test-debt repairs | `bfc4ecfb…0c6c` | `b8a2c1d1…60e7` |
| Tooling integration | `b91812a1…7837` | `b88238a6…70c9` |
| Test-debt assessment | `19d15b81…fcc0` | `fffa04c7…80e1` |
| S12 preview | `cab58966…7598` | `eb52ff30…a049` |
| S12 RC final | `b3cb6613…e48c` | `8c09af6c…2b76` |

16/16 equal. No GPT document is outstanding; GPT's 9 Dec S12 release working folder holds only its own audit JSON (attributed in §2).

## 4. Completed this thread vs remaining
**Completed and live or on main:**
- **F1** (seismic natural-end status for both variants; Schumann caption fit; `S.pool` cleared): merge `b76cf9c`.
- **T1** (overview CLI real-path entry guard) and **T2** (manifest progress line), with `tooling-t1-t2` (14 checks); **T3** sound re-stamp repair (86/87, 1c historical); **X14** solar `nine-markers` harness completes (76/76 clean); **Schumann check 12** repaired (153/153; `draw-failure-ready` 3/3 isolated and 3/3 parallel; `redraw-failure-ignored` 3/3): merge `076ca70` (tooling, tests and records only).
- **Test-debt assessment** (GPT accepted, order agreed).
- **S12**: Sources ionosphere entry fits phones; `smoke-fixes` run-lane guard: merge `e8622a2`.

**Remaining test debt (not fixed; each on Chad's go, tests only):**
1. **Historical scope/growth gates, first bounded group:** activation `0g`/`0k`; overview `0g`; radio astronomy `0b`; Signals Animals `19b`; tooling `tooling-t1-t2` `2a`. Each needs an exact immutable candidate/base pair and meaningful fault controls; current functional and privacy checks keep examining current code.
2. **Sound `1c`:** retire the duplicated catalogue list, keeping its "historical recording" assertion.
3. **Animals:** the 13\* preservation-pin (42 on main plus 13bf `signals-seismic.js`) and stale-mutation (`tl-script-edited`, `mh-sources-section-edited`) separation.

## 5. Clarification (dated 9 Dec 2026)
The single false pass of Schumann `draw-failure-ready` before the repair happened **under parallel load** (F1 preview sweep, 8 Dec). One sentence of GPT's S12 RC final review calls it "isolated"; GPT's review stays filed unchanged. The S12 release record and RC record are corrected. The repaired evidence remains 3/3 isolated and 3/3 parallel.

## 6. Carried, unresolved
- Chad's two privacy decisions (GPT's 6 Dec ionosphere review/zip with the enquiry text and provider addresses; his Gmail in REGISTER's GFW line and three evidence archives).
- The 320 px Sources overflow from three older entries (DOI, LROC terms, MODIS); unrerun faults; Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing, compressed transfer sizes.
- C2 (spectral band overlays) held; receiver capture cancelled; OpenSky travel pause accepted.
- Source rechecks due: NOAA GOES v2-2-2 (18 Dec); EarthScope authentication (15 Dec); ICASA, ScienceBase, Zenodo yearly; SARAO before any rebuild.

## 7. Cleanup
- **GitHub branches (rewritten after Chad's permission, 9 Dec):** first attempt `git push origin --delete signals-polish` was refused by the session's auto-mode safety classifier; nothing was worked around. Chad then gave explicit permission ("delete all redundant branches"). **Deleted 9 Dec 2026 (finished before 07:58 SAST, when the remote branch list was read), on Chad's explicit permission**, in the signed-in GitHub web UI (the session proxy refuses `git push --delete` with HTTP 403; the earlier in-session refusal is superseded by Chad's instruction). Each was proven contained in main first (full history): `signals-gw-g8`, `signals-iono-activate`, `signals-overview-assess`, `signals-overview-rc`, `signals-overview-ui`, `signals-polish`, `signals-polish-rc`, `signals-radio-assess`, `signals-radio-rc`, `signals-radio-ui`, `signals-radioastro-assess`, `signals-radioastro-rc`, `signals-radioastro-ui`, `signals-s12`, `signals-s12-rc`, `signals-testdebt-assess`, `signals-tooling` (17 merged), plus `earth-from-space-stage-d-docs-r2` (no unique patch; every file equal to main). GitHub keeps a Restore button for each. **GitHub now has `main` and 7 branches.** Stale remote-tracking refs removed in the container; local branches: `main` only. No git clone exists on the Mac.
- Kept, because each holds file versions that exist nowhere in main's history (checked file by file): `animals-prep` (whale-summary brief), `cape-town-public-proposal` (proposal rev 1), `cape-town-station-rc` (11 files: station spec, radiosonde first look, review packets, balloon page and test), `earth-from-space-fixtures-rc` (37 files: the D1 measurement fixtures), `earth-from-space-rc` (18 files: older page and test versions plus earthview fixtures and alarm-test worker), `sun-isois-proto` (5 files: the private Sun B prototype), `widths-preview-rc` (4 files: widths preview round 2). Deleting any of them would lose work; each waits for Chad's decision (keep, archive as a tag or bundle, or drop).
- **Local container branches:** the six merged local branches deleted with `git branch -d` (each refused unless merged); only `main` remains.
- **Mac `_review/`:** this thread's packets (F1 preview and RC, tooling preview, test-debt assessment and repairs, S12 preview and RC), their nine `.tgz` copies, the two Mac-sync folders and the T1/T2 Mac run: every file hashed; 467 files whose content is in Git (or a `.tgz` duplicating a verified folder) removed after re-verification; **30 files not in Git kept** under `_review/_retained-signals-2026-12-08-09/` (packet READMEs and checksums, diffs, three final-head public logs, sync manifests and log, `inforce-162.sha256`), verified after the move. One scratch symlink removed. `_review/` 60,360 KB → 7,608 KB (**52,752 KB freed**). Kept: the three `*-PRIVATE` folders and the Sun workstream packets (not this thread's).
- **Mac `_sync-preserved/`:** 97 files hashed; **none** identical to any Git blob, so all kept (unique).
- **Mac `_to_delete/`:** empty (scratch lists removed). Trash not emptied. Private originals, source data, correspondence and GPT's folder untouched.
- **Downloads:** `LICENSE` (34,560 B) removed, identical to the retained Mother Earth `LICENSE`. Kept: `MotherEarth-signature-A@2x.png` (differs from the `_brand/` copy), the organic-soil source files and their licence note (no retained copy), everything unrelated.
- **Project folder total:** 3,134,192 KB → 3,081,440 KB.
- **Container, Mac sync and Project:** see §8.

## 8. Results after the close-out commit `8b53daa` (follow-up, records only)
- **Mac mirror sync, preserve-first (`0420c0a` → `8b53daa`):** 51 tracked files (42 created, 9 overwritten; each overwritten file equalled its `0420c0a` version, so nothing needed preserving; 0 preserved); 0 post-copy mismatches. Log `_review/mac-sync-8b53daa.log`. Mirror check against the S12 manifest: manifest sha256 `6c6197ec…5643` and verifier `5d3e9d3b…4a08` on the Mac; **162/162** served paths equal in bytes and sha256. This follow-up commit's two files are topped up to the Mac afterwards (reported in the close-out reply).
- **Project:** knowledge 1,888,611 B → 1,899,619 B of 2,000,000 B. Written: `claude/HANDOVER-SIGNALS-S12-TO-TESTDEBT.md` (the repo handover plus the opening message), `claude/reviews/2026-12-09-signals-closeout-f1-tooling-s12.md`, `claude/reviews/2026-12-09-signals-s12-release-record.md`; replaced with the current revisions: `claude/concepts/SIGNALS-COMPLETION-PLAN.md` (rev 1.13), `claude/concepts/SIGNALS-CHECKLIST.md` (rev 110). Deleted after reading: `claude/HANDOVER-SIGNALS-IONOSPHERE-TO-F1.md` (superseded; retained in Git as `reviews/2026-12-08-signals-handover-ionosphere-to-f1.md`).
- **Container:** private inputs absent (staged only for the RC scan, deleted then; a filesystem search finds none); scratch exports, packets and logs removed (`/tmp` 2,746,256 KB → 3,344 KB); staged GPT copies removed from uploads; no worktrees, no servers; tree clean. Kept: the repo, `/home/claude/spike`, Chad's two uploads.
- **Project memory:** Signals and work-order notes updated (S12 released; close-out; next programme on Chad's go; remaining debt not fixed).

## 9. Branch cleanup on Chad's permission
See §7 (rewritten). Records commit after `81ee7ba`; handover rewritten to match.
