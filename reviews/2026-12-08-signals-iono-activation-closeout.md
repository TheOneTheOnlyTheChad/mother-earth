# SIGNALS overview (C0) and §9 ionosphere (C17): release close-out (8 Dec 2026)

Claude · records only. No served file changed. No hub, Pi, travel, provider contact, email, download or capture.

- **Chad (8 Dec), verbatim:** "Go: fully close out the overview and ionosphere releases, cleanup included, and prepare the next-thread handover for F1 focused polish fixes. Read and execute GPT's tailored instructions: `/Users/chadobie/Documents/ChatGPT/Mother Earth/MOTHER-EARTH-CLAUDE-CLOSEOUT-IONOSPHERE-F1-NEXT-2026-12-08.txt`. File GPT's live-smoke review and evidence unchanged from that same folder. Update the release record with its dated PASS and precise testing scope. Complete the preservation-first Mac sync—the mirror still has plan rev 1.2, while main has rev 1.5/checklist 99. Keep the tooling issues, sound-test debt and privacy decisions named and unresolved. Finish with the cleanup report and one complete opening block for the next thread. It must orient and hold; F1 starts on my go."
- **Instructions followed:** GPT's close-out file (Mac `~/Documents/ChatGPT/Mother Earth/`), read in full.
- **Handover:** `reviews/2026-12-08-signals-handover-ionosphere-to-f1.md` (Project `claude/HANDOVER-SIGNALS-IONOSPHERE-TO-F1.md`).

## 1. Identities (rechecked 8 Dec)
| | Overview (C0) | Ionosphere activation (C17) |
|---|---|---|
| Approved RC head | `2953308` (`295330830de7c8c2684d54e3cc0408455390c9ef`) | `aed762711d8ca2c654236139d75e94334600ab70` |
| Manifest payload | `19374f7` (`19374f74f3179fbf2a3027361c2bb89b48476568`) | `35bf378ab8e82b2e58321dc117d0a8d14fbe2989` |
| Merge (tree = RC head) | `66d8d11` | `dd93a331b0544a72101ee84cfac4136084ba4c48` |
| Records after merge | `48ac68e` | `32da27b` (`32da27b0b855788fd7af8680978e52678542dc34`) |
| Manifest | 159 paths, `5a24a022…11dc` (historical) | **162 paths, `756b72ab766634a7f06d01b99b016494e6715e984c54efe570ec8d80c615a965` (in force)** |
| Verifier | historical | `b51e76b752c72d857e737564385ff16ab1017c1f558ecf230e618bc858305a52` |
| Claude live run | `manifest_ok` true, 159/159, 11:45:32–11:46:26 SAST | `manifest_ok` true, **162/162, 17:24:29–17:25:26 SAST** |
| GPT live smoke | none for the 66-mark release | **PASS, 8 Dec** (scope in §2) |

- `git ls-remote origin main` before this commit: `32da27b0b855788fd7af8680978e52678542dc34`.
- Hub 0.6.25, read only, untouched. Rollback for the activation: `git revert -m 1 dd93a33`.
- **Served files unchanged by this close-out** (bytes, sha256 at main):
  - `signals.html` 114,437, `57b235a8…02ca`;
  - `sources.html` 242,292, `f4e7c4e1…9ccd` (Sources verified unchanged since the release);
  - `signals-overview.js` 13,432, `eb07dee9…82a5`;
  - `signals-iono.js` 6,189, `87df399d…0ede`;
  - `assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp` 19,256, `6f36e687…f4f6`;
  - `assets/signals/ionosphere/SOURCE.json` 2,434, `0c673d1b…0b9a`.
- Ionosphere-404 expectations belong only to the historical disabled manifests (159 and earlier).

