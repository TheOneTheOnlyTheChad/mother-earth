# Sun reference globe and Parker measurements: release candidate, packet for GPT's release review

30 Nov 2026 · Claude · **Branch `sun-ref-ui` only: not merged, not deployed; no hub, R2 or collector change; no new acquisition.**
Times are UTC (SAST = UTC + 2), from run logs or labelled commit times.

**Go (Chad, 30 Nov):** "Go: Sun RC preparation on `sun-ref-ui`, including R1a. Branch only." This is the RC stage only. A release still
needs his own Approve line naming the commit.

**Your rev 2 recheck:** `reviews/2026-11-30-sun-ref-ui-preview-rev2-gpt-recheck.md`, filed unchanged (sha `a4f274b3…581d`, equal to the
Mac copy). REVISE narrowly on R1a; R2–R5 pass.

**D9:** recorded separately (`docs/concepts/SUN-D9-SDO-RULE9-NOTIFICATION.md`). Sent 12:37:11 UTC to `jinmeng@lmsal.com`. No reply is
required by the terms.

## 0. The candidate

| | |
|---|---|
| **Candidate commit (frozen)** | **`9dac16c653d23c032f1cc79d5ea447c4867538b4`**. Validated from a detached worktree served on port 8897; nothing in it was edited during the runs |
| Commit time | 14:39:06 UTC (validated, then left untouched) |
| This packet and its evidence | a records-only commit **after** the candidate (reviews/ and STATUS/HANDOVER only). The Approve line should name the candidate; these records go to main with the release or straight after it |
| Payload (`SR_MAIN`) | `ec0dfc600c755e10c643c01aac391311178f0a43`: the page, assets, builders, suites, Sources, REGISTER and manifest, plus records and evidence. 129 paths since main `a7bb315`; the literal list is in Animals 13ap |
| Animals pins | `9dac16c`: parent `ec0dfc6`, changes this suite only (13aq checks it) |
| Main merged (`SR_PARENT`) | `c71b3b4` merges main `a7bb315` (docs only: Animals records and Chad's order of work). STATUS conflict resolved by keeping both sides' entries in time order |
| R1a | `5aaf8bd` |
| Served manifest | `reviews/evidence/2026-11-30-sun-ref-manifest.json`, **68 files**: the 61 of the Moon 12b manifest plus `sunref.js`, `sunref.css`, `parkerdata.js` and the four `assets/sun/` files. Changed against 12b: `sun.html`, `sunglobe.js`, `craft.js`, `sources.html`. Nothing removed; earlier manifests unchanged |

**Page files changed against live main:**
- `sun.html`, `sunglobe.js`, `craft.js` (one read-only export), `sources.html`;
- new: `sunref.js`, `sunref.css`, `parkerdata.js`, `assets/sun/*`.

**Not touched:** `index.html`, `style.css`, `moon.html`, `moonglobe.js`, `moonsci.js`, `tides.html`, the animals files, the hub. 13ap checks this list.

## 1. R1a, fixed

After any failed placement that a reader triggers, the words are rewritten at once:
- in `setMode('recent')`: `tick()` still runs first for the age rule, then `if (!applyMap()) tick()`;
- in the which-spacecraft toggle;
- in Reset.

H3 now pauses the page's timers (Playwright clock) **before** the switch. It then checks immediately: plain globe, "No recent picture" with the reason, and no "File updated at" text. Only after that are timers resumed and manual ticks run, as before.

Break `r1a-late-words` restores the old order and is caught at that assertion.

## 2. RC records

- **REGISTER, the exact final text of the three entries** (JSOC AIA, SSC SECCHI EUVI, COHO): in `REGISTER-sun-entries-rc.md` in this package, extracted from the candidate.
  - All three are marked "RELEASE CANDIDATE on `sun-ref-ui`, not live".
  - The AIA entry carries D9 (sent, recipient and time).
  - **COHO rights, read by me today in the browser pane:** SPASE record `spase-metadata.org/NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H`, the data's AccessInformation (not the metadata licence): AccessRights "Open"; RightsIdentifier "CC0-1.0". Acknowledgement, verbatim: "Please acknowledge the Principal Investigator N.E. Papitashvili. Please acknowledge the Data Providers and CDAWeb when using these Data." Our credits on `sun.html` and Sources name all three.
- **Sources:** unchanged since rev 2 (`#sunreference`, `#sunparkerdata`).
- **Manifest tool:** `phase1/moonsci/served_manifest.mjs` now writes the Sun manifest. Its header keeps the 12b note; `--check` passes.

## 3. Animals pin maintenance (`9dac16c`, this suite only)

- **13e sun.html (Sun reference):**
  - The file is held to `SR_MAIN`, with each addition present exactly once and its key wording.
  - The main-comparison loop then sets those additions aside and puts the old `sunglobe.js` key back. That reproduces main's `sun.html` exactly (checked separately before writing the pins).
- **13e sources.html (Sun reference):**
  - The file is held to `SR_MAIN`: two sections after the Sun globe's, no shortcut, the wording.
  - Both `sources.html` chains (12b and the Tides/organic-soil chain) set them aside first. The result is main's `sources.html` exactly.
- **13c → 13ar:** `craft.js` and `sunglobe.js` leave 13c and are held to `SR_MAIN`.
  - `craft.js` with its one export set aside is main's.
  - `sunglobe.js`'s pure block (`sunB0`, `toDisc`, `seen`, `fitDisc`, `buildTexture`, plus the `TICK_MS` and `PLAIN` lines the Tides builder reads) is main's.
- **13ap:** `a7bb315..ec0dfc6` changes exactly the 129 listed paths, and none of `index.html`, `style.css`, `moon.html`, `moonglobe.js`, `moonsci.js`, `tides.html`, `animals.js`, the hub, or this suite.
- **13aq:** the maintenance commit's parent is `SR_MAIN`, and it changes only this suite.
- **Seven new tamper breaks**, all in §4:
  - `sr-sun-caveat-edited`, `sr-sun-tag-gone`, `sr-sun-extra` (13e sun.html);
  - `sr-sources-edited` (13e sources.html);
  - `sr-sources-shortcut-added` (caught by the 12b shortcut-order check);
  - `sr-craft-edited`, `sr-globe-pure-edited` (13ar).

**The 12 "carried" Animals failures were an artefact.** The 13n…13aj maintenance-history checks failed on main and on the branch in rev 1, because this session's clone was **shallow** (86 commits), so `--ancestry-path` could not reach their baselines. After `git fetch --unshallow` (1,922 commits), they pass. Rev 1's "12 shared with main" line was correct as observed, but the cause was the clone, not the code. The baselines are re-established, not excused.

## 4. Final validation on `9dac16c`

The frozen worktree was served on port 8897. Main `a7bb315` ran from its own worktree, served on 8898, for the same-day exception comparison. The run started 14:39:42 UTC in three lanes; the lanes finished 15:34:57 UTC; the nature-context and osmc reruns followed. Logs are in `logs.tgz`.

**Sun:**

| Check | Result |
|---|---|
| `sun-reference-ui` | **120/120** (14:39:42–14:42:17) |
| `parker-data-ui` | **43/43** |
| Sun breaks (runner: applied, non-zero, intended assertion) | **26 of 26 CAUGHT**: 17 reference, including the new `r1a-late-words`; 9 Parker |
| `test_builders.py` | 14/14 |
| `build_sun_reference_2012.py --check` | OK (268,968 / 6,334 / 4,312 B) |
| `build_parker_coho.py --check` | OK (3,702 B) |
| `served_manifest.mjs --check` | **68 files** match this tree |
| Tides rebuild from this tree's `sunglobe.js` | **byte-identical** (`62857fae…d5bc`) |

**Animals:**

| Check | Result |
|---|---|
| `animals-tab-ui` | **332/0** (full history; see §3) |
| Animals tamper breaks (`SECTIONS=13`, all 71 entries whose expected check is in section 13) | **69 of 71 `BREAK CAUGHT`**, including all 7 new `sr-*`. The other two, `tl-script-edited` and `mh-sources-section-edited`, stop with "edit did not apply" **identically on main `a7bb315`**: their target text was changed by earlier releases (the Timeline's `MIN_SPAN` line; the Moon height Sources sentence). They are stale definitions from before this branch and were not edited here. A later tidy can re-point them |

**Moon, Sky, craft and Sun suites** (all 0 failed):
- moon-globe 67, moon-lro-path 68, moon-diviner-ui 178, moon-lend-ui 89, moon-lamp-ui 108, moon-minirf-ui 118, moon-crater-ui 51, moon-lroc-ui 78;
- moon-lolapts-lifecycle 41, moon-lolapts-ui 125 (retained 12b input), moon-height-ui 120 (retained LOLA source), moon-lit 138;
- sun-globe 103, skycraft-ui 77, sky-moon-texture-ui 197, tides-nav 2,882.

**Suites reading `sources.html` or the shared pages** (all 0 failed):
- timeline-ui 594, backdrop-layer 27, dustrgb-ui 67, quakes-ships-status-ui 124, freshness-wording-ui 156, optional-layers-status-ui 230, night-lights-ui 152;
- nature-context-ui 78, rerun after freeing port 8898, which it serves itself;
- ships-retain-ui 42, soil-ui 47, fire-status-ui 279.

**Exceptions, each run on the candidate and on main `a7bb315` today, failing lines compared:**

| Suite | Candidate | Main | |
|---|---|---|---|
| timeline-mixed-assets | 16 pass, 2 fail | 16 pass, 2 fail | identical except the element counts of the two changed pages (sources.html 1,618 against 1,589; sun.html changed likewise) |
| kept-ui | 18/3 | 18/3 | identical failing lines |
| ux-round1 | 33/1 | 33/1 | identical |
| osmc-reliability-ui | 40/1 | 40/1 | identical. It needs ports 8897 and 8898 for its own fixture hubs and 8899 for the repo, so it was rerun on each tree with only that tree served on 8899 |
| smoke-fixes | stops at a 5 s page wait (11 lines) | same | identical |
| tides-ui | 59/1: T1a, the branch-scope check | 60/0 | by design: T1a fails on any feature branch and passes on main |

## 5. Limits carried forward, for Chad's acceptance before any Approve line

**Reference picture:**
- One date (1 June 2012) and one passband per instrument.
- EUVI at level 0.5 with bias removed only (no flat field, vignetting or degradation correction).
- Display normalisation, not cross-calibration.
- Registration checked as single overall shifts, not locally.
- About 5.4% of the adopted sphere is unsampled, near the poles, and drawn plain.
- At the closest zoom, gap edges show texel steps.
- Plage 1489 not located.

**Parker:**
- The cause of the 97-row SPC gap is not established.
- The partial hour was judged from sampled records only.
- The restart was not sampled.
- Temperature is not shown.
- The ~0.85° position-longitude offset against SPDF is unexplained (carried from the original Sun page).

**Platform:**
- No real-phone, Safari, screen-reader or hardware-GPU verification. All renders and timings are SwiftShader in headless Chromium.
- The idle render loop is unchanged (deferred by Chad).
- `SunGlobe._probe()` remains a documented test aid in page code.

**Rights:**
- D9 notice sent; no reply required and none assumed.
- STEREO and SDO credits as their terms ask. COHO is CC0-1.0, with the requested acknowledgement.

## 6. Release path

GPT's release review of `9dac16c`. Then Chad's own line, for example: "Approve: release Sun reference globe and Parker measurements from
sun-ref-ui at <full sha> to main, page only; no hub deployment." Then a `--no-ff` merge, a push, a served-file check of the 68 manifest paths, and the records.
Rollback: `git revert -m 1 <merge>`.
