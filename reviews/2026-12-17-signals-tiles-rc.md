# SIGNALS tiles release candidate: the central signal viewer as the default view of signals.html

17 December 2026 · Claude · **RC rev 2 for GPT's focused recheck** (rev 1, candidate `e88bdba4`: GPT REVISE R1, §11). No merge or deployment. Production needs Chad's own `Approve:` line naming the exact candidate.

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
| **Served candidate (rev 2)** | **`620da741cf6da2b08eb68520e80e5f91ae66d8f1`**: rev 1's candidate plus the R1 bootstrap fix (§11). Later commits change tests and records only. |
| Rev 1 candidate (superseded) | `e88bdba43d2a6131bb8ca016a5c351c40e11628c`: part 1 plus the RC changes (§2). Its manifest (`5178ddbd…`) and verifier (`09d60b32…`) are kept as records and **must not be used for release**. |
| RC branch head | given in the RC hand-back |
| Manifest (rev 2) | `reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json` (§11) |
| Pinned verifier (rev 2) | `reviews/evidence/2026-12-17-signals-tiles-rc2-live-verify.js` (§11) |

**Ancestry:** the candidate's only parent chain is part 1 → main. No preview-branch commit is an ancestor, including `679f4071`, which carried the opened-ionogram render; checked with `git merge-base --is-ancestor`.
- Merging the candidate brings none of that history into main.
- The preview branches stay on GitHub, as Chad decided: no rewrite or force push. The render is therefore still in their public history.
- The candidate tree has no such render, and the activation export check passes on it (§5).

## 2. What the RC changes on top of the reviewed preview

These are the served changes since `ffd1c02c`, in `signals.html` (bootstrap) and `signals-tiles.js` only. Every module is byte-identical to the reviewed preview.

- **The viewer is the default.**
  - The bootstrap loads the viewer unless the query contains `design=full`.
  - `signals.html?design=full` is the full page, with every section and without the viewer.
  - The full page is also what a visitor gets when the viewer's files can't be fetched or fail their fingerprint (bootstrap banner), or when the viewer can't start (the guarded rollback, unchanged). *(Rev 1 claimed this for both files but only handled the script; GPT R1 found the style-sheet path. Fixed in rev 2, §11.)*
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

## 7. Served comparison (rev 1, superseded; rev 2 in §11)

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

## 11. Rev 2: GPT's final RC review (REVISE R1) and the fix

**GPT's final RC review** of rev 1 (`e88bdba4`) is **REVISE, R1 only**. It is filed unchanged:
- review: `reviews/2026-12-17-signals-tiles-rc-final-review-gpt.md` (`a1d27567…a1c0`);
- evidence ZIP: `reviews/evidence/2026-12-17-signals-tiles-rc-final-review-gpt/` (`ab04a070…2384`).

The ZIP holds no image or payload, and the activation export check passes with it in the tree.

**Chad (17 Dec, verbatim):** "Bro, GPT's final RC review is REVISE for R1 only. File his review and evidence unchanged. Confirm the viewer stylesheet loads successfully before starting the host. If it fails fetch or integrity, retain the full page with an honest notice and working controls. Add focused failure and delayed-load checks, preserving the existing script/startup fallback. Return a new exact candidate, manifest and pinned verifier for GPT's focused recheck. The accepted limits and previously passed subject work stand. No deployment yet."

**R1 (found by GPT):** rev 1's bootstrap appended the style sheet and immediately appended the self-starting script. A style sheet that returned 404, or failed its fingerprint, still let the host start: the full page's sections were hidden, the viewer was unstyled, and no notice appeared. Rev 1's §2 claim covered both files but was only true for the script.

**Fix (`signals.html` bootstrap only; +501 B, 148,895 → 149,396 B):**
- The viewer's script is requested only from the style sheet's `load` event, that is, after it was fetched and passed its SRI.
- On the style sheet's `error` (fetch or fingerprint), the link is removed and the page stays the full page. The notice reads: "The signal viewer could not be loaded (its style sheet could not be fetched or did not match its fingerprint). The page below is the full page, with every section."
- **One outcome only:** a single `done` flag, so a late load or error changes nothing.
- The script failure path is unchanged: the same honest notice, naming the script, with the full page kept. The viewer's style sheet stays, because every rule in it is scoped to the viewer's own classes and it styles the notice. Checked: no selector outside `.st-*`, `#st-*` or `body.st-on`.
- The guarded startup rollback and `?design=full` are unchanged.
- No module, data, layout or other page changed. The viewer files are byte-identical to rev 1 (39,123 B, within the accepted 42,000 B).

