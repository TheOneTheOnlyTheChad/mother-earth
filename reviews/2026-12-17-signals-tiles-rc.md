# SIGNALS tiles release candidate: the central signal viewer as the default view of signals.html

17 December 2026 · Claude · **RELEASE CANDIDATE for GPT's final review.** No merge or deployment. Production needs Chad's own `Approve:` line naming the exact candidate.

## 0. Instruction

**Chad (17 Dec), verbatim:** "Bro, GPT's focused recheck is PASS at ffd1c02c14249bbc087b84fabb39e9303f1b01cf. File his recheck, evidence and separately labelled public-filing derivative. Correct the hash and stale cap wording identified in his report. Record that the duplicate-copy restriction is our export safeguard; don't describe it as an explicit SANSA screenshot ban. Keep the screenshot excluded. Don't rewrite or force-push history. Prepare a clean RC from current main carrying the reviewed changes without the image-containing preview ancestry. Return the exact RC, manifest and pinned verifier for GPT's final review. No deployment yet."

**Chad's decisions during RC preparation (17 Dec, answering two questions):**
- **Default page:** "Tiles default + fallback". `signals.html` opens the viewer. `?design=full` (and "All sections, one page") gives the full page, and old anchors keep working.
- **Measurement override:** "Keep 1–3 only". The default stays at 3; `?cap=1` or `?cap=2` remain for eviction tests; nothing can raise retention above the default.
- **Earlier decisions in force:** the §8 size caps are accepted, and default retention stays at three (D-2 record §8, §11).

## 1. Candidate

