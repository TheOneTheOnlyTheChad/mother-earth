# SIGNALS section 3 (Ocean swell): release candidate for GPT release review

1 Dec 2026 · Claude · branch `signals-ui`. **Candidate: `c7a40168cdafd2a3ee74601ab77b4d00827c90e9`** (the Animals-suite maintenance on top of the payload `3c68a96`). This packet's commit adds records only. Page only: nothing merged, deployed or changed on the hub. Times are UTC clock readings.

## 1. Authority and base

- **Chad's go (1 Dec 2026, his own line):** "Go: prepare the SIGNALS section 3 release candidate on signals-ui (Sources section, REGISTER entry, narrow Animals pins, served-file manifest and verifier, final affected validation) for GPT release review. Page only; no merge or deployment."
- GPT's R1/R2 recheck PASS filed unchanged: `reviews/2026-12-01-signals-ui-r1r2-recheck-gpt.md` (`7a31c254…cd34`).
- **Base:** main `c05744cdac7b9abb2f9595491a33dc7f44aea196`, unchanged since the branch started (`git ls-remote` at the start of the RC work and again at 09:25:12 UTC). No merge from main was needed. `animals-assessment-rc`, `animals-prep` and `sun-isois-proto` are untouched.

## 2. Commits since the preview recheck

| Commit | What |
|---|---|
| `5bdc1dc` | GPT's R1/R2 recheck filed (records) |
| **`3c68a96`** = SG_MAIN, payload | `sources.html`: the "Signals: Ocean swell" section (`#signals-swell`, between Animals and Search) and one shortcut; `signals.html`: one "Sources & Details" link in the credit line; `REGISTER.md`: NOAA NDBC 41025 entry; `phase1/moonsci/served_manifest.mjs` → 76 paths; `reviews/evidence/2026-12-01-signals-manifest.json`; `reviews/2026-12-01-signals-live-verify.js` |
| **`c7a4016`** = candidate | Animals-suite maintenance only (parent `3c68a96`; changes `phase1/animals-tab-ui.test.cjs` and nothing else) |

## 3. Sources and REGISTER text