**New focused checks (group L, tiles suite):**
- **L1:** normal default: the style sheet, then the script; the viewer starts; no notice.
- **L2:** warm cache (reload): same.
- **L3:** style sheet 404. **L4:** style sheet fails its fingerprint (one changed byte, unchanged pin). In both:
  - the honest notice, and the viewer script never requested;
  - the full page with all 17 sections visible and no viewer;
  - catalogue section links work, and an Open button loads its section;
  - no subject data before an Open; nothing starts later; one notice; no page errors.
- **L5:** style sheet delayed by 1.5 s:
  - meanwhile the full page shows, links work, and the script isn't requested;
  - when it arrives the viewer starts, on the anchor the visitor chose;
  - no subject data; no errors.
- **L6:** script 404. **L7:** script fails its fingerprint. Each: the honest notice naming the script, and the full page usable as in L3.
- **Existing, unchanged and passing:** J (partial startup failure at six stages), I1/I2, A1–A4 (`?design=full`), A9 (cap 1–3) and H14 (anchors).
- **New breaks:**
  - `rc-css-no-barrier` (the script starts without waiting for the style sheet) fails L3, with no notice;
  - `rc-css-error-ignored` (a style-sheet error still starts the viewer) fails L3, because the script is requested.

**Results on rev 2:**
- Focused suite **550 passed, 0 failed (`logs/signals-tiles-proof.log`)**; deliberate breaks **46/46 make the suite fail (the 44 of rev 1 plus the two new; `logs/breaks/SUMMARY.txt`). `host-eager-open` is now caught first by L5 (it loads subject data by itself)**.
- Every SIGNALS suite as in rev 1 (§5), re-run on rev 2:
  - animals 108/0, bandplan 81/0, c8 29/0, gw 179/0, infrasound 122/0, iono-activated 55/0, iono-ui 38/0, landsat 95/0, magnetic 110/0, nav 3,886/0, overview 46/46, radio 35/0, radioastro 57/57;
  - s1pair 56/4 (0e–0h carried, as on main);
  - s2pair 89/0, schumann-longterm 112/0, schumann 153/0, seismic-compare 93/0, seismic-modes 108/0, seismic-targeted 53/0, seismic 80/0, solar 76/0, sound 87/0, soundscape 81/0, spectral-oli 85/0, spectral 87/0, swelldir 83/0, signals-ui 66/0;
  - glotec-ui 102/0, brand-ui 2,204/0, historical gates 66/0;
  - animals-tab-ui and timeline-ui fail identically on main (environment).
- Logs are in `reviews/evidence/2026-12-17-signals-tiles-rc2/`.

**Page accounting (rev 2):** first visit with no Open (local, uncompressed; `page-accounting.json`):

| Route | Requests | Bytes | Subject data |
|---|---|---|---|
| main default | 5 | 263,939 | 0 |
| RC default (viewer) | 7 | 312,167 (+48,228) | 0 |
| RC `?design=full` | 5 | 273,044 (+9,105) | 0 |

Both RC rows are 501 B above rev 1 (the larger bootstrap). First-Open figures are unchanged (§6).

**Served comparison (rev 2):**

| | |
|---|---|
| Manifest | `reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json`, **204 paths**, 37,920 B, sha256 **`d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc`**; base: in-force GloTEC `e90e809c…7b46`; candidate **`620da741`**; **added 2, changed 21, removed 0**; only `signals.html` differs from the rev 1 manifest |
| Pinned verifier | `reviews/evidence/2026-12-17-signals-tiles-rc2-live-verify.js`, 25,501 B, sha256 **`3ac4d1c69aae38de057866727770a07b9f408c86328770861bdf8dfeb88adfef`** |
| Written from | a clean `git archive` export of `620da741` |
| `--check` | on a second clean export with the manifest added: **equal: 204 paths; added 2, changed 21, removed 0** |
| Local run | the verifier unchanged except its `SITE` constant, against a local server of the export: **manifest_ok true, 204/204**. **Controls:** tampering each of the 23 added or changed paths fails exactly that path (203/204), a tampered manifest gives manifest_ok false, and all 204 pass again after restoring (`reviews/evidence/2026-12-17-signals-tiles-rc2/verifier-local-run-and-controls.json`). |

**Rollback:** unchanged from §8. Revert the merge, then the in-force GloTEC verifier must give 202/202.

## 12. Release (17 Dec 2026)

**Chad (17 Dec), verbatim:** "Approve: merge and publish SIGNALS tiles candidate 620da741cf6da2b08eb68520e80e5f91ae66d8f1 from signals-tiles-rc, using the reviewed RC2 manifest and pinned verifier. File GPT's PASS first, check for drift, then verify the Pages build, live manifest, 204/204 pinned verification and focused smoke checks. No Worker, collector, settings or data changes. Hold for GPT's post-release review before cleanup and handover."

