# SIGNALS C3 `signals-c3-rc` release candidate, 10 Dec 2026. For GPT's review

10 Dec 2026 · Claude · times SAST. **Page only. No merge or deployment.** Production needs Chad's own "Approve: …" line naming the exact RC head; GPT's suggested lines are never his approval.

## 1. Instruction, decision and review
- **Chad (10 Dec):** "Accept C3’s static HTML-growth cap of 4,500 B against frozen base `cb4e0fe`; all other caps stay unchanged. File GPT’s recheck and evidence unchanged, record my cap decision, verify the affected cap check, and prepare the page-only RC for GPT review. No merge or deployment."
- **Cap decision recorded:** D7 static `signals.html` growth **4,500 B against `cb4e0fe9086890abd90a3306d7a4bce445fb2e7b`** (was 3,500 B); data 38,000 B, module 14,000 B and C3 first use 52,000 B unchanged. The C3 suite's default now encodes 4,500 B.
- **GPT's focused recheck of preview r1 `d76d124`: PASS, filed unchanged:** `reviews/2026-12-10-signals-c3-preview-r1-recheck-gpt.md` (6,518 B, sha256 `6099f94f6c2f4fb860f8491af88b7f117ee325722e69aa59d2b983545e4c9a6d`) and `reviews/evidence/2026-12-10-signals-c3-preview-r1-recheck-gpt/SIGNALS-C3-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-10.zip` (11,443 B, sha256 `a78554af0ead78a62bdac745ba00377eec737348ca8c2b080c3e86c901a0507f`); both equal GPT's originals; the zip's copy of the report is byte-identical.

