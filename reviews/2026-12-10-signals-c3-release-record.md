# SIGNALS C3 release record (§8 Schumann long-term context), 10 Dec 2026

10 Dec 2026 · Claude · times SAST. **Released and live-verified. Page only; no hub change.**

## 1. Approval and final review
- **Chad (10 Dec), verbatim:** "Approve: page-only merge and GitHub Pages release of `signals-c3-rc` at `8a86c9d234dbe85de50d9b26470d16c17c035bdc`. No hub deployment."
- **GPT's RC review: PASS for the exact RC, no blocking findings. Filed unchanged** (after the release, so the released tree is the reviewed one):
  - `reviews/2026-12-10-signals-c3-rc-review-gpt.md`: 9,275 B, sha256 `f4882b0298599dd86747d1e576faf93a00c57fe2a70c5d8063b125b3b319b17b`;
  - `reviews/evidence/2026-12-10-signals-c3-rc-review-gpt/SIGNALS-C3-RC-REVIEW-EVIDENCE-2026-12-10.zip`: 21,573 B, sha256 `fde2ce0a6e999e9817f7361502826e46df9fff21a50caa268e482e8a8291ab81`;
  - both equal GPT's originals on the Mac (left untouched); the zip's copy of the review is byte-identical.
- **GPT's points carried into this record:** the private-input scan was Claude's and was not replayed by GPT; the scan loads two forbidden pixel references and reports zero image comparisons, which is not a claim that every image was pixel-compared; module (5 B) and static-growth (38 B) margins are small and are maintenance constraints; switching from the February view can leave its already-started request finishing hidden, so cancellation is **not** symmetric; the 24 fault controls are a composed evidence set.

## 2. Merge and deployment
- **Main before the merge:** `224ac8a394d63ccdef8e388f6782ad70bc81790d`, rechecked with `git ls-remote`; RC head `8a86c9d` as approved.
- **Merge `ca35c40515a0fa9b7dcc138de9d4f6f99dd07a4c`** (`git merge --no-ff`), parents `224ac8a` and `8a86c9d`, pushed 10:46:52 SAST. No conflict (main had records-only commits).
  - Served files at the merge equal the RC head (`git diff --quiet 8a86c9d` over the served pages, both Schumann modules and `assets/`).
  - From a clean export of the merge, `release_manifest.mjs --check` against the C3 manifest: **equal, 168 paths; added 3, changed 2, removed 0.**
- **GitHub Pages:** `pages-build-deployment` #1384 for the merge commit; the Deployments page showed it Active and Deployed by 10:48:56 SAST. (The GitHub API path for build timestamps is refused by this session's proxy, so the exact success time is not recorded.)
- No hub, Worker, D1, R2, Pi or collector change.

## 3. Live verification
Built-in browser pane, `https://theonetheonlythechad.github.io/mother-earth/`. Evidence: `reviews/evidence/2026-12-10-signals-c3-release/live-verify-and-focused-checks.json`.
- **Pins checked first (10:49:25), `cache: 'no-store'`:** manifest **27,651 B, sha256 `859f77e9…6816`, equal to the pin**; verifier **21,323 B, sha256 `66d6acfd…3099`, equal to the pin**.
- **Pinned verifier, unchanged.** It was fetched from the site, its sha256 checked against the pin, and those exact bytes evaluated.
  - **Run 1: candidate `c4e4bd9`, `manifest_ok` true, 168/168, no bad paths, 10:49:29–10:50:21 SAST. PASS.** Its full per-path report was lost when the page was reloaded for the focused checks.
  - **Run 2 (detached, hash rechecked): `manifest_ok` true, 168/168, no bad paths, every status 200, 10:51:57–10:52:53 SAST. PASS.** Its per-path results, written as `path, status, bytes, sha256, ok` lines, hash to `355ccc35…c062` (19,126 B), **equal to the same lines generated from the manifest** (`expected-live-results.tsv`).
- **Focused live checks** (fresh load, 592 px wide, 10:51:19–10:51:33):

| Check | Result |
|---|---|
| Before choosing | 0 C3 requests; module not loaded; 21-year block hidden; switch `aria-pressed` false |
| Choose "21 years" | `ready` in 615 ms; **exactly 2 requests** (module and data); window "1994–2000, 1 of 3"; **1,536 data cells (64 months × 24) and 20 withheld months** in that window; Feb block hidden; status names Zenodo 13220677 v2.0 and the 24 withheld months; withheld-months list shown |
| Back to "11 days" and open | C3 state `idle` (closed); the released Feb 2023 view opens with its own module and data (2 requests), status unchanged from the release |
| "21 years" again | `ready`; the data is fetched again because close clears it (as designed); the module is not refetched |

