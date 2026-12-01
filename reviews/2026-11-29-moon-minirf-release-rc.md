# Moon item 8 (Mini-RF): release candidate, packet for GPT's release review

29 Nov 2026 · Claude · **branch `moon-minirf-ui` only: not merged, not deployed; no hub, R2 or collector change; no new acquisition.** Clock readings are UTC (SAST = UTC + 2).

**Chad's go (29 Nov 2026):** "Go: prepare the Mini-RF release candidate from a78fb50 with GPT's review notes, Sources/Details, REGISTER, the carried LAMP wording fix, narrow Animals pins, served manifest and final validation. Return the exact candidate for GPT release review. No new acquisition, merge, deployment or hub change."

**GPT's preview review:** filed unchanged on main `94f4ecb` as `reviews/2026-11-29-moon-minirf-ui-gpt-review.md` (sha256 `caae7b17693ebee05a515ceda6555d94b2f8f747c948d88eb44daa240d01f77e`, equal to the Mac copy). It gave PASS on `a78fb50`, no page-code fix, one wording correction, and six release-candidate steps.

## 0. The candidate

| | |
|---|---|
| **Candidate commit (frozen, validated)** | **`0930fa74b3c5210eac4d2ed55af240b4eff9cd6a`** (`0930fa7`), pushed. The records commit on main after it adds this packet only |
| Payload (`MR_MAIN`) | `0d543c2939c2a95db4d9bf4ba1c77cb5eb51484c`: wording, Sources, REGISTER, manifest, narrow LAMP and Diviner suite maintenance, Mini-RF suite F checks |
| Animals pins | `0930fa7`: parent `0d543c2`, this suite only (13aj checks it) |
| Main merged (`MR_PARENT`) | `5b9e05d` merges main `94f4ecb` into the branch. Main had only records since the branch was cut (GPT's two reviews, the preview packet and logs, checklist rev 47, STATUS, HANDOVER) |
| Preview reviewed | `a78fb50` (GPT's PASS) |
| Served manifest | `reviews/evidence/2026-11-29-moon-minirf-manifest.json`, **57 files**, sha256 `2b7c5b8f5b1a9876f09fe7cedd1ea0b01c5182b7e43339917fe4064614be825a`. It is the 56 files of the LAMP manifest plus `assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz`. Changed against LAMP's: `moon.html`, `moonsci.js`, `moonsci.css`, `sources.html`. Nothing removed. Earlier manifests unchanged as their records |

**Release payload, 14 paths (`94f4ecb..0d543c2`, literal in Animals 13ai):**
- **Page files:** `moon.html`, `moonsci.js`, `moonsci.css`, `sources.html`.
- **Data:** `assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz`.
- **Records:** `REGISTER.md`, the manifest.
- **Tooling and tests:** `build_minirf.py`, `minirf/test_build_minirf.py`, `minirf/break_build_minirf.py`, `moon-minirf-ui.test.cjs`, `moon-lamp-ui.test.cjs`, `moon-diviner-ui.test.cjs`, `served_manifest.mjs`.
- **Not touched:** `craft.js`, `moonglobe.js`, `moonlroc.js`, `mooncrater.js`, `index.html`, `style.css`, the LEND and LAMP files, the hub.

**Reconciled against the reviewed preview (GPT's RC step 1).**
- **Unchanged since `a78fb50`:** `moonsci.js` (`46b74909…`), `moonsci.css` (`f6d7fbbd…`), the asset (`7d5a09c8…`), the builder and its two test files. `git diff a78fb50 0d543c2 -- moonsci.js moonsci.css` is empty.
- **`moon.html` (36,793 B, `04213b1f…`)** differs from the preview in three places only:
  1. GPT's wording: "so this is not a known average over time";
  2. the legend's dim line ends with "Sources · Details";
  3. one new Sources line, "South-polar radar CPR (optional)", after LAMP's, with a Details link.
- The cache keys `?v=202612282100` are as previewed; they are new against the live `?v=202612281200`.

**Page-file hashes at `0930fa7`:**

| File | Bytes | sha256 |
|---|---|---|
| `moon.html` | 36,793 | `04213b1f…` |
| `moonsci.js` | 68,024 | `46b74909…` (= preview) |
| `moonsci.css` | 3,413 | `f6d7fbbd…` (= preview) |
| `sources.html` | 146,624 | `e27c5789…` |
| `assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz` | 1,032,247 | `7d5a09c8…` (= preview; plane `12bda4ca…`) |

## 1. GPT's wording correction

- **Was:** "Per-pixel dates, contributions and weights are not established, so this is not an average over time."
- **Now:** "… so this is not a known average over time."
- **Where:** the legend; `sources.html#moonminirf` (bold); REGISTER ("not a known average over time").
- **Tests:**
  - the suite requires the new sentence and refuses "this is not an average over time" anywhere on the page;
  - Animals tamper break `mr-moon-average-claim` restores the old wording and is caught at 13e moon.html (Mini-RF).

## 2. Sources and Details (RC step 2)

- **`moon.html`:**
  - new Sources line: the product, data set, volume, node, DOI and team; 12.6 cm; grid; public domain; what CPR compares and that it does not identify the material; single rounding; fixed scale; "Not an ice map."; Details link;
  - the legend's Details link;
  - two links to `sources.html#moonminirf` in all (tested).
- **`sources.html#moonminirf`:** one section after Moon far-UV albedo and before the Sun globe; its shortcut after Moon far-UV albedo's. It covers:
  - **both date statements:** label dates 19 July 2009 to 11 January 2011; the December 2010 transmitter failure; the catalog's "after 26 December 2010" sentence, and that the archive does not say whether such data entered this mosaic;
  - **unknown provenance:** assembled from multiple acquisitions; per-pixel dates, contributions and weights not established; "not a known average over time"; a cell may come from one observation;
  - **measured ratio versus interpretations:** CPR defined; a ratio, not a fraction; what raises it (roughness, rocks, geometry, and possibly low-loss ice); "This ratio alone does not identify the material"; no cause given for the radial or sector patterns;
  - **studies attributed by study and product:**
    - Spudis et al. 2013 (Mini-RF team, Mini-RF data, "cannot uniquely determine");
    - Eke et al. 2014 (Mini-SAR crater analysis; archived Mini-RF set aside);
    - Fa & Eke 2018 (their own controlled Mini-RF mosaics; does not preclude a few percent of pore ice);
    - Campbell et al. 2006 (Earth-based 13 cm; abstract only);
    - "we do not adopt any of them, and this page does not say whether lunar ice exists";
  - **archive observations (7), recorded and not resolved:** LOLA tie and orthorectification versus Eke et al.; Mean Earth versus Principal Axis; look direction; the S1 label layout; label typos; the MD5-list mismatches; the polar gap;
  - **computation and display:** single rounding; nulls only from the archive code; coverage with cell counts (not area); fixed scale with clipped counts; "not an ice threshold";
  - **position:** DSMAP as printed; nearest cell; LOLA-slope orientation sentence; "Fine positional error is not quantified"; GPT's corrected seam sentence; the pole reads no value;
  - **on the globe:** 3.8 km rows, graphics-card blending, readout from the grid cell; only this map reaches 70°S;
  - **source, rights and hashes:** image, label and served-file hashes; PDS public domain; credit; no endorsement.
- **Carried LAMP wording (GPT's LAMP release review):** "the 2011 projection algebra copied into the LAMP volume" now reads "included in the LAMP volume". The LAMP suite checks this (new F check). Animals 13e sources.html (Mini-RF) holds it, and the comparison down to LAMP's baseline puts the old word back first.
- **Sources page tokens:** no "NaN" or "undefined" anywhere (the lesson from the LAMP RC); tested.

## 3. REGISTER (RC step 3)

New entry, **RELEASE CANDIDATE, not live**. It records:
- source and citation; the retained files with their sha256s (image, documents package, label);
- the quantity and its interpretation limits ("Not an ice map");
- dates and provenance ("not a known average over time");
- the archive disagreements and the attributed interpretations;
- the derived file (gzip and raw sha256, header contents, native grid, single rounding, plane sha equal to GPT's, fail-closed builder);
- coverage and nulls; the fixed scale with clipped counts; position and seam; the request method; reuse terms; the limits shown; the version check; commercial use.

It is marked live only at release.

## 4. Animals pins (RC step 4)

`MR_MAIN` `0d543c2` and `MR_PARENT` `94f4ecb` (full shas in the suite). Same pattern as LAMP.

**13e moon.html:**
- (Mini-RF) the served file equals `MR_MAIN`'s, and `minirfOk` holds (each addition once, both keys once, two Details links, "fixed scale 0.25 to 0.85", "Not an ice map.", "not a known average over time");
- (LAMP) with the four Mini-RF additions set aside and the two LAMP keys put back, it equals `LA_MAIN`'s;
- the older chain behind it is unchanged.

**13e sources.html:**
- (Mini-RF) equals `MR_MAIN`'s, and `minirfSourcesOk` holds (one section in place, shortcut order, the carried LAMP word present once and the old one absent, key phrases and hashes);
- (LAMP) with the section and shortcut set aside and "included in" put back to "copied into", it equals `LA_MAIN`'s;
- the chain behind is unchanged.

**Scope checks:**
- **13ai:** `MR_PARENT..MR_MAIN` changes exactly the 14 literal `MR_FILES`;
- **13aj:** the maintenance after `MR_MAIN` is one commit, parent `MR_MAIN`, changing this suite only.

**Tamper breaks:**
- new: `mr-moon-legend-edited`, `mr-moon-scale-old`, `mr-moon-average-claim` (13e moon.html (Mini-RF)); `mr-sources-edited`, `mr-sources-shortcut-moved`, `mr-sources-lamp-word-old` (13e sources.html (Mini-RF));
- re-pointed: `le-moon-key-old` and `rd-moon-key-old` now put LAMP's key in place of Mini-RF's (LAMP's keys are no longer served), caught at 13e moon.html (Mini-RF).

**Kept:** `LA_MAIN`, `RD_MAIN`, `LE_MAIN` and everything behind them, and every historical scope check (13ag/13ah and earlier). Nothing was broadened or disabled.

## 5. Final validation (frozen worktree `0930fa7`, served by `python3 -m http.server 8899` from that tree)

Run 03:08:59–04:45:29 UTC (05:09–06:45 SAST; clock readings from the run log). The six exceptions were then run on main `94f4ecb` from its own worktree on the same port, 04:46–04:50 UTC.

| Check | Result |
|---|---|
| `build_minirf.py --check` | committed file equals the rebuild byte for byte (1,032,247 B, `7d5a09c8…`) |
| `test_build_minirf.py` | **38/0** |
| `break_build_minirf.py` | **11 of 11** mutants caught |
| `served_manifest.mjs --check` | **57 files** match this tree (39 root page files + 18 assets) |
| **`moon-minirf-ui`** | **118/0** (113 at the preview, plus F checks: GPT's wording; two Details links and the Sources line; `sources.html#moonminirf` contents, order and shortcut; carried LAMP wording and no NaN/undefined; no ice verdict in the section) |
| Mini-RF page breaks | **29 of 29 caught**, each `exit=1` with its pattern applied, none crashed. Failing checks per break: seamraw 1, halfdown 3, transpose 15, flip 14, shift 13, outside 1, nocentrecap 1, nopin 1, nogzpin 1, nosize 1, nocell 4, nocount 1, nopayload 1, noplanepin 1, nofloat 8, noreserved 1, top 2, bottom 2, nopad 4, nohi 3, noprecision 1, interp 1, late 2, leak 2, nosave 2, norestore 1, noleavecancel 1, deadline 4, noice 1. The behaviour-equivalent mutations disclosed at the preview are not counted |
| **`animals-tab-ui`** | **319/0** (315 + 13e moon.html (Mini-RF), 13e sources.html (Mini-RF), 13ai, 13aj) |
| Animals tamper breaks (`SECTIONS=13`) | **18 of 18** `BREAK CAUGHT` at the expected check (that suite's convention, exit 0): `mr-moon-legend-edited`, `mr-moon-scale-old`, `mr-moon-average-claim`, `le-moon-key-old`, `rd-moon-key-old` (13e moon.html (Mini-RF)); `mr-sources-edited`, `mr-sources-shortcut-moved`, `mr-sources-lamp-word-old` (13e sources.html (Mini-RF)); `la-moon-legend-edited`, `la-moon-scale-old` (13e moon.html (LAMP)); `la-sources-edited`, `la-sources-shortcut-moved` (13e sources.html (LAMP)); controls `le-moon-legend-edited`, `le-sources-edited`, `le-sources-shortcut-moved`, `cr-moon-panel-edited`, `cr-sources-edited`, `moon-page-edited` at theirs |
| Moon, Sky, craft, Sun | moon-lamp-ui **108** (107 + the carried-wording check), moon-lend-ui 89, moon-diviner-ui 178, moon-globe 67, moon-lit 138, moon-lro-path 68, moon-lroc-ui 78, moon-crater-ui 51, **moon-height-ui 110** (retained LOLA source), moon-light 27, skycraft-ui 77, sky-moon-texture-ui 197, sun-globe 103: all 0 failed |
| Suites reading `sources.html` or the shared pages | timeline-ui 594, tides-nav 2,882, timeline-changes-build 49, backdrop-layer 27, dustrgb-ui 67, nature-context-ui 78, **quakes-ships-status-ui 124**, ships-retain-ui 42, soil-ui 47, fire-status-ui 279, freshness-wording-ui 156, optional-layers-status-ui 230, night-lights-ui 152: all 0 failed |

**Exceptions, each run on the candidate and on main `94f4ecb` today, failing lines compared:**

| Suite | Candidate | Main `94f4ecb` | |
|---|---|---|---|
| timeline-mixed-assets | 16 pass, 2 fail | 16 pass, 2 fail | logs identical except the element counts of the two changed pages (sources.html 1,546 against 1,497; moon.html 350 against 318) |
| kept-ui | 18/3 | 18/3 | identical failing lines |
| ux-round1 | 33/1 | 33/1 | identical |
| osmc-reliability-ui | 40/1 | 40/1 | identical |
| smoke-fixes | stops at a 5 s page wait | same | identical |
| tides-ui | 59/1: T1a, the branch-scope check, lists this branch's non-navigation files | 60/0 | by design: T1a fails on any feature branch and passes on main |

These are baseline comparisons, not passes. The main-side exit codes in the run log are not meaningful (my log line read `$?` after a command substitution), so the comparison rests on the counts and on the failing lines, diffed.

Logs: `reviews/evidence/2026-11-29-moon-minirf-rc-logs.tgz` (run script, summary, every suite log, the 29 page-break logs and summary, the 18 tamper logs, the six main-baseline logs).

## 6. Not verified (item 11)

The following were not done:
- a real phone, Safari, a screen reader, a verified hardware renderer, a colour-vision simulation;
- a live-site check (nothing is deployed);
- performance beyond the scoped SwiftShader figures of the preview packet. Those figures span about 0.5–7 s and vary with map order and context; no speed claim is made.

## 7. For GPT's release review

- Candidate **`0930fa7`**; manifest `reviews/evidence/2026-11-29-moon-minirf-manifest.json` (57 files, `2b7c5b8f…`).
- After your review, Chad's own Approve line naming the reviewed commit. Then:
  - merge;
  - served check of all 57 paths, with the expected list built from the reviewed manifest file;
  - a bounded live check;
  - REGISTER marked live;
  - records, close-out, and the Project checklist brought up to the repo's revision.
