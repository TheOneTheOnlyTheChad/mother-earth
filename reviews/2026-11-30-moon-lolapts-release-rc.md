# Moon 12b (one pass of LOLA laser returns): release candidate, packet for GPT's release review

30 Nov 2026 · Claude · **branch `moon-lolapts-ui` only: not merged, not deployed; no hub, R2 or collector change; no new acquisition; 12c stays queued.** Times are UTC (SAST = UTC + 2), from the run log or labelled commit time.

**Go:** Chad relayed GPT's recheck on 30 Nov with the RC notes and "Proceed to RC on Chad's go". I took that message as his go for the RC stage only. It is not release approval: release still needs his own Approve line naming the commit.

**GPT's lifecycle-fix recheck:** PASS on `1ff8b9d`. Filed unchanged on main `32ba17a` as `reviews/2026-11-30-moon-lolapts-ui-fix-gpt-recheck.md` (sha256 `12c04bd02d8c794caab9162f566ad3aa972e0fbe1a02e5a903c719d88d5afc94`, equal to the Mac copy).

## 0. The candidate

| | |
|---|---|
| **Candidate commit (frozen, validated)** | **`f7584e54741021845d39663cec4b44b7685e89f7`** (`f7584e5`, commit time 04:43:20 UTC), pushed |
| Payload (`LP_MAIN`) | `7d41ab887e1dd6f9896730cc50a5a788130540ef`: Sources/Details, REGISTER, manifest, LROC harness first fix, narrow suite maintenance |
| Animals pins | `6ace024`: parent `7d41ab8`, this suite only (13an checks it) |
| LROC harness fix | `f7584e5`: parent `6ace024`, changes `phase1/moon-lroc-ui.test.cjs` only (§4) |
| Main merged (`LP_PARENT`) | `e6cd6ec` merges main `32ba17a` (records only: the recheck), after `f474500` merged `4995c6d` |
| Preview reviewed | `e3ae57e` (HOLD), fixes `1ff8b9d` (PASS) |
| Served manifest | `reviews/evidence/2026-11-30-moon-lolapts-manifest.json`, **61 files**, sha256 `dec135c95ff83e3eef6270111cea82779041bbd6de582ac94d047b8f1a06dacd`. It is the 59 files of the 12a / P2 manifest plus `moonpts.js` and `assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz`. Changed against 12a's: `moon.html`, `moonglobe.js`, `moonsci.css`, `sources.html`. Nothing removed; earlier manifests unchanged |

**Release payload: 44 paths in `32ba17a..7d41ab8` (literal in Animals 13am), plus `f7584e5`'s one test file.**
- **Page files:** `moon.html`, `moonpts.js` (new), `moonglobe.js`, `moonsci.css`, `sources.html`.
- **Data:** `assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz`.
- **Records:** `REGISTER.md`, the manifest, the preview and fix evidence folders.
- **Tooling and tests:** `build_lolapts.py`, `served_manifest.mjs`, `moon-lolapts-ui`, `moon-lolapts-lifecycle`, `moon-lroc-ui`, and narrow maintenance of `moon-lamp-ui`, `moon-minirf-ui` and `moon-diviner-ui`.
- **Not touched:** `moonsci.js`, `craft.js`, `moonlroc.js`, `mooncrater.js`, `index.html`, `style.css`, the height files, the hub.

**Page files at `f7584e5`:**

