# GloTEC ionosphere: Chunk B dated branch preview (record for GPT's review)

Rev 3, 16 Dec 2026 · Claude (rev 1 reviewed at `d35429db`: REVISE R1–R2, answered in rev 2, §7; rev 2 rechecked at `86f41f2c`: R1 PASS, R2 REVISE, answered in rev 3, §8). Branch `glotec-preview` from `glotec-assessment` `fd43ea7d` (main `1476930533ab9d184ce5305bb32e53b0445a736d` unchanged). **Preview only:** no merge, deployment, hub change, Worker test, collector, acquisition or provider contact. Production would need a release candidate, GPT's RC review and Chad's own exact-candidate Approve line.

## 0. Instruction and inputs
- **Chad (16 Dec):** "Proceed with Chunk B: one dated branch preview. Use the pinned 15 Dec 2026 12:05 UTC TEC/support frame on the existing Earth globe, with a separate explanation in SIGNALS §9. Off on load, clearly historical/modelled, with the reviewed support view, readout, display-bin wording, validation and picking rules. Keep the source sample private. Return the preview for GPT review with focused checks, measured payload/performance costs and explicit platform limits. No replay, anomaly, Kp integration, new acquisition, Worker test, collector or Workspace work. No merge or deployment."
- **Governing assessment:** `docs/concepts/GLOTEC-CHUNK-A-ASSESSMENT.md` rev 2 (§6.2 picking rule; §8 B1–B9), PASS in GPT's focused recheck, filed unchanged: `reviews/2026-12-16-glotec-chunk-a-rev2-recheck-gpt.md` (5,982 B, sha256 `16c8aa07…8e4d`, equal to GPT's original). Its implementation clarification is followed: invalid-source controls at the builder, malformed-asset controls at the loader; values encoded to 0.01 TECU, not lossless.
- **Owner direction (16 Dec), filed unchanged:** `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md` (4,213 B, `faa8492e…573e`). This preview establishes correctness for one dated frame; it does not decide any updating capability, collection or retention, which stay separate proposals. Cross-reference: Chad's 15 Dec control-centre-first record, `reviews/2026-12-15-signals-bounded-finish-scope-decision.md`.

