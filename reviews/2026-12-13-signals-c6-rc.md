# SIGNALS C6 release candidate: §6 Earth's normal modes after Tohoku 2011

13 December 2026 · Claude · **release candidate for GPT's final RC review. Not merged, not deployed.** Production needs Chad's own "Approve: …" line naming the exact candidate commit. C1 is untouched. The C7 pins stay in force until a C6 release. No cleanup until release verification is complete.

Chad's Approve line (13 Dec 2026, verbatim): "Approve: C6 release-candidate preparation from `726362a3c90bad77545b0e017ab30ab13cc39004`."
With: "File GPT’s review and evidence unchanged. Preserve the reviewed C6 results and served bytes. Resolve the two historical size gates on their reviewed commit pairs without relaxing caps, and restore or explain the unrelated C4 screenshot change. Complete REGISTER, release records, the clean-export manifest and verifier pins. Return the exact RC commit and checks to GPT before merge or deployment. Keep cleanup until release verification is complete"

## 1. Identity

| | Commit |
|---|---|
| Current main (base) | `7c155719…`, an ancestor of the candidate; main has not moved since `signals-c6-assessment` was cut |
| Reviewed preview (GPT PASS) | `726362a3c90bad77545b0e017ab30ab13cc39004` |
| **Served candidate** | **`12b9297a484f486ce7d01ab8354c706a2513d5c1`**: the preview plus GPT's review filed, the C4 screenshot restored and two historical gates frozen. **No served path differs from `726362a3`** |
| RC branch head (merge head for review) | `signals-c6-rc` head, given in the hand-back; records only after the candidate |

**Served changes against main:**
- **added (5):** `signals-seismic-modes.js` and the four files of `assets/signals/seismic-modes/`;
- **changed (2):** `signals.html` and `sources.html`;
- **removed:** none.

After the candidate, only `REGISTER.md`, `reviews/`, `docs/` and `STATUS.md` change.

## 2. Filed unchanged
- **GPT's preview review (PASS)**, both files equal to the Mac originals:
  - `reviews/2026-12-13-signals-c6-preview-review-gpt.md`: 6,895 B, sha256 `3533a994bdb196f8f2cbc81e412d1ec9612cbb76ba095440507439789c6bb54d`;
  - its zip: 279,635 B, `931904adc59a050fd416f806401da27d6630b1017bc402961646f2c4600e56da` (internal SHA256SUMS 76 OK).

## 3. GPT's RC carry-forwards

| Item | Done |
|---|---|
| Preserve the reviewed C6 results and served bytes | Every served path equals `726362a3`. The builder's `--check` on a clean export of the candidate reproduces all four files and the module's pin block. The UI suite on this tree is 104/0 (unchanged). |
| **C4 screenshot** `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png` | **Restored to its parent bytes:** 105,003 B, sha256 `1bd5ab08…6c59`, equal to main and to `7f74e268`. **Cause:** `phase1/signals-swelldir-ui.test.cjs` (line 301) writes that screenshot into the repository whenever the suite runs. Running it for the preview regression overwrote the file (105,168 B), and my commit staged it with everything else. No C6 content was involved and no intentional change was made. From now on I stage explicit paths. The suite's habit of writing into a reviewed evidence path is carried test debt and is left unchanged here. |
| **Historical gate: compare 15b** (`sources.html` growth > 0 and ≤ 4,000 B) | Moved into `historical-gates.cjs` and measured on C5's reviewed pair, candidate `f5aa961a` over base `9cb17b1b` (merge `d3f35f3a`): **2,187 B**, C5's reviewed value. **Predicate and cap are unchanged.** It joins gate 15 in `seismiccompare`. The suite prints this tree's growth for information only (6,390 B). `signals-seismic-compare-ui` is **91/0**. 15c (SOURCE.json growth, which C6 does not touch) stays live. |
| **Historical gate: spectral-OLI 0d** (A13 `html`, `signals.html` growth ≤ 3,000 B) | Moved into `historical-gates.cjs` and measured on C2's reviewed pair, candidate `05ef2306` over base `e4e3e757` (merge `5d5d2935`): **2,172 B**, C2's reviewed value. **Predicate and cap are unchanged.** The other A13 items (overlay, data, module, opens) stay live. `signals-spectral-oli-ui` is **85/0**. |
| Fault controls | New: `seismiccompare-15b-over` (candidate Sources padded to 4,001 B) and `spectraloli-0d-over` (candidate page padded to 3,001 B, outside section 1). Each fails exactly its own gate. The shallow-clone control covers 13 gates. **`historical-gates` 60/0** (23 historical results). |
| Live C6 size checks and functional checks | Unchanged and live in `signals-seismic-modes-ui`: module ≤ 16,000 B, first open ≤ 45,000 B in 4 requests, `signals.html` ≤ 2,500 B, `sources.html` ≤ 3,000 B, SOURCE.json ≤ 3,500 B, data-file caps. |

