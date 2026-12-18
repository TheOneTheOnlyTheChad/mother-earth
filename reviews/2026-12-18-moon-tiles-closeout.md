# Moon viewer (tiles and one central viewer): close-out, 18 Dec 2026

18 December 2026 · Claude. Times are SAST (clock readings from the container clock, UTC+2).

**Chad (18 Dec), verbatim:** "GPT’s post-release review is PASS. File his review and evidence unchanged, then complete Moon records, scoped cleanup, preserve-first Mac sync and handover. Preserve and verify recovery of unique assessment/preview history before retiring Moon branches. Keep served bytes and pins unchanged; preserve C1 and Unified Workspace protections and carry the texture finding, availability observations and existing limits. Return final main, branch inventory and measured cleanup results. Close Moon fully, then we’ll tackle the Sun layout assessment."

**Result:** the Moon viewer is live, verified and closed out. Served bytes and pins are unchanged (206 paths, manifest `c158d77f…a012`, verifier `0ba4f2b2…079a`); every commit after the release merge is records only.

## 0. Delete capability (this session)
- Mac `~/Documents/Mother Earth`: a probe file was created and deleted in `_review/` (about 11:15 SAST); deletion worked with this session's existing grant. No other folder was probed. GPT's folder and `~/mother-earth` were read only (GPT's) or not touched. Trash was not emptied.
- GitHub: `git push --delete` is refused by the workspace proxy (HTTP 403), as recorded on 17 Dec. Branches were deleted in the GitHub branches page in the built-in browser pane (§3).

## 1. Release boundary
| | |
|---|---|
| Approved served candidate | `0f40780dcc0fff0b7a3a7bbd199ee4179e341dad` |
| Release merge | `ea84d3119f96ce3f36910208a115f428c2055ef2` (parents `44a5f9ea`, RC head `455e3122`), Pages run `50254895802` success 10:14:09–10:15:37 |
| Records after the merge | `6716f54c` (release §10, live evidence; Pages run `50256131579` success), `e8cd2dee` (GPT's post-release review filed), then this close-out's records commits |
| Manifest in force | `reviews/evidence/2026-12-18-moon-tiles-rc-manifest.json`, **206 paths**, 34,260 B, sha256 `c158d77f22fca9848d58634df0b409a90e9e2dc6bdb7a927816c361ca070a012` (base SIGNALS tiles `d9e7780b…2cc`; added 2, changed 5, removed 0) |
| Verifier in force | `reviews/evidence/2026-12-18-moon-tiles-rc-live-verify.js`, 25,675 B, sha256 `0ba4f2b2e738b99d9b27247ce3d8743922ecd61533b5392bd71e3f4b6d4d079a` |
| Rollback | `git revert -m 1 ea84d311` on a branch, released only on Chad's Approve line; the SIGNALS tiles pins (`d9e7780b…2cc` / `3ac4d1c6…eadfef`, 204/204) then apply. Without a code change: `moon.html?design=full`. |
| Served check at close-out | the manifest tool's `--check` on a clean export of each records commit: "equal: 206 paths; added 2, changed 5, removed 0" |

**GPT post-release review: PASS, no rollback** (`reviews/2026-12-18-moon-tiles-post-release-review-gpt.md`, sha256 `8337f98d…35bb9`; evidence zip `reviews/evidence/2026-12-18-moon-tiles-post-release-review-gpt/` sha256 `e99ef889…e031`; both equal to his originals; the zip's 19 listed members pass its own `SHA256SUMS.txt`).

**Availability observations (carried, as GPT qualified them):** Claude's pinned run 1 gave 205/206 (HTTP 503 on the unchanged humpback grid PNG, recovered on refetch) and run 2 206/206. GPT's independent direct-HTTPS passes gave 205/206 (503 on `assets/signals/gw/gw150914-grid-L1.png`, recovered) and 204/206 (20 s timeouts on the blue-whale and humpback FLACs, recovered in a targeted 2/2 check). Every path matched in at least one fresh full-pass response: composed coverage, not an uninterrupted run. All failing paths are unchanged SIGNALS files (Git blobs equal to pre-release main). No cause is asserted, and this is not treated as a Moon regression. **Evidence qualification carried:** Claude's run-1 raw report was not saved; run 2's per-file rows were written from the manifest with eleven live spot checks and are expected-derived evidence, never to be relabelled as a raw trace.

## 2. Records
- `reviews/2026-12-18-moon-tiles-rc.md` §11 (post-release and close-out).
- This close-out; the handover `reviews/2026-12-18-handover-moon-tiles-closeout.md` (Project copy `claude/HANDOVER-CURRENT.md`).
- `START-HERE.md` §0, §2, §5, §6 (O17; §6.3c Moon viewer limits; §6.4 Moon row); `HANDOVER.md` pointer; `docs/PROJECT-INDEX.md` Moon row; `STATUS.md`.
- Evidence: `reviews/evidence/2026-12-18-moon-tiles-closeout/` (branch inventories before and after, the archive's restore record, the Mac cleanup log).

## 3. Branches
**Classified before retirement** (fresh `git fetch` of all heads, full history after `--unshallow`):
| Branch | Tip | Classification |
|---|---|---|
| `moon-tiles-rc` | `455e3122` | ancestor of main (second parent of `ea84d311`); 0 commits not in main |
| `moon-layout-assessment` | `258f1064` | **not** an ancestor: 5 commits (assessment rev 1 `3edc0bcf`, `718806b8`; rev 2 `5d728dd6`, `ddeead98`; rev 2.1 `258f1064`) with earlier revisions of the assessment and filed reviews; its tip's final texts are on main (rev 2.1 blob `cf2c3f3f` at `docs/concepts/MOON-LAYOUT-ASSESSMENT.md`) |
| `moon-tiles-preview` | `ccb32545` | **not** an ancestor: 4 commits (preview rev 1 `eac1aea1`, rev 2 `5878ee5c`, rev 3 `a7a1ef48`, filing `ccb32545`) with earlier host code, tests and records; the released bytes and final records reached main through the squash candidate `0f40780d` |

**Custody before retirement:** a full-history bundle of the three branches, `~/Documents/Mother Earth/_preserved/2026-12-18-moon-branches/moon-branches-2026-12-18.bundle`, 178,706,890 B, sha256 `048298daf9b784b1e0ab0f43184658dfef7d00a30b1867e03b626de9051a1041`, with `README-RESTORE.md` (restore steps) and `SHA256SUMS`. A first bundle made from a shallow clone failed its recovery test (missing parent objects); it was replaced after `git fetch --unshallow`. **Recovery verified twice** into fresh repositories (container, then on the Mac from the Mac copy): `git bundle verify` "complete history"; three refs at the tips above; `git fsck --full` clean; 2,529 commits; all 12 Moon commits present; sampled earlier-revision files byte-identical to the originals. Private, never published.

**Retired 11:14 SAST** in the GitHub branches page (built-in browser pane): `moon-tiles-rc`, `moon-tiles-preview`, `moon-layout-assessment`.

**Kept, untouched:** the older paused Moon proof `uw-stage2b-moon` `739f456c` and the other five Unified Workspace branches; both C1 branches (`signals-c1-assessment` `c20defa8`, `signals-c1-build` `b1201089`); the two C13 branches; O3's seven. **Eighteen branches** after retirement, listed in `reviews/evidence/2026-12-18-moon-tiles-closeout/branches-after.txt` (21 before).

## 4. Mac and Downloads
**Scope:** the seven Moon review packets of this work in `~/Documents/Mother Earth/_review/` (`2026-12-17-moon-layout-assessment`, `2026-12-18-moon-layout-assessment-rev2`, `2026-12-18-moon-tiles-preview`, `-rev2`, `-rev3`, `2026-12-18-moon-tiles-rc`, `2026-12-18-moon-tiles-release`). The 14 Dec Unified Workspace `stage2b-moon` packets are protected and were not touched.
| | Files | Bytes |
|---|---|---|
| Before | 28 | 5,134,545 |
| Deleted: Git-identical to a blob reachable from main (each rehashed immediately before deletion) | 5 | 130,392 |
| Retained in `_review/_retained-2026-12-18-moon-tiles/` (moved, sha256 equal after the move; `SHA256SUMS` inside) | 23 | 5,004,153 |
| Packet folders left empty and removed | 7 | – |

Deleted (blob, path): `2644a49d` RC record (pre-§9), `696ab547` verifier, `723d9e50` manifest, `c3c04454` preview record rev 3, `8cc1659b` preview record as carried to main. Retained, not on main: packet READMEs and `SHA256SUMS` files, served-diff patches, Claude's evidence zips (preview, rev 2, rev 3, RC), the release packet zip (`2e01dd1a…`, which GPT cited), and the rev 1 and rev 2 assessment and preview record texts (also in the bundle). Nothing in GPT's folder was moved or changed.

**Downloads:** nothing from this work (no files newer than the 17 Dec close-out); untouched.

**Mirror:** preserve-first sync of `~/Documents/Mother Earth` to final main; result in the STATUS addendum and `_sync-preserved/<stamp>-moon-closeout/SYNC-LOG.txt`.

## 5. Container
Named scratch removed after the sync (`/mnt/user-data/outputs/mt-release`, `/mnt/user-data/outputs/moon-preserve`, `/mnt/user-data/outputs/moon-sync`, the temporary recovery repositories, `/tmp/mt-rel-exp`). `/tmp/code-sign` kept. The clone is full history.

## 6. Project (lean)
`claude/concepts/MOON-LAYOUT-ASSESSMENT.md` (the rev 2 text of `ddeead98`, blob `886e07cb`, superseded on main by rev 2.1) is removed; its text is in the bundle and in the Mac retained folder. `claude/START-HERE.md`, `claude/PROJECT-INDEX.md` and `claude/HANDOVER-CURRENT.md` are replaced from Git. Ten documents remain, as at the SIGNALS tiles close-out.

## 7. Carried (unchanged by the close-out)
- **Texture count, separate finding:** 1 → 9 → 17 per full map cycle in the headless comparison, also on exact old main; real-device impact unproven; untriaged; Chad's separate decision.
- **Moon viewer limits:** START-HERE §6.3c (caps and the 173 B host headroom; phone tile position; 900 px globe size; idle render loop; untested platforms; carried suites and findings).
- **Protections:** SIGNALS closed; C1 public carried as blocked (private preview `504a4ded`, Worker and private R2 untouched); Unified Workspace paused with its six branches; GloTEC and hub 0.6.26 unchanged. No hub, Worker, collector or settings change.
- **Raise, don't act:** the NOAA GOES XRS recheck is **due now (on or after 18 Dec)** as a C1 gate; organic-soil check around 25 Dec; ATAP after 15 Jan 2027, drafted to Chad first.

## 8. Next
**Chad (18 Dec): Sun next**, as its own bounded docs-only layout assessment for GPT, informed by the current Sun page rather than assuming the Moon host transfers unchanged. Nothing starts until Chad's go.
