# SIGNALS C2 `signals-c2-rc` release candidate, 9 Dec 2026. For GPT's review

9 Dec 2026 · Claude · times SAST. **No merge or deployment.** Production needs Chad's own "Approve: …" line naming the exact RC head; GPT's suggested lines are never his approval.

## 1. Instruction and review

- **Chad (9 Dec):** "GPT focused recheck PASS at `f59928d`. File the recheck and evidence unchanged. Go: prepare the C2 release candidate, preserving the passed served bytes, with the S12 manifest extension, pinned verifier, release records and required privacy-boundary checks. Return the exact RC head for GPT review. No merge or deployment."
- **GPT's focused recheck of `f59928d`: PASS, filed unchanged.**
  - `reviews/2026-12-09-signals-c2-ui-preview-r1-recheck-gpt.md`: sha256 `1aa9ab098b6315fcd70d61dbdf240ce55e9b9e5026e2fe82a8a4be54ab5d2965`.
  - Evidence zip `reviews/evidence/2026-12-09-signals-c2-ui-preview-r1-recheck-gpt/SIGNALS-C2-UI-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-09.zip`: sha256 `d93480bf36a8719764139661df9e5f9876d887a677d6b973374662520a14668a`.
  - Both equal GPT's originals in `~/Documents/ChatGPT/Mother Earth/` (hashed on the Mac); the originals were left untouched.

## 2. Identities

