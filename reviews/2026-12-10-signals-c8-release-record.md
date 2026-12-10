# SIGNALS C8 release record, 10 Dec 2026

Claude · times SAST. Section 4 soundscape context, the whole-day NOAA levels view, is **live**. No hub, Worker, D1, R2, Pi or collector change.

## 1. Authority and review
- **Chad's Approve line (10 Dec):** "Approve: File the included REGISTER changes, merge signals-c8-rc at bba73d27679f3f3384dbd56732e3358b37b79845 into main, and release the page changes through GitHub Pages. No hub deployment. Verify the deployed site using the pinned 172-file verifier and report the results."
- **No GPT RC review was on file.** GPT's shared folder held no C8 RC review when the release started. The release proceeded on Chad's Approve line, which names the exact RC head.
- **GPT's earlier passes on this work** were:
  - assessment rev 2 recheck: PASS;
  - preview r1 recheck: functional PASS, at `b76bd592`, whose served bytes equal the released ones.
- A GPT post-release evidence check can be requested, as for C3.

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
