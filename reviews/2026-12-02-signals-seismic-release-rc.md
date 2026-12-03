# SIGNALS section 6 (Seismic frequencies): release candidate for GPT release review

2 Dec 2026 · Claude · branch `signals-seismic-ui`. **Candidate: `6aa7ce4718e30cebb9e7710578adb8430e03ec27`**: the Animals-suite maintenance on top of the payload `9ccf1f4`. The commit that adds this record is records only. Page only: nothing merged, deployed or changed on the hub. Times are UTC clock readings.

## 1. Authority and base

- **Chad's decisions and go (2 Dec 2026, his own lines):** "GPT passes preview r1; R1–R3 closed and P1 complete. File the recheck unchanged. P2: accept the 55,000 B module cap. Retain the 210,000 B first-open cap. Go: prepare the release candidate, Animals test pins, manifest, pinned verifier and full affected checks. Return the frozen candidate for GPT review. No merge or deployment yet."
- **GPT's preview r1 recheck** (PASS; R1–R3 closed, P1 complete) is filed unchanged as `reviews/2026-12-02-signals-seismic-ui-preview-r1-recheck-gpt.md`: 7,242 B, sha256 `856c8ece05e284491bf6cb2bad4f998484ec8702b94529daacc08565a1878593`, equal to the Mac original.
- **Base:** main `48dd5a80e9f528fc090445efac5cf8e4c606cdac` (SIGNALS section 5 live and closed out). `git fetch` showed it unchanged at the start of the RC work and again before this record. No merge from main was needed.
- **Untouched:** the recorded hub problems, the parked Animals branches and the private Sun B branch.

## 2. Commits since the passed preview `32eb054`

| Commit | What |
|---|---|
| `10ff10c` | GPT's preview r1 recheck filed (records) |
| **`9ccf1f4`** = SE_MAIN, payload | `REGISTER.md`: section 6 entry completed, headed "release candidate, not live". `sources.html`: a Files paragraph in `#signals-seismic` (the builder, all six derivatives with bytes and sha256, a yearly check). `phase1/signals-seismic-ui.test.cjs`: budget comment records Chad's P2 (caps unchanged). `phase1/moonsci/served_manifest.mjs` → 99 paths. `reviews/evidence/2026-12-02-signals-seismic-manifest.json`. `reviews/2026-12-02-signals-seismic-live-verify.js`. |
| **`6aa7ce4`** = candidate | Animals-suite maintenance only (parent `9ccf1f4`; it changes `phase1/animals-tab-ui.test.cjs` and nothing else) |

- `git diff --name-only 32eb054 6aa7ce4` lists exactly those eight paths.
- **The module `signals-seismic.js`, all seven files of `assets/signals/seismic/`, `signals.html`, the builder and its tests, the loader and the SRI pin are byte-identical to the passed preview.** On the page, only `sources.html` changes (the new Files paragraph).

## 3. Sources and REGISTER

**Sources** (`sources.html#signals-seismic`, after `#signals-animals`, before Search), six paragraphs:

1. **What it is.**
2. **Source:** EarthScope GSN II, II.SUR.00.BHZ; the padded window with its sha256; the central-sample identity; USGS ComCat; the 15 Dec dataselect account change scoped to that route; the AWS route named as separate and unused.
3. **Processing, by Mother Earth:**
   - response removal and filter zones;
   - one-sided PSD with its checks;
   - the fixed −200 to −60 dB scale with below/above states;
   - drawn-pixel readout;
   - the strongest cell by unrounded power;
   - spectra windows;
   - the ×800 sound with its gains.
4. **Limits:**
   - predicted, not picked, arrivals;
   - aftershock overlap;
   - UTC accuracy not independently established;
   - processed peaks;
   - magnitude is not amplitude;
   - full scale undocumented;
   - not live.