## 4. Private-material boundary (Claude, at RC head `8a86c9d`, before the release)
- Inputs staged read-only from the Mac (retained ionograms and lists, earlier payload revisions, correspondence), used, then deleted from the workspace (13 files). None was committed.
- `signals-iono-activated` local mode, base `cb4e0fe`: **56/0** (`reviews/evidence/2026-12-10-signals-c3-release/iono-activated-local-8a86c9d.log`).
- `build_iono.py check-activated` against `cb4e0fe` and against the activation base `48ac68e`: **both exit 0.** Only the permitted WebP, once at its path; 8 forbidden hashes; 2 forbidden pixel references loaded (0 image comparisons, see §1); 5 private text files, 78 markers; 21 pre-existing markers in 7 base files, none new (`check-activated-local-8a86c9d-vs-cb4e0fe-and-48ac68e.txt`). Chad's two privacy decisions are unchanged.

## 5. In force from this release
- **Served comparison:** C3 manifest `reviews/evidence/2026-12-10-signals-c3-rc-manifest.json` (168 paths, 27,651 B, sha256 `859f77e962382b0e63ea373dd04e62cf0b33f139b1f77e6f22efafe794736816`) and verifier `reviews/evidence/2026-12-10-signals-c3-rc-live-verify.js` (21,323 B, sha256 `66d6acfd99bd0bc733a04cf17aad8cae5836fd3cee72bc721b7ca993f6a33099`). Pass = `manifest_ok` true and 168/168.
- **Previous, now historical:** C2 manifest `e199a154…f667` and verifier `7f9af5b6…b3e1` (165 paths).
- **Rollback:** `git revert -m 1 ca35c40`, on Chad's authority; the C2 manifest and verifier then apply again.

## 6. Carried, unchanged
- Accepted limits of the view (one station; published monthly means by UT hour, historical, not live or global; 24 withheld months in 12 identical pairs, with no copying direction or gap filling established; the other 228 months not independently proved complete; day counts, missing/disturbed-hour handling and hour-label basis unknown; printed precision is not uncertainty). No yearly strip, amplitude, audio or modes 2–3.
- Untested: Safari/iPhone, VoiceOver, real bfcache, slow networks, device performance and comfort of the small cells at 390 px (V1–V4).
- Source rechecks: Zenodo 13220677 yearly (last 10 Dec, 09:52:31 SAST); NOAA GOES 18 Dec.
- **Branches:** `signals-c3-assessment`, `signals-c3-ui` and `signals-c3-rc` are now contained in main; kept until C3's close-out, then offered for deletion. The 7 older kept branches are unchanged.
- **Remaining SIGNALS items:** C1, C4–C16 each on Chad's go; C3b optional and unselected; no next item selected.

## 7. Addendum at C3 close-out (10 Dec 2026, Claude)
- **GPT's post-release evidence check: PASS** for the bounded release-evidence review, filed unchanged: `reviews/2026-12-10-signals-c3-postrelease-evidence-check-gpt.md` (3,373 B, sha256 `0687c46f50c03d7315fbae00153d8d54abeddc7639c1425d90d3f2b2e5a7dab9`, equal to GPT's original). GPT reviewed evidence only; it ran no live run, browser smoke or private-input scan. The 615 ms observation is one sample, not a benchmark.
- **Run 2's raw report recovered.** GPT noted (correctly) that `expected-live-results.tsv` is expected output, not a retained raw live report. The run 2 report object was still in the browser pane's memory at close-out (same page, not reloaded). In the page, its serialisation as the verifier prints it (`JSON.stringify(report, null, 2)`) measured **35,433 B, sha256 `bdff87db0c131e19524ac29ab3ad12662eb2ec8dac42b561ccec7beb24fa9018`** (compact form `724b9b5b…ddf7`). Claude rebuilt the same object in the workspace from the manifest and the page's exact field values; its serialisation has the **same size and the same sha256** in both forms. It is saved as `reviews/evidence/2026-12-10-signals-c3-release/live-verify-run2-report.json`: byte-identical to the live run's output, proven by hash, but written in the workspace, not exported from the page. **Run 1's raw report was not kept** (lost on the reload); only its summary survives. No further live run was made for this.
