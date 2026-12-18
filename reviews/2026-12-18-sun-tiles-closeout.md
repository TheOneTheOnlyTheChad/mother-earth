# Sun viewer (tiles and one central viewer): close-out, 18 Dec 2026

18 December 2026 · Claude. Times are SAST (clock readings from the container clock, UTC+2).

**Chad (18 Dec), verbatim:** "GPT’s post-release review is PASS. File the report and zip unchanged. Qualify the background-tab explanation as an inference, retaining both attempts. Proceed with scoped Sun viewer branch retirement, recoverable archives, cleanup, Mac sync and handover. Preserve `sun-isois-proto`, C1 and Unified Workspace. Close the viewer release, carry deferred Sun work, then HOLD."

**Result:** the Sun viewer is live, verified and its release is closed out. Served bytes and pins are unchanged (208 paths, manifest `6800446f…bfff0c`, verifier `76c58a2d…cb86`); every commit after the release merge is records only. **The Sun programme stays open:** S15 (overall Sun close-out) is held for B's disposition, and the deferred items in §7 are carried.

## 0. Delete capability (this session)
- Mac `~/Documents/Mother Earth`: a probe file was created and deleted in `_review/` (about 16:40 SAST); deletion worked with this session's existing grant. `~/Downloads`: one file deleted after a hash match (§4). GPT's folder was read only; `~/mother-earth` was not touched. Trash was not emptied.
- GitHub: `git push --delete` is refused by the workspace proxy (the connection dropped; the ref stayed), as recorded on 17 Dec. Branches were deleted in the GitHub branches page in the built-in browser pane (§3).

## 1. Release boundary
| | |
|---|---|
| Approved served candidate | `31b8784345b0748c7f1baf30fe304e280113008e` (its only parent: main `8bfffe22`) |
| Release merge | `c92b39db1bcd5e061c19521126dd1da82d67be49` (parents `8bfffe22` and the final-review filing head `a447c7a5`), Pages run `50311082613` success 16:03:33–16:05:31 |
| Records after the merge | `6caaf83e` (release §10, live evidence; Pages run `50312929961` success), then this close-out's records commits |
| Manifest in force | `reviews/evidence/2026-12-18-sun-tiles-rc-manifest.json`, **208 paths**, 34,458 B, sha256 `6800446f515242d50582b38038774eda22538c6bdea7ac83a3526750e6fbff0c` (base Moon tiles `c158d77f…a012`; added 2, changed 4, removed 0) |
| Verifier in force | `reviews/evidence/2026-12-18-sun-tiles-rc-live-verify.js`, 25,853 B, sha256 `76c58a2de0f3497dc3dbb7af03962b71d34325effda584d633c905aa2c97cb86` |
| Live verification | Claude, built-in browser: **208/208, manifest_ok true**, 16:05:50–16:06:57, one run, raw result saved (record §10). GPT: audit of that saved result; a fresh bounded six-path hash check with both pins, 16:18:52–16:19:05 (not a new 208-path run) |
| Rollback | `git revert -m 1 c92b39db` on a branch, released only on Chad's Approve line; the Moon tiles pins (`c158d77f…a012` / `0ba4f2b2…079a`) then apply, 206/206. Without a code change: `sun.html?design=full`. |
| Served check at close-out | the manifest tool's `--check` on a clean export of each records commit: "equal: 208 paths; added 2, changed 4, removed 0" |