## 2. GPT live smoke, filed unchanged
- `reviews/2026-12-08-signals-iono-activation-live-smoke-gpt.md`: 4,034 B, sha256 `1e646ded1b323b5b632aef6e65fe42ca340ec9bc228eeb5c13c5e42a04154dcb`, equal to the Mac original `SIGNALS-IONOSPHERE-LIVE-SMOKE-2026-12-08.md`.
- `reviews/evidence/2026-12-08-signals-iono-activation-live-smoke-gpt/SIGNALS-IONOSPHERE-LIVE-SMOKE-EVIDENCE-2026-12-08.zip`: 18,797 B, sha256 `466745bfae9495f2dd509e0a6e87bc81cbbbd1bf0e88abe8ac34d7047c29b1df`, equal to the Mac original; its MANIFEST 7/7; nothing private inside.
- **Verdict: PASS.** Checked: the manifest and verifier SHA pins first; the six release paths (7/7 selected responses); the focused UI (before Open; Open at 900×600 with five SVG groups; labels toggle; overview 67 marks, 42 rows, one link; at 390 px width 390 with the table in a 358 px container; ten labels).
- **Not covered:** all 162 production paths run independently by GPT (Claude's 162/162 stands); a full regression; Safari, phones, VoiceOver, real bfcache; compressed transfer sizes.
- The release record's Limits line now states this PASS and scope.

## 3. Records updated (this commit)
- Release record (ionosphere): GPT live smoke PASS with scope; cleanup and handover pointers.
- Release record (overview): close-out section (identities; superseded served state; smoke scope; branch).
- `REGISTER.md`: ionosphere entry marked live (merge `dd93a33`, with a Released line; conditions unchanged); overview entry marked live (merge `66d8d11`; ionosphere row with `dd93a33`).
- Checklist **rev 100** (I-f, I-f2, I-g, I-i done; I-j live smoke; N7 and the §9 ionosphere row done; new block Q0–Q6).
- Completion plan **rev 1.6** (C0 and C17 done; F1 next on Chad's go; T1–T3 tooling notes; eleven merged branches; in-force 162/162; release boundary uses `check-activated`).
- `STATUS.md`, `START-HERE.md`, `HANDOVER.md` (Signals pointers).
- Master spec unchanged. C0 and C17 are complete; **the rest of Signals is not**.

## 4. Carried items (named; none resolved here)
- **Privacy, Chad's decision (unresolved):**
  1. GPT's 6 Dec ionosphere assessment review and its evidence zip (public on main) contain the enquiry text and the two provider contact addresses.
  2. `REGISTER.md`, and copies in three evidence archives, contain Chad's own Gmail address in the GFW access line.
  - `check-activated` reports both as pre-existing, by path and count only. Nothing was redacted; no history was rewritten.
- **T1:** the overview CLI is a silent no-op on macOS symlinked temp paths. File `phase1/signals/build_overview.mjs`: its entry guard compares `process.argv[1]` with `fileURLToPath(import.meta.url)`, which differ through a symlink (for example `/var` → `/private/var`). Workaround: run it from canonical, non-symlinked paths.
- **T2:** `phase1/signals/release_manifest.mjs`'s progress message omits the ionosphere folder; coverage is correct (the 162-path manifest lists it).
- **T3:** the sound suite shows the same 12 failures on main and on the candidate: 1c (catalogue controls list), 9 "PNG not an image", 9 "PNG wrong size", 9 "PNG decodes to other codes", 9 "PNG holds reserved code 200", 10a, 10c, 10d, 10e, 11c, 11d, 13f. Cause not established.
- **Verification gaps:** Safari, phones, VoiceOver, real bfcache, compressed transfer sizes (plan V1–V4).
- **Hub:** per GPT's triage (`reviews/2026-12-08-hub-status-readonly-triage-gpt.md`), the hub ships degraded rows in `/status`; no root cause beyond the Mac ships connect timeout is claimed. OpenSky pause stands. No hub, Pi or travel work. Receiver capture cancelled; it does not restart without a new go.
- **Email:** future emails are drafts shown to Chad first, sent only on his explicit send instruction. No provider follow-up without him.

## 5. Cleanup
### Branches
- Eleven branches proven merged into `32da27b` (`git merge-base --is-ancestor`): `signals-gw-g8`, `signals-iono-activate`, `signals-overview-assess`, `signals-overview-rc`, `signals-overview-ui`, `signals-radio-assess`, `signals-radio-rc`, `signals-radio-ui`, `signals-radioastro-assess`, `signals-radioastro-rc`, `signals-radioastro-ui`.
- **Not deleted (exception):** `git push --delete` got a 403 from the session's proxy; the API route was refused by a safety check. No other route was tried. **For Chad to delete** (GitHub → Branches).
- Kept (unique work): `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `earth-from-space-stage-d-docs-r2`, `sun-isois-proto`, `widths-preview-rc`.

### Container
- 31 private inputs verified byte-equal to their Mac originals (the 32nd staged file was the magnetic SHA256SUMS list), then removed, with scratch, `/tmp` work dirs, outputs, the `wt-main` worktree and the local servers: about 2.33 GB (2,330,076 KB) measured before removal. A filesystem-wide search found no private file left.
- Remaining: the repository (clean tree after this commit), `/home/claude/spike` (pngjs test helper), Chad's upload `8839613d-attachment.txt`.

### Mac project folder (`~/Documents/Mother Earth`; delete access granted by Chad for this folder and Downloads)
- **Review packets removed after verification:** seven 8 Dec packets (`signals-iono-activation-preview`, `-preview-r1`, `-preview-r2`, `-rc`, `signals-overview-rc`, `signals-overview-ui-preview`, `-ui-preview-r1`; 119 files) and their four `.tgz` copies. Every file was checked by sha256 against the blobs of the 32 commits of this workstream: 103 present in git; the 16 others were 4 packet READMEs, 4 generated diffs and 8 Chromium screenshots.
  - **Kept:** the 8 screenshots (`screens-PRIVATE`), copied first and compared byte for byte, now in `_review/2026-12-08-signals-screens-PRIVATE/` with SHA256SUMS and a README. READMEs and diffs are regenerable from git.
  - Freed in `_review/`: 8,020 KB.
- `_to_delete/overview-release-sync.tgz` removed (an archive of the earlier sync). `_to_delete/` is now empty.
- **`_sync-preserved/`: nothing pruned.** All 97 preserved files (16 tags, 5,208 KB) were hashed: none equals any version of its path in git history, and none duplicates another. All are unique, so all are kept.
- Kept: the 6 Dec PRIVATE ionosphere packets (provenance) and the Sun packets (another programme).
- Folder total after cleanup: 3,078,168 KB.
- GPT's reviewer originals (`~/Documents/ChatGPT/Mother Earth/`) untouched.

### Downloads (3.7 GB)
- Eight Mother Earth-looking files checked for a retained copy in the project folder; **none has one**, so none was deleted: `organic_soil_emissions_1km_v1_0_1.zip`, `organic_soil_cover_percent_1km.tif`, `tabular_data_v1_0_1.zip`, `license_and_attribution.md`, `MotherEarth-signature-A@2x.png`, `s41586-021-04275-8.pdf`, `dawn-patrol.zip`, `dawn-patrol-r2.zip`. Everything else is personal or another project's and untouched. Trash was not emptied.

### Mac mirror sync and Project
- Reported in the handover §9 (done after this commit, preserve-first).
