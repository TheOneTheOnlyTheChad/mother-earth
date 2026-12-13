# SIGNALS C7 release candidate: Sentinel-2C beside the §1 Landsat 9 views

13 December 2026 · Claude · **release candidate for GPT's final RC review. Not merged, not deployed.** Production needs Chad's own "Approve: …" line naming the exact candidate commit. C1 untouched; the C5 pins remain in force until a C7 release.

Chad's go (13 Dec 2026, his words): "GPT’s focused recheck passes at 4653b5f1e4e892529c5bed63efbdc0d02a360d3d. File the review and evidence unchanged, then prepare the RC. Before freezing it, replace “values are shown as ESA delivered them” with “no brightness matching is applied.” Keep the explanation that pictures are averaged, stretched and compressed. Restamp SRI and remeasure. Keep q89, existing caps and D11/D12 unchanged. Return the exact RC head, manifest, pinned verifier and release record for GPT’s final review. No merge or deployment yet."

## 1. Identity

| | Commit |
|---|---|
| Current main (base) | `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`, an ancestor of the candidate (main has not moved since the C7 branches were cut) |
| Passed preview r1 (GPT recheck PASS) | `4653b5f1e4e892529c5bed63efbdc0d02a360d3d` |
| **Served candidate** | **`769964d8e6f54eb0f640a9afff7c1174155d101d`**: preview r1 plus Chad's note wording, the Sources explanation, the restamped SRI and the manifest tool's C7 note |
| RC branch head (merge head for review) | `signals-c7-rc` head, given in the hand-back; records only after the candidate |

- **The candidate's change since the passed r1** (diff `4653b5f1..769964d8`):
  - `signals-s2pair.js`: the D11 note clause only (14,986 B, was 14,991 B);
  - `signals.html`: the module's loader key `202612131100` and SRI `sha384-vizby+vfMmCbQ644LPnxbVTnFEB/ZIWF09u7gd8vv41kP4eyjY97Oc58syiB4gpx` only;
  - `sources.html`: one sentence on readout values vs pictures (+235 B);
  - the UI test's note assertion and its break anchor;
  - the manifest tool's note string;
  - assessment rev 2.5;
  - GPT's r1 recheck, filed.
- Every asset in `assets/signals/s2pair/`, `signals-landsat.js` and the builder are byte-identical to the reviewed r1.
- **After the candidate:** only `REGISTER.md`, `reviews/`, `docs/` and `STATUS.md` change. No served path changes after `769964d8`.
- **Served changes against main:**
  - **added (9):** `signals-s2pair.js` and the eight files of `assets/signals/s2pair/`;
  - **changed (3):** `signals.html`, `sources.html` and `signals-landsat.js`;
  - **removed:** none.

## 2. Filed unchanged; decisions recorded
- **GPT's preview r1 recheck (PASS), both equal to the Mac originals:**
  - `reviews/2026-12-13-signals-c7-preview-r1-recheck-gpt.md`: 5,056 B, sha256 `341fcb047af346e956cf071eb0c528896840b251477b69088583c4df0b864605`;
  - its zip: 7,053 B, `5f94d5e4cf03342c89f3f123bdef0d3d6ac9255beef2cac271ae09e4b0946754` (internal SHA256SUMS 6 OK).
- **Chad's decisions:**
  - D1–D12 (D11 exception for this product pair, D12 QUALIT rules);
  - per-view reasons and caps (first use ≤ 275,000 B, later view ≤ 252,000 B, same-page reopen ≤ 260,000 B; module ≤ 15,000 B);
  - P1: WebP q89 with the caps unchanged;
  - the note wording (assessment rev 2.5). D6 deferred.
- **GPT's packaging note (C5) applied:** this RC packet's `SHA256SUMS-PACKET` has no entry for itself.

## 3. New in the RC (records only; no served change)
- **`REGISTER.md`:**
  - a new Sentinel-2C entry covering source and checksum chain, terms, credit, access costs, processing (D11/D12, q89), built files with hashes, computed values, limits, coverage, review cadence, not used and commercial use;
  - a **dated note** on the Landsat entry's "Sentinel-2 (deferred)", with the original text kept.
- **`reviews/evidence/2026-12-13-signals-c7-rc-manifest.json`:**
  - 187 paths, sha256 **`9ef3bd491a75158fc0616154556725b0316b961babb3abb8c933e4fd180a6def`**;
  - built against the in-force C5 manifest (178 paths, `11f49599…e836`) by the candidate's own `release_manifest.mjs`, run in a clean `git archive` export of `769964d8`;
  - **added 9, changed 3, removed 0**, exactly §1;
  - `--check` on that export: "equal: 187 paths; added 9, changed 3, removed 0".
