# SIGNALS C8 release record, 10 Dec 2026

Claude · times SAST. Section 4 soundscape context, the whole-day NOAA levels view, is **live**. No hub, Worker, D1, R2, Pi or collector change.

## 1. Authority and review
- **Chad's Approve line (10 Dec):** "Approve: File the included REGISTER changes, merge signals-c8-rc at bba73d27679f3f3384dbd56732e3358b37b79845 into main, and release the page changes through GitHub Pages. No hub deployment. Verify the deployed site using the pinned 172-file verifier and report the results."
- **GPT's clean RC review: PASS, before Chad's approval** (corrected on 10 Dec, see §7). GPT's `SIGNALS-C8-CLEAN-RC-REVIEW-2026-12-10.md` and its evidence zip were in GPT's shared folder from 18:29:48 SAST, before Chad's Approve line and the 18:43:17 merge. **Claude did not locate them before merging.** Claude's pre-merge check listed the folder through `grep … | tail -8`, which cut off the alphabetically earlier `SIGNALS-C8-CLEAN-RC-…` lines, and Claude then reported that none was on file. That was a checking error, not an access failure. Claude did not read or file the review before the release.
- **GPT's earlier passes on this work** were:
  - assessment rev 2 recheck: PASS;
  - preview r1 recheck: functional PASS, at `b76bd592`, whose served bytes equal the released ones.

## 2. Merge and deployment
- **Main before the merge:** `be0638800311fbf7b2ae6178c4caf2913a0878f4`, rechecked with `git ls-remote`. RC head `bba73d27` was on the remote as approved, and main was its ancestor.
- **Merge `0154daeb2225e8addeaca1312843aeafcd04ee0e`** (`git merge --no-ff`), parents `be06388` and `bba73d27`, pushed 18:43:17 SAST.
  - The merge's tree equals the RC head's tree (`git diff --quiet`).
  - From a clean export of the merge, `release_manifest.mjs --check` against the C8 manifest gives "equal: 172 paths; added 4, changed 2, removed 0".
- **GitHub Pages:** `pages-build-deployment` #1388 for the merge commit. The Deployments page showed it Active and Deployed (completed) when read between 18:46:28 and 18:47:10 SAST. The Pages API path is refused by this session's proxy, so the exact completion time is not recorded.
- **REGISTER:** the C8 entry's status now reads live, with this record. This is records-only and changes no served path.

## 3. Live verification
Built-in browser pane, `https://theonetheonlythechad.github.io/mother-earth/`. Evidence: `reviews/evidence/2026-12-10-signals-c8-release/live-verify-and-focused-checks.json`.
- **Pins checked first** (18:47:10, `cache: 'no-store'`):
  - manifest: 28,403 B, sha256 `a896f022…3213`, **equal to the pin**;
  - verifier: 21,811 B, sha256 `1aa08b85…668e`, **equal to the pin**.
- **The pinned verifier, run unchanged** (18:47:16–18:48:12): **`manifest_ok` true, 172/172**, bad none, candidate `7a0bd174`.
- **Raw report.** Its serialisation (`JSON.stringify(report, null, 2)`) measured 36,309 B, sha256 `22ab604b…18d2`, in the page.
  - `live-verify-run1-report.json` was rebuilt in the workspace from the manifest and the run's field values. It has the same size and sha256, so it is byte-identical to the run's output.
  - It was written in the workspace, not exported from the page.
- **Focused checks** (18:48:55):

| Check | Result |
|---|---|
| Duplicate ids | none: 177 in the served page, 196 live after opening C8 and solar |
| "The whole day (NOAA levels)" | `ready` in 761 ms; the canvas is drawn; the recording is collapsed; status "Loaded: NOAA’s published levels for every minute of 15 November 2020 at NRS11 (HMD v3). Not the recording." |
| Section 10 solar, opened after C8 | `ready`, with its own loaded message; C8 stays `ready` |
| Back to "The recording" | C8 `idle`, "Stopped: you switched view."; the recording is visible; solar stays `ready` |

- **Compressed transfer at first use** (Chromium resource timing, not pinned):
  - module 6,456 B encoded (14,964 B body);
  - grid 144,420 B (230,400);
  - comparison JSON 5,032 B (17,723);
  - encoded total 155,908 B.

## 4. Private-material boundary
These are Claude's runs at RC head `bba73d27`, before the release, and were not replayed by GPT. The private inputs were staged from the Mac for the runs and deleted from the workspace afterwards; none was committed. The files are in `reviews/evidence/2026-12-10-signals-c8-release/`.
- **C8 personal-data scan:**
  - 0 exact personal values in 3,953 tracked files;
  - 0 name parts, e-mail or phone shapes in the lines C8 added.
- **History scan, public refs after the clean-history replacement:**
  - 2,446 commits, 8,462 blobs and 112 archives;
  - 0 exact values, 0 hits for the three surnames, 0 person-linked hits.
  - One surname is also an ordinary English word. It occurs only where main already had it.
- **`signals-iono-activated` local mode,** base `be06388`: 56/0.
- **`build_iono.py check-activated`** against `be06388` and `48ac68e`: both exit 0, and no new marker.

