# Moon item 12a / P2 — release candidate: V3.1 8 px/deg height layer (for GPT's release review)

29 Nov 2026, 13:21 UTC (clock reading) · Claude · **branch only: no merge, deployment, hub change or new acquisition; no work on 12b or 12c.**

## Authority
- **GPT's preview review**, filed unchanged on main `62eae0c`: `reviews/2026-11-29-moon-lola8-ui-gpt-review.md` (sha256 `a9acc91d…f1dc4`, equal to the Mac copy). PASS for preparing a release candidate from `a615d80`, with five follow-through items (§4 of that review).
- **Chad's own go (29 Nov):** "Go: prepare the P2 release candidate from a615d80, keeping the 2880 design and accepting the 9,061,137 B optional download. Complete GPT's RC notes and return it for release review. No merge, deployment, new acquisition or work on 12b/12c."

## Candidate
- **Branch `moon-lola8-ui`, candidate `1db31a8d2ea195e51efba9e55e3a7193d23a5eb3`.**

| Commit | What |
|---|---|
| `e83652a` | preview payload (unchanged): V3.1 assets, `build_lola8.py`, `moonsci.js`, `moonglobe.js` (one hook line), `moon.html`, adapted height suite, comparison tool |
| `a615d80` | the temperature and neutron suites route the new height file names (suite maintenance) |
| `6893a29` | merge of fresh main `62eae0c` (main held only records since the branch's base `fa0af04`; no conflict) |
| **`1975b34` = `L8_MAIN`** | RC payload: `sources.html#moonheight`, REGISTER (new V3.1 entry marked release candidate; one line on the V3.0 entry), `assets/moon/lola/SOURCE.json` (V3.1 block added; V3.0 keys unchanged), `served_manifest.mjs` and the new manifest, height suite F checks |
| `1db31a8` | Animals narrow pin maintenance (this suite only; parent `1975b34`) |

- **Exact changed paths, `62eae0c..1975b34` (15, = `L8_FILES`):** `REGISTER.md`, `assets/moon/lola/SOURCE.json`, `assets/moon/lola/ldem8-v31-colour-R1.png`, `assets/moon/lola/ldem8-v31-m-R1.i16.gz`, `moon.html`, `moonglobe.js`, `moonsci.js`, `phase1/moon-diviner-ui.test.cjs`, `phase1/moon-height-ui.test.cjs`, `phase1/moon-lend-ui.test.cjs`, `phase1/moonsci/build_lola8.py`, `phase1/moonsci/compare_lola8_views.cjs`, `phase1/moonsci/served_manifest.mjs`, `reviews/evidence/2026-11-29-moon-lola8-manifest.json`, `sources.html`. Plus `phase1/animals-tab-ui.test.cjs` in `1db31a8`.
  - The sibling height-route maintenance (`moon-diviner-ui`, `moon-lend-ui`) is in this list on purpose (GPT note 3).
- **Unchanged (checked in 13ak):** the V3.0 files `ldem4-m-R1.i16.gz` and `ldem4-colour-R1.png`, `build_lola.py` (its `--check` still passes), `moonsci.css`, `craft.js`, `moonlroc.js`, `mooncrater.js`, `index.html`, `style.css`, the animals files and the hub.
- **Page and data unchanged since GPT's preview review:** `moonsci.js`, `moonglobe.js`, `moon.html` and both V3.1 assets are byte-identical to `a615d80`.

## 1. Fresh main (GPT note 1)
Main `62eae0c` was merged in with `--no-ff` (`6893a29`). Since `fa0af04` it held only records: the 12a step-2 review, the preview packet and evidence, GPT's preview review, STATUS, HANDOVER and the checklist. Nothing from other workstreams was touched. Historical V3.0 assets, release manifests and records are intact.

## 2. Sources, REGISTER, SOURCE.json (GPT note 2)
- **`sources.html#moonheight`** (replaced in place, same position, same shortcut):
  - 0.125° cells; source `LDEM_16_FLOAT` V3.1 (release 37, PDS4 `ldem_16_float::1.0`).
  - Our equal-weight 2 × 2 averaging of the 1/16° grid. "A finer grid is not a measure of accuracy."
  - The count grid is V3.0 from an earlier release, "not shown to describe the V3.1 heights, and nothing on this page uses it".
  - A dated "Changed on 29 Nov 2026" paragraph: previously `LDEM_4_FLOAT` V3.0; the two differ by about 89 m RMS on a common 0.25° grid, more near the south pole; "Individual readouts can change by more than that, because the cell is also smaller"; "Neither product is shown here to be more accurate".
  - Withholding kept, with its V3.0 reason stated as such: "this has not been re-examined for V3.1".
  - Source hash, both file sizes, rounding half to even, and the device check.
  - No NaN or undefined tokens.
- **REGISTER:** a new entry for `LDEM_16_FLOAT` V3.1, marked **RELEASE CANDIDATE, not live**. It records:
  - source, label, LIDVID, DOI, and the absence of a published checksum
  - the label-extremes mismatch, recorded and not adjusted
  - the counts as context only
  - the reduction, rounding and withholding
  - both files with sizes and hashes, and the builder environment
  - request method (9,061,137 B on first use), limits, and the version check (29 Nov 2026)
  The V3.0 entry gains one line ("to be superseded on the page… stays as the record") and is otherwise unchanged.
- **`assets/moon/lola/SOURCE.json`:** a `v31_8ppd_release_candidate` block (source, counts note, build, files, download size, last checked). The V3.0 keys are unchanged; the only edit to them is the comma after `page_rules`.

## 3. Animals pins (GPT note 3)
- **`L8_MAIN` `1975b34`, `L8_PARENT` `62eae0c`.**
- **13e moon.html (V3.1 height):** held byte-identical to `L8_MAIN`. `lola8Ok` requires each of the two replaced passages once, with the V3.1 wording, the two new keys present and the old ones absent. With the two passages put back to `MR_MAIN`'s and the keys put back (`noLola8`), the file must still equal `MR_MAIN`'s, and through it the whole chain behind (LAMP, LEND rounding, LEND, CRaTER, LROC, temperature, height, main).
- **13q moonglobe.js:** byte-identical to `L8_MAIN`; holds the one `maxTex` line exactly once; with that line removed it is byte-identical to `MH_MAIN` as before.
- **13e sources.html (V3.1 height):** byte-identical to `L8_MAIN`, with one Moon height section holding the key phrases and hashes (`lola8SourcesOk`). With that section put back to `MR_MAIN`'s (`noL8Src`), the Mini-RF and earlier chain and the Nature-context/Tides/Animals checks run unchanged.
- **13ak:** `62eae0c..1975b34` changes exactly the 15 literal `L8_FILES`, and none of the listed must-not-change files.
- **13al:** the maintenance after `L8_MAIN` is one commit, parent `L8_MAIN`, changing this suite only.
- **Tamper breaks:**
  - new: `l8-moon-legend-edited`, `l8-moon-source-old`, `l8-moon-globe-key-old` (13e moon.html (V3.1 height)); `l8-globe-edited` (13q); `l8-sources-edited`, `l8-sources-counts-used` (13e sources.html (V3.1 height))
  - re-pointed: `rd-moon-key-old` now puts Mini-RF's `moonsci.js` key in place of the V3.1 one and is caught at 13e moon.html (V3.1 height); Mini-RF's key is no longer served
  - kept: all 17 earlier ones
- **Kept:** `MR_MAIN` and every baseline behind it, and every historical scope check (13ai/13aj and earlier). Nothing was broadened or disabled.
- **Correction carried from the preview packet:** its "15 pin-only" Animals failures included 7 maintenance-chain checks (13n–13ab) that failed only because that clone was shallow. With full history the preview gave 311/8.

## 4. Served manifest (GPT note 4)
- **New:** `reviews/evidence/2026-11-29-moon-lola8-manifest.json`, **59 files** (39 root page files + 20 assets), sha256 `a57bff95…9df9e1e`. It is the Mini-RF manifest's 57 plus `assets/moon/lola/ldem8-v31-colour-R1.png` and `ldem8-v31-m-R1.i16.gz`.
- Changed entries against Mini-RF's: `moon.html`, `moonglobe.js`, `moonsci.js`, `sources.html`, `assets/moon/lola/SOURCE.json`.
- The V3.0 `ldem4-*` files stay listed because they stay served.
- Earlier manifests are unchanged. `served_manifest.mjs` now writes and checks the new file; use only `--check` or `--pane`.

## 5. Final validation (frozen worktree `1db31a8`, served by `python3 -m http.server 8899` from that tree)
Run 12:09:54–13:16:25 UTC (14:09–15:16 SAST; clock readings from the run log) in three lanes. One suite was rerun alone at 12:47 UTC after a package was installed. The five main-exception suites and tides-ui then ran on main `62eae0c` from its own worktree on the same port, 13:17–13:20 UTC. Logs: `reviews/evidence/2026-11-29-moon-lola8-rc-logs.tgz` (run script, summary, every suite log, the 24 tamper logs, the 13 page-break logs and summary, the main-baseline logs, and the full-history Animals run on `a615d80`).

| Check | Result |
|---|---|
| `build_lola8.py --check` | both committed files equal the rebuild byte for byte; raw plane = GPT's target |
| `build_lola.py --check` (V3.0 record) | both V3.0 files still equal their rebuild (untouched) |
| `served_manifest.mjs --check` | **59 files** match this tree (39 root page files + 20 assets) |
| **`moon-height-ui`** | **120/0** (115 at the preview, plus F: Sources section present once; V3.1, reduction, changed scale and version, counts unused, V3.0 reason for withholding, hashes, sizes and device check named; no accuracy claim, NaN or undefined; Moon page source line; Details link) |
| height page breaks | **13 of 13 caught**, each exit 1 with its pattern applied (fails: be 31, late 1, nolock 2, norestore 2, early 15, nocache 2, row 12, col 24, noraw 3, nopin 2, nofirst 1, norevoke 4, nomax 2) |
| **`animals-tab-ui`** | **323/0** (319 + 13e moon.html (V3.1 height), 13e sources.html (V3.1 height), 13ak, 13al; 13q re-pointed) |
| Animals tamper breaks (`SECTIONS=13`) | **24 of 24** `BREAK CAUGHT` at the expected check: the six new l8 ones and `rd-moon-key-old` at the V3.1 checks; the 17 earlier ones where they were |
| Moon, Sky, craft, Sun | moon-minirf-ui 118, moon-lamp-ui 108, moon-lend-ui 89, moon-diviner-ui 178, moon-globe 67, moon-lit 138, moon-lro-path 68, moon-lroc-ui 78, moon-crater-ui 51, moon-light 27, skycraft-ui 77, sun-globe 103, **sky-moon-texture-ui 197** (first run stopped on a missing test package, `astronomy-engine`, before any assertion; rerun alone after installing it): all 0 failed |
| Suites reading `sources.html` or shared pages | timeline-ui 594, tides-nav 2,882, timeline-changes-build 49, backdrop-layer 27, dustrgb-ui 67, nature-context-ui 78, quakes-ships-status-ui 124, ships-retain-ui 42, soil-ui 47, fire-status-ui 279, freshness-wording-ui 156, optional-layers-status-ui 230, night-lights-ui 152: all 0 failed |
| **Exceptions, compared line by line with main `62eae0c` the same day** | `timeline-mixed-assets` 16/2, `kept-ui` 18/3, `ux-round1` 33/1, `osmc-reliability-ui` 40/1 (an incomplete test, not a pass), `smoke-fixes` (harness timeout, 11 FAIL lines): **identical failing lines on both**. In timeline-mixed-assets the only other difference is the Sources page's element count (1,549 against 1,546: the new section). `tides-ui`: T1a only on the branch (by design); main 60/0. |

Exit codes for the main-baseline runs were mis-captured in the summary: the `$(date)` in the log line ran before `$?`, the slip in the LEND lessons. The comparison above uses the failing assertion lines, not those exit codes.

## Design and cost, unchanged from the preview (Chad's choice)
2880 × 1440 texture; **9,061,137 B on first use** (grid 6,933,600 B `d38d9a9f…`, picture 2,127,537 B `ec929464…`), against 2,578,646 B today: about 6.48 MB more, still optional. The numeric contract is unchanged: raw plane `80decf67…71ce` = GPT's independent target, re-derived again by GPT at the preview.

## Limits carried (GPT note 5)
- **Timings:** one run per variant on a software renderer, scoped as observations: 728 vs 862 ms click to painted; 182 vs 392 ms from a sampled point after commit until the texture was held, which is not a GPU-upload benchmark. No general claim that 4096 is always twice as slow.
- **Memory figures** are calculated texture storage, not measured GPU, process or peak memory.
- **Texture check:** `maxTextureSize` ≥ 2880 establishes a dimension limit only, not allocation success or acceptable performance on a phone.
- **Not verified:** a real phone, Safari, a screen reader, hardware rendering, device performance.
- **Unexplained, recorded:** the V3.1 label's extremes; V3.0/V3.1 agreement north of 89.5°N (not re-examined; withholding kept).

## After GPT's release review
Release needs Chad's own Approve line naming `1db31a8d2ea195e51efba9e55e3a7193d23a5eb3`. Then:
- merge, and a live served check generated from the reviewed manifest file itself (59 paths, its sha256 checked first)
- a bounded live functional check: off by default; two requests on first use; the readout at a named cell; the texture-limit path is not triggerable live; switching to another layer and back; lighting restored; Details reaches `sources.html#moonheight`
- REGISTER marked live, checklist and records

12b and 12c stay queued. Sun and Parker wait for the full Moon close-out.