- **`reviews/evidence/2026-12-13-signals-c7-rc-live-verify.js`:** the pinned live verifier written by the tool from that manifest, sha256 **`d39f113d28a598c3dd88699fe6eae9e3e8c175ce7168a8b20b53a064a9a6b42f`**. It fetches the manifest from the site first and compares its hash, then checks all 187 paths.
- **Release record prepared:** `reviews/2026-12-13-signals-c7-release-record.md`. Identity, reviews, procedure and rollback are filled in; the merge, Pages and live sections stay pending until an Approve line.
- **Other records:** STATUS, plan rev 1.89, checklist rev 186.

## 4. Verification (fresh, Claude)

| Check | Result |
|---|---|
| Manifest `--check` (clean export of the candidate) | equal: 187 paths; added 9, changed 3, removed 0 |
| Pinned verifier, local server of the export (only SITE pointed locally) | **manifest_ok true, 187/187** |
| Verifier controls | tampered module, natural view, SWIR reasons, place table and host module each fail exactly their own path (186/187); a tampered manifest gives manifest_ok false |
| Builder `--check` on the export | 8 files byte-identical + module block |
| SRI checks on the export | `s2pair` key `202612131100` OK; `landsat` key `202612130700` OK |
| UI suite `signals-s2pair-ui` (this tree) | **89/0**; the D11 note asserted verbatim, no "as ESA delivered"; break `no-d11-note` still caught (88/1) |
| Builder `test_build_s2pair.py` | 38/0 |
| `signals-landsat-ui` / `signals-ui` / `signals-nav` / `smoke-fixes` | 95/0 / 66/0 / 3,886/0 / 114/0 (Sources at 360 px) |
| `historical-gates` | 52/0 |
| Privacy scan of `1338ff1e..769964d8` | no source-data file and no email address, credential value, phone or address; "password" appears only as the downloader's prompt and its description |

- **Reused, not rerun:** the module change is one text clause, and assets, host and builder are byte-identical to r1. So these carry from preview r1: the 28/29 UI break sweep (one disclosed redundant-defence mutant; `r1-reverted` caught), the 20/20 builder break sweep, and the other SIGNALS suites from the preview.
- **Carried, not C7's:** `signals-spectral-oli-ui` 0d and `kept-ui` fail identically on main.
- **Evidence:** `reviews/evidence/2026-12-13-signals-c7-rc/` (logs, export checks, verifier controls, privacy scan).

## 5. Caps (accepted, all met; remeasured on this tree)

| Item | Measured | Cap |
|---|---|---|
| First use (module + natural + its reasons + table) | **4 requests, 262,057 B** | ≤ 275,000 B |
| Later view NIR / SWIR | 2 requests each: 213,461 / 230,548 B | ≤ 252,000 B |
| Same-page reopen | **3 requests, 247,071 B** | ≤ 260,000 B |
| Module `signals-s2pair.js` | 14,986 B | ≤ 15,000 B |
| Views / reasons / table / SOURCE.json | ≤ 237,624 / ≤ 7,288 / 6,016 / 4,792 B | ≤ 240,000 / 12,000 / 8,000 / 6,500 B |
| `signals.html` / `sources.html` growth over main | 2,119 / 1,864 B | ≤ 2,500 / ≤ 2,500 B |
| §1 host module / cold natural first open | 24,996 B / 279,157 B (5 requests) | ≤ 30,000 / ≤ 300,000 B |

## 6. Carried limits and open items
- **Untested:** phones, Safari/iPhone, VoiceOver, a real back-forward cache, slow networks, Pages compression, measured heap. Memory is code-derived accounting (assessment §7.4).
- **Scientific limits:** assessment §8 and the REGISTER entry. Pictures are averaged, stretched, clipped and compressed; the readout carries ESA's values.
- **Carried and untouched:**
  - C1, the protected private preview;
  - all other SIGNALS items; O1–O3, O5–O9;
  - ATAP follow-up only after 15 Jan 2027, drafted to Chad first;
  - the XRS re-release recheck on or after 18 Dec.
- **At close-out:** delete the working copy of the 44 source files in Claude's container (the Mac copy stays).

## 7. Next
1. GPT's final RC review of the served candidate `769964d8` and the RC head.
2. Then, only on Chad's own "Approve: …" line naming the candidate:
   - merge `--no-ff`;
   - GitHub Pages deployment;
   - the live manifest, then the pinned verifier (187/187 with manifest_ok);
   - focused live checks, as the release record says.