5. **Files (new):** `build_seismic.py`, which reproduces every file byte for byte; the six derivatives with bytes and sha256; `SOURCE.json` as an unread record; a yearly check.
6. **Credit and terms:** the GSN citation and DOI; the NSF NGF acknowledgement (award 2435260); CC BY 4.0 with the changes stated; USGS ComCat; no endorsement.

The shortcut "Signals: seismic frequencies" follows "Signals: animal calls".

**REGISTER** (last entry), header "release candidate, not live":
- **Filed** with Chad's line.
- **Source:** the routes; the retrieval time; all six inputs with bytes and full sha256; the central-sample identity.
- **Station:** the sensor's position, not the earthquake's.
- **Terms:** CC BY 4.0; ComCat is a US Government work.
- **Credit** as requested.
- **Access:** anonymous; visitors load only static derivatives, lazily; no hub.
- **Processing.**
- **Built:** all derivatives with full sha256 and the decoded-code hash; the module with its accepted 55,000 B cap; the first open with its retained 210,000 B cap.
- **Limits** and **Coverage**.
- **Review cadence:** yearly; last checked 2 Dec 2026.
- **Not used:** the AWS route, other stations, live data, accounts.
- **Commercial use: yes**, under CC BY 4.0 with attribution.

The earlier preview REGISTER text gave the preview's grid and data sizes (77,968 B and 23,340 B). The RC entry gives r1's (74,997 B and 23,712 B), matching `SOURCE.json`.

## 4. Animals suite maintenance (narrow)

**Constants:**
- `SE_MAIN` = `9ccf1f4`, `SE_PARENT` = `48dd5a8`.
- The literal `SE_FILES`: the 71 paths of `git diff --name-only 48dd5a8 9ccf1f4`.
- `SE_OWN`: the module and the seven asset files.
- `SE_SHAS`: the six derivative sha256s.
- The exact section 6 strings: the live catalogue line (and the old line it replaced), the shell section, the loader, the Sources section and its shortcut.

**Checks:**
- **Set-aside `seOff`** (section 13 only), applied **first**: `sv = f => sgOff(f, sdOff(f, saOff(f, seOff(f, served(f)))))`.
  - Section 5's and section 4's shell and Sources patterns are lazy matches anchored on `</main>` and `<h2 id="search">`, so without that order they would run across the section 6 additions.
  - On `signals.html` it puts the old catalogue line back and removes the shell and loader; on `sources.html` it removes the section and shortcut. Each only if present exactly once.
- **13aw** (section 3), **13az** (section 4) and **13bc** (section 5) now read the pages through `seOff`, so they still hold those files to `SG_MAIN`, `SD_MAIN` and `SA_MAIN` exactly.
- **13bf:**
  - The eight section-6 files are byte-identical to `SE_MAIN` (the binary files compared as raw bytes against `git show`).
  - `signals.html` and `sources.html` are byte-identical to `SE_MAIN`, carry their additions exactly once, and with them set aside equal main exactly.
  - `sources.html` also: the section sits between animal calls and Search, and holds twelve key statements and all six derivative sha256s.
- **13bg:** `SE_PARENT..SE_MAIN` changes exactly the 71 listed paths. Of the root page files, only `signals-seismic.js`, `signals.html` and `sources.html`. No hub file.
- **13bh:** this maintenance is the first commit after `SE_MAIN` that touches the suite; its parent is `SE_MAIN`; it changes only the suite.

**New breaks, each caught at its expected check (SECTIONS=13):**
- `se-signals-shell-edited`, `se-signals-catalogue-edited`, `se-signals-loader-edited` → 13bf signals.html
- `se-module-edited` → 13bf signals-seismic.js
- `se-sources-claim`, `se-sources-shortcut-renamed` → 13bf sources.html

**One existing break repaired.** On the first candidate (`e3fb685`), section 4's `sd-signals-shell-edited` "did not apply". Its sentence "Not loaded. Nothing is fetched and nothing plays until you ask." now also appears in section 6's shell, and the suite requires a break's text to occur exactly once. Its pattern now includes section 4's own status element (`id="sd-status" … >Not loaded…`). The maintenance commit was amended (suite only) to `6aa7ce4`.

