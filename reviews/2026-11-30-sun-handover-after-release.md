# Mother Earth: next-thread handover after the first Sun release (Sun additions assessment)

30 Nov 2026 · Claude · records only. Times: UTC clock readings or labelled commit times (SAST = UTC + 2). The main sha that carries this file is "this commit"; see `git log -1 -- reviews/2026-11-30-sun-handover-after-release.md`.

**Bottom line:** the Sun reference globe and Parker measurements are live and verified (merge `6e2e41a` of `9dac16c`; 68/68 at release and again at close-out). **The overall Sun close-out is held.** The next thread reads in, reports readiness, and then **continues straight into the authorised assessment of three optional additions without asking for another routine go**. GPT's own handover is filed unchanged and governs the assessment's scope: `reviews/2026-11-30-sun-additions-next-thread-handover-gpt.md` (sha256 `57848b24fb5ba6aff7fcca2332b263221b5e909b6b53aae3c09e851062ca4d8c`). This file adds the state, evidence, tools and setup around it.

## 1. Roles and talk style

- **Roles:** Chad owns the project, chooses scope and approves production. Claude implements, tests and prepares candidates, deploys only after approval, verifies and keeps the records. GPT reviews independently and is spec partner. **GPT's suggested lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro".
  - Bottom line first.
  - SAST for times he reads; science bin times stay in UTC, labelled.
  - No apologies.
  - Warn early about long runs, and say when he must be at the Mac.
- **Records:** every time is a clock reading or a labelled commit time.
- **Housekeeping:**
  - Delete fully merged branches without asking; use the GitHub branches page in the browser pane, since the proxy refuses deletes.
  - File GPT reviews unchanged in `reviews/`, with a sha check against the Mac copy in `~/Documents/ChatGPT/Mother Earth/`.
  - Preserve before overwriting Mac copies (`_sync-preserved/<UTC>/<path>`).

## 2. Main, release, live state and evidence

| | |
|---|---|
| Main at hand-over | this commit (records only). It follows `f05092d`, `33a703f` and `729fb2c`, which are also records only. **Recheck with `git ls-remote origin main`**: HEAD can move |
| Release merge | `6e2e41abe0940d710c83548dfc369b766fb33086`, pushed 15:57:42 UTC; tree equals candidate `9dac16c653d23c032f1cc79d5ea447c4867538b4` (reviewed = approved = merged tree) |
| Main before release | `a7bb315b6bc119ee245efc31fa5a025a8c8ff191` |
| Served comparison in force | `reviews/evidence/2026-11-30-sun-ref-manifest.json`, 68 files, sha256 `ca098af3b4c5c4242c2e002bb111d45bb9b81715b8e84a7f208b708eb506458c` |
| Pinned verifier | `reviews/evidence/2026-11-30-sun-ref-rc-live-verify-9dac16c.js`, sha256 `b456884ce64e62dabfec01cae45a45071a28a1763e73245050ed857f191d1dec` |
| Live checks | First run 16:03:40 UTC: 67/68 (`tides-model.js` gave a 503 during a rebuild). Rerun 16:05:47–16:06:13: 68/68. Close-out check 16:32:10–16:32:45: manifest sha first, then 68/68 per file (status, bytes, sha), plus the verifier 68/68. Files: `reviews/evidence/2026-11-30-sun-ref-live-verification.json`, `reviews/evidence/2026-11-30-sun-ref-closeout-served-check.json` |
| GPT live check | PASS (`reviews/2026-11-30-sun-live-release-check-gpt.md`, `4a71d7e3…ec8e`). GPT read the evidence and the live UI; it did not rerun the 68 fetches or the suites |
| Hub | 0.6.25, untouched (`/status` at 16:32:50 UTC) |
| Rollback | `git revert -m 1 6e2e41a`, on Chad's authority, reviewed against later main |
| Release record | `reviews/2026-11-30-sun-release-record.md` (identities, approvals, checks, carried limits) |

## 3. Reading order

