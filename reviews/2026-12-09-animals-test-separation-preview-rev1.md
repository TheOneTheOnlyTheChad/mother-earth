# Animals test separation, revision 1 (9 Dec 2026): GPT R1–R3. Tests-only preview for GPT's focused recheck

9 Dec 2026 · Claude · **tests only.** Branch `animals-test-separation`. The revision change commit is `898158926eabcf48b499ee7a7e57b956500d53dd` (one file, `phase1/animals-tab-ui.test.cjs`, +66 −52 against the previous change `0c5b3b2`). It sits on top of the held preview head `98dc0e5`, still from verified main `48872ef55ad16f385388a165cbaed0469b4076a1`. This record and the evidence are in the records commit that follows it. **No served file changed. No merge, deployment, manifest, C2 or handover.**

**GPT's review (HOLD at `98dc0e5`) is filed unchanged:**
- `reviews/2026-12-09-animals-test-separation-preview-review-gpt.md` (8,709 B, sha256 `5f66ea7b72c4300cee157a875d77a5fad6900f51d1507a87ae249a1330a15225`);
- `reviews/evidence/2026-12-09-animals-test-separation-preview-review-gpt/ANIMALS-TEST-SEPARATION-PREVIEW-REVIEW-EVIDENCE-2026-12-09.zip` (92,530 B, sha256 `ba87f61ecb515e3bd60abddee259223bbabf76c317c95a0edf90548fcba758c9`).

Both match the originals in `~/Documents/ChatGPT/Mother Earth/`.

**Chad (9 Dec):** "GPT holds preview `98dc0e5` for R1–R3 … Split 13m's historical comparison from its current Soil conditions … Remove working-tree success fallbacks from historical maintenance checks. Missing maintenance history must fail clearly. Scope 13c2's identifiers to the actual Animals section and count `#animals` links independently of attribute formatting. Add controls for both reproduced false passes. Return a revised tests-only preview with updated mapping/counts and focused proofs. Recheck section 13 and relevant controls. Reuse the unchanged 269 functional results after confirming their code and shared setup remain unchanged."

## 1. Changes
| Finding | Change in `8981589` |
|---|---|
| **R1: 13m** | 13m now reads **commits only**: `af89de2..86071bf` changes exactly the 11 listed files (app.js not among them; index.html and sources.html among them); the retired fixture is absent at both commits; the full table **at `86071bf`** carries its pinned hash. Its three current-tree conditions are **split out and retired** as `RETIRED_13 '13m current-tree conditions'`, printed every run with its owners: no fixture file in the working tree; the working-tree table hash; the working-tree soil.js equal to 86071bf's. Owners (corrected at integration per GPT N1): Soil behavior and full-table/fixture validation: soil-ui. Soil data integrity: soil.js's pinned table fingerprint. The in-force served manifest covers soil.js; the Soil table is not one of its 162 paths. They are not kept as current checks because they are Soil's own byte and data guarantees, not Animals behaviour. New historical-input control **`BREAK=hist-13m-scope`**: 13m measures `af89de2` against the first commit after `86071bf` (which also changes this suite), so the scope comparison must fail. |
| **R2: maintenance gates** | All **20** working-tree success fallbacks (`info = { uncommitted: cur }`) are removed from 13n, 13p, 13s, 13u, 13w, 13z, 13ab, 13ad, 13af, 13ah, 13aj, 13al, 13an, 13aq, 13at, 13av, 13ay, 13bb, 13be and 13bh. If no commit after the payload on the ancestry path to HEAD touches this suite, the gate **fails** with `maintenance: "not found … a working-tree difference is not accepted as historical proof"`. The committed comparison and its expectations are unchanged: parent = payload, changes only this suite. The names' "(before it is committed …)" clause is replaced by "(committed history only)". |
| **R3: 13c2** | The six identifiers and the Low-use class are now looked for **inside the actual Animals section**, from `<h2 id="animals">` to the next `<h2`; the zebra paragraph must also be there. **Every** anchor whose href is `#animals` is counted, in any attribute layout and with any quoting: exactly one, reading "Animals". The zebra context text and placement check, the "private preview" check and the assessment card are unchanged. New controls reproduce GPT's two false passes: **`BREAK=as-shortcut-duplicate-formatted`** adds `<a class="x" href="#animals">Animals</a>` beside the real shortcut; **`BREAK=as-source-id-moved`** takes "ptt id 98364" out of the Animals section and puts it before Search. |

