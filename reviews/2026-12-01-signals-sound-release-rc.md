# SIGNALS section 4 (Underwater sound): release candidate for GPT release review

1 Dec 2026 · Claude · branch `signals-sound-ui`. **Candidate: `437a362db7c0eb4feeb2cc07970b162cb30452aa`** (the Animals-suite maintenance on top of the payload `b8e6ab5`). This packet's commit adds records only. Page only: nothing merged, deployed or changed on the hub. Times are UTC clock readings.

## 1. Authority and base

- **Chad's go (1 Dec 2026, his own line):** "Go: prepare the SIGNALS section 4 release candidate from the passed preview at 1d35092. Accept the 28,000 B module budget; retain the 541,241 B overall optional-load budget. File GPT's recheck unchanged, complete Sources, REGISTER, Animals pins, manifest and final checks, then return the exact candidate for GPT review. No merge, deployment or hub change."
- GPT's preview R1 recheck (PASS, R1–R4 closed) filed unchanged: `reviews/2026-12-01-signals-sound-ui-preview-r1-recheck-gpt.md` (8,579 B, `380a16ac…1aec`, equal to the Mac original).
- **Base:** main `1d165442af8f0ebf7bf65112126996bd9adf893e` (SIGNALS section 3 live), unchanged since the branch started (`git ls-remote` at the start of the RC work and again at 15:53:50 UTC). No merge from main was needed. Parked Animals (`animals-assessment-rc`, `animals-prep`) and private Sun B (`sun-isois-proto`) are untouched.

## 2. Commits since the preview recheck

| Commit | What |
|---|---|
| `6cff6ea` | GPT's preview R1 recheck filed (records) |
| **`b8e6ab5`** = SD_MAIN, payload | `sources.html`: the "Signals: Underwater sound" section (`#signals-sound`, after `#signals-swell`, before Search) and one shortcut; `signals.html`: the credit line now links "Sources &amp; Details"; `REGISTER.md`: NOAA NCEI NRS11 entry; `phase1/moonsci/served_manifest.mjs` → 80 paths; `reviews/evidence/2026-12-01-signals-sound-manifest.json`; `reviews/2026-12-01-signals-sound-live-verify.js` |
| **`437a362`** = candidate | Animals-suite maintenance only (parent `b8e6ab5`; changes `phase1/animals-tab-ui.test.cjs` and nothing else) |

The module, the three sound assets, the builder and its tests are byte-identical to the passed preview `1d35092`; the only page change since the preview is the credit line below.

## 3. Sources, page credit and REGISTER text

- **Sources** (`sources.html#signals-sound`): six paragraphs.
  - **What it is:** section 4 of the Signals page, 60 s from NRS11 (Cordell Bank), nominally 15 Nov 2020 12:06:00–12:07:00 UTC, spectrogram computed by Mother Earth (dB re 1 µPa²/Hz, 10–2000 Hz log axis), the summary and readout.
  - **Source:** NOAA NCEI NRS, producers, hydrophone and mooring, the three position values and their spread, the source object URL, bytes, sha256 `788375681c1c…608e`, provider MD5, Last-Modified and retrieval time; excerpt samples.
  - **Time:** nominal start from the file name; agrees with NOAA's per-minute product; "absolute UTC accuracy is not established"; exact within the clip.
  - **Calibration and processing, computed by Mother Earth:** the MANTA curve, NOAA's method, the HMD agreement over 10–435 Hz (median 0.00 dB, worst 0.18 dB), "Above 435 Hz no provider value was compared", the STFT and display coding, max-pooling.
  - **Limits:** self-noise; not comparable with in-air dB; NOAA's usable band; "Data include Navy redactions" with what is and is not known; tones whose source is not identified; one hydrophone, one minute.
  - **Credit and terms:** NOAA's requested citation (raw data and HMD), the PAD Open Data Policy quoted ("no restrictions placed upon their use"), "This is not a Creative Commons licence", NCEI liability disclaimers, no endorsement; the builder and the FLAC and PNG with sha256.
  - Shortcut "Signals: underwater sound" follows "Signals: ocean swell" in the Sources shortcut line.