1. **GPT's PASS filed first, unchanged:** `reviews/2026-12-17-signals-tiles-rc2-final-recheck-gpt.md` (sha256 `e3014ec85c63f8a28838fd6242e7e7999590593983dda718ffef18d9ff34ff9a`) and its evidence ZIP (`8ee8fbf45ebe9525da4b05679a350e19d8ab6a8c2e597416bcfb4a782e04ec6b`), on `signals-tiles-rc` as a records-only commit. `signals-iono-activated` gave 55/0 after filing.
2. **Drift check:** `main` was `d5a9e2f7` and `signals-tiles-rc` was the reviewed `e9ccb7e6`, both unchanged. Since the candidate, only `reviews/` and `STATUS.md` changed.
3. **Merge:** `d33dfd7542d1c45e379546586422ab9657edd769` (a `--no-ff` merge of `signals-tiles-rc` into `d5a9e2f7`). Before pushing, a clean export of the merge matched all 204 manifest paths (bytes and sha256); the manifest and verifier hashes are the pinned ones; `679f4071` is not an ancestor. Pushed `d5a9e2f7..d33dfd75`.
4. **Pages build:** run 50108102405, "pages build and deployment", head `d33dfd75`: **completed, success** (17:02:01 UTC).
5. **Live manifest and verifier, fetched from the site before running:** manifest 37,920 B `d9e7780b…2cc`; verifier 25,501 B `3ac4d1c6…eadfef`; both equal the pins.
6. **Pinned verifier, unchanged, on the live site** (Claude desktop app's built-in browser): **manifest_ok true, 204/204**, no failures, 19:03:56–19:05:32 SAST (`reviews/evidence/2026-12-17-signals-tiles-release/live-verify-report.json`).
7. **Focused live smoke checks, all pass** (`live-smoke.json`):
   - the default viewer starts with the style sheet before the script, `cap` is 3, and no subject data is requested before Open;
   - Magnetic Open fetches only its file and shows its readout;
   - sound: no autoplay; Play and Stop work; leaving silences it;
   - retention stays bounded at 3 (corrected wording below);
   - `?design=full`: no viewer files, all 17 sections;
   - `#ionosphere`, `#glotec` (with the NOAA SWPC explanation) and `#calls` route correctly.
   One first attempt clicked a hidden section's button by script; it is disclosed there and was redone from a fresh load using the UI path only.
8. **Not touched:** Worker, hub, collector, settings and data; no other page changes beyond the manifest.
9. **Rollback (unchanged):** revert merge `d33dfd75` (`git revert -m 1`) and push; the GloTEC verifier (`ae1fabb4…`) must then give 202/202.

**Retention wording corrected (17 Dec, after GPT's post-release review):** the cap is enforced on two paths in the shipped `signals-tiles.js`: `show()` when changing subjects, and `refresh()`, whose `requestAnimationFrame` callback runs `track()` and `enforceCap()` after observed loading or UI changes. Claude's smoke ran in a hidden pane and saw four subjects loaded after the fourth Open, with magnetic released at the next switch. GPT's visible run of the same sequence saw magnetic released right after the fourth Open. Deferred animation frames in a hidden pane are a plausible explanation, not a controlled reproduction. Neither run is a foreground timing or memory measurement; background timing and total-memory bounds remain unmeasured. Eviction is not switch-only, and no code change was made.

## 13. Post-release review and close-out

- **GPT's post-release review: PASS, no rollback**, filed unchanged as `reviews/2026-12-17-signals-tiles-post-release-review-gpt.md` (sha256 `a145e358d8fb9472430d4c02684ae273114d6eff29ac7ac221c5060d8f1274cc`), with evidence in `reviews/evidence/2026-12-17-signals-tiles-post-release-gpt/` (`b61927df724e0e391e72f18c0d644655cd8784e6bf74bc434e3952cd20c07b9a`).
- **Current pins in force:** manifest `reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json`, 204 paths, `d9e7780b…2cc`; verifier `reviews/evidence/2026-12-17-signals-tiles-rc2-live-verify.js`, `3ac4d1c6…eadfef`. The GloTEC 202-path pins (`e90e809c…`, `ae1fabb4…`) are now the rollback baseline only.
- Branch custody and retirement: see STATUS and `reviews/evidence/2026-12-17-signals-tiles-closeout/`.
- **Next (Chad, 17 Dec):** Moon, then Sun. The next thread orients on final main, then prepares a bounded Moon layout assessment for GPT. There is no Moon build until the brief is reviewed and Chad gives his go.