- **Sources** (`sources.html#signals-swell`): six paragraphs — What it is; Source (station, owner, platform, reference position as station-reference metadata, file URL, last-modified, bytes, sha256, retrieval date, band table, noise band dropped); How it is shown (printed precision, reported 0.00 not zero activity, the missing 20 Oct 14:10 never filled, file timestamps, fixed log scale, period axis keeps per-Hz density); Computed by Mother Earth, not by NDBC (Hm0 formula and peak-period definition, rounding; NDBC's wave-height column not used); Versions and limits (realtime ~2 % lower, pairing inferred, cause unestablished; not directional; no separation frequency; phones, Safari and screen readers unchecked; yearly version check); Credit and terms (NOAA NDBC, public domain, no endorsement, builder and asset with sha256). The shortcut "Signals: ocean swell" follows "Animals" in the Sections list.
- **REGISTER** (last entry): source with URL, bytes, sha256, Last-Modified and retrieval time; station; bands; the NWS/NOAA terms verbatim; access; build; limits (incl. the < 999 bound as this sample's input check only, not an NDBC rule); coverage; **review cadence yearly, last checked 1 Dec 2026**; 41120/CDIP not used (D9); **Commercial use: yes — U.S. public domain (NWS/NOAA); the quoted terms do not require credit, we give it; no endorsement implied.** Header says "release candidate, not live"; the live line is written at release.

## 4. Animals suite maintenance (narrow)

Constants `SG_MAIN` = `3c68a96`, `SG_PARENT` = `c05744c`, the literal `SG_FILES` (49 paths) and the exact Signals strings (tab line, Menu line, key `style.css?v=202612311100`, `SIGNALS-NAV` block, Sources section and shortcut).

- **Set-aside (`sv`) in section 13 only:** before its byte comparisons, each page and `style.css` has exactly the Signals additions removed, each only if present exactly once: the tab, the Menu line, the new key (the page's own key at `SG_PARENT` put back), the `SIGNALS-NAV` block, and the Sources section and shortcut. Every earlier comparison (13b, 13d, 13e, 13h, 13i and the Sun/Moon/Tides chains) then runs unchanged. The browser sections still load the real pages.
- **13aw:** `signals.html`, `signals.js`, `signals.css` and the two swell assets are byte-identical to `SG_MAIN`. Each of the seven pages and `style.css` is byte-identical to `SG_MAIN`, carries its additions exactly once, and with them set aside is main's (`SG_PARENT`) exactly. For `sources.html`, the section also sits between Animals and Search and holds eight key statements: station, source sha, "not zero wave activity", "never filled in", "Computed by Mother Earth, not by NDBC", "cause … not established", "no endorsement", asset sha.
- **13ax:** `SG_PARENT..SG_MAIN` changes exactly the 49 listed files, and none of `app.js`, `craft.js`, `sunglobe.js`, `sunref.js`, `parkerdata.js`, `moonsci.js`, `moonglobe.js`, `timeline.js`, `tides.js`, `wisprstill.js`, the animals files other than `animals.html`, or the hub.
- **13ay:** this maintenance is the first commit after `SG_MAIN` touching the suite; its parent is `SG_MAIN`; it changes only the suite.
- **1h/1j** (seven tabs) were updated in the preview.
- **New breaks, each caught at its expected check (SECTIONS=13):** `sg-index-other-edit` (13aw index.html), `sg-tab-renamed` (13aw moon.html), `sg-style-outside-block` and `sg-style-inside-block` (13aw style.css), `sg-sources-claim` and `sg-sources-other-edit` (13aw sources.html), `sg-signals-page-edited` (13aw signals.html).
- **One existing break re-anchored:** `nc-sources-shortcut-gone` looked for "Animals · Search" adjacency, which the new shortcut ends. It now removes the Animals shortcut before the Signals one and is caught at 13e sources.html as before.
- **All section-13 breaks:** 85 defined, **83 caught**. The other two (`tl-script-edited`, `mh-sources-section-edited`) "did not apply" exactly as on main. These are the two stale tamper definitions already carried as test debt (Sun checklist S14), not new.
- **Full suite at the candidate:** `animals-tab-ui` **355 passed, 0 failed** (main: 340/0; the 15 extra are 13aw–13ay).

## 5. Served-file manifest and live verifier

- `reviews/evidence/2026-12-01-signals-manifest.json`: **76 paths** (47 root page files + 29 assets), sha256 **`26265457cdea957f681a7fa7318111c61385fe3ca2493f906aff708b105aeb27`**. Against the Sun additions C manifest (71): added `signals.html`, `signals.js`, `signals.css`, `assets/signals/swell/SOURCE.json`, `assets/signals/swell/ndbc41025-2026-10-18_24-R1.json`; changed `animals.html`, `index.html`, `moon.html`, `sources.html`, `style.css`, `sun.html`, `tides.html`, `timeline.html`; removed none. `node phase1/moonsci/served_manifest.mjs --check` matches the candidate tree.
- `reviews/2026-12-01-signals-live-verify.js` (sha256 **`409f24fea7d8ffb60c676b44e90109b69e932983803a83f2d66e6bea4de90ac1`**): embeds the 76 entries and the manifest's sha256 and size. It fetches the manifest from the live site first and stops unless it matches, then every path (no-store, 20 s each), reporting status, bytes and sha256 for every path. GPT may replace it with its own pinned verifier, as on earlier releases.

## 6. Final affected validation (serial, one static server on a frozen detached tree)

Suites ran 08:06:40–08:52:30 UTC on `300efc0`, which has the same page files and `sources.html`/`REGISTER` as the candidate. The candidate differs only by the one Animals-suite break line (`git diff 300efc0 c7a4016`: 1 line), and the Animals suite and its breaks were rerun on `c7a4016`. Main baselines were run on a detached `c05744c` tree for every suite that failed.

| Result | Suites |
|---|---|
| Pass, 0 failed | signals-ui 66, signals-nav 3,886, desktop-overflow 286, timeline-ui 594, backdrop-layer 27, dustrgb-ui 67, fire-status-ui 279, freshness-wording-ui 156, nature-context-ui 78, night-lights-ui 152, optional-layers-status-ui 230, ships-retain-ui 42, soil-ui 47, sun-globe 103, sun-reference-ui 120, moon-globe 67, moon-diviner-ui 178, moon-crater-ui 51, moon-lamp-ui 108, moon-minirf-ui 118, moon-lolapts-ui **125/125** (first attempt stopped at its input check: the retained 12b source was not staged; staged from the Mac `_source-data/moon-lro-science-12b/` and rerun, passing), timeline-changes-build 49, test_build_swell 33, served_manifest --check, **animals-tab-ui 355** |
| Identical FAIL lines on main (baseline exceptions) | kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1 (Sources ships-down wording; live hub data); ux-round1 33/1; smoke-fixes (stops at its harness wait); moon-height-ui 110/1 (`LOLA_SRC` input not staged) |
| Differs from main, by design | tides-ui **T1a** only (fails on any branch that edits `tides.html`; main 60/0); timeline-mixed-assets 15/3 versus main 16/2: the one extra FAIL is the disclosed forced old-stylesheet case (new `timeline.html` + new script + the **old** `style.css` at 390 px overflows). That test serves the old CSS despite the page asking for `?v=202612311100`. |
| Superseded record | tides-nav (six tabs) fails by design; `signals-nav` replaces it |

Logs: `reviews/evidence/2026-12-01-signals-rc/review-logs.tgz` (`b886a8d7…82d2`), with `summary-candidate-300efc0.txt`, `MAIN-*.log` and `animals-breaks-13.log`. The `moon-lolapts-ui.log` inside is the passing rerun; the summary line keeps the first attempt.

## 7. Sizes (re-measured, uncompressed; container)

- Page's own files: `signals.html` 10,683 + `signals.js` 21,881 + `signals.css` 7,068 = **39,632 B** (budget 40,000; 368 B headroom).
- Initial load of `signals.html`: those plus the shared `style.css` 91,317 B = **130,949 B**, 4 requests, before fonts. The swell asset (79,960 B) loads only on request. Not measured: GitHub Pages compression, network or phone timings.

## 8. Carried limits (unchanged)

10 px tabs at 320–340 px (real-device readability unproven); the forced old-stylesheet case; the unproven cause of the earlier parallel-run failure; no real phone, Safari or screen-reader check; Hm0 and peak period are Mother Earth's computations; the archive/realtime difference is unexplained; no separation-frequency line; 41120/CDIP parked.

## 9. Release, if approved

- **Chad's own line,** for example: `Approve: release SIGNALS section 3 (Ocean swell) from signals-ui at c7a40168cdafd2a3ee74601ab77b4d00827c90e9 to main, page only; no hub deployment.`
- **Mechanics:** `git merge --no-ff` of the candidate into main (main still `c05744c`, so no conflict expected), push, wait for the Pages build. Then fetch the live manifest (sha `26265457…`) and run the verifier for 76 paths, plus a live functional look (load, 4.9 m / 12.9 s, gap, period axis, tab on every page).
- **Records:** release record, START-HERE live line, STATUS, the REGISTER header's live line, close-out.
- **Rollback:** `git revert -m 1 <merge>`.
