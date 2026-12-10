# SIGNALS C2 thread close-out (10 Dec 2026)

10 Dec 2026 · Claude · times SAST. Closes the thread that assessed, built, released and reviewed C2, the §2 Landsat 8 OLI band overlay. Done under Chad's close-out instruction (GPT's `MOTHER-EARTH-CLAUDE-THREAD-CLOSEOUT-INSTRUCTION-2026-12-10.md`, Chad's explicit authorisation). New handover: `reviews/2026-12-10-signals-handover-c2-to-next.md` (Project `claude/HANDOVER-SIGNALS-C2-TO-NEXT.md`). It supersedes `reviews/2026-12-09-signals-handover-testdebt-to-c2.md`, which stays in Git. **No new programme is selected.**

## 1. Release boundary (checked at close-out)

| Role | Identity |
|---|---|
| Approved RC head | `05ef23061323f7507b3bd77a2a0468f1e4430c2e` (`signals-c2-rc`, deleted after containment proof) |
| Served payload commit | `6678f0f969044057966364ab811f029104c8a4a8` (an ancestor of main) |
| Release merge | `5d5d2935d5863c0a77a4d30d01bd6f6bebf606de`, parents `e4e3e75` and `05ef230`. Its tree `495c7ea82bd8f1cb4828acf5ce95de233fe1becd` equals the RC tree. The hashes differ by role; the served content is the same. |
| Manifest in force | `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json`: 165 paths, 27,336 B, sha256 `e199a154845604faa77d2e4a6bf4937d6107348804cb2944abb597031f30f667` |
| Verifier in force | `reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js`: 20,949 B, sha256 `7f9af5b69a4c57a45210375f10072fa61dd9133ba50dd3089b35ceef9314b3e1` |
| Served paths changed since the merge | **0 of 165** (from `5d5d293` to the final main) |
| Rollback | `git revert -m 1 5d5d293`, on Chad's authority. S12's manifest `6c6197ec…5643` and verifier `5d3e9d3b…4a08` would then apply again. |
| Hub | 0.6.25, untouched. No Cloudflare change, receiver capture, Pi or travel work. |

**GitHub Pages deployments.**

| Deployment | Commit | Success |
|---|---|---|
| `8417736966` | release `5d5d293` | 19:45:12, 9 Dec |
| `8417985757` | records `fef3a7e` | 19:52:52, 9 Dec |
| `8429224994` | `2e66d87` (ATAP rev 9) | 04:32:07, 10 Dec |
| `8429520147` | `dae9f8a` (C2 close-out records) | 04:50:16, 10 Dec |
| `8429569280` | `a82299f` (plan §8) | 04:53:20, 10 Dec |

All of these after the release are docs only. The close-out records commits follow in §3.

## 2. What the thread delivered

- **The C2 path:**
  1. assessment rev 1, then rev 2/2.1 (GPT PASS);
  2. Chad's D1–D12 (D3(b), D8 B1);
  3. branch preview and r1 (GPT PASS);
  4. RC (GPT PASS);
  5. **release on Chad's Approve line** (9 Dec);
  6. Claude's live run: **`manifest_ok` true, 165/165, 19:47:09–19:48:30 SAST**, plus the focused checks;
  7. **GPT release review PASS, no rollback** (10 Dec, filed unchanged, `b04c7af6…13b8`, zip `d17d2557…26b9`).
- **What is live:**
  - Landsat 8 OLI only, behind a switch that is off by default;
  - measured half-maximum intervals;
  - band detail panel;
  - USGS band values as bars;
  - **kaolinite B5 withheld**;
  - a static table.