## 1. What was built (files on the branch)
| File | Role |
|---|---|
| `phase1/glotec/build_glotec_frame.py` | Builder (B2/B2a): checks the source file's sha256 and length, units, grid values, shapes, the frame time (exactly once), no masked/NaN/inf/negative/overflowing TEC, support integers 0–5 from the same frame; writes nothing on any validation failure; publication failures roll back, and a rollback that itself fails keeps every earlier file recoverable (rev 3, §8) |
| `phase1/glotec/requirements.txt` | Pinned build environment: numpy 2.2.6, netCDF4 1.7.4 (Python 3.10.12, libnetcdf 4.9.3, HDF5 1.14.6 on the Mac's Claude Science VM) |
| `phase1/glotec/builder_controls.py` | Builder-side invalid-source controls (below) and the positive build round trip |
| `phase1/glotec/builder_write_controls.py` | (rev 2) write and rename failure controls for the paired publication, separate from the invalid-source controls |
| `phase1/glotec/expected-taps.json` | Expected readout values read on the Mac **directly from NOAA's NetCDF** by nearest grid point, plus class counts; never from the asset |
| `assets/glotec/glotec-20261215T1205Z.bin` | 15,552 B, sha256 `4e6d0af204017b47d603b57b94f469a053f3fe7943d3a148e7e2e9b952c5fec8`: TEC (5,184 × LE uint16, 0.01 TECU) then support (5,184 × uint8), latitude ascending then longitude ascending, uncompressed |
| `assets/glotec/glotec-20261215T1205Z.json` | Manifest, 2,101 B, sha256 `4dd396dfe73d55d0ce37a6a5e25315912ba033a043070d154afb3e9910073770` (pinned in `glotec.js`): source identity, frame, grid, layout, quantisation, summary, asset hash |
| `glotec.js` | The layer: off on load; loads manifest then asset only when switched on; validates; paints a 72 × 72 texture on a shell above the globe (Ocean Heat's pattern; never a pick target); TEC / Observation support views; tap readout |
| `index.html`, `layers.js` | Card (after Ocean heat), legend line, script tag, inspector rows for a tap, Key count, Layers-panel row under "Analysed and modelled" |
| `signals.html` | New `<section id="glotec">` directly after the ionogram section in §9; the ionogram section itself is unchanged |
| `sources.html` `#glotec`, `REGISTER.md` | Source, terms, files, limits |
| `phase1/glotec-ui.test.cjs` | Page suite (below) |

The 15 MB NOAA source file stays private on the Mac (`_source-data/glotec-chunk-a/`); the suite asserts no `.nc` or `.geojson` is in `assets/glotec/`.

## 2. Display decisions made in this preview (proposed, for review)
- **TEC scale:** fixed classes 0–10, 10–20, …, 60–70 TECU and **70 or more (above scale)**, lower bound inclusive; a finite 0 would fall in the first class (none occurs). Colours are viridis samples (sequential, non-alarm), above-scale white. Chosen for this dated frame (range 1.78–56.59 TECU at 0.01); not a universal range; never adjusted per frame.
- **Support view:** NOAA's integers 0–5; 0 a neutral grey, 1–5 one blue ramp; labels are NOAA's meaning only ("0 — no F-region observations reported (relies on the model)" … "5 — top flag (mean rounded up, capped at 5)" (rev 2 wording, from GPT's note)); no percentages or good/bad words.
- **Opacity** 205/255 over the globe; drawn beneath the day/night shading, as Ocean Heat. The card says that day/night, if on, shows now, not the frame time.
- **Readout precision changed from assessment B7 (0.1 → 0.01 TECU).** A 0.1 display of the stored 0.01 value double-rounds: the suite caught 7.548 TECU (stored 7.55) shown as 7.6, where the source rounds to 7.5. The readout therefore shows the stored value to 0.01 TECU and says so. For review.
- **Classes read the stored value.** Two grid points change class through 0.01 rounding: row 24 col 15 (19.9955 → 20.00) and row 24 col 41 (29.9954 → 30.00). Both are painted by the stored value, which is what the readout shows; recorded in `expected-taps.json` and checked.
- **Bins and words:** layer text and legend use the reviewed R1 wording: grid-point values in Mother Earth's 2.5° × 5° display bins, not area averages and not NOAA cells. Readout rows: estimated vertical TEC, observation support (with the flag-0 wording from assessment B5), NOAA grid point, display bin bounds, model time (NOAA's tag), retrieved time, processing note "No numerical interpolation; each display bin uses one source grid-point value", and the source with file and sha256; the support definition and method sit behind "Method and full explanation".

## 3. Focused checks (fresh in this preview)
**Builder** (`builder_controls.py`, run on the Mac against the private sample; output `reviews/evidence/2026-12-16-glotec-preview/builder-controls-output.json`): **15 controls, all rejected**: NaN, +inf, negative, overflow (×100 > 65,535) and masked TEC; masked, 6 and −1 support; reversed latitude; longitude shifted to 0–355; frame time absent; support from a different-length time axis; wrong grid shape; a non-pinned source file (out_dir left empty); a NaN injected inside `build()` (out_dir left empty). **Positive build:** 15,552 B, maximum error 0.0049992 TECU against the source frame, support identical, six reference points recorded.

**Page** (`phase1/glotec-ui.test.cjs`, real globe.gl 2.45.0 in headless Chromium with SwiftShader): rev 1 **69 passed, 0 failed**; rev 2 **81 passed, 0 failed** (section L added, §7). Sections:
- **A** off on load (zero GloTEC requests, nothing drawn, card wording, Layers-panel group).
- **B** enable: exactly two requests (manifest, asset) and their byte counts; 72 × 72 NEAREST texture, no mipmaps; not pickable; Key +1; legend wording; day/night note; sibling polygon and point counts unchanged; **all 5,184 bins** painted with their class (±2 per channel for canvas alpha premultiplication), northern row at the top; class counts equal NOAA's values rounded to 0.01; the two class-changing points.
- **C** readout at 14 named taps against NetCDF values (grid point exact, TEC within 0.0051, support exact; poles and both sides of the date line included); readout rows and wording; a real mouse click on the globe opens the inspector with the GloTEC rows.
- **D** picking contract: 90°N/90°S, ±180°, bin edges at −87.5°, 0°, −175°, 175°, a 540° wrap, and 400 random taps whose readout equals the asset at the rule's bin.
- **E** support view: all bins painted by support colour; key wording; radio state; readout still carries TEC and support.
- **F** switch off removes everything; no page errors. **G** rendered placement: looking straight down on six grid points, the screen colour is nearest each bin's own class colour (6/6 on the recorded run; the check requires ≥ 5).
- **H** loader rejections, each → "Unavailable — … Nothing is drawn.", no mesh, no rows, switch off: tampered asset byte; tampered manifest; hash-consistent support 6; truncated asset; manifest for another frame time; big-endian claim; asset disagreeing with its summary; wrong grid.
- **I** switched off while loading never draws; rapid on/off/on leaves exactly one mesh. **J** a 390 px viewport works the same. **K** SIGNALS: `#glotec` directly after `#ionosphere`, wording; the ionogram section byte-identical to main's.

**Deliberate breaks** (`BREAK=…`, each applied to the served `glotec.js` by the harness): **all 11 make the suite fail**, each at the check it targets:
| Break | What it does | Suite result | First failing check |
|---|---|---|---|
| `no-clamp` | row not clamped | 68/1 | D1 90°N → top row |
| `no-wrap` | longitude not wrapped | 67/2 | D1 +180° → column 0 |
| `round-pick` | `round` instead of `floor` | 65/4 | C1 Oslo grid point |
| `flip-rows` | canvas rows not flipped | 66/3 | B3 all bins painted |
| `no-hash` | pinned-hash check removed | 67/2 | H tampered asset byte |
| `no-range` | support 0–5 check removed | 68/1 | H support 6 |
| `no-stats` | summary checks removed | 68/1 | H asset disagreeing with its summary |
| `no-gen` | load-generation guard removed | 68/1 | I1 off during load |
| `tec-off-by-one` | TEC read big-endian | fails from B1 (the summary check refuses the frame) | B1 enable → ready |
| `pickable` | overlay made pickable | 68/1 | B2 never a pick target |
| `zero-as-support` | flag-0 text says "no instruments nearby; pure background" | 68/1 | C3 support 0 wording |

(The `tec-off-by-one` run first ended in a harness error after B1; the harness was made to fail cleanly when no texture exists and the break re-run: it fails at B1 onward. Run log `reviews/evidence/2026-12-16-glotec-preview/breaks.log`.)

**Affected existing suites** (chosen because this preview changes `index.html`, `layers.js` and `signals.html`; logs in `reviews/evidence/2026-12-16-glotec-preview/`):
| Suite | Why | Result |
|---|---|---|
| `bare-earth-ui` | Layers panel lists every switch | **190/0** after its count was updated 17 → 18 for the new switch (first pass 185/5, all five the count) |
| `legend-active-ui` | Key count and legend line | 548/0 |
| `soil-ui` | sibling page-owned layer; shared inspector | 47/0 |
| `night-lights-ui` | sibling texture layer; Key | 152/0 |
| `signals-ui` | Signals catalogue and sections | 66/0 |
| `signals-nav` | Signals navigation and anchors | 3,886/0 |
| `signals-iono-activated` | the ionogram section beside the new one | 55/0 |
| `signals-overview-ui` | overview table and `signals.html` growth reporting | 46/46 |
| `phase1/signals/historical-gates.test.cjs` | frozen historical gates | 66/0 (as expected on main) |
| `oceanheat-ui` | shares the tap path in `fillInspector` | **not run**: needs `OH_SNAPSHOT_DIR` (Ocean Heat snapshot files), not in this container |
| `mobile-pass` | phone layout of the Earth page | **not run**: needs `/home/claude/fixtures/orbital.csv` (a GP CSV), not in this container |

The two not-run suites are carried as untested for this change. GloTEC's own C5 check exercises the shared `fillInspector` tap path with a real click.

## 4. Measured costs (this container; indicative)
| | Bytes | Notes |
|---|---|---|
| Asset | 15,552 (gzip-9 9,697) | served uncompressed by the repo; no decompression dependency |
| Manifest | 2,101 (gzip-9 1,152) | |
| **Data on first switch-on** | **17,653** in 2 requests | the page measured 2,101 + 15,552 B |
| `glotec.js` | 19,196 (gzip-9 7,733) | loaded with the Earth page (eager, as Ocean Heat), not only on switch-on |
| `index.html` growth | +3,129 | 164,000 → 167,129 |
| `signals.html` growth | +2,229 | 138,187 → 140,416; text only, no script or request |
| `sources.html` growth | +2,918 | |
| `layers.js` growth | +60 | |
| Switch-on to ready | 781–868 ms over five clean runs | headless SwiftShader on a 2-core container, local server: fetch 213–268 ms, decode 0.6–5.2 ms, paint (canvas + mesh) 8.7–17.8 ms |
| Texture | 72 × 72 RGBA | about 20 KB of texture memory plus one 144 × 72-segment sphere |

Not measured: transfer over GitHub Pages (compression, caching), a real GPU, a phone, Safari, slow networks, memory on low-end devices.

**Proposed budgets for an RC** (engineering choices, not source facts): data on first switch-on ≤ 18,500 B in 2 requests; `glotec.js` ≤ 20,500 B; `index.html` growth ≤ 3,500 B; `signals.html` growth ≤ 2,500 B; `sources.html` growth ≤ 3,200 B.

## 5. Platform coverage and limits
- **Tested:** headless Chromium (Playwright) with SwiftShader WebGL at 1280 × 860, 900 × 700, 1000 × 700 and 390 × 844. The 390 px run is desktop Chromium at phone width, not a phone.
- **Not tested:** real phones, Safari/iOS, Firefox, touch, screen readers (VoiceOver), keyboard-only beyond the radio group's arrow keys, real GPU rendering, slow networks, bfcache, GitHub Pages delivery. Carried as untested.
- **Rendered check** is a colour-nearest test at six looked-down points on SwiftShader; globe lighting can shade colours; it proves placement and orientation, not colour fidelity.
- **Science limits carried from the assessment:** integration limits (Q1), time-tag meaning (Q2), anomaly (Q3), version/creation identity (Q5), revision of daily files (Q6), first availability (Q9). Values are NOAA's model, informed by observations; support 0 means the value relies on the model.

## 6. Not done
No replay, anomaly, Kp, latest layer, collector, schedule, Worker test, hub or Cloudflare change, acquisition, provider contact or Unified Workspace work. Not merged; not deployed. The in-force page manifest and verifier (`8e3d8f28…73f7`, `bc821c13…7175`) are unchanged on main; a release candidate would need a new manifest and verifier covering the changed served files.

## 7. Rev 2: GPT's preview review R1–R2 (16 Dec)
- **Inputs filed unchanged:** `reviews/2026-12-16-glotec-chunk-b-preview-review-gpt.md` (10,553 B, sha256 `75242ea4…ac37`) and its evidence ZIP `reviews/evidence/2026-12-16-glotec-preview/GLOTEC-CHUNK-B-PREVIEW-REVIEW-EVIDENCE-2026-12-16.zip` (11,726 B, `4c3ce355…323c`), each equal to GPT's original. GPT's numerical checks pass (all 5,184 pairs reproduce the payload byte for byte); the asset and manifest are **unchanged** in rev 2 (re-built: `4e6d0af2…fec8`, `4dd396df…3770`).
- **Chad (16 Dec):** "Fix the open inspector's state updates and correct the builder's paired-output failure handling/guarantee. Add the focused DOM and write-failure controls described in the review, then return the exact revised head. Reuse unchanged numerical evidence; no new acquisition or RC yet."

**R1 — open inspector follows GloTEC's state.** `index.html` keeps the title and base rows last shown (`inspLast`) and adds `refreshInspectorTapRows()`, which rebuilds an open inspector from them at the same tap; `glotec.js` calls it from `paint()`, which runs on every state change (off, loading, unavailable, ready, view). Effect: switching off, loading or failing removes the GloTEC rows; re-enabling brings them back for the same grid point; other layers' rows, the title, the selected place and the tap are kept; keyboard focus inside the rebuilt rows returns to the same control (else to Close) and an open "Method and full explanation" stays open. Closing the inspector clears `inspLast`, so a later toggle does not reopen it. New page section **L** (real DOM, a real globe click, no accessor shortcut): L1 open readout; L2 switch off with the card switch, no tap: rows gone, title and every other row unchanged; L3 re-enable: rows back, same grid point; L4 view change keeps "Method…" open and focus on its summary, focus on Close stays on Close; L5 loading (slowed) and failure (tampered asset) while open: no GloTEC rows at either stage, other rows kept; L6 ready → off → on → failure: no stale values; L7 closing then toggling does not reopen; no page errors. **Proof:** the rev 2 suite run against the reviewed candidate `d35429db` fails L2 (both checks), L5 (both), L6 and E1 (the support wording) — 75 passed, 6 failed; a new break `BREAK=no-inspector-refresh` (the refresh call removed) fails the same five L checks (76/5). The earlier 11 breaks are reused evidence from rev 1 (`glotec.js` changed only by the refresh call and the support wording).

**R2 — paired publication.** The builder now writes both files in full to a private staging directory inside the output directory, moves any existing pair aside, moves the new pair in, and on any exception removes what it moved in and moves the earlier pair back; staging and backup directories are always removed; the build exits non-zero. **Guarantee as stated in rev 2** (for any exception during writing or renaming, the directory returns to its previous contents) **was too broad**: GPT's recheck showed that if a restore also failed, cleanup deleted the unrestored backups. Superseded by §8. **Not claimed:** safety if the process is killed or power is lost part-way through the moves; the page's pinned hashes refuse a mismatched pair in that case. Validation failures still occur before anything is written (15/15 invalid-source controls re-run: all rejected, positive build identical). **Write-failure controls** (`builder_write_controls.py`, each in a fresh process through the command path, run on the Mac against the private sample; output `reviews/evidence/2026-12-16-glotec-preview-r1r2/builder-write-controls-output.json`): **10/10 pass** — reference build; empty directory with the 2nd final rename failing (the reviewed failure), the 1st failing, the 2nd staged write failing (disk full); an existing valid pair with failures after the move-aside and at the 2nd new-file rename; an existing **different, older** pair with failures at the 2nd new-file rename, the 1st move-aside and the 1st staged write (older pair restored byte-identical each time); and success over an older pair (both replaced, equal to the reference). Every failure exits 1. **Reproduction on the reviewed builder:** the same 2nd-rename failure leaves `glotec-20261215T1205Z.bin` alone in the output directory, exit 1 (`reviewed-builder-rename-failure.txt`, tool `old_builder_rename_failure.py`).

**Wording (GPT's non-blocking note, taken):** support flag 5 now reads "5 — top flag (mean rounded up, capped at 5)" in the key and "5 — top flag: mean F-region observations per vertical profile, rounded up and capped at 5" in the readout (an unrounded mean of 4.1 rounds to 5).

**Shared-inspector suites** (R1 touches `fillInspector`/`closeInspector`): soil-ui 47/0, plastic-ui 29/0, nature-context-ui 78/0. place-ui (crashes at "cell inspector offers 'Everything here'"), search-ui (113/4) and drifters-ui (24/1) fail **identically on main `14769305` and on the reviewed candidate** in this container: pre-existing, not caused by this revision, carried (`shared-suite-baselines.txt`). oceanheat-ui and mobile-pass still not run (inputs absent).

**Carried from GPT's non-blocking notes (not done in rev 2):** a route to the GloTEC explanation from the §9 catalogue entry; a more compact legend (support legend about 308 × 300 px at desktop); an explicit fetch abort, body limit and deadline in the loader. Each is a candidate change before an RC, on Chad's word.

Rev 2 evidence: `reviews/evidence/2026-12-16-glotec-preview-r1r2/`. No acquisition, RC, merge or deployment.

## 8. Rev 3: GPT's rev 2 recheck — R1 PASS, R2 completion (16 Dec)
- **Inputs filed unchanged:** `reviews/2026-12-16-glotec-chunk-b-rev2-recheck-gpt.md` (7,502 B, sha256 `25c39a7f…1bd`) and `reviews/evidence/2026-12-16-glotec-preview-r1r2/GLOTEC-CHUNK-B-REV2-RECHECK-EVIDENCE-2026-12-16.zip` (9,952 B, `a777206e…61d2`), each equal to GPT's original. **R1 is closed** (GPT's independent in-app browser check); its code and evidence are unchanged in rev 3. Asset and manifest unchanged (re-built: `4e6d0af2…fec8`, `4dd396df…3770`).
- **Chad (16 Dec):** "Preserve unrestored backups when rollback fails, report their recovery location and exit non-zero. Narrow the guarantee accordingly. Add controls covering publication failure followed by first/second restore failure, proving every previous file remains recoverable. Reuse the closed R1 and unchanged numerical evidence. Return the focused revised head; no RC or deployment yet."

**Change (offline builder only, `phase1/glotec/build_glotec_frame.py`).** Rollback now runs through its own seams (`_restore`, `_remove`) and records every problem instead of stopping. If rollback completes, staging and backup are removed and the build exits **1** (unchanged behaviour). If any removal or restore fails, **nothing earlier is deleted**: the backup directory is kept and renamed to a visible `RECOVER-glotec-<UTC time>-<id>` inside the output directory with a `RECOVERY-README.txt` (first error, each rollback problem, which earlier files it holds, which are back in place, how to restore); a `GLOTEC-BUILD-INCOMPLETE.txt` marker is written in the output directory (best effort) so the result never looks like a normal publishable pair; the error and a `RECOVERY_DIR=` line name the directory; the command exits **3**. A new payload whose removal failed is never overwritten by restoring its predecessor; the predecessor stays in the recovery directory. A `main()` returns the exit codes (0 built, 1 failed with earlier output untouched or restored, 3 rollback incomplete).

**Guarantee, narrowed (module docstring):** single publication failures with a successful rollback restore the original directory; if rollback fails, every earlier file is either back in place or kept in the reported recovery directory, and the build exits 3. Not claimed: safety if the process is killed or power is lost part-way, or recovery when the filesystem refuses every operation (then earlier files stay wherever the last successful move left them: in place or in the backup directory); the page's pinned hashes still refuse a mismatched pair.

**Controls** (`builder_write_controls.py`, through the command path in fresh processes, run on the Mac against the private sample; `reviews/evidence/2026-12-16-glotec-preview-r2b/builder-write-controls-output.json`): **17/17 pass** — the 10 earlier cases (now requiring exit 1 exactly) plus 7 rollback-failure cases, each requiring exit 3, the recovery directory named in the error and existing with its README, the marker present, no hidden staging left, and **every earlier file recoverable byte-identical** (in place or in the recovery directory):

| Case | Earlier `.bin` | Earlier `.json` |
|---|---|---|
| older pair; 2nd new-file rename fails, then 1st restore fails | recovery dir | in place |
| older pair; 2nd new-file rename fails, then 2nd restore fails | in place | recovery dir |
| older pair; 2nd new-file rename fails, then both restores fail | recovery dir | recovery dir |
| valid pair; 1st new-file rename fails, then 1st restore fails | recovery dir | in place |
| valid pair; 1st new-file rename fails, then 2nd restore fails | in place | recovery dir |
| older pair; 2nd move-aside fails, then the only restore fails | recovery dir | in place (never moved) |
| older pair; 2nd new-file rename fails, then removing the new payload fails | recovery dir (new payload left in place, marker written) | in place |

Invalid-source controls re-run 15/15 rejected; positive build identical. **Reproduction on the rev 2 builder (`86f41f2c`)** with the real sample and an older pair: 2nd new-file rename fails, then the 1st restore fails → exit 1 and **nothing at all left** under the output directory (`reviewed-rev2-builder-restore-failure.txt`, tool `reviewed_builder_restore_failure.py`), confirming GPT's finding.

**Evidence note (GPT's):** the exploratory `old-vs-new-rename-failure.txt` line for the rev 2 builder (exit 0) was not recovery evidence: that helper patches `os.replace` after rev 2 had captured `_replace`. Recorded in `reviews/evidence/2026-12-16-glotec-preview-r1r2/NOTE-old-vs-new-rename-failure.md`; only the rev 1 line was ever filed in the repo.

No page file changed in rev 3; no page suite re-run (R1 closed, page untouched). No acquisition, RC, merge or deployment.

## 9. Preview PASS and what is carried (16 Dec)
- **GPT's rev 3 recheck: PASS — R2 closed at `d49359afed88cba4518ed30160aa58dd10388a1e`; R1 closed earlier.** Filed unchanged: `reviews/2026-12-16-glotec-chunk-b-rev3-r2-recheck-gpt.md` (5,546 B, sha256 `b7f8a15e…66a3`) and `reviews/evidence/2026-12-16-glotec-preview-r2b/GLOTEC-CHUNK-B-REV3-R2-RECHECK-EVIDENCE-2026-12-16.zip` (8,417 B, `1eca4a1d…0f53`), each equal to GPT's original. GPT re-ran the 17 write/restore controls (17/17) and its own seam-independent synthetic check (5/5).
- **Chad (16 Dec):** "R1 and R2 are closed. File the review and evidence unchanged. Keep the recorded limits and non-blocking notes carried forward; hold for my RC-preparation instruction. No deployment authorised."
- **Carried limits:** desktop Chromium only (a 390 px viewport is not a phone); no real phone, Safari, Firefox, touch, screen-reader or full keyboard pass; no GitHub Pages delivery, real GPU or slow-network measurement; `oceanheat-ui` and `mobile-pass` not run (inputs absent); `place-ui`, `search-ui` and `drifters-ui` failures identical on main in this container, not repaired; builder recovery is exception recovery, not process/power-loss safe; science open questions Q1, Q2, Q3, Q5, Q6, Q9 from the assessment.
- **Carried non-blocking notes (each a candidate change before or at RC, on Chad's word):** a route from the §9 catalogue entry to the GloTEC explanation; a more compact legend (support legend about 308 × 300 px at desktop); an explicit loading deadline, body limit and abort in the loader.
- **For an RC when Chad instructs it** (from GPT's PASS): name the exact payload and head; carry the proposed budgets (§4) and these limits; generate the served comparison (manifest and pinned verifier extending the in-force 199-path set) for that candidate; then GPT's final review and Chad's own exact-candidate Approve line. Nothing is prepared yet.