1. `START-HERE.md`: §1 live line, the Sun pointer, §2 standing rules, §3 copies and sync, §9 close-out checklist, lessons.
2. `STATUS.md`, newest entries (30 Nov).
3. This file.
4. GPT's handover, `reviews/2026-11-30-sun-additions-next-thread-handover-gpt.md`, unchanged.
5. The brief, `docs/concepts/SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30.md` (sha `f3baa85c53571dde068dda667ae28cbc691038c7f368830b4f26fa7d46107f4f`). Read it in full.
6. `docs/concepts/SUN-CHECKLIST.md` rev 1.
7. `reviews/2026-11-30-sun-release-record.md`.
8. Background as needed:
   - the unchanged spec `docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md`;
   - `docs/concepts/SUN-SCOPE-AND-SEQUENCE.md`;
   - `docs/concepts/SUN-STEP2-VALIDATION-AND-PROPOSAL.md` rev 2;
   - `docs/concepts/SUN-PARKER-DATA-ASSESSMENT.md` rev 2.1;
   - GPT's release review `reviews/2026-11-30-sun-ref-ui-release-rc-gpt-review.md`.

## 4. Decisions and permissions in force

- **Release:** Chad's Accept and Approve lines (quoted in the release record §2) are used up by this release. They authorise nothing further.
- **D9:** the SDO Rule 9 notice was sent by Chad, 12:37:11 UTC. No reply is required.
- **Hold the overall Sun close-out** (Chad, 30 Nov, via the relay).
- **Authorised now:** three separate bounded feasibility assessments.
  - **A. Radial proton temperature:** COHO `protonTemp`; reuse the retained CSV.
  - **B. IS☉IS:** one exact public calibrated series.
  - **C. WISPR:** encounter stills or clip; metadata first.
  - Docs and small checkpointed samples only, per file. The output is three findings plus a bounded recommendation, for GPT's review.
- **Not authorised:** a build, merge, deployment, hub job, bulk acquisition, spending, an account or toolkit request, or provider contact. The released manifest stays unchanged.
- **Animals follows Sun:**
  - The assessment card comes first, then the IWC-only whale summary.
  - Chris and Cape Vidal do not block it.
  - Then the control-centre tidy.

## 5. Unresolved findings and carried limits

All of this is accepted and carried, not resolved (release record §4):

- **Reference picture:**
  - one date per instrument;
  - EUVI at level 0.5, bias removed only;
  - display normalisation;
  - registration checked only as single overall shifts;
  - about 5.4% unsampled near the poles (drawn plain), with texel steps;
  - plage 1489 not located.
- **Parker:**
  - the cause of the 97-row SPC gap is unknown;
  - partial-hour support comes from sampled records only;
  - the restart was not sampled;
  - temperature is not shown (now under assessment A);
  - a ~0.85° position-longitude offset against SPDF is unexplained.
- **Platform:**
  - idle render pausing deferred;
  - no real-phone, Safari, screen-reader or hardware-GPU check;
  - `SunGlobe._probe()` remains in page code.
- **Tests:**
  - Two stale Animals tamper definitions (`tl-script-edited`, `mh-sources-section-edited`) fail to apply, identically on main.
  - Baseline exceptions are unchanged.

## 6. Checklist status

From `docs/concepts/SUN-CHECKLIST.md` rev 1:

| Status | Items |
|---|---|
| Done | S0–S6 (the release is live) |
| Closed | S7 (Sky and Tides unchanged) |
| Remaining, authorised for assessment only | S8 A, S9 B, S10 C |
| Remaining | S11 (a build or release of any addition needs Chad's choice, a go, review and his Approve line) |
| Deferred | S12–S14 |
| Held | S15 (the overall Sun close-out) |

## 7. Access and tools

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread:**
- **Mac** (`mcp__remote-devices__*`):
  - `device_bash` sees `~/mnt/Documents--Mother Earth`, `~/mnt/Documents--ChatGPT--Mother Earth` (GPT's folder; read only by convention) and `~/mnt/Downloads`.
  - `device_stage_files` and `device_commit_files` move files between the Mac and the container. `device_commit_files` **re-encodes PNG and JPEG files**, so send images inside a tgz.
  - Delete permission is per session: `device_request_delete_permission` with the exact roots from `get_device_info`.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, preferred):
  - GitHub is signed in. Use the branches page for deletes.
  - The pane reaches github.io, raw.githubusercontent.com, CDAWeb, SSC and JHUAPL; the container cannot.
- **Chrome extension:** GPT used it. Check `list_connected_browsers` first.
- **Cloudflare:** the hub's `/status` is public. The Cloudflare tools are deferred (via ToolSearch); not needed for the assessment.
- **Container:**
  - Push to GitHub goes through the proxy with git.
  - The proxy refuses `gh` API writes and `git push --delete`.
  - Use `git fetch --unshallow` before any Animals history check.
- **Project tool:** `claude/` copies of this handover (`claude/HANDOVER-SUN.md`), the checklist, the brief, GPT's handover and the release record. The repo copies are authoritative.

## 8. Fresh-container test setup and baseline exceptions

Only needed if a test is run. The assessment itself needs none.

- **Setup:**
  - `git clone` the repo, then `git fetch --unshallow`.
  - Node tools: `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`, with Playwright Chromium under SwiftShader.
  - Static servers: 8899 serves the repo; 8897 (frozen tree) and 8898 (main) are used by some suites. Run `nature-context-ui` alone (it serves 8898 itself) and `osmc-reliability-ui` alone (it needs 8897/8898 free).
  - Build `/home/claude/fixtures/orbital.csv` with `phase1/orbital-fixture.build.mjs` before `mobile-pass`.
  - Moon suites need retained inputs staged from the Mac `_source-data/` (`LOLA_SRC` and the 12b lolardr).
- **Sun suites:**
  - `phase1/sun-reference-ui.test.cjs`: 120 checks.
  - `phase1/parker-data-ui.test.cjs`: 43 checks.
  - Breaks via `phase1/sunref/run_breaks.sh` (`ONLY=` to choose).
  - Builders: `phase1/sunref/build_sun_reference_2012.py --check`, `build_parker_coho.py`, `test_builders.py` (14 cases).
- **Baseline exceptions, identical on main:**
  - `timeline-mixed-assets` 16/2;
  - `kept-ui` 18/3;
  - `ux-round1` 33/1;
  - `osmc-reliability-ui` 40/1;
  - `smoke-fixes` stops at its 5 s harness wait;
  - `tides-ui` T1a fails on any branch by design;
  - the two stale Animals tamper definitions.

## 9. Cleanup done this close-out

- **Branches:**
  - `sun-ref-ui` is merged and deleted.
  - GitHub now has `main` plus eight parked branches, each with unique commits and none in main on full history: `animals-assessment-rc` (22 ahead), `animals-prep` (3), `cape-town-public-proposal` (1), `cape-town-station-rc` (10), `earth-from-space-fixtures-rc` (7), `earth-from-space-rc` (73), `earth-from-space-stage-d-docs-r2` (1), `widths-preview-rc` (3).
  - All are kept.
- **Mac** (delete permission granted by Chad this session):
  - **Removed: 142 files, 81,940,065 B:**
    - Sun `_review/` copies identical to git blobs;
    - transfer archives whose every member is in git (except their own SHA256SUMS);
    - patches derivable from git;
    - ten PNGs that `device_commit_files` had re-encoded (originals in git);
    - 13 `_sync-preserved` files identical to git, plus one covered archive;
    - 6 Sun downloads in `~/Downloads/_to_delete` identical to `_source-data` copies, and a Finder file.
  - **Sizes:** `_review` 55,920 KB → 40 KB; `_sync-preserved` 8,524 KB → 6,580 KB; `~/Downloads/_to_delete` 22,456 KB → gone.
  - **Kept:**
    - ten small `MESSAGE-FOR-GPT.md` and `SHA256SUMS` files in `_review/sun-*`;
    - every `_sync-preserved` file not in git;
    - all of `_source-data` (Sun inputs in `sun-parker-b/` and the step-2 folders), `_preserved` and `Claude outputs`.
- **Mac mirror:** synced from main `8684648` at 16:38:39 UTC (clone in the Mac VM, then copy).
  - 2,352 tracked files: 2,157 already equal, 13 updated, 182 new; **0 mismatches after**.
  - The 13 old copies were preserved first; every one matched an earlier git blob (no local edits), so the preserve folder was then pruned.
  - The retained COHO CSV on the Mac rechecked at `68ead111…`.
- **Project:**
  - Knowledge was 1,542,145 of 2,000,000 B before.
  - Superseded handovers were read and then removed: `HANDOVER-MOON-CLOSEOUT`, `HANDOVER-ANIMALS-PARKED`, `-ASSESSMENT`, `-SATELLITE`, `-NEXT`, `-CONTINUED`, `HANDOVER-EARTH-FROM-SPACE-NEXT`.
  - Kept: `HANDOVER-ANIMALS-WAITING` (the latest Animals note, for the work after Sun), `CLOSEOUT-PROMPT`, `THREAD-OPENER`.
  - New: `HANDOVER-SUN`, `concepts/SUN-CHECKLIST`, `concepts/SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30`, `reviews/2026-11-30-sun-additions-next-thread-handover-gpt`, `reviews/2026-11-30-sun-release-record`.
  - Knowledge after: 1,526,540 B.
  - The Project holds no STATUS or START-HERE copy (the repo is authoritative; STATUS is over 1 MB).
- **Container:** scratch, outputs and the clone's working files are cleaned; the tree is clean.

## 10. Next action and boundaries

1. **Read in.**
   - Establish main with `git ls-remote origin main` and a clean tree.
   - Run the served-manifest check: fetch the live `reviews/evidence/2026-11-30-sun-ref-manifest.json`, check its sha is `ca098af3…458c`, then check the 68 files, or run the pinned verifier.
   - Check access and tools; say which surfaces work.
   - Report readiness to Chad in a few lines.
2. **Then continue without asking.** Run the three assessments as GPT's handover and the brief set out, on a new docs-only branch from current main.
   - Reuse retained inputs first (A: `_source-data/sun-parker-b/PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv`, sha `68ead111…05fd`; confirm the column mapping against the HAPI parameter order).
   - Take only small new samples (B: one short IS☉IS interval; C: a couple of WISPR stills, plus metadata before any movie bytes).
   - Checkpoint each file before the next.
3. **Deliver for GPT's review:**
   - three separate findings (feasible / feasible with conditions / not recommended), with evidence, rights, bytes, proposed UI and files, and acceptance checks;
   - a bounded recommendation and order;
   - a Mac review packet.
4. **Boundaries:**
   - No build, merge, deploy, hub change, bulk download, spending or provider contact.
   - Sky and Tides stay unchanged.
   - Moon is closed.
   - Keep the `craft.js` and `sunglobe.js` contracts (the Tides builder depends on `sunglobe.js`).

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, continuing Sun (new thread). Read START-HERE.md, then STATUS.md (newest first), then reviews/2026-11-30-sun-handover-after-release.md (Project copy claude/HANDOVER-SUN.md), then GPT's reviews/2026-11-30-sun-additions-next-thread-handover-gpt.md (sha 57848b24…4d8c, unchanged) and docs/concepts/SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30.md (sha f3baa85c…7f4f) in full.

State: Sun reference globe + Parker measurements are live (merge 6e2e41a of 9dac16c; manifest reviews/evidence/2026-11-30-sun-ref-manifest.json, 68 files, sha ca098af3…458c; verified 68/68). Hub 0.6.25 untouched. The overall Sun close-out is HELD.

First: establish main (git ls-remote) and a clean tree, run the served-manifest check against the live site (manifest sha first, then the 68 files or the pinned verifier), check your tools and access, and report readiness in a few lines. Then, without asking for another go, run the three bounded feasibility assessments (A radial proton temperature from COHO, reusing the retained CSV; B one IS☉IS calibrated series; C WISPR stills/clip, metadata before bytes) on a docs-only branch, small checkpointed samples only, and return three separate findings plus a bounded recommendation for GPT's review. No build, merge, deployment, hub change, bulk acquisition, spending or provider contact. Animals follows Sun.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