- **Corrections kept:**
  - "six negative controls plus the separate S12 comparison";
  - private-input activation **56/56 at RC head `05ef230`, baseline `e4e3e75`** (Claude's evidence, not a GPT run).
- **Records:**
  - release record (with the §7 GPT addendum);
  - plan rev 1.29 → **1.30**;
  - checklist rev 126 → **127**;
  - STATUS;
  - START-HERE and HANDOVER pointers;
  - **REGISTER entry for the resampled Landsat 8 product** (missing until now; REGISTER is not served).
  - Sources already carried C2's §2 paragraph, so no served change was made.
- **ATAP (Animals) in the same thread:**
  - Taryn Murray's reply of 9 Dec: keen in principle; SAIAB/NRF permission and usage terms are pending. The paper is attached and kept privately.
  - Chad's reply was **sent 10 Dec at 04:42:15 SAST** (verified by GPT in Gmail).
  - The three-decimal receiver rounding is a proposal Chad is willing to use. It is subject to the final terms and the sensitivity decision; it is not permission and not a guarantee of protection.
  - No chasing over the festive break. No data-use, build or release clearance.
  - Record `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 10, a factual summary only.

## 3. Final live verification (after the records build settled)

### 3a. Result (Claude, 10 Dec; built-in browser pane, desktop app Chromium)

- **Records build settled:** close-out records commit `fd5aacd`, Pages deployment `8429842090`, in progress at 05:09:56 and **success at 05:10:14 SAST**. Served paths changed versus `5d5d293`: 0 of 165.
- **Pins first (05:10:35 SAST, `cache:'no-store'`):**
  - manifest: HTTP 200, 27,336 B, sha256 `e199a154…f667`, equal to the pin;
  - verifier: HTTP 200, 20,949 B, sha256 `7f9af5b6…b3e1`, equal to the pin.
- **One final unchanged pinned run, detached:** candidate `6678f0f969044057966364ab811f029104c8a4a8`, **`manifest_ok` true, checked 165, ok 165, bad [], 05:10:35–05:11:27 SAST. PASS.** No pin was regenerated.
- **Bounded settled-page C2 smoke** (05:12:31–05:12:52 SAST, real page reload, §2 opened):
  - OLI switch `#sf-oli` unchecked, with 0 overlay requests;
  - switched on: 2 requests (module and band file), and the readout ready within 250 ms of the first poll;
  - B7 reads "Kaolinite CM9: band value 0.40712 ± 0.00196; curve at the USGS centre about 0.30127";
  - 7 band buttons;
  - B5 selected: no kaolinite band value, and the readout says 95.3 % of the band falls on measured channels;
  - static table: 7 rows, with the B5 "withheld … (USGS publishes 0.79111; its gap handling is not documented)" cell.
- **Scope:**
  - Chromium only;
  - not Safari/iPhone, a screen reader, real bfcache, a slow network or performance;
  - leave/reopen and off/on were not repeated here; the release-time focused checks are reused (release record §3).
- **Evidence kinds:**
  - **Fresh:** this run and smoke.
  - **Reused, attributed:** Claude's 9 Dec release run and focused checks; the private-input 56/56 at `05ef230`.
  - **Independent:** GPT's 10 Dec brief DOM/UI smoke.
  - **Composed:** Animals 315/0.
- **After this records commit:** one more docs-only deployment follows. It changes no served path; its pins and Project figures are in STATUS.


## 4. Branches

- **C2 branches:** `signals-c2-assess` (`0fe8f44`), `signals-c2-ui` (`f59928d`) and `signals-c2-rc` (`05ef230`).
  - Each was proven contained in main `2e66d87` before deletion, with 0 commits outside it. The proof is in `reviews/evidence/2026-12-10-signals-c2-closeout/containment.txt`.
  - They were deleted on GitHub through the signed-in branches page in the browser pane, about 04:50 SAST, because the session proxy refuses `git push --delete` and API ref deletes.
  - The stale local copies were pruned at close-out after rechecking containment. There are no worktrees besides the main clone, and full history is present (not shallow).
- **Kept, unique work, Chad's decision:**
  - `animals-prep` `3760549`
  - `cape-town-public-proposal` `3608a5c`
  - `cape-town-station-rc` `8012a0f`
  - `earth-from-space-fixtures-rc` `9457622`
  - `earth-from-space-rc` `e9242a4`
  - `sun-isois-proto` `9511538`
  - `widths-preview-rc` `2b20b0a`
- **GitHub now holds main plus these seven.**

## 5. Mac mirror

- **Synced preserve-first throughout the thread:**
  - the C2 release, 69 files, verified 69/69;
  - ATAP rev 9;
  - the C2 close-out, 8 files plus the plan;
  - this close-out (§3a).
- **Preserved copies:** before each overwrite, the prior file was copied to `_sync-preserved/<tag>/`. Every prior copy matched main's previous Git version, so no local edit was lost.
- **PNG transfer:** the transfer re-encoded the two C2 preview PNGs. The original bytes were restored from a verified zip, written in place.

## 6. Cleanup (measured)

**Mac `~/Documents/Mother Earth`** (delete permission granted by Chad for this session; log `_review/_retained-signals-2026-12-09-c2/cleanup-2026-12-10.log`, 127 lines):

| What | Count | Bytes | How |
|---|---:|---:|---|
| Review-packet and preserved copies byte-identical to a Git blob (`git hash-object`, checked with `git cat-file -e` in the full clone) | 78 files | 6,488,478 | deleted |
| Transfer scratch: the two re-encoded PNG copies, the two transfer zips (contents verified equal to the retained PNGs), two expected-sums files, an old sync log, two check-list helpers | 9 files | 2,673,474 | deleted |
| Unique C2 packet metadata (`README-FOR-GPT.md`, `SHA256SUMS`, `fix-diff.patch`) | 11 files | — | **moved** to `_review/_retained-signals-2026-12-09-c2/` |
| Empty folders left behind | 28 | — | removed |
| `_to_delete/` | empty | — | nothing to report |

- **Retained deliberately:**
  - the three `PRIVATE` review folders;
  - `_review/_retained-signals-2026-12-08-09/` and the new C2 retained folder;
  - 11 older `sun-*` review folders (non-Git, unique);
  - 16 older `_sync-preserved/` folders (all non-Git, unique);
  - `_source-data/`, `research/` (correspondence and attachments), `reviews/`, `_brand/` and `_preserved/`.
- **Sizes after cleanup:** `_review` 7.7 MB, `_sync-preserved` 5.1 MB.
- **Trash:** not emptied.

**Mac `~/Downloads`:**
- 1 file deleted: `MS_Elston et al. 2024 … migrations.pdf`, 1,997,223 B. It was byte-identical (`cmp`) to the retained copy in `research/animals-correspondence/2026-12-09-atap/`.
- Every other Downloads file is kept. They are Chad's personal files or project downloads with no verified retained copy; the soil source files, for example, have no identical copy in the project folder.

**`~/mother-earth`** (collector folder, KEYS.md, state): untouched.

**Container (cloud workspace):**
- `/tmp`: 31 thread scratch items, 862,148 KB;
- staged outputs: 12,764 KB;
- staged upload copies: 31,156 KB;
- `c2work` (USGS working copy; the originals are retained on the Mac): 30,120 KB;
- 3 stale local branches.
- **Kept:** the working clone (clean, full history), the test toolchain `/home/claude/spike`, and Chad's own upload (the paper).

**Project (claude.ai):**
- **Before:** knowledge 1,941,763 of 2,000,000 B (97 %).
- **Removed after reading each one and confirming its Git copy:**
  - `claude/STATUS-ARCHIVE.md` (Git `docs/STATUS-ARCHIVE.md`, 155,016 B);
  - `claude/reviews/2026-11-06-firms-v2-build.md` (51,411 B);
  - `claude/reviews/2026-11-16-wind-rc.md` (46,393 B);
  - `claude/reviews/2026-12-05-signals-gw-ui-preview.md` (38,085 B).
  - Superseded completed packets, 290,905 B by Git size.
- **Old handover and close-out:** `claude/HANDOVER-SIGNALS-TESTDEBT-TO-C2.md` and `claude/reviews/2026-12-09-signals-closeout-testdebt.md` are removed only after the replacements are written and verified (§3a).
- **After:** measured in §3a.

## 7. Carried limits

- **Module headroom:** 19 B (§2 module) and 11 B (overlay module).
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing, compressed transfer sizes (V1–V4).
- **Evidence kinds:**
  - Animals 315/0 is **composed** evidence, not a new full run.
  - The activation private 56/56 is Claude's RC evidence.
  - The sound BREAK set after T3 and the Animals non-13 mutation controls are not freshly re-proven.
- **Sources at 320 px:** 36 px overflow (three older entries).
- **Source rechecks due:** EarthScope authentication 15 Dec (C5/C6, a separate decision for Chad); NOAA GOES v2-2-2 on 18 Dec.
- **Open decisions:** privacy decisions 1 and 2; the seven kept branches.
- **Unchanged:** the overview and the sole permitted GR13L ionogram are live; the other ionograms and the correspondence stay private. The OpenSky travel pause is accepted. §11 receiver capture is cancelled.
