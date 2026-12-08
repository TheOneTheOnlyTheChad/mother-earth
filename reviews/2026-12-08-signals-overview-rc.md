# SIGNALS shared overview "Timescales at a glance": release candidate, for GPT's final review

8 Dec 2026 · Claude. Times are UTC unless marked SAST.

## 1. Identity and authority
- **Chad (8 Dec):** "GPT's focused recheck PASS is for `19b6c95…`. File the review and evidence unchanged. Go: prepare the overview release candidate, preserving the reviewed served bytes. Include REGISTER, the extended manifest, pinned verifier, local integrity/negative-control evidence and private ionosphere-exclusion checks. Return the exact RC head for final review; no release yet. … Keep ionosphere disabled in this overview RC."
- **GPT's r1 recheck** (PASS) is filed unchanged:
  - `reviews/2026-12-08-signals-overview-preview-r1-recheck-gpt.md` (`e5d94b76…9f34`);
  - evidence `reviews/evidence/2026-12-08-signals-overview-preview-r1-recheck-gpt/` (zip `c21ac198…7404`, MANIFEST 49/49).
- **Branch `signals-overview-rc`**, from the reviewed preview head `19b6c95` (on main `bdcea3b`):
  - **Candidate (named in the manifest): `19374f74f3179fbf2a3027361c2bb89b48476568`.** It adds the filed recheck, the REGISTER row, the manifest-script note and the test's 0g allow-list for release records.
  - **RC head:** the records commit that follows (this file, the manifest, the verifier and the evidence).
- Not merged, not deployed. No hub change, download, provider contact or deletion. Production needs Chad's own `Approve:` line naming the exact candidate.

## 2. Served bytes: identical to the reviewed payload
| Path | Bytes | sha256 | Same blob as the reviewed `5a1884a` |
|---|---|---|---|
| `signals.html` (changed) | 100,395 | `fcc2d11ca203ddcd2e819bc6f1191505de4c910208b39aa847cca6abb8d06c39` | yes |
| `signals-overview.js` (added) | 13,312 | `fc0976d795f219243a0525f3474bdb2f7af8a9c8fe1ef3a588c0066fe56ddddf` | yes |

- Every other served path is unchanged against main `bdcea3b`.
- `git diff 5a1884a 19374f7` touches only `reviews/`, `REGISTER.md` and `phase1/`.
- Sizes are within Chad's caps: module and first Open 13,312 ≤ 13,500; `signals.html` growth 15,902 ≤ 16,000; `signals.css` 0.

## 3. REGISTER
- **New row:** "Derived summary (no new source) — SIGNALS shared overview". It records that there is no new source, that every value is derived from the released sections' own rows, the sizes, what is not shown (ionosphere held; no receiver data), the limits, a rebuild-on-change cadence, and that commercial use is not applicable.

## 4. Served-file manifest and verifier
- Written from a clean `git archive` export of `19374f7`, with the in-force G8 manifest as base (`reviews/evidence/2026-12-07-signals-gw-g8-rc-manifest.json`, `844683cb…0100`, 158 paths). The script note names the overview.
- **`reviews/evidence/2026-12-08-signals-overview-rc-manifest.json`: 159 paths, 25,833 B, sha256 `5a24a022482fbd84dd393021f43f6b149d15d925e04983328b2f8ab79c3011dc`.**
  - Added 1 (`signals-overview.js`), changed 1 (`signals.html`, `97428246…642e` → `fcc2d11c…6c39`), removed 0.
  - `--check`: equal.
- **Verifier: `reviews/evidence/2026-12-08-signals-overview-rc-live-verify.js`, 20,264 B, sha256 `d7ddeecfdabc60215534a6474575a2fd2334ca20ea65b1b3b7e21314ceb0ba17`.**
- **Local run** (09:21:37 UTC, 11:21:37 SAST): a copy with only `SITE` pointed at a local server of the export gives `manifest_ok` true, **159/159**.
- **Negative control** (09:21:38): one byte of `signals.html` flipped in transit gives **158/159**, with exactly `signals.html` bad.
- **After an approved release:** check the live manifest sha first, then run this verifier unchanged and detached. **Pass = `manifest_ok` true and 159/159.** Until then the G8 manifest and verifier stay in force.

## 5. Ionosphere stays disabled (private inputs staged, used, then removed)
- The nine private files were staged from the Mac `_source-data/signals-ionosphere/`:
  - their checksums matched the retained lists;
  - they were removed from the container afterwards (a search finds none);
  - nothing private is committed.
- **`build_iono.py check-disabled`** on `git archive 19374f7`, with the nine private hashes and `--forbid-pixels` on the A1 PNG: **passes** (`{"disabled": true, "blobs_scanned": 6401, "archive_members": 2963, "forbidden_sha256": 9, "images_pixel_compared": 0, "allowed_synthetic": 4}`).
- **Negative control:** a re-encoded A1 added to the tree **fails**, "pixel-identical to the private source image".
- **`signals-iono-disabled`** at `19374f7`, with the private pixel reference: **10/10**.
- The overview block names no ionosphere term (suite check 1e). **SANSA's permission (8 Dec) does not change this candidate.** Activation remains its own candidate (`docs/concepts/SIGNALS-COMPLETION-PLAN.md`, C17).

## 6. Tests
- **At the candidate:** `signals-overview-ui` **44/44** (log in `reviews/evidence/2026-12-08-signals-overview-rc/`). The 0g allow-list now admits the release records (REGISTER, manifest script, RC evidence) and nothing else.
- **Reused, because the served bytes are identical:**
  - the r1 evidence at `5a1884a`: 18/18 breaks fail the suite; `signals-ui` 66/66; public `signals-iono-disabled` 10/10;
  - GPT's r1 independent probes.
- **Not run, with reasons:**
  - `signals-nav`: the header, menu, tabs and `signals.css` are unchanged.
  - Other section suites: their modules and assets are unchanged.
- **Carried limits:** Chromium only. No Safari, phones, VoiceOver, real bfcache or hidden lifecycle, slow network or compressed-transfer measurement (V1–V4). No GPT live smoke is claimed.

## 7. Release plan (only on Chad's own Approve line naming ~~`19374f7…`~~ the RC head to merge, `295330830de7c8c2684d54e3cc0408455390c9ef`, and the manifest payload `19374f74f3179fbf2a3027361c2bb89b48476568`)
*Corrected at close-out, 8 Dec, per GPT's final RC review §1. As first written this named only the payload, but the branch merged is the RC head. Chad's Approve line named both. Released as merge `66d8d11`: `reviews/2026-12-08-signals-overview-release-record.md`.*
1. Merge `signals-overview-rc` into main with `--no-ff`. The merge tree must equal the RC head's tree; the served files are those of the candidate.
2. Push; wait for Pages.
3. Live: check the manifest sha first, then run the pinned verifier unchanged and detached. Pass = `manifest_ok` true and 159/159. Then check that the three ionosphere paths return 404, and read hub `/status` without changing anything.
4. Records-only follow-up: the release record, STATUS, START-HERE and the checklist. Rollback: `git revert -m 1 <merge>`.
