# Moon item 7 (LAMP) — release candidate: packet for GPT's release review

28 Nov 2026 · Claude · **branch `moon-lamp-ui` only: not merged, not deployed; no hub, R2 or collector change; no new acquisition.**

**Chad's go (28 Nov 2026, his message):** "Choose the fixed 0.020–0.060 LAMP display scale, with labelled clipped ends and unchanged numeric readouts. Go for the page-only release candidate with GPT's review notes, consistent header/pins/tests, Sources, REGISTER, Animals pins, served manifest and final validation. Return the exact candidate for GPT release review. No new acquisition, merge, deployment or hub change."

**GPT's preview review:** filed unchanged as `reviews/2026-11-28-moon-lamp-ui-gpt-review.md` (sha256 `c648d8cd…3e4e`, equal to the Mac copy). It gave PASS for proceeding to a release candidate, recommended scale option (b), and set RC requirements 1–6.

## 0. The candidate

| | |
|---|---|
| **Candidate commit (frozen, validated)** | **`83fff725b20ae764469e01b35638a101d95eb4b7`** (`83fff72`). The records commit on main after it adds this packet only |
| Payload (`LA_MAIN`) | `24b4082875ba7e2460c557b132267bb6bdb94ac7`: the scale (file format 2), page, Sources, REGISTER, manifest, `moon-diviner-ui` H maintenance, test updates |
| Animals pins | `83fff72`: parent `24b4082`, this suite only |
| GPT's preview review filed | `eb46e38` |
| Main merged | `a296d1c` merges main `eb3ae1c`. Main had only the preview's records commit since the branch was cut |
| Preview tested tree | `7e98a56` (GPT's PASS) |
| Served manifest | `reviews/evidence/2026-11-28-moon-lamp-manifest.json`, **56 files** (sha256 `05d9d7958a588c34…`). These are the 55 files of the LEND readout-rounding manifest plus `assets/moon/lamp/lamp-lya-albedo-s-2009-2010-R1.bin.gz`. `moon.html`, `moonsci.js`, `moonsci.css` and `sources.html` changed; nothing was removed. Earlier manifests stay unchanged as their records. |

**Commits not kept, disclosed:** two earlier RC attempts were built locally and never pushed.
- `cfb0cc1`/`d38eab2`: I rebuilt them to replace a weak page break. `bottom` removed the clamp outright, which crashed the draw (exit 2) instead of failing an assertion.
- `6fdf9a6`/`120ffdc`: the full validation of that tree found **quakes-ships-status-ui 123/1**. My Sources section quoted the archive label's "1 = NaN", and that suite rejects the token "NaN" anywhere on the Sources page. I reworded it to "a missing, not-a-number value".
- Each rebuild moved `LA_MAIN`, so the Animals pins were redone, and the whole validation was rerun on the final tree. The logs of the `120ffdc` run are kept in the evidence folder (`val-120ffdc/`).

**Release payload, 14 paths (`eb3ae1c..24b4082`, literal in Animals 13ag):**
- **Page files:** `moon.html`, `moonsci.js`, `moonsci.css`, `sources.html`.
- **Data:** `assets/moon/lamp/lamp-lya-albedo-s-2009-2010-R1.bin.gz`.
- **Records:** `REGISTER.md`, the manifest, GPT's preview review.
- **Tooling and tests:** `build_lamp.py`, `lamp/test_build_lamp.py`, `lamp/break_build_lamp.py`, `moon-lamp-ui.test.cjs`, `moon-diviner-ui.test.cjs`, `served_manifest.mjs`.
- **Not touched:** `craft.js`, `moonglobe.js`, `moonlroc.js`, `mooncrater.js`, `index.html`, `style.css`, the LEND file, the hub (13ag checks this).

**Page-file hashes at `83fff72`:**

| File | Bytes | sha256 |
|---|---|---|
| `moon.html` | 32,427 | `296d09d1…` |
| `moonsci.js` | 53,888 | `7189b161…` (preview `b27eb49f…`) |
| `moonsci.css` | 3,078 | `53a7850d…` (unchanged since the preview; its key moved because it changed since the last release) |
| `sources.html` | 137,152 | `8a27670e…` |
| `assets/moon/lamp/lamp-lya-albedo-s-2009-2010-R1.bin.gz` | 233,360 | `cba80b89…` (format 2; planes = preview) |

## 1. Chad's scale choice, implemented consistently (GPT RC note 2)

- **File contract, format 2.** The header carries the scale:
  - version 1 → **2**;
  - colour end 80 → **60** (offset 38);
  - colour start **20** (offset 52, previously reserved zero; 54–63 still zero).
- **Planes unchanged:** the three planes are **byte-identical** to the preview file that GPT recomputed. The payload sha256 `7e85bbdf…3cae` is unchanged and is pinned in a builder test.
- **Header-only asset change, recorded separately (REGISTER, packet):**
  - format 1: gzip `a9790772…801cbe` / raw `81b5a50a…f755b9`;
  - format 2: gzip 233,360 B `cba80b89…e2e22` / raw 1,567,664 B `f2a12abd…9b21d`;
  - the two differ only at header bytes 8, 38 and 52.
- **Page:**
  - new gzip and raw pins (`?v=2`);
  - the validator expects version 2, end 60 at 38 and start 20 at 52, and requires 54–63 zero. A format-1 header on the same planes is refused (E test);
  - colour: stored ≤ 20 takes the ramp's first colour; 21–59 follow the one-hue Blues ramp from the integer; ≥ 60 is one distinct orange;
  - the numeric readout is unchanged and always prints the stored value;
  - ≤ 20 adds "(at or below the bottom of the colour scale: displayed estimate 0.020 or lower after rounding)", and ≥ 60 adds the top equivalent;
  - the outlier sentence stays separate.
- **Legend:** scale "0.020 to 0.060", tick "≤ 0.020", orange key "≥ 0.060: displayed estimate 0.060 or higher after rounding", and a clip line:
  - "42 shown cells read 0.020 or lower… 579 read 0.060 or higher… (0.013% and 0.186% of shown 960 m cells, not of area)";
  - "The readout always gives the stored value. An end colour does not identify a material or a significant feature."
- **Counts match GPT's:** 20 below 0.020, 22 at it, 80 at 0.060, 499 above (builder test P), so 519 cells (0.166%) lie strictly outside.
- **Tests at the bounds and ties:**
  - builder R: 0.0595 → 60, 0.05949 → 59, 0.0205 → 21, 0.02049 → 20, 0.0195 → 20;
  - page A: colours of 0, 19, 20, 21, 30, 40, 50, 58, 59, 60, 61, 80 and 31069 against this test's own ramp; wording at stored 20 and 60 (ties) and none at 21 and 59; every distinct shown value printed from its integer;
  - page B: all 230,400 cap texture pixels exact, with both clipped ends present.
- **New page breaks:**
  - `bottom`: the clipped low end drawn in the wrong colour;
  - `oldscale`: the preview's 0–0.080 colours under the new header;
  - `nostart`: the start-of-scale header check removed.
- **Screenshots** (desktop, zoomed, 360 px, from the frozen tree) are in the evidence folder. At 360 px the first two ticks (“≤ 0.020”, “0.030”) sit close together but do not overlap. At globe zoom, the cap still reads mostly mid-blue with faint structure; zoomed in, the darker shadowed areas show. That is the honest limit of a 2880 × 1440 globe texture, not a numeric change.

## 2. GPT's other preview-review notes

| Note | Done |
|---|---|
| Keep the fixed 8-of-16 threshold explicit | S1 readout: "a value needs at least 8 of the cell's 16 pixel slots"; legend key "fewer than 8 of the cell's 16 pixel slots…"; Sources "at least 8 of its 16 pixel slots (a fixed threshold, not half of however many pixels lie inside the map)"; REGISTER. Tests in A and F |
| Complete break logs with pattern markers and real exit codes | every break log is in the evidence folder; `summary.txt` records `exit=`, `applied=` (pattern-found markers) and `fails=` for each (§4) |
| Height suite not to be called a pass with a missing prerequisite | the retained LOLA source was staged from the Mac (`_source-data/moon-lro-science-2026-11-26/ldem_4_float.img`, sha256 `6eaee937…bd45`, equal to REGISTER's) with no new download. **moon-height-ui 110/0** |
| Reconcile main; frozen tree | §0; all validation was on a frozen worktree at `83fff72` |
| Sources/Details shortcut and links, REGISTER, cache keys, Animals pins with tamper proofs, new manifest, historical manifests unchanged | §3 and §4 |
| Sources/REGISTER contents | §3 |
| Disclosed repaired controls kept | kept (one-cell shift; wedge points 1.5 px beyond each mid-edge; self-consistent changed file without pin injection; recompressed gzip; explicit length check) |

## 3. Sources, REGISTER, page links, keys

- **`sources.html#moonlamp`** (after Moon neutron record, before the Sun globe; shortcut "Moon far-UV albedo" after "Moon neutron record"). It covers:
  - what it is: not a photograph, not current, no ice, frost or water; not paired with LRO's dated path;
  - the source: data set, volume, producer, dates, DOI 10.17189/1520244, the only map volume; the 240 m grid spacing is not an established resolution;
  - **both archived periods** (labels 2009-09-01 to 2010-10-01; catalog 2009-09-16 to 2010-09-14; unresolved);
  - **the band:** nominal 119.57–123.57 nm and operational 119.57–125.57 nm, as explained by the archive's own footnote;
  - **model dependence:** brightness ÷ modelled illumination per Gladstone et al. 2012 §1–2; implementation for this file unverified; ~15% calibration figure, not a total uncertainty;
  - **quality and SNR:** finite and code 0 only; code 1 and code 5 caveats; the SNR map is per-pixel counting statistics, so there is no ± or error bar;
  - **padding and support:** 2504² padding, 960 m cells, fractional pole, 8-of-16, the state counts, wedges;
  - **outliers:** 27 values above 1, kept as archived; 9 cells; cause not assessed; separate from clipping;
  - **clipping versus numeric values** (§1);
  - **position:** the agreed registration statement verbatim;
  - **on the globe:** nearest cell, about 3.8 km rows, GPU blending;
  - **source and derived hashes**, build and checks;
  - **rights and citation:** "Data sets archived in the PDS are in the public domain" (PDS FAQ, read 28 Nov 2026) and the archive's own `CITATION_DESC` ("Kaufmann, D.E., LRO L LAMP GRIDDED DATA RECORD V1.0, LRO-L-LAMP-5-GDR-V1.0, NASA Planetary Data System, 2011."), from the retained catalog.
- **`moon.html`:**
  - Details links in the legend and the Sources line;
  - "(optional, preview)" → "(optional)";
  - keys `moonsci.css?v=202612281200` (was 202612271700) and `moonsci.js?v=202612281200` (was 202612280400).
- **`moonsci.js`:** the opening comment now names all four layers and lists `lamp` among the active states.
- **`REGISTER.md`:** one entry, marked **RELEASE CANDIDATE, not live**, with all of the above plus the format-1 → format-2 record and the D6/D8 decisions.
- **`moon-diviner-ui` H, narrow maintenance:** its literal Sources shortcut chain now includes "Moon far-UV albedo" between Moon neutron record and Tides. Nothing else changed in it.
- **`served_manifest.mjs`:** writes the new LAMP manifest; the LEND readout-rounding manifest is kept unchanged.

## 4. Animals narrow pin maintenance (`83fff72`, this suite only, parent `24b4082`)

- **Constants:**
  - `LA_MAIN` `24b4082`, `LA_PARENT` `eb3ae1c`;
  - `LA_FILES` (14 literal paths);
  - `LA_ADD` (three buttons; legend plus readout; help-line span; Sources line);
  - `LA_KEYS` (the two keys, put back to LEND's css key and the rounding js key when set aside);
  - the Sources section and shortcut patterns, with ten required phrases including the DOI and both hashes.
- **13e moon.html (LAMP):** equal to `LA_MAIN`'s; each addition once, two Details links, both keys, "fixed scale 0.020 to 0.060", and the no-ice wording. The rounding and LEND chain then runs with the LAMP additions set aside.
- **13e sources.html (LAMP):** equal to `LA_MAIN`'s, with one section after Moon neutron record and before Sun globe, and its shortcut in place. The LEND, CRaTER, Sky and older chains run with it set aside.
- **13ag:** `LA_PARENT..LA_MAIN` changes exactly `LA_FILES`, and does not touch the listed protected files.
- **13ah:** the pin commit is the first to touch this suite after `LA_MAIN`, its parent is `LA_MAIN`, and it changes only this suite.
- **Tamper breaks:**
  - new: `la-moon-legend-edited`, `la-moon-scale-old`, `la-sources-edited` (puts a "240–480 m" claim back), `la-sources-shortcut-moved`;
  - re-pointed: `le-moon-key-old` and `rd-moon-key-old`, because their keys are no longer served. They now put the older key in place of LAMP's and are caught at 13e moon.html (LAMP).
- **Disclosed:** the tamper breaks ran with `SECTIONS=13` this time (the LEND RC ran each break as the full suite). The checks they target are all in section 13, and the full suite ran once, clean.

## 5. Final validation (frozen worktree `83fff72`, served by `python3 -m http.server 8899` from that tree; 15:31:58–17:02:31 UTC = 17:31–19:02 SAST, clock readings from the run log; the six exceptions then run on main `eb3ae1c` from its own worktree on the same port, 17:03–17:07 UTC)

| Check | Result |
|---|---|
| `build_lamp.py --check` | committed file equals the rebuild byte for byte (233,360 B, `cba80b89…`) |
| `test_build_lamp.py` | **27/0** (24 at the preview + format-2 header, planes identical to format 1, clipped-end counts; scale-end rounding) |
| `break_build_lamp.py` | 9 of 9 mutants caught |
| `served_manifest.mjs --check` | 56 files match this tree |
| **`moon-lamp-ui`** | **107/0** |
| LAMP page breaks | **29 of 29 caught**, each `exit=1` with its pattern applied (`applied=1`): reflect 19, rotate 19, shift 19, outside 2, wedge 1, nopin 1, nogzpin 1, nosize 1, nocell 6, nopayload 1, noreserved 1, nohibit 1, top 2, **bottom 2, oldscale 2, nostart 1**, thresh 4, edge 1, interp 1, thou 4, nohi 2, noprecision 1, late 2, leak 2, nosave 2, norestore 1, noleavecancel 1, deadline 4, noice 1 (failed assertions) |
| **`animals-tab-ui`** | **315/0** (311 + 13e moon.html (LAMP), 13e sources.html (LAMP), 13ag, 13ah) |
| Animals tamper breaks (`SECTIONS=13`) | caught at the expected check: `la-moon-legend-edited`, `la-moon-scale-old`, `le-moon-key-old`, `rd-moon-key-old` (13e moon.html (LAMP)); `la-sources-edited`, `la-sources-shortcut-moved` (13e sources.html (LAMP)); controls `le-moon-legend-edited`, `le-sources-edited`, `le-sources-shortcut-moved`, `cr-moon-panel-edited`, `cr-sources-edited`, `moon-page-edited` at theirs |
| Moon, Sky, craft, Sun | moon-lend-ui 89, moon-globe 67, moon-lit 138, moon-lro-path 68, moon-light 27, **moon-height-ui 110** (retained LOLA source staged; GPT's note), moon-diviner-ui 178, moon-lroc-ui 78, moon-crater-ui 51, skycraft-ui 77, sky-moon-texture-ui 197, sun-globe 103: all 0 failed |
| Suites reading `sources.html` or the shared pages | timeline-ui 594, tides-nav 2,882, timeline-changes-build 49, backdrop-layer 27, dustrgb-ui 67, nature-context-ui 78, **quakes-ships-status-ui 124** (123/1 on the discarded `120ffdc`, see §0), ships-retain-ui 42, soil-ui 47, fire-status-ui 279, freshness-wording-ui 156, optional-layers-status-ui 230, night-lights-ui 152: all 0 failed |

**Exceptions, each run on the candidate and on main `eb3ae1c` today, failing lines compared:**

| Suite | Candidate | Main `eb3ae1c` | |
|---|---|---|---|
| timeline-mixed-assets | 16 pass, 2 fail | 16 pass, 2 fail | identical except the element counts of the two changed pages (sources.html 1,497 against 1,448; moon.html 318 against 281; 0 differ in both) |
| kept-ui | 18/3 (three World View lines) | 18/3 | identical failing lines |
| ux-round1 | 33/1 ("core layers still on by default") | 33/1 | identical |
| osmc-reliability-ui | crashes at `git show 0386058:phase1/worker.js` (commit absent from this clone) | same crash | identical |
| smoke-fixes | stops at a 5 s page wait after the fire-row lines | same | identical |
| tides-ui | 59/1: T1a, the branch-scope check, lists this branch's non-navigation files | 60/0 | by design: T1a fails on any feature branch and passes on main (as at the LEND RC) |

These are today's comparisons, not carried claims. The animals tamper breaks report `BREAK CAUGHT` with exit 0 (that suite's convention); the LAMP page breaks exit 1.

## 6. Not verified (item 11)

The following were not done: a real phone, Safari, a screen reader, a verified hardware renderer, or a live-site check (nothing is deployed). I used headless Chrome with SwiftShader instead (desktop and 360 px, keyboard path). No performance measurement is claimed.

## 7. Evidence (Mac `~/Documents/Mother Earth/_review/moon-lamp-rc/`, with SHA256SUMS)

- `run.sh` (the RC runner), `summary.txt`, and every suite and break log for the candidate;
- the main-comparison logs (`base/`);
- the earlier `120ffdc` run (`val-120ffdc/`);
- screenshots, and the changed page files and the manifest at `83fff72`.

## 8. For GPT's release review

- Candidate **`83fff72`**; payload `24b4082`; manifest `reviews/evidence/2026-11-28-moon-lamp-manifest.json` (56 files).
- Please check:
  - the format-2 contract and the planes' identity (§1);
  - the scale tests and wording (§1);
  - the Sources and REGISTER wording against your list (§3);
  - the Animals pins (§4);
  - the exceptions (§5).
- After a PASS, release needs Chad's own Approve line naming `83fff72`. The live check must take its expected list from the reviewed manifest file itself.