- **Page credit line** (`signals.html`, section 4): now `Credit: NOAA NCEI, NRS (doi:10.7289/V5M32T0D). Spectrogram and excerpt by Mother Earth; no NOAA endorsement implied.` followed by a "Sources &amp; Details" link. It was shortened from the preview's longer credit to keep the page's HTML growth inside its 2,500 B budget with the link added; the full requested citation is on the Sources page. **GPT: please judge whether this short on-page credit is enough.**
- **REGISTER** (last entry): source (URL, bytes, sha256, MD5, Last-Modified, retrieval), calibration inputs retained on the Mac with checkpoints; deployment; the PAD policy sentence verbatim and the NCEI disclaimers; credit as requested; access (anonymous; visitors load only Mother Earth's static derivatives, lazily); build with asset sha256s; limits; coverage; **review cadence yearly, last checked 1 Dec 2026**; not used (Ocean Networks Canada, SanctSound, SoundCoop); **Commercial use: yes — PAD Open Data Policy, no restrictions on use; not Creative Commons; citation given; no endorsement implied.** Header says "release candidate, not live"; the live line is written at release. No personal contact data from the metadata files is copied.

## 4. Animals suite maintenance (narrow)

Constants `SD_MAIN` = `b8e6ab5`, `SD_PARENT` = `1d16544`, the literal `SD_FILES` (the 87 paths of `git diff --name-only 1d16544 b8e6ab5`), and the exact section-4 strings: live catalogue line (and the old line it replaced), the shell section, the loader, the Sources section and its shortcut.

- **Set-aside `sdOff`** (section 13 only), applied **before** the section-3 set-aside (`sv = f => sgOff(f, sdOff(f, served(f)))`, needed because section 3's Sources pattern would otherwise swallow the new section): on `signals.html` it puts the old catalogue line back and removes the shell and loader; on `sources.html` it removes the section and shortcut; each only if present exactly once. Every earlier comparison then runs unchanged.
- **13aw** (section 3's own files and pages) now reads through `sdOff`, so it still holds those files to section 3's `SG_MAIN`.
- **13az:** `signals-sound.js` and `SOURCE.json` byte-identical to `SD_MAIN` as text; the FLAC and PNG compared as raw bytes against `git show`. `signals.html` and `sources.html` byte-identical to `SD_MAIN`, carrying their additions exactly once, and with them set aside equal to main exactly. `sources.html` also: the section sits between ocean swell and Search and holds ten key statements (source file name and sha256, "absolute UTC accuracy is not established", "Above 435 Hz no provider value was compared", "Data include Navy redactions", "their source is not identified", "no restrictions placed upon their use", "This is not a Creative Commons licence", FLAC and PNG sha256).
- **13ba:** `SD_PARENT..SD_MAIN` changes exactly the 87 listed paths; of the root page files only `signals-sound.js`, `signals.html`, `sources.html`; no hub file.
- **13bb:** this maintenance is the first commit after `SD_MAIN` touching the suite; its parent is `SD_MAIN`; it changes only the suite.
- **New breaks, each caught at its expected check (SECTIONS=13):** `sd-signals-shell-edited` and `sd-signals-loader-edited` (13az signals.html), `sd-module-edited` (13az signals-sound.js), `sd-sources-claim` and `sd-sources-shortcut-renamed` (13az sources.html).
- **All section-13 breaks:** 90 defined, **88 caught**. The other two (`tl-script-edited`, `mh-sources-section-edited`) "did not apply", the same two stale definitions carried as test debt since the Sun checklist (S14) and on section 3's RC.
- **Full suite at the candidate:** `animals-tab-ui` **363 passed, 0 failed** (main 355/0; the 8 extra are 13az ×6, 13ba, 13bb).

## 5. Served-file manifest and live verifier

- `reviews/evidence/2026-12-01-signals-sound-manifest.json`: **80 paths** (48 root page files + 32 assets), 12,149 B, sha256 **`00cf280408e2f73c4a37ab14fcf432435eda1937bfeaf16ca14290df5d0289cf`**. Against section 3's live manifest (76): added `signals-sound.js`, `assets/signals/sound/SOURCE.json`, `…-60s-R1.flac`, `…-60s-grid-R1.png`; changed `signals.html`, `sources.html`; removed none. `served_manifest.mjs --check` matches the candidate tree.
- `reviews/2026-12-01-signals-sound-live-verify.js` (sha256 **`35041c9997502830abe002609f65c834b2045bc83a4fe0203b9ea4e6354f7337`**): differs from section 3's verifier only in its header, manifest identity and list. It fetches the live manifest first and stops unless it matches, then every path (no-store, 20 s each), reporting status, bytes and sha256. Dry run on a local server: 80/80; a one-byte tamper was caught. GPT may use its own pinned verifier instead.

## 6. Final affected validation (serial, one static server on a frozen detached tree)

Suites ran 14:34:38–15:34:56 UTC on a detached worktree at the candidate `437a362` (recorded in `tree-commit.txt`), Chromium 158.0.8127.88. Main baselines ran afterwards on a detached `1d16544` tree for every suite that failed. Section-13 Animals breaks ran last, on the candidate.

| Result | Suites |
|---|---|
| Pass, 0 failed | **signals-sound-ui 86** with **19/19 breaks caught**; `sound_sri.mjs --check` OK (`202612011600`, `sha384-xqDhq0s5…AsIC`); **test_build_sound 69** (worst independent fixed-cell difference 0.248 dB) and **`build_sound.py --check`: all three assets byte for byte** (claude-science bash kernel on the same tree); signals-ui 66, signals-nav 3,886, desktop-overflow 286, timeline-ui 594, backdrop-layer 27, dustrgb-ui 67, fire-status-ui 279, freshness-wording-ui 156, nature-context-ui 78, night-lights-ui 152, optional-layers-status-ui 230, ships-retain-ui 42, soil-ui 47, sun-globe 103, sun-reference-ui 120, moon-globe 67, moon-diviner-ui 178, **moon-height-ui 120** (the 12a source was staged this time, so it ran in full; on section 3's RC it stopped at its input), moon-crater-ui 51, moon-lamp-ui 108, moon-minirf-ui 118, moon-lolapts-ui 125/125 (12b source staged first), timeline-changes-build 49, test_build_swell 33 (first attempt stopped at its missing input; rerun with the retained `ndbc-41025-swden-2026-10-qc.txt` staged from the Mac), `served_manifest --check`, **animals-tab-ui 363** |
| Identical FAIL lines on main `1d16544` (baseline exceptions) | timeline-mixed-assets 15/3 (now the same on main, since section 3's release); kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1 (live hub data); ux-round1 33/1; smoke-fixes (stops at its harness wait) |
| Differs from main, by design | tides-ui **T1a** only: it fails on any branch that changes an existing file outside the Tides navigation list (here `signals.html`, `signals-ui.test.cjs`, `served_manifest.mjs`); main 60/0. Same as on section 3's RC. |

Logs: `reviews/evidence/2026-12-01-signals-sound-rc/review-logs.tgz` (sha256 `f4b99f5c…ee7a`): `summary-candidate-437a362.txt`, every suite log, `sdbreak-*.log`, `summary-main-1d16544.txt` with `MAIN-*.log`, `animals-breaks-13.log`, `measure.json`, `tree-commit.txt`. The summary keeps test_build_swell's first attempt; its log is the passing rerun.

## 7. Sizes (re-measured; Chromium, static server, no compression)

| Item | Size | Budget |
|---|---|---|
| `signals.html` | 13,175 B (**+2,492** over main's 10,683) | ≤ +2,500 |
| `signals-sound.js` | **27,851 B** | ≤ 28,000 (accepted by Chad) |
| Initial page load | **133,441 B**, 4 requests (`signals.html`, `signals.css`, `signals.js`, `style.css`; the last three byte-identical to main) | — |
| Optional on Open | **540,397 B**, 3 requests (module 27,851 + FLAC 344,241 + PNG 168,305) | ≤ 541,241 (retained) |
| Click to ready | 651 ms (local; not a network timing) | — |

Playback at 1280 px: cursor within 0.27 px of `currentTime` over 10 s; seek to 45.5 s exact; stops at 60 s, no loop (`measure.json`).

## 8. Carried limits (unchanged from the preview)

Second browser engine untested (Firefox unavailable here); no real phone, Safari or screen-reader check; headless Chromium never uses the back/forward cache (the real restore was checked by GPT in Mac Chrome); absolute UTC accuracy not established; HMD agreement only over 10–435 Hz; Navy redactions' appearance undocumented; tone sources not identified; levels include recorder/mooring self-noise; the earlier CDIP 403's cause unestablished (CDIP parked, not a dependency).

## 9. Release, if approved

- **Chad's own line,** for example: `Approve: release SIGNALS section 4 (Underwater sound) from signals-sound-ui at 437a362db7c0eb4feeb2cc07970b162cb30452aa to main, page only; no hub deployment.`
- **Mechanics:** `git merge --no-ff` of the candidate into main (main still `1d16544`, so no conflict expected), push, wait for the Pages build. Then fetch the live manifest (sha `00cf2804…89cf`) and run the verifier for 80 paths, plus a live functional look (open section 4, play/stop at original level, readout, text summary).
- **Records:** release record, START-HERE live line, STATUS, the REGISTER header's live line, checklist, close-out.
- **Rollback:** `git revert -m 1 <merge>`.

## Correction (appended 1 Dec 2026, after GPT's release review)

§6 described `smoke-fixes` as stopping "at its harness wait". Its logs show **ten failed assertions before the harness timeout**, on the candidate and on main `1d16544` alike (identical FAIL lines). It is a baseline exception, not a pass and not only a timeout. GPT's release review (PASS): `reviews/2026-12-01-signals-sound-release-rc-review-gpt.md`.