**Section-13 breaks at the candidate:** 102 defined, **100 caught**. The other two (`tl-script-edited`, `mh-sources-section-edited`) "did not apply". They are the same two stale definitions carried as test debt since the Sun checklist (S14), as on the section 3, 4 and 5 RCs.

**Full suite at the candidate:** `animals-tab-ui` **390 passed, 0 failed** (section 5's RC: 378). The 12 extra are 13bf ×10, 13bg and 13bh.

## 5. Served-file manifest and live verifier

- **Manifest:** `reviews/evidence/2026-12-02-signals-seismic-manifest.json`, **99 paths** (50 root page files + 49 assets), 15,679 B, sha256 **`d66b56a2c1ed9f7ac1aeeab38a829cead48ec73f53fdad2b804dc741eba59619`**.
  - Against section 5's live manifest (91): added `signals-seismic.js` and the seven files of `assets/signals/seismic/`; changed `signals.html` and `sources.html`; removed none.
  - `served_manifest.mjs --check` matches the candidate tree.
- **Verifier:** `reviews/2026-12-02-signals-seismic-live-verify.js`, sha256 **`719bdb7d57074340750a32bfcb7e537bba10298a493925d6ad91cc7b3e4f5916`**.
  - It differs from section 5's reviewed verifier only in its header, manifest identity and list.
  - It fetches the live manifest first and stops unless it matches, then fetches every path (no-store, 20 s each) and reports status, bytes and sha256.
  - Dry run in Chromium against the local server at the candidate tree (SITE swapped for the run only): **99/99**. A one-byte tamper of the section 6 grid PNG was caught, as 98/99 with that path named (`verifier-dry-run.log`).
  - GPT may use its own pinned verifier instead.

## 6. Final affected validation (serial, one static server, frozen detached tree)

**Setup:**
- Suites ran 13:58:58–15:16:13 UTC on a detached worktree at the first candidate `e3fb685` (`tree-commit.txt`), in Chromium.
- The amended candidate `6aa7ce4` differs from `e3fb685` **only in `phase1/animals-tab-ui.test.cjs`** (one break's pattern). The served tree is identical (`git ls-files -s` equal apart from the suite), so the page suites carry over.
- On `6aa7ce4` itself, the full Animals suite, `served_manifest --check` and all 102 section-13 breaks were re-run (15:18:34–15:30:52; `amended-6aa7ce4/`).
- Main baselines ran afterwards on a detached `48dd5a8` tree for every suite that failed (15:31:53–15:36:03).
- Test dependencies: `globe.gl@2.45.0` installed from the npm registry into the local test folder (served in place of unpkg; test only). The retained Moon 12a/12b and NDBC source files were copied from Chad's Mac `_source-data/` for the suites that rebuild from them. No internet data was fetched.

| Result | Suites |
|---|---|
| Pass, 0 failed | **signals-seismic-ui 71**, with **24/24 breaks caught**; **signals-seismic-targeted 53**, with **7/7 breaks caught**; `seismic_sri`, `animals_sri` and `sound_sri --check` OK (section 6 key `202612021600`, `sha384-DDARaJnx…lTxK0e`); **`build_seismic.py --check` OK (7 files byte-identical) and test_build_seismic 23** (claude-science kernel, Python 3.13.18, ObsPy 1.5.2, same tree); signals-animals-ui 108; signals-sound-ui 86; signals-ui 66; signals-nav 3,886; desktop-overflow 286; timeline-ui 594; backdrop-layer 27; dustrgb-ui 67; fire-status-ui 279; freshness-wording-ui 156; nature-context-ui 78; night-lights-ui 152; optional-layers-status-ui 230; ships-retain-ui 42; soil-ui 47; sun-globe 103; sun-reference-ui 120; parker-data-ui 52; wispr-still-ui 22; moon-globe 67; moon-diviner-ui 178; moon-height-ui 120 (12a source staged); moon-crater-ui 51; moon-lamp-ui 108; moon-minirf-ui 118; moon-lolapts-ui 125/125 (12b source staged); timeline-changes-build 49; test_build_swell 33 (NDBC source staged); `served_manifest --check`; **animals-tab-ui 390** (on `6aa7ce4`) |
| Identical FAIL lines on main `48dd5a8` (baseline exceptions) | kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1 (live hub data); ux-round1 33/1; timeline-mixed-assets 15/3; **smoke-fixes: 11 FAIL lines, identical on main** |
| Differs from main, by design | tides-ui **T1a** only: it fails on any branch that changes an existing file outside the Tides navigation list (here `served_manifest.mjs` and the catalogue-maintained suites); main 60/0. Same as on the section 3, 4 and 5 RCs. |

- **One runner slip, corrected:** the sweep first ran test_build_swell with the NDBC folder in place of its file (a Python `IsADirectoryError`, logged as exit 1 in the summary). It was re-run at once with the file: 33/0 (`test_build_swell.log`).
- The section 5 builder (`test_build_animals`) was not re-run. Its inputs, outputs and code are unchanged, and 13bc pins its files to `SA_MAIN`.
- **Logs:** `reviews/evidence/2026-12-02-signals-seismic-rc/review-logs.tgz` (sha256 `bd9e45acae852d9fb45d8b54dcba87f4fa334b63bb936e71fc02b06a75480e3b`). It holds:
  - the candidate's summary and every suite log;
  - the `ssbreak-*` and `stbreak-*` logs;
  - the main-baseline summary with the `MAIN-*` logs;
  - `animals-breaks-13.log` (on `e3fb685`, showing `sd-signals-shell-edited` not applying);
  - `amended-6aa7ce4/`;
  - the builder logs with `python-env.txt`;
  - `verifier-dry-run.log` with `vdry.cjs`;
  - `tree-commit.txt`.
- Outbound requests to the hub (`workers.dev`) were refused by this environment's proxy during the sweep. The suites that touch the hub route or stub it, and the one hub-data failure (quakes-ships-status-ui) is identical on main.

## 7. Sizes (measured; static server, no compression)

| Item | Size | Budget |
|---|---|---|
| `signals.html` | 19,030 B (**+2,660** over main's 16,370) | — |
| `sources.html` | 192,152 B (+6,020) | — |
| `signals-seismic.js` | **51,657 B** | ≤ 55,000 (accepted by Chad, P2) |
| First open of section 6 (module + four files) | **199,668 B**, 5 requests | ≤ 210,000 (retained by Chad) |
| Optional: raw counts and P excerpt | 28,800 + 7,741 B, one request each | — |
| Shared CSS and `signals.js` | +0 | — |

The page's initial load (before Open) is unchanged apart from `signals.html`; section 6 fetches nothing until Open.

## 8. Carried limits (from the preview and GPT's recheck)

- **Not checked:** other browser engines, real phones, Safari/iOS audio unlock, screen readers, hardware audio timing and a real bfcache navigation. Headless Chromium never uses the back/forward cache. No new listening: the audio bytes are unchanged since the trial Chad heard.
- **Science limits:** absolute UTC accuracy is not independently established. Arrival marks are iasp91 predictions, not picks, and aftershock overlap begins about 01:38. Peaks are of the processed 0.008–8 Hz recording. Magnitude is not station amplitude.
- **GPT's nonblocking observation:** `S.pool` keeps the latest pixel maps after `clearView`. It is bounded retained state, not a growing leak. It is left for a later change, so as not to alter the reviewed module in the RC.
- **Access:** EarthScope's dataselect route needs an account from 15 Dec 2026. This matters only for any future re-acquisition; the page uses retained derivatives.