| | |
|---|---|
| Main | `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa` (unchanged; the RC branch's base) |
| Passed preview | `signals-tiles-d2` at `ffd1c02c14249bbc087b84fabb39e9303f1b01cf` (GPT: PASS for RC preparation); records head `3a0dc695` |
| RC branch | `signals-tiles-rc`, from main |
| Part 1 | `8e45764e`: one commit on main carrying the preview's tree (as at `3a0dc695`; served files byte-identical to `ffd1c02c`) and the design-assessment records (`signals-design-assessment` `2dd13794`, including R12 parked) |
| **Served candidate** | **`e88bdba43d2a6131bb8ca016a5c351c40e11628c`**: part 1 plus the RC changes (§2). Later commits change tests and records only. |
| RC branch head | given in the RC hand-back |
| Manifest | `reviews/evidence/2026-12-17-signals-tiles-rc-manifest.json` (§7) |
| Pinned verifier | `reviews/evidence/2026-12-17-signals-tiles-rc-live-verify.js` (§7) |

**Ancestry:** the candidate's only parent chain is part 1 → main. No preview-branch commit is an ancestor, including `679f4071`, which carried the opened-ionogram render; checked with `git merge-base --is-ancestor`.
- Merging the candidate brings none of that history into main.
- The preview branches stay on GitHub, as Chad decided: no rewrite or force push. The render is therefore still in their public history.
- The candidate tree has no such render, and the activation export check passes on it (§5).

## 2. What the RC changes on top of the reviewed preview

These are the served changes since `ffd1c02c`, in `signals.html` (bootstrap) and `signals-tiles.js` only. Every module is byte-identical to the reviewed preview.

- **The viewer is the default.**
  - The bootstrap loads the viewer unless the query contains `design=full`.
  - `signals.html?design=full` is the full page, with every section and without the viewer.
  - The full page is also what a visitor gets when the viewer's files can't be fetched or fail their fingerprint (bootstrap banner), or when the viewer can't start (the guarded rollback, unchanged).
  - `?design=tiles`, the preview's route, still opens the viewer; so does any other `design` value.
- **Links:** "All sections, one page" and every viewer route to the full page (an anchor the viewer doesn't own, such as the catalogue) now carry `?design=full`. The site header's Signals tab stays `signals.html`, so it opens the viewer.
- **`?cap`** is clamped to 1–3 (it was 1–15 in the preview, for measurement). The default is 3.
- **Wording:** "preview" is removed from the subject bar. The banners now say "signal viewer" and "the full page, with every section".
- **Unchanged from the reviewed preview:** sections, modules, loaders, lifecycle, routing of anchors, layout, scientific context, and the ionogram's builder inputs and outputs.

## 3. Gates

**Accepted size caps (Chad, 17 Dec), applied in their suites:**

| Item | Cap | Candidate | Suite check |
|---|---|---|---|
| animal calls module | 55,500 | 55,290 | animals-ui 19a |
| band-plan module and its first Open | 20,500 | 20,321 | bandplan-ui 0b, 0c |
| spectral module | 19,000 | 18,760 | spectral-ui 1g, spectral-oli-ui 0d |
| `signals.js` integration delta (vs its recorded baseline) | 2,000 | 1,802 | swelldir-ui 0f |
| GW module | 33,000 | 32,843 | gw-ui 1h |
| Sentinel-2 comparison module | 16,500 | 15,998 | s2pair-ui 0d |
| Sentinel-1 comparison module | 16,500 | 15,936 | s1pair-ui 0c |
| whole-day soundscape module | 16,000 | 15,343 | soundscape-ui 0e |
| viewer JS + CSS combined | 42,000 | 39,123 | tiles-proof A10 (new) |

**Frozen-file identity gates: kept, with current successors.** Each gate that asserted "this released file is unchanged" is kept as a historical row: the original comparison, made on the file as released before SIGNALS tiles (`d5a9e2f7`, from Git objects).
- **The current successor:** the candidate file equals that released file plus only the reviewed tiles delta. The delta is an explicit, readable list of exact replacements in `phase1/signals/tiles/reviewed-deltas.json`, written by `make_deltas.py` from `d5a9e2f7` and checked to rebuild every candidate module exactly. It is not a candidate hash.
- **Loader-line gates:** the successor removes only the tiles cancel hook and the pinned `?v=` and SRI. The pin itself is checked against the module's own bytes.
- **Gates converted:**
  - bandplan-ui 0g;
  - schumann-longterm-ui 0g (the data still compared directly);
  - seismic-compare-ui §6 module and §6 loader;
  - seismic-modes-ui 0 (two modules and two loaders);
  - soundscape-ui 0i (the sound assets still compared directly);
  - swelldir-ui 0i;
  - s1pair-ui 0b (any `?v=`) and 0i;
  - glotec-ui K2 and K4. Their successor allows only the builder-generated ionogram Open label, "two files, about N KB".

**Active build invariants (unchanged, passing):** `signals-iono-activated` 0e/0f (the current-tree round trip and its inverse), 0a/0b (the permitted image once, at its path), and the 0h refusals.

**Section suites now load the full page.** With the viewer as the default, the 31 page loads in the section suites that test the released page were moved to `signals.html?design=full`, the route that is that page. One route glob in `signals-iono-ui` was widened to match it. The viewer's behaviour for every subject is in the focused suite (D2).

## 4. Focused checks on the candidate

**`phase1/signals-tiles-proof.test.cjs`: **517 passed, 0 failed** (log `reviews/evidence/2026-12-17-signals-tiles-rc/logs/signals-tiles-proof.log`).** New in the RC:
- **A1–A4:** `?design=full` is the full page, with no viewer request.
- **A5:** `signals.html` with no query is the viewer.
- **A6:** `?design=tiles` still opens the viewer.
- **A7:** any other `design` value opens the viewer.
- **A8:** every link in the viewer to the full page carries `?design=full`.
- **A9:** `?cap=15` gives at most 3 loaded subjects; `?cap=2` gives 2, `?cap=1` gives 1, and no query gives 3.
- **A10:** viewer JS + CSS ≤ 42,000 B.
- **H4/H13:** the exit to the full page and catalogue anchors land on `?design=full`.
- **J:** the startup-fault rollback banner says it is the full page.
- All earlier groups (A–K, D2, J) run on the new default route.

**Deliberate breaks: **44/44 make the suite fail**, each at the check meant to catch it (`logs/breaks/SUMMARY.txt`). In the first run, `places-off-by-one` was caught by an F6 timing race (a next-frame status read). F6 now waits up to 3 s for the status, and the rerun catches that break at K20, as intended. The full suite after that change: 517/0.** The 40 from D-2 plus four RC breaks:

| Break | Caught by |
|---|---|
| `rc-default-off` (the viewer only with `?design=tiles`) | A5 signals.html (no query) is the viewer |
| `rc-full-loads-viewer` (`?design=full` still loads it) | A1 ?design=full requests no viewer file |
| `rc-full-link-bare` (full-page links without `?design=full`) | A8 every link in the viewer to the full page carries ?design=full (the site header's Signals tab opens the viewer) |
| `rc-cap-unbounded` (`?cap` up to 15) | A9 ?cap=15: at most 3 loaded subjects |

Logs are in `reviews/evidence/2026-12-17-signals-tiles-rc/logs/`.

## 5. Suites on the candidate (logs in `reviews/evidence/2026-12-17-signals-tiles-rc/logs/suites/`)

| Suite | RC | Main (`d5a9e2f7`) | Note |
|---|---|---|---|
| `animals-tab-ui` | error (no globe.gl) | error (no globe.gl) | needs globe.gl; same on main |
| `brand-ui` | 2204/0 | — |  |
| `glotec-ui` | 102/0 | 100/0 (GloTEC release record) | K2/K4 historical rows + successors |
| `historical-gates` | 66/0 | 66/0 |  |
| `signals-animals-ui` | 108/0 | 108/0 |  |
| `signals-bandplan-ui` | 81/0 | 80/0 |  |
| `signals-c8-solar-ids` | 29/0 | 29/0 |  |
| `signals-gw-ui` | 179/0 | 179/0 |  |
| `signals-infrasound-ui` | 122/0 | 122/0 |  |
| `signals-iono-activated` | 55/0 | 55/0 | 0e/0f active round trip |
| `signals-iono-disabled` | not run | not run | applies only to pre-activation trees |
| `signals-iono-ui` | 38/0 | 38/0 |  |
| `signals-landsat-ui` | 95/0 | 95/0 |  |
| `signals-magnetic-ui` | 110/0 | 110/0 |  |
| `signals-nav` | 3886/0 | 3886/0 |  |
| `signals-overview-ui` | 46/0 | 46/0 |  |
| `signals-radio-ui` | 35/0 | 35/0 |  |
| `signals-radioastro-ui` | 57/0 | 57/0 |  |
| `signals-s1pair-ui` | 56/4 | 55/4 | 0e–0h fail on main too (carried) |
| `signals-s2pair-ui` | 89/0 | 89/0 |  |
| `signals-schumann-longterm-ui` | 112/0 | 111/0 |  |
| `signals-schumann-ui` | 153/0 | 153/0 |  |
| `signals-seismic-compare-ui` | 93/0 | 91/0 |  |
| `signals-seismic-modes-ui` | 108/0 | 104/0 |  |
| `signals-seismic-targeted` | 53/0 | 53/0 |  |
| `signals-seismic-ui` | 80/0 | 80/0 |  |
| `signals-solar-ui` | 76/0 | 76/0 |  |
| `signals-sound-ui` | 87/0 | 87/0 |  |
| `signals-soundscape-ui` | 81/0 | 80/0 |  |
| `signals-spectral-oli-ui` | 85/0 | 85/0 |  |
| `signals-spectral-ui` | 87/0 | 87/0 |  |
| `signals-swelldir-ui` | 83/0 | 82/0 |  |
| `signals-ui` | 66/0 | 66/0 |  |
| `timeline-ui` | 593/1 | 593/1 | no-fetch check sees the hub request; same on main |

## 6. Page and first-open accounting

**First visit to `signals.html`, before any Open** (local uncompressed server, 1440 × 900; `page_accounting.cjs`):

| Route | Requests (this origin) | Bytes | Subject data requested |
|---|---|---|---|
| main default (signals.html) | 5 | 263,939 | 0 |
| RC default: viewer (signals.html) | 7 | 311,666 | 0 |
| RC full page (signals.html?design=full) | 5 | 272,543 | 0 |

- The viewer costs +47,727 B on a first visit compared with main's page: the two viewer files (39,123 B) plus the larger `signals.html` and `signals.js`.
- The full page costs +8,604 B.
- Fonts and the hub are blocked here, so the counts are this origin only, uncompressed.

**First Open per subject:** the D-2 measurements apply unchanged (D-2 record §7, with its N1 qualifications). Every module and loader is byte-identical to the measured preview; the RC changed only the bootstrap and the viewer's links, cap clamp and wording.
- The scripted sequences in `measure-d2.cjs` `PLAN` sum to 3,013,632 B. That is not every recording or optional asset, and not a session ceiling.
- Retention: default 3 subjects. Visit-order-dependent readings: 0.64 Mpx after the cap=3 walk; about 8.45 Mpx for the largest sampled combination of three. These are canvas inventories, not total memory.

**Comparison baselines:**
- `signals.html` grows 140,670 → 148,895 B (+8,225 B over main: the loader hooks, pins, the bootstrap and the regenerated ionogram label).
- `signals.js` grows by 379 B.
- Section module growth is in the cap table (§3).

## 7. Served comparison

| | |
|---|---|
| Manifest | `reviews/evidence/2026-12-17-signals-tiles-rc-manifest.json`, **204 paths**, 37,749 B, sha256 **`5178ddbd94a994e39791d3b1a9c29dbed2ff42b7e1cb8cc2c3549b00f182069b`**; base: the in-force GloTEC manifest `e90e809c…7b46` (202 paths); candidate `e88bdba4…`; its note describes this release (`release_manifest.mjs` gained `--note`; the GloTEC text was previously hard-coded) |
| Changes | **added 2** (`signals-tiles.js`, `signals-tiles.css`); **changed 21** (`signals.html`, `signals.js` and 19 section modules: animals, bandplan, gw, infrasound, iono, landsat, magnetic, radio, radioastro, s1pair, s2pair, schumann, seismic, seismic-compare, seismic-modes, solar, sound, soundscape, spectral); **removed 0**. No data file, provider image or other page |
| Pinned verifier | `reviews/evidence/2026-12-17-signals-tiles-rc-live-verify.js`, 25,499 B, sha256 **`09d60b32174f89b000773a3296438a8e20559b291e4a63bb41d072bb209381d7`**; embeds the manifest above and candidate `e88bdba4` |
| Written from | a clean `git archive` export of `e88bdba4` |
| `--check` | on a second clean export with the manifest added: **equal: 204 paths; added 2, changed 21, removed 0** |
| Local run | the verifier unchanged except its `SITE` constant, against a local server of the export: **manifest_ok true, 204/204**. **Controls:** tampering each of the 23 added or changed paths fails exactly that path (203/204), a tampered manifest gives manifest_ok false, and all 204 pass again after restoring. Evidence: `reviews/evidence/2026-12-17-signals-tiles-rc/verifier-local-run-and-controls.json`, script `verifier_local_run.cjs` (the GloTEC RC tool, unchanged apart from its first line). |

## 8. Rollback

The release is one merge of the RC branch into main.
- **Rollback:** revert that merge and push, which restores every served path to main's `d5a9e2f7` bytes. Then run the in-force GloTEC verifier (`ae1fabb4…`), which must give 202/202 again.
- **Partial fallback without a code change:** `signals.html?design=full` is the full page. The bootstrap also falls back to it whenever the viewer can't load or start.
- No data, hub, collector, Worker or other page is involved, so there is nothing else to restore.

## 9. Records and permissions carried

- **GPT's evidence:** the D-2 review's original evidence ZIP (`2aa0c45b…d713`) is not committed. GPT's separately labelled public-filing derivative (`ef020564…3447`) is. The rev 2 recheck and its evidence are filed unchanged (D-2 record §12).
- **The ionogram permission** is unchanged. The duplicate-copy and filename rules are our export safeguards, not a SANSA screenshot ban; the opened-ionogram render stays excluded (D-2 record §12).
- **Break-evidence correction:** the earlier `landsat-pause-keeps-load` negative-control claim is withdrawn and corrected (D-2 record §4).

## 10. Limits carried

- **Browsers:** desktop Chromium only (headless; SwiftShader); 390 px runs are desktop Chromium at phone width. No real phone, Safari, Firefox, touch, screen-reader or full keyboard pass. No GitHub Pages delivery or slow-network measurement before release.
- **Short screens:** at 1280 × 720 the satellite fit can put its Where line partly under the header (accepted).
- **Layout:** the twelve D-2 subjects keep their released one-column layout inside the viewer.
- **Memory:** canvas and heap figures are inventories, not total memory.
- **Suites not covering this tree here:**
  - `signals-iono-disabled` applies only to pre-activation trees;
  - `animals-tab-ui` (needs `globe.gl`) and `timeline-ui` (its no-fetch check sees the hub catalogue request) fail identically on main in this container;
  - `signals-s1pair-ui` 0e–0h fail on main too (carried).
- **Pre-existing wording:** §2 Spectral's "about 15 KB" is not changed in this release.
- **Still parked or paused:** R12 parked; Unified Workspace paused; C1 blocked and protected; GloTEC unchanged.