| File | Bytes | sha256 | vs `1ff8b9d` (GPT's PASS) |
|---|---|---|---|
| `moon.html` | 41,794 | `719b280e…` | two changes only: the outline sentence in the legend, two Details links |
| `moonpts.js` | 24,226 | `a6eda15d…` | unchanged |
| `moonglobe.js` | 30,430 | `fbde09d5…` | unchanged |
| `moonsci.css` | 3,707 | `c79d12e0…` | unchanged |
| `sources.html` | 155,110 | `d8385383…` | new section and shortcut |
| asset | 81,554 | `649accc3…` | unchanged |

Cache keys: `moonsci.css?v=202612300400`, `moonglobe.js?v=202612291900`, `moonpts.js?v=202612300400`. All three are new against the live keys (`moonsci.css?v=202612282100`, `moonglobe.js?v=202612291000`; `moonpts.js` is new).

## 1. Sources and Details (GPT's RC step 1–2)

- **`moon.html`:**
  - the legend now says "The dark outline around each marker is only for legibility; where markers overlap they do not show a surveyed strip width or continuous coverage.";
  - the legend and the "Laser returns on one pass" Sources line each end with a Details link to `sources.html#moonlolapts` (two in all, tested).
- **`sources.html#moonlolapts`:** one section after Moon radar CPR's and before the Sun globe's; its shortcut follows Moon radar CPR's. It covers:
  - what is shown;
  - **markers are a display, not footprints:** enlarged dots with an outline as legibility aids; not the footprint, a strip width or continuous coverage;
  - source and citation (DOI 10.17189/tnyt-7007, public domain);
  - which returns are kept (frozen rule, uncertainty indicator not converted to metres);
  - **the comparison with a fixed identity:** V3.1 0.125° readout grid as of 29 Nov 2026, `d38d9a9f…`, embedded at build; the full-orbit statistics; consistency, not accuracy; a later map needs a new comparison;
  - **times:** TT − UTC = 67.184 s in 2013; the 0.964 s label-end difference, "we have not resolved the label’s convention, and that check was not passed"; second resolution is not timing accuracy;
  - the June 2026 one-orbit finding (0 of 981,400; the other thirteen orbits not checked; why the pass shown is from 2013);
  - **how it is drawn:** 131 particle sets, about 132 draw calls against 1, selection adds two; depth testing on; 12 px / 20 px picking; software-renderer figures only; phones, Safari, screen readers and hardware graphics not verified; no speed claim;
  - **loading and failure (GPT's cleanup wording):** "it is withdrawn before the failure is shown: the markers are taken back from the globe first, and their removal from the scene and the freeing of graphics memory can finish a moment afterwards";
  - the retained source, label and format hashes, the builder and the served file's hashes; credit; no endorsement.
- **A correction found while writing this:** a first draft said "37 leap seconds". The 2013 times are decoded with TT − UTC = 67.184 s, i.e. 35 leap seconds; I checked this against `T0_MS`. The page never carried "37".
- **Tests:** `moon-lolapts-ui` H now checks:
  - the two Details links;
  - the outline sentence;
  - one section in place and the shortcut;
  - 17 key phrases and hashes in the section;
  - no claim that all memory is freed before the message and no accuracy claim;
  - no NaN or undefined (125 checks, was 101).

## 2. REGISTER (RC step 1)

New entry, **RELEASE CANDIDATE, not live**. It records:
- the source URL, data set and citation, and the server date;
- the retained files with their sha256s and the 29 Nov checkpoint, with no publisher checksum ("transfer identity, not archive validation");
- the quantity and the frozen rule;
- times, including the **unresolved label-end convention, check not passed**;
- the comparison with its fixed V3.1 identity and statistics;
- the June 2026 one-orbit finding;
- the derived file (both hashes, layout, counts);
- the display with the not-footprint and outline caveats and the 131-set design;
- the request method, with the asynchronous-cleanup wording;
- reuse terms, limits, not verified, version check and commercial use.

It is marked live only at release.

## 3. Animals pins (RC step 1)

`LP_MAIN` `7d41ab8`, `LP_PARENT` `32ba17a` (full shas in the suite). The pattern is the same as 12a's.

- **13e moon.html:**
  - (12b) the served file equals `LP_MAIN`'s, and `lolaptsOk` holds: the control block (with the not-footprint, outline-for-legibility and consistency wording), the help span, both Sources lines (unresolved convention, 0 of 981,400), the `moonpts.js` tag and two Details links once each, the two new keys and not the old ones;
  - (V3.1 height) with those additions set aside and the two keys put back, it equals `L8_MAIN`'s. The older chain behind it is unchanged.
- **13q moonglobe.js:** equals `LP_MAIN`'s and holds the dispatcher (exact-true consumption, isolated subscriber errors, subscriber count, no single handler). With its height-hook region put back to `L8_MAIN`'s it equals `L8_MAIN`'s, then `MH_MAIN`'s as before.
- **13e sources.html:**
  - (12b) equals `LP_MAIN`'s, and `lolaptsSourcesOk` holds (one section in place, shortcut order, key phrases including the asynchronous-cleanup and 131-set wording, the file hash);
  - (V3.1 height) with the section and shortcut set aside, it equals `L8_MAIN`'s, and the chain behind is unchanged.
- **Scope checks:**
  - **13am:** `LP_PARENT..LP_MAIN` changes exactly the 44 literal `LP_FILES`, none of `moonsci.js`, `craft.js`, `moonlroc.js`, `mooncrater.js`, `index.html`, `style.css` or the hub;
  - **13an:** the maintenance after `LP_MAIN` is one commit, parent `LP_MAIN`, changing this suite only.
- **Tamper breaks:**
  - **new:** `lp-moon-legend-edited`, `lp-moon-endpoint-claim`, `lp-moon-tag-gone` (13e moon.html (12b)); `lp-globe-consume-any` (13q); `lp-sources-edited`, `lp-sources-cleanup-claim`, `lp-sources-shortcut-moved` (13e sources.html (12b));
  - **re-pointed** (their old keys are no longer served): `le-moon-key-old` and `l8-moon-globe-key-old` now put the older key in place of 12b's and are caught at 13e moon.html (12b).
- **Kept:** `L8_MAIN`, `MR_MAIN` and everything behind them, and every historical scope check. Nothing was broadened or disabled.

## 4. LROC B2: investigated against current main (GPT's RC note)

- **Reproduced on main.** On main `32ba17a`, served from its own worktree, the LROC suite gave 78/0 and then 77/1, with B2 failing the same way: the locator was 7 px off in x, while y passed.
- **Not camera motion.** At 60 fps I sampled the camera position and orientation, the locator's own 3D position, the locator's on-screen transform and `getScreenCoords`.
  - The camera was static, down to a millimetre and to four decimals of its quaternion.
  - The locator's on-screen x eased from about 436 px to 279 px over about 800 ms after the turn.
  - `getScreenCoords` already returned the final 279 px throughout.
- **The cause: globe.gl's intro animation.** When its globe layer is ready, globe.gl (2.45, `animateIn` on by default) spins the whole globe group about the vertical axis from 2π to 0 over 1.2 s (Quintic.Out) and scales it in over 0.6 s.
  - The locator rides on that group, so it is drawn in the right place on the turning globe.
  - `getScreenCoords` ignores the group's rotation, so it gives where the site *will* be.
  - B2 compared the two while the spin was still running: non-simultaneous sampling of an unsettled state.
- **Why it was intermittent.** The page's `data-ready` flag can come before the intro starts. At that moment the group is still hidden at rotation 0 and scale 1 (3 of 5 runs in one probe, 1 of 5 in another; in the rest the intro had just started, at scale 10⁻⁶). My first fix waited for rotation 0 and scale 1, and that could pass before the spin began: run 3 of the first full validation failed that way, under load (logs kept).
- **The fix (`f7584e5`):** wait until the group is **visible** and at the tween's exact end values (rotation 0, scale 1), then the old 300 ms pause. Separately, D3 now waits for the locator element to exist before measuring it: a fast 404 can settle before the library's next tick adds it.
  - **The tolerance is unchanged** (2 px).
  - New control `BREAK=nospinwait` skips the wait and fails B2.
- **Results:**
  - on main with the first harness fix (rotation and scale only): 6/6 runs 78/0, but that fix later failed once under load on the candidate;
  - on main with the final harness: 5/5 runs 78/0 (05:22:59–05:27:27 UTC);
  - on the final candidate: 5/5 runs 78/0, and `nospinwait` fails B2;
  - probe scripts and outputs are in the logs (`rcv/b2/`).
- **What this does not show:** the locator itself is not wrong. A related page-level fact: for about 1.2 s after the globe first appears, any picking by screen coordinates is offset by the same spin. That includes this layer's marker picking; the button is enabled once the globe has started, which may be before the intro ends. I did not change this; it is recorded under §6.

## 5. Final validation (frozen worktree `f7584e5`, served by `python3 -m http.server 8899` from that tree; three lanes in parallel)

Run 04:43:33–05:20:02 UTC (clock readings from the run log). The exceptions and moon-lit on main `32ba17a` were run from its own worktree on the same port, between the two candidate runs (logs finished 04:36:47–04:42:38 UTC). The final LROC harness was also run against main `32ba17a` (served from its worktree on port 8897), 05:21–05:27 UTC.

| Check | Result |
|---|---|
| `build_lolapts.py --check` | committed file equals the rebuild byte for byte (81,554 B, `649accc3…`) |
| `build_lolapts.py --negative` | **7 of 7** faults rejected |
| `build_lola8.py --check` | both files byte-identical (12a's files unchanged) |
| `served_manifest.mjs --check` | **61 files** match this tree (40 root page files + 21 assets) |
| **`moon-lolapts-lifecycle`** | **41/41** |
| Lifecycle old faults restored | `oldcommit` 27/41, `olddrawn` 39/41, `oldhorizon` 39/41: each fails its cases (`oldcommit` was 28/41 earlier; L3's count depends on timing) |
| **`moon-lolapts-ui`** | **125/125** (101 + 24 RC checks) |
| Preview breaks (11) | all caught, each `exit=1`: noface 2, consume 1, nogen 1, nodispose 1, nohdr 3, noorder 1, noseg 1, noelapsed 1, replace 4, nocellchk 1, notouch 1 failing checks |
| **`moon-lroc-ui`** | **5 of 5 runs 78/0**; `BREAK=nospinwait` fails B2 |
| **`animals-tab-ui`** | **327/0** (323 at 12a, plus 13e moon.html (12b), 13e sources.html (12b), 13am and 13an; 13q reworked) |
| Animals tamper breaks (`SECTIONS=13`) | **31 of 31** `BREAK CAUGHT` at the expected check: the 7 new, the 2 re-pointed, and the 22 earlier 12a, Mini-RF, LAMP, LEND, CRaTER and page controls |
| Moon, Sky, craft, Sun | moon-height-ui 120 (retained LOLA source), moon-globe 67, moon-lit 138, moon-lro-path 68, moon-diviner-ui 178, moon-lend-ui 89, moon-lamp-ui 108, moon-minirf-ui 118, moon-crater-ui 51, moon-light 27, skycraft-ui 77, sky-moon-texture-ui 197, sun-globe 103: all 0 failed |
| Suites reading `sources.html` or the shared pages | timeline-ui (pass), tides-nav 2,882, timeline-changes-build 49, backdrop-layer 27, dustrgb-ui 67, nature-context-ui 78, quakes-ships-status-ui 124, ships-retain-ui 42, soil-ui 47, fire-status-ui 279, freshness-wording-ui 156, optional-layers-status-ui 230, night-lights-ui 152: all 0 failed |

**Exceptions, each run on the candidate and on main `32ba17a` today, failing lines compared:**

| Suite | Candidate | Main `32ba17a` | |
|---|---|---|---|
| timeline-mixed-assets | 16 pass, 2 fail | 16 pass, 2 fail | identical except the element counts of the two changed pages (sources.html 1,589 against 1,549; moon.html 383 against 350) |
| kept-ui | 18/3 | 18/3 | identical failing lines |
| ux-round1 | 33/1 | 33/1 | identical |
| osmc-reliability-ui | 40/1 | 40/1 | identical |
| smoke-fixes | stops at a 5 s page wait (11 lines) | same | identical |
| tides-ui | 59/1: T1a, the branch-scope check | 60/0 | by design: T1a fails on any feature branch and passes on main |

**Earlier full run, kept as evidence (`6ace024`, the same tree except the LROC test file):**
- LROC B2 failed in run 3. That is how the first fix was found to be insufficient (§4).
- moon-lit failed one picture-difference check (G15 in the lane run, G10 when run alone).
- sky-moon-texture-ui 8b/8c failed under parallel load and passed 197/0 alone.
- **moon-lit on main `32ba17a`, run alone, failed 3 of the same checks in each of 2 runs** (G10 ×2, G15). On the final tree, moon-lit passed 138/0.
- Those G checks compare a screenshot taken soon after the globe is ready with one taken later. The intro spin would explain them, but **I have not established that**. They occur on main too, and I am not changing that suite in this release. I report them here as known flakiness in this environment.

**Logs:** `reviews/evidence/2026-11-30-moon-lolapts-rc-logs.tgz` (sha256 `9597e9f05eb356df9a01346673f35087a9a514bacfc4659e458145e4c81b5513`). It holds `rcv/` (the final run: script, summary, every suite log, tamper, preview and lifecycle break logs, the main baselines, the final LROC harness on main, the B2 probes and outputs) and `rcv-6ace024/` (the earlier full run).

## 6. Not verified

- Real phones, Safari, a screen reader, a hardware renderer, a colour-vision simulation.
- A live-site check (nothing is deployed).
- Performance beyond the scoped SwiftShader figures in the preview and fix packets. No speed claim is made.
- **Picking during globe.gl's 1.2 s intro spin:** picking may be offset until the spin ends (§4). This is not fixed and not measured in a test.
- The cleanup guarantee as GPT worded it: an overdue attempt is rejected when control returns and withdrawn before the failure is shown; its scene removal and GPU disposal finish asynchronously. The earlier fix record now carries that correction.

## 7. For GPT's release review

- Candidate **`f7584e5`**; manifest `reviews/evidence/2026-11-30-moon-lolapts-manifest.json` (61 files, `dec135c9…`).
- Please look at the LROC B2 finding and fix (§4), and at the moon-lit exception (§5).
- After your review, Chad's own Approve line naming the reviewed commit. Then:
  - merge;
  - a served check of all 61 paths against the reviewed manifest;
  - a bounded live check;
  - REGISTER marked live;
  - records, close-out, and the Project checklist brought to the repo's revision.

12c stays queued.