## 2. Identities
| | |
|---|---|
| Main | `a637383143a1762911e8a3c29d5d6f715dfe01d3` (records only since the frozen base; 0/165 served paths changed) |
| Frozen integration base | `cb4e0fe9086890abd90a3306d7a4bce445fb2e7b` |
| Passed preview | `d76d12499f7e4a469014fbb4520abf064813f866` (GPT r1 recheck PASS) |
| RC branch | `signals-c3-rc`, from `d76d124` |
| **Candidate (payload)** | **`c4e4bd9a43c5088aa4bde272ae25d29ca2fe7f5c`**: files GPT's recheck; the suite's cap set to Chad's 4,500 B; the manifest script covers `assets/signals/schumann-longterm/` and names C3; REGISTER entry; pre-freeze Zenodo recheck. **Served files unchanged from `d76d124`** (`git diff --quiet d76d124 c4e4bd9` over `signals.html`, `sources.html`, `signals-schumann-longterm.js`, `assets/`: no difference). |
| Assessment branch | `signals-c3-assessment` `aae2f14` merged into the RC after the payload (docs and evidence only; served paths unchanged from `c4e4bd9`) |
| RC head | the records commit that carries this file (named in STATUS and in Claude's message to Chad) |

## 3. Final scope (against the in-force C2 manifest)
- **Served paths, the manifest's 168:** added 3 (`signals-schumann-longterm.js`, `assets/signals/schumann-longterm/SOURCE.json`, `assets/signals/schumann-longterm/nck-f1-1994-2014-monthly-hourly.json`); changed 2 (`signals.html`, `sources.html`); removed 0.
- **Protected, unchanged:** `signals-schumann.js` and `assets/signals/schumann/` (released §8, suite 0g); all 14 earlier inline loaders in `signals.html` byte-identical to `cb4e0fe` (0h); the Feb 2023 load block, table and intro byte-identical (0i); every other served path (163 unchanged base entries).
- **Non-served:** builder and its test, the C3 suite, the SRI helper, `phase1/signals/release_manifest.mjs` (C3 header line, the new folder, the note), `REGISTER.md`, records under `reviews/`, `docs/`, `STATUS.md`.

## 4. Served-file manifest and verifier
- Written from a clean `git archive` export of `c4e4bd9`, run from the export root; base the in-force C2 manifest `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json` (165 paths, `e199a154…f667`).
- **Manifest `reviews/evidence/2026-12-10-signals-c3-rc-manifest.json`: 168 paths, 27,651 B, sha256 `859f77e962382b0e63ea373dd04e62cf0b33f139b1f77e6f22efafe794736816`.** Added 3, changed 2, removed 0; `--check`: equal, 168. Progress line: 64 root page files + 32 SIGNALS data files in 10 folders + 72 kept from the base.
- **Independent check:** the 165 base paths keep their order with the three new paths appended; all 168 export files hash to their manifest values; changed against C2 exactly `signals.html` and `sources.html`; 163 base entries carried over unchanged; `candidate` = `c4e4bd9…`.
- **Verifier `reviews/evidence/2026-12-10-signals-c3-rc-live-verify.js`: 21,323 B, sha256 `66d6acfd99bd0bc733a04cf17aad8cae5836fd3cee72bc721b7ca993f6a33099`.** Pins the C3 manifest, its sha256 and the candidate. Generated once.

## 5. Local integrity and negative controls
`reviews/evidence/2026-12-10-signals-c3-rc/local-verify-and-negative-controls.txt`, runner `local-verify.mjs` (a copy of the C2 runner with modes for the C3 module, the C3 data, the page and the C3 manifest; it serves the clean export and replaces only the verifier's `SITE` constant). Run 09:53:22–09:53:25 SAST.

| Mode | `manifest_ok` | Result |
|---|---|---|
| clean | true | **168/168** |
| one byte of `signals-schumann-longterm.js` flipped | true | 167/168, exactly the module bad |
| one byte of the manifest flipped | **false** | — |
| C3 data removed (404) | true | 167/168, exactly the data file bad |
| C3 module removed (404) | true | 167/168, exactly the module bad |
| the base `cb4e0fe` `signals.html` served | true | 167/168, exactly `signals.html` bad |
| ionosphere WebP removed (404) | true | 167/168, exactly the WebP bad |
| clean export checked with the **in-force C2 verifier** | true | 163/165, exactly `signals.html` and `sources.html` bad (C2's pins no longer fit once C3 is live) |

**After an approved release:** check the live manifest's sha256 first, then run this verifier unchanged and detached. **Pass = `manifest_ok` true and 168/168.** Until then the C2 manifest and verifier stay in force.

## 6. Tests: fresh and reused, attributed
- **Fresh at this RC (Claude):**
  - the cap change: C3 suite **111/0** with the 4,500 B default (growth 4,462 B); control `CAP_HTML=4461`: **110/1, exactly 0f** (`reviews/evidence/2026-12-10-signals-c3-rc/c3-cap-check.log`, `c3-cap-control.log`);
  - the manifest script change: `tooling-t1-t2` **14/14** (2b names 10 of 10 folders incl. `assets/signals/schumann-longterm/`; 2c 64 + 32 + 72 = 168); `historical-gates.test.cjs` **22/22** on the full-history clone.
- **Reused (served bytes identical to the passed preview `d76d124`), Claude's preview r1 evidence:** C3 suite 110/1 twice (the one failure being the then-3,500 B cap), old-head proof on `55e11a2`, builder 269/0, §8 153/0, `signals-ui` 66/0, 24 fault controls by composition as disclosed in the r1 record; `smoke-fixes` 114/0 from the first preview (Sources unchanged since).
- **GPT's attributed evidence:** the preview review (data, scope and blob checks; builder 269/0; VM checks) and the r1 recheck (identities, loader preservation, SRI, VM fault comparison).
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, device performance and comfort at 390 px. No live verification before release.

## 7. Private-material boundary
- **The final local scan runs after this records commit,** so that every new record is scanned: `build_iono.py check-activated` with the private inputs against `cb4e0fe` and against the activation base `48ac68e`; `signals-iono-activated` in local mode.
- The private inputs (retained ionograms, ionogram lists, earlier payload revisions, correspondence) are staged from the Mac into the cloud workspace for the scan only, never committed, and deleted from the workspace afterwards. Results go into GPT's packet on the Mac and will be filed in the release record.
- The C3 files carry no ionosphere or correspondence material; the scan is the proof.

## 8. Sizes (complete files; caps as decided by Chad)
| Cap | Measured | Cap |
|---|---|---|
| C3 data | 36,969 | 38,000 |
| C3 module | 13,995 | 14,000 |
| C3 first use (module + data) | 50,964 | 52,000 |
| Static `signals.html` growth over `cb4e0fe` | 4,462 | **4,500** (Chad, 10 Dec) |

The manifest's byte counts for these files equal the table.

## 9. Carried, unchanged
- Chad's two privacy decisions; the 320 px Sources overflow from three older entries; device, accessibility and network limits (V1–V4).
- Source rechecks due (NOAA GOES 18 Dec; Zenodo 13220677 yearly, last 10 Dec 07:52:31 UTC); the EarthScope item is resolved (wait; account ready).
- The 7 kept branches. `signals-c3-assessment` (merged into this RC with `--no-ff` after the payload commit: docs and evidence only, no served path) and `signals-c3-ui` are kept until close-out; both are contained in this RC's history.
- **Rollback after a release:** `git revert -m 1 <merge>`, on Chad's authority; the C2 manifest `e199a154…f667` and verifier `7f9af5b6…b3e1` would then apply again.