**GPT post-release review: PASS, no rollback** (`reviews/2026-12-18-sun-tiles-post-release-review-gpt.md`, sha256 `7815a260…1a3f`; evidence zip `reviews/evidence/2026-12-18-sun-tiles-post-release-review-gpt/`, sha256 `17b61b71…15a1`; both equal to his originals; the zip's 16 members pass its own `SHA256SUMS`).

**Evidence qualifications carried (N1 and the download):**
- **Full-page WISPR scroll-load:** the first attempt in a non-fronted tab did not load the still; fronting the tab recovered it without reloading. This is consistent with browser lifecycle or observer timing; the cause was not isolated. The "does not paint frames" wording in the raw notes is an inference. Both attempts are kept; `live-smoke-raw.json` is unchanged.
- **Interrupted key input:** a batched three-press sent one press; single presses then succeeded. Not a proven slider defect.
- **Download:** the in-page download recorded as not landing did land (14:07:43 UTC, byte-identical to `live-verify-raw-pretty.json`). The check ran too early. It corroborates the saved raw result; it was then removed from Downloads (§4).

## 2. Records
- `reviews/2026-12-18-sun-tiles-rc.md` §10 (N1 and download wording) and §11 (post-release and close-out).
- This close-out; the handover `reviews/2026-12-18-handover-sun-tiles-closeout.md` (Project copy `claude/HANDOVER-CURRENT.md`).
- `START-HERE.md` §0, §2, §5, §6 (O18; §6.3d Sun viewer limits; §6.4 Sun row); `HANDOVER.md` pointer; `docs/PROJECT-INDEX.md` Sun row; `docs/concepts/SUN-CHECKLIST.md` rev 4 (S16 done); `STATUS.md`.
- Evidence: `reviews/evidence/2026-12-18-sun-tiles-closeout/` (branch inventories before and after, the archive's restore record and checksums, the Mac and Downloads cleanup log).

## 3. Branches
**Classified before retirement** (fresh `git fetch` of all heads; the clone has full history, not shallow):
| Branch | Tip | Classification |
|---|---|---|
| `sun-tiles-rc` | `a447c7a5` | ancestor of main (second parent of `c92b39db`); 0 commits not in main |
| `sun-layout-assessment` | `ac6b1469` | **not** an ancestor: 7 commits (assessment rev 1 `f4046ae8`, GPT rev 1 review `c168f7e0`, rev 2 `898c79b6`, GPT recheck `cc03de7c`, Chad's D1–D10 `ae3bb7fd`, records `186ddf63`, `ac6b1469`); its tip's records reached main through the candidate `31b87843` |
| `sun-tiles-preview` | `79b3df0b` | **not** an ancestor: 5 commits (preview rev 1 `ad85809d`, rev 2 `552626cb`, `f7d16284`, `65b6e72f`, GPT recheck filed `79b3df0b`); the released bytes and final records reached main through the squash candidate `31b87843` |
| (no branch) superseded RC build | `d4fd554d`, records `7aeb6c99` | never reviewed; force-pushed off `sun-tiles-rc` before review (record §1); still in the container's object store |

**Custody before retirement:** a full-history bundle with all four refs (the three branches and the superseded build, under `refs/preserve/…`), `~/Documents/Mother Earth/_preserved/2026-12-18-sun-branches/sun-branches-2026-12-18.bundle`, 180,288,346 B, sha256 `226f3a84ef942efe4f793c39b4bc44704dbde1a0c91a98302adf8e8bb67a96ff`, with `README-RESTORE.md` (restore steps; sha256 `2d299b20…a59f`) and `SHA256SUMS`. **Recovery verified twice** in fresh repositories, in the container and then on the Mac from the Mac copy:
- `git bundle verify` reports a complete history, and the four refs are at the tips above;
- `git fsck --full` is clean; there are 2,542 commits, and all 17 Sun commits are present;
- sampled earlier-revision files are byte-identical to the originals (assessment rev 1 and rev 2.1, preview rev 1 host, preview record rev 2, a rev 1 screenshot).

The archive is private and never published. Copies: `reviews/evidence/2026-12-18-sun-tiles-closeout/archive-README-RESTORE.md` and `archive-SHA256SUMS`.

**Retired about 16:42 SAST** in the GitHub branches page (built-in browser pane; each page filtered to the one exact branch name before its Delete button was pressed; `git ls-remote` checked after each): `sun-tiles-rc`, `sun-tiles-preview`, `sun-layout-assessment`.

**Kept, untouched:** `sun-isois-proto` `95115389` (deferred B / IS☉IS private prototype; one of O3's seven); both C1 branches (`signals-c1-assessment` `c20defa8`, `signals-c1-build` `b1201089`); the six Unified Workspace branches; the two C13 branches; the other six of O3's seven. **Eighteen branches** after retirement, every kept branch at its before-tip (`branches-before.txt`: 21; `branches-after.txt`: 18).

## 4. Mac and Downloads
**Scope:** the six Sun viewer review packets of this work in `~/Documents/Mother Earth/_review/` (`2026-12-18-sun-layout-assessment`, `-rev2`, `2026-12-18-sun-tiles-preview`, `-rev2`, `2026-12-18-sun-tiles-rc`, `2026-12-18-sun-tiles-release`). The older Sun packets (`sun-additions*`, `sun-ref-*`, `sun-step*`), the private SIGNALS packets and the Unified Workspace packets were not touched.

| | Files | Bytes |
|---|---|---|
| Before | 73 | 1,558,030 |
| Deleted: Git-identical to a blob reachable from main (each rehashed immediately before deletion) | 49 | 1,232,728 |
| Retained in `_review/_retained-2026-12-18-sun-tiles/` (moved, sha256 equal after the move; `SHA256SUMS` and `CLEANUP-LOG.txt` inside) | 24 | 325,302 |
| Packet folders left empty and removed | 6 | – |

Retained, not on main: the packet READMEs and `SHA256SUMS` files, the earlier assessment and preview record texts, the preview rev 1 host, and the review diffs (the earlier texts are also in the bundle). `_review/_to_delete/` was an empty folder Claude had made at 12:42 this session, and was removed. Full list: `reviews/evidence/2026-12-18-sun-tiles-closeout/mac-review-cleanup.md`.

**Downloads:** one file from this work, the release's in-page download (43,844 B, `c9cea4a4…e355`, Git blob `d946697d` = `live-verify-raw-pretty.json` on main), was deleted after the hash check. Nothing else there is newer than this morning.

**Mirror:** a preserve-first sync of `~/Documents/Mother Earth` to final main; the result is in the STATUS addendum and in `_sync-preserved/<stamp>-sun-closeout/SYNC-LOG.txt`.

## 5. Container
Named scratch was removed after the sync: the exports (`/tmp/rc-exp`, `rc-exp2`, `main-exp`, `prev-exp`, `merge-exp`, `rel-exp`, `head-exp`), the restore repo, `/tmp/pk*`, `/tmp/certs`, `/tmp/gz*`, `/mnt/user-data/outputs/sun-*`, the local `sun-*` branches and `refs/preserve/*` (now in the bundle). `/tmp/code-sign` is kept.

## 6. Project (lean)
`claude/START-HERE.md`, `claude/PROJECT-INDEX.md` and `claude/HANDOVER-CURRENT.md` are replaced from Git. The two Sun documents that were working copies for the reviews (`claude/concepts/SUN-LAYOUT-ASSESSMENT.md`, `claude/concepts/SUN-TILES-PREVIEW.md`) are removed: their final texts are on main, and earlier ones are in the bundle and the Mac retained folder. Ten documents remain, as at the Moon close-out (result in the STATUS addendum).

## 7. Carried (unchanged by the close-out)
- **Sun viewer limits:** START-HERE §6.3d:
  - caps: host 13,308 / 14,000 B; supporting modules **24 B** of headroom;
  - the 390 px tile position (2,862 px; jump link at 361 px);
  - idle rendering while the globe stage is hidden (D10, S12);
  - the bounded memory method;
  - the cache window: a still-fresh cached old page stays whole until it is revalidated;
  - the focus body path, emulated only;
  - untested platforms;
  - the N1 and download qualifications.
- **Deferred Sun work** (`docs/concepts/SUN-CHECKLIST.md`):
  - **S9/S11 B** (IS☉IS energetic-particle series): a private prototype on `sun-isois-proto` only. It needs the use question answered, a B release brief, GPT review and Chad's Approve line; the McComas enquiry has had no recorded reply.
  - **S12** idle render pausing (shared with Moon).
  - **S13** real-phone, Safari, screen-reader and hardware-GPU checks.
  - **S14, S14a, S14b** test debt.
  - **S15** overall Sun close-out, **held for B**.
  - Carried findings: F1 (recent prefetch in Reference mode); the ~0.85° longitude offset; `SunGlobe._probe()` in page code; `skycraft-ui` stops on the Moon page (identical on old main).
- **Protections:**
  - SIGNALS closed.
  - C1 public carried as blocked (private preview `504a4ded`, its Worker and private R2 untouched).
  - Unified Workspace paused with its six branches.
  - Moon viewer, SIGNALS viewer, GloTEC and hub 0.6.26 unchanged. No hub, Worker, collector or settings change.
- **Raise, don't act:** the NOAA GOES XRS recheck is **due now (on or after 18 Dec)** as a C1 gate and needs a separate instruction. Organic-soil check around 25 Dec. ATAP after 15 Jan 2027, drafted to Chad first. None is started here.

## 8. Next
**HOLD for Chad's next instruction.** The Sun viewer release is closed; nothing else starts (no B work, no XRS recheck, no Timeline or other feature) without his go.