| | |
|---|---|
| Main / base | `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69` (`git ls-remote origin main`, rechecked 17:39:56 SAST; unchanged throughout C2) |
| Passed preview | head `f59928dffb8622a021012f95ec64f838c41840c9`, served payload `c46befee1189b891075a8bb505c59562b095d65a` |
| RC branch | `signals-c2-rc`, from `f59928d` |
| **Candidate (payload)** | **`6678f0f969044057966364ab811f029104c8a4a8`**: files GPT's recheck; the manifest script covers `assets/signals/spectral-oli/` and its note names C2; **served files unchanged** |
| RC head | the records commit that carries this file (named in STATUS and in Claude's message to Chad) |

**Served bytes preserved:** the four changed served text files have identical Git blobs at `c46befe` and `6678f0f`:
- `signals-spectral.js` `b58128c5`
- `signals-spectral-oli.js` `91e9f9bd`
- `signals.html` `99494e04`
- `sources.html` `04e2ef02`

The two band-data files are also unchanged (`git diff --quiet c46befe 6678f0f` over all six served paths: no difference).

## 3. Final scope (against base `e4e3e75`)

- **Served paths, the manifest's 165:**
  - Added 3: `signals-spectral-oli.js`, `assets/signals/spectral-oli/SOURCE.json`, `assets/signals/spectral-oli/usgs-splib07-oli-bands.json`.
  - Changed 3: `signals.html`, `sources.html`, `signals-spectral.js`.
  - Removed 0.
- **Protected, unchanged:**
  - §1: its HTML block, and `signals-landsat.js`, byte-identical to main (suite check 0e);
  - the §2 native data `assets/signals/spectral/*`;
  - the ionosphere files;
  - `signals-overview.js`;
  - `index.html`;
  - `REGISTER.md`.
- **Non-served changes:**
  - builder `phase1/signals/build_spectral_oli.py` and suite `phase1/signals-spectral-oli-ui.test.cjs`, both reviewed;
  - `phase1/signals/release_manifest.mjs`: header comment, coverage of `assets/signals/spectral-oli/` and the note. Its logic is otherwise unchanged, following the same pattern as each section before;
  - records under `reviews/`, `docs/` and `STATUS.md`.

## 4. Served-file manifest and verifier

- **Source:** written from a clean `git archive` export of `6678f0f`, run from the export root. Base: the in-force S12 manifest `reviews/evidence/2026-12-09-signals-s12-rc-manifest.json` (162 paths, `6c6197ec…5643`).
- **Manifest `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json`:** 165 paths, 27,336 B, sha256 `e199a154845604faa77d2e4a6bf4937d6107348804cb2944abb597031f30f667`.
  - Added 3, changed 3, removed 0; `--check`: equal, 165.
  - **Independent check:** the 162 base paths keep their order, with the three new paths appended. All 165 export files hash to their manifest values. The 159 unchanged base entries, including the ionosphere ones, carry over unchanged.
- **Verifier `reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js`:** 20,949 B, sha256 `7f9af5b69a4c57a45210375f10072fa61dd9133ba50dd3089b35ceef9314b3e1`. It pins `MANIFEST = "reviews/evidence/2026-12-09-signals-c2-rc-manifest.json"`, that manifest's sha256 and candidate `6678f0f`. Generated once.

## 5. Local integrity and negative controls

Files: `reviews/evidence/2026-12-09-signals-c2-rc/local-verify-and-negative-controls.txt`, runner `local-verify.mjs`. The runner is a copy of the S12 runner with modes for the overlay, the band data, the §2 module and the C2 manifest. It serves the clean export and replaces only the verifier's `SITE` constant.

| Mode | `manifest_ok` | Result |
|---|---|---|
| clean | true | **165/165** |
| one byte of `signals-spectral-oli.js` flipped | true | 164/165, exactly the overlay bad |
| one byte of the manifest flipped | **false** | — |
| band data removed (404) | true | 164/165, exactly the band file bad |
| overlay removed (404) | true | 164/165, exactly the overlay bad |
| main's `signals-spectral.js` served | true | 164/165, exactly the §2 module bad |
| ionosphere WebP removed (404) | true | 164/165, exactly the WebP bad |
| clean export checked with the **in-force S12 verifier** | true | 159/162, exactly `signals.html`, `sources.html`, `signals-spectral.js` bad (S12's pins no longer fit once C2 is live) |

**After an approved release:** check the live manifest's sha256 first, then run this verifier unchanged and detached. **Pass = `manifest_ok` true and 165/165.** Until then the S12 manifest and verifier stay in force.

## 6. Tests: fresh and reused, attributed

- **Fresh at this RC (the manifest script changed):** `phase1/signals/tooling-t1-t2.test.mjs` **14/14**. 2b names 9 of 9 data folders, including `assets/signals/spectral-oli/`. 2c's parts add up (63 + 30 + 72 = 165). 2a (historical, frozen) passes.
  - `phase1/signals/historical-gates.test.cjs` **22/22** on the full-history clone.
  - Logs in `reviews/evidence/2026-12-09-signals-c2-rc/`.
- **Reused (served bytes identical to the passed preview `c46befe`), Claude's preview r1 evidence:**
  - C2 suite 85/85 with 23/23 fault controls;
  - builder `--check` and 5/5 builder faults;
  - §2 suite 87/87 with three nearby controls;
  - `signals-ui` 66/66.
  - From the first preview (Sources unchanged since): `smoke-fixes` 114/114.
- **GPT's attributed evidence:** the preview review (24/24 packet hashes; 20 SOURCE member hashes; data byte-identical to the reconstructed candidate) and the r1 recheck (17/17 packet hashes; 7/7 lifecycle scenarios; 10/10 schema cases).
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, device performance. No live verification before release.

## 7. Private-material boundary

- **The final local scan runs after this records commit,** so that every new record is scanned:
  - `build_iono.py check-activated` with the private inputs against base `e4e3e75` and against the activation base `48ac68e`;
  - `signals-iono-activated` in local mode (`CANDIDATE_BASE` = `e4e3e75`).
- The private inputs (retained ionograms, ionogram lists, earlier payload revisions, correspondence) are staged from the Mac into the cloud workspace for the scan only, never committed, and deleted from the workspace afterwards.
- The results go in GPT's packet on the Mac and will be filed in the release record. They are not committed here, because a log of the head cannot be inside that head.
- The C2 files carry no ionosphere or correspondence material. The scan is the proof.

## 8. Sizes (complete files; caps accepted by Chad)

| Cap | Measured | Cap |
|---|---|---|
| §2 module | 18,481 | 18,500 |
| Opening §2 (module + native data) | 44,596 | 45,000 |
| Overlay module | 8,989 | 9,000 |
| Band data | 8,741 | 9,000 |
| First-use increment | 17,730 | 18,000 |
| Through first use | 62,326 | 63,000 |
| `signals.html` growth over main | 2,172 | 3,000 |

The manifest's byte counts for these files equal the table.

## 9. Carried, unchanged

- Chad's two privacy decisions.
- The 320 px Sources overflow from three older entries.
- Device, accessibility and network limits.
- The source rechecks due (NOAA GOES 18 Dec; EarthScope 15 Dec; others yearly).
- The 7 kept branches.
- `signals-c2-assess` and `signals-c2-ui` are kept until close-out (both contained in this RC's history).
- **Rollback after a release:** `git revert -m 1 <merge>`, on Chad's authority; the S12 manifest `6c6197ec…5643` and verifier `5d3e9d3b…4a08` would then apply again.