## 5. In force from this release
- **Served comparison:**
  - C8 manifest `reviews/evidence/2026-12-10-signals-c8-rc-manifest.json` (172 paths, 28,403 B, sha256 `a896f02276ced66102c7c03ba0825b0817b6aff5a9e98e7785f12b07fc973213`);
  - verifier `reviews/evidence/2026-12-10-signals-c8-rc-live-verify.js` (21,811 B, sha256 `1aa08b85b3cb769b5639fefa2923c464aa0f8698b82ea5d4219f2bea4c1f668e`).
  - Pass = `manifest_ok` true and 172/172.
- **Previous, now historical:** the C3 manifest `859f77e9…6816` and verifier `66d6acfd…3099` (168 paths).
- **Rollback:** `git revert -m 1 0154dae`, on Chad's authority. The C3 manifest and verifier would then apply again.

## 6. Carried
- **Accepted limits of the view** (RC record §10).
  - Margins are now 3 B for static HTML and 36 B for the module, so later edits must be remeasured.
  - The released recording module still has its display:none redraw fragility. It is contained by C8, not fixed.
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks and physical phones.
- **History:**
  - the old pre-cleanup C8 commits remain reachable on GitHub by SHA only;
  - a GitHub Support request for cached views is Chad's decision;
  - GPT has been asked (packet README) to discard any copies.
- **Nits:**
  - the C3 REGISTER entry still says "release candidate, not live" (pre-existing);
  - the `analyse_c8.py` `timestamp_format` label.
- **Branches:** `signals-c8-assessment`, `signals-c8-ui` and `signals-c8-rc` are now contained in main. They are kept until C8's close-out, then deleted.
- **Other tracked items, unchanged:**
  - the NOAA GOES recheck on 18 Dec;
  - the ATAP follow-up from mid-January, on Chad's decision;
  - EarthScope C5/C6;
  - O1–O3.
- **Remaining SIGNALS items:** C1, C4–C7 and C9–C16, each on Chad's go; C3b is optional and unselected.

## 7. Addendum after the release (10 Dec, close-out)
- **Correction (Chad and GPT).** GPT's exact clean RC review existed and passed before Chad's approval; see §1 for the chronology.
- **GPT's clean RC review: PASS** for RC head `bba73d27`, filed unchanged:
  - `reviews/2026-12-10-signals-c8-clean-rc-review-gpt.md` (7,984 B, sha256 `eec49a1d4f80726f79b478c5aaddbd52a15983c1d9ba533e8817b71f90d30300`);
  - `reviews/evidence/2026-12-10-signals-c8-clean-rc-review-gpt/SIGNALS-C8-CLEAN-RC-REVIEW-EVIDENCE-2026-12-10.zip` (15,107 B, sha256 `6610e080e55c59343a82e7d9b1e285fcccfef64756221cc6752011dbdfc4f038`);
  - both equal to GPT's originals.
  - GPT's fresh checks: remote identity and blob binding, the sanitised test in the earliest rewritten commit, all 172 manifest entries, the verifier contract and 7 fault controls, budgets, and the Sources and REGISTER wording.
  - Its privacy view: Claude's scans are attributed evidence, not an independent whole-repository certification. GitHub's cached old commits stay open.
- **GPT's post-release review: PASS, no rollback indicated,** filed unchanged:
  - `reviews/2026-12-10-signals-c8-post-release-review-gpt.md` (5,923 B, sha256 `92cf3bcc28accdc21d2a915ab80a39ccce6e6828750b0ad90ab845fe3439ca61`);
  - `reviews/evidence/2026-12-10-signals-c8-post-release-review-gpt/SIGNALS-C8-POST-RELEASE-EVIDENCE-2026-12-10.zip` (26,397 B, sha256 `7feeb42d517fb49a6d8bcd738e7f602cbee7954c7347cff6e4ab25f0728b36a0`);
  - both equal to GPT's originals.
- **GPT's independent live run:**
  - the pins were fetched first and equal;
  - the exact verifier was run unchanged in Node with real network fetches from the Mac, 18:59:59–19:01:23 SAST: **`manifest_ok` true, 172/172, 0 bad**;
  - GPT also audited Claude's run 1 report: 36,309 B, `22ab604b…18d2`; 172 unique paths, all status 200 with correct bytes and hash.
- **Claude's run 2 (18:52:21–18:53:17): its raw report is now kept.**
  - In the still-open page it measured 36,309 B, sha256 `f27e89503d7adc8368c30a79dee72a71b0ee67b29428c537c7f12f41bf09d020`: `manifest_ok` true, 172/172, all status 200.
  - `reviews/evidence/2026-12-10-signals-c8-release/live-verify-run2-report.json` was rebuilt in the workspace from the manifest and the run's field values. It has the same size and sha256, so it is byte-identical. It was written in the workspace, not exported from the page.
- **Hub, read-only:** the hub root reports `"version": "0.6.25"` (18:16:31 UTC). That is unchanged since 24 Nov, so this release made no hub change.
- **Carried, per GPT:**
  - testing limits;
  - the released recording module's fragility;
  - 3 B and 36 B margins;
  - the source-freshness limit (retained 1 Dec copies; the recheck was refused, not retried);
  - **GitHub's cached pre-cleanup commits are an open privacy item.** It is unresolved pending Chad's Support decision; clean reachable history is not proof of erasure.