**Audit for other current-tree reads:** no other historical gate reads the working tree. The only `served(`, `readFileSync` and `existsSync` uses left in section 13 are in the current checks 13c1 and 13c2 (searched across section 13).

## 2. Updated mapping and counts
The maps are `section13-assertion-map-rev1.tsv` and `section13-control-map-rev1.tsv` in `reviews/evidence/2026-12-09-animals-test-separation-preview-rev1/`.

| Class | Assertions | Change from the held preview |
|---|---|---|
| Current | **4** (13c1, 13c2, 13e sources.html (assessment card), 13f Earth now) | 13c2 scoped (R3) |
| Historical | **42** (13a; 21 payload-scope gates; 20 maintenance gates) | 13m commits only (R1); 20 fallbacks removed (R2) |
| Retired | **78 pins** (unchanged) plus **one component**: 13m's current-tree conditions | new RETIRED_13 entry |

**Fault controls (now 107):**
- **15 active:** 2 kept, 10 retargeted, and 3 new (`as-shortcut-duplicate-formatted`, `as-source-id-moved`, `hist-13m-scope`).
- **92 retired:** unchanged; still refused as unknown.

## 3. Focused proofs (container; runs one at a time; logs in the rev1 evidence folder)
| Proof | Result |
|---|---|
| Section 13 at `8981589` | **46/0**: current 4/0, historical 42/0 (`section13-8981589.log`) |
| The 15 active controls (`SECTIONS=13`) | Each applies and fails **exactly one** check, its intended one: 13c1 ×5, 13c2 ×7 (including the 2 new), 13e assessment card ×2, **13m ×1** (`hist-13m-scope`: `extra: ["phase1/animals-tab-ui.test.cjs"]`) |
| **R1 reproduction** (throw-away clone of `8981589`; current soil.js edited, the current table changed by one byte, the fixture file added) | **New suite:** 13m PASS, section 13 46/0, historical 42/0. **Old suite (`0c5b3b2`) on the same tree:** 13m FAIL, historical 41/1. Current Soil changes no longer move the historical result; the input fault above still fails it. |
| **R2 reproduction** (throw-away clone at `86071bf`, so HEAD = SOIL_MAIN and no maintenance commit exists; the suite placed in the working tree as an uncommitted suite-only difference, `git diff` showing only the suite) | **Old suite:** 13n PASS through the working-tree route. **New suite:** 13n **FAIL**, `maintenance: "not found: no commit after 86071bf …"`. The other 19 maintenance gates fail the same way, each naming its payload. Other failures in that run come from the old tree and are not under test. |
| **R3 reproduction, duplicate shortcut** (sources.html edited on disk in a throw-away clone) | **Old 13c2:** PASS (the false pass). **New 13c2:** FAIL, `anchors: ["Animals","Animals"]`. |
| **R3 reproduction, identifier moved out of Animals** | **Old 13c2:** PASS (the false pass). **New 13c2:** FAIL, `missingFromSection: ["ptt id 98364"]`. |
| Unchanged Sources page | New 13c2 PASS |

**Reusing the 269 functional results.** The full suite at `0c5b3b2` gave 315/0: 269 checks outside section 13, plus the section-13 checks. Its log is `animals-tab-ui-full-0c5b3b2.log` in the preview evidence. I compared `0c5b3b2` with `8981589` section by section:
- **Sections 1–12 and 14–19:** byte-identical.
- **The preamble:** differs only by one `RETIRED_13` entry and three new `BREAKS`/`EXPECT` entries. These are read only when a `BREAK` is named.
- **`served()`, the server and the browser setup:** unchanged.

So the 269 functional results stand without the five-minute full run. With section 13 now 46/0, the full-suite figure is 315/0 (current 273, historical 42) by composition. It was not re-measured in one run.

## 4. Scope: zero served changes
From `scope-check-8981589.txt`:
- **Files changed against main:** 1, `phase1/animals-tab-ui.test.cjs`.
- **The 162 in-force served paths:** `git diff --quiet` over them exits 0.
- **Outside `phase1/`, `reviews/`, `docs/` and `*.md`:** nothing changed.
- **`release_manifest.mjs --check`** on a clean export: "equal: 162 paths".

## 5. Carried, unchanged
- **Held:** C2 and the handover.
- **Still open:**
  - Chad's two privacy decisions;
  - the older Sources overflow at 320 px;
  - the activation local-mode limit;
  - untested surfaces: device, VoiceOver, bfcache, network, audio timing and transfer sizes.
- **Not newly established:** the existing non-13 functional controls were not rerun and remain as they were (GPT's note).