## 4. New in the RC (records only; no served change)
- **`REGISTER.md`:** a new C6 entry covering:
  - source and provenance (event originals transferred twice; background, repairs and StationXML fetched once);
  - station, terms, credit and access;
  - frozen processing and test, and the reviewed result;
  - built files with hashes;
  - limits, coverage, review cadence (including EarthScope's post-15-Dec access rules), what was not used, and commercial use.
- **Manifest** `reviews/evidence/2026-12-13-signals-c6-rc-manifest.json`:
  - 192 paths, sha256 **`8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0`**;
  - built against the in-force C7 manifest (187 paths, `9ef3bd49…6def`) by the candidate's own `release_manifest.mjs`, in a clean `git archive` export of `12b9297a`;
  - **added 5, changed 2, removed 0**, exactly as in §1;
  - `--check` on that export: "equal: 192 paths; added 5, changed 2, removed 0".
- **Pinned verifier** `reviews/evidence/2026-12-13-signals-c6-rc-live-verify.js`: sha256 **`7871219be381a5cde340fe97724785f92ac91f94fe4fbad9d48536de45b03334`**, written by the tool from that manifest. It fetches the manifest from the site first and compares its hash, then checks all 192 paths.
- **Release record prepared:** `reviews/2026-12-13-signals-c6-release-record.md`. Procedure and rollback are filled in; approval, merge and live sections stay pending.
- **Other records:** STATUS, plan rev 2.01, checklist rev 198.

## 5. Verification (fresh, Claude; evidence `reviews/evidence/2026-12-13-signals-c6-rc/`)

| Check | Result |
|---|---|
| Served paths, `726362a3` → `12b9297a` | 0 changed |
| Manifest `--check` (clean export of the candidate) | equal: 192 paths; added 5, changed 2, removed 0 |
| Pinned verifier on a local server of the export (only SITE pointed locally) | **manifest_ok true, 192/192** |
| Verifier controls | Tampering the module, spectra, envelope, results JSON, SOURCE.json, `signals.html` or `sources.html` each fails exactly its own path (191/192). A tampered manifest gives manifest_ok false. |
| Builder on the export (cloud `c6-obspy`, ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1) | `--check` OK; `test_build_seismic_modes.py` 17/0 |
| SRI checks on the export | C6 key `202612131930`, C5 key `202612122010` and §6 key `202612081900` all OK |
| `signals-seismic-modes-ui` (this tree) | **104/0**; first open 42,447 B in 4 requests; module 15,879 B |
| `signals-seismic-compare-ui` / `signals-spectral-oli-ui` | **91/0 / 85/0** (both previously 1 failing, now 0) |
| `historical-gates` | **60/0** |
| Privacy scan of `7c155719..12b9297a` | No private source file (mseed, npy, StationXML, assembly, PDF) in Git or inside any GPT evidence zip; no email address, credential or real client IP. `203.0.113.42` is the RFC 5737 documentation address in synthetic downloader tests. |

**Reused, not rerun:** the 23-mutation sweep and the other SIGNALS suites from the preview. The served bytes and the C6 suite are unchanged since then. The only test changes are the two gate moves, and both affected suites were rerun above. `signals-swelldir-ui` is not rerun here, because it would rewrite the restored C4 screenshot. Its preview run was 82/0, and nothing it covers has changed.

## 6. Caps (accepted, all met; measured on this tree)

| Item | Measured | Cap |
|---|---|---|
| First use (module + 3 data files) | **4 requests, 42,447 B** | ≤ 45,000 B |
| Module `signals-seismic-modes.js` | 15,879 B | ≤ 16,000 B |
| Spectra / envelope / JSON | 14,656 / 5,760 / 6,152 B | ≤ 15,000 / 7,000 / 6,500 B |
| SOURCE.json | 3,473 B | ≤ 3,500 B |
| `signals.html` / `sources.html` growth over main | 2,467 / 2,339 B | ≤ 2,500 / ≤ 3,000 B |
| Audio | none | 0 |

## 7. Carried limits and open items
- **Untested:** phones, Safari/iPhone, VoiceOver, a real back-forward cache, slow networks, Pages compression.
- **Scientific limits:** as in REGISTER and the page (one station, one window and one channel; consistency, not identification; failure is not absence; the background is not quiet; an aftershock falls in the window; no prediction).
- **Carried and untouched:**
  - C1, the protected private preview;
  - the other SIGNALS items (C7 radar, C9, C11, C12, C14 on Chad's go; C10, C15, C16 blocked; C3b optional); O1–O3, O5–O9;
  - the XRS recheck on or after 18 Dec (raise, don't act);
  - ATAP only after 15 Jan 2027, drafted to Chad first;
  - Unified Workspace parked.
- **After release verification only (Chad):**
  - delete the cloud-cache copies of the C6 inputs and spectra;
  - move the `_review` C6 packets to `_to_delete`;
  - delete merged branches after containment.

## 8. Next
1. GPT's final RC review of the served candidate `12b9297a` and the RC head.
2. Then, only on Chad's own "Approve: …" line naming the candidate, the release procedure in the release record:
   - merge `--no-ff`;
   - Pages;
   - the live manifest, then the pinned verifier (192/192 with manifest_ok);
   - focused live checks;
   - post-merge verification by GPT before close-out and cleanup.
