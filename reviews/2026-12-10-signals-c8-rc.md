# SIGNALS C8 `signals-c8-rc` release candidate (clean history), 10 Dec 2026. For GPT's review

10 Dec 2026 · Claude · times SAST. **No REGISTER filing on main, no merge, no deployment.** Production needs Chad's own "Approve: …" line naming the exact RC head; GPT's suggested lines are never his approval.

## 1. Instruction, decision and review
- **Chad (10 Dec):** "I accept C8’s static HTML-growth cap of 4,600 B against frozen base be06388. All other caps remain unchanged. GPT’s focused recheck at b76bd592 is a functional PASS. File its recheck and evidence unchanged, then prepare the exact release candidate with Sources/REGISTER changes, manifest, pinned verifier and required private-material checks. Return the RC for GPT review. No production filing, merge or deployment yet."
- **Cap decision recorded (D9):** static `signals.html` growth **4,600 B against `be0638800311fbf7b2ae6178c4caf2913a0878f4`** (was 4,000 B). Module 15,000 B, grid 230,400 B, comparison JSON 19,000 B and first use 265,000 B unchanged. The C8 suite's default now encodes 4,600 B.
- **GPT's focused recheck of preview r1 `b76bd592`: functional PASS, filed unchanged:** `reviews/2026-12-10-signals-c8-preview-r1-recheck-gpt.md` (3,487 B, sha256 `9b88ab799efa2ad142d015876fd68634c11cd0e64e1c5147efbb71a2e6e446fd`) and `reviews/evidence/2026-12-10-signals-c8-preview-r1-recheck-gpt/SIGNALS-C8-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-10.zip` (2,546 B, sha256 `743ade27afdf964515940d7d5173ab03bb83709aee3f9fd93adbdfd80edfd76f`). Both equal GPT's originals in its shared folder (left untouched); the zip's copy of the report is byte-identical.
- **Privacy hold and clean history (Chad, 10 Dec):** "do not accept the metadata-derived surnames remaining in public history … Prepare a clean replacement C8 history locally from be06388, preserving the corrected final implementation and retaining the original review evidence privately." After reviewing the proposal (Mac `_review/2026-12-10-signals-c8-history-cleanup/PROPOSAL.md`): "yes go ahead". This RC replaces the held RC `7c0c07e4` (§2a).
- **Carried from GPT's recheck:** the cross-section test checks solar's DOM size and status, not its numbers at every step; with this cap the margins are **3 B HTML and 36 B module**, so any later edit must be remeasured.

## 2. Identities
| | |
|---|---|
| Main | `be0638800311fbf7b2ae6178c4caf2913a0878f4` (unchanged since the C3 close-out) |
| Frozen integration base | `be0638800311fbf7b2ae6178c4caf2913a0878f4` |
| Passed preview | `7da093b4f6a3c0cd5e425cd397396dee77886c3f`: the clean replacement of GPT-reviewed `b76bd592` (GPT r1 recheck functional PASS); served files identical (§2a) |
| RC branch | `signals-c8-rc`, from `7da093b4` |
| **Candidate** | **`7a0bd17429fe38e41579a3b19fe7a2a989384f76`**: files GPT's recheck; the suite's cap set to Chad's 4,600 B; the manifest script covers `assets/signals/soundscape/` and names C8; Sources §4 whole-day entry and HMD citation; REGISTER entry. Its Git tree `ffab15268d61a4167d5e06d0736745ca3a41093e` is identical to the held candidate `34de461`'s. |
| Served files | `signals.html`, `signals-soundscape.js` and `assets/` are **unchanged from the preview** (`git diff --quiet`); `sources.html` is the only served file changed at RC |
| Assessment branch | `signals-c8-assessment` `0d319d3` is already an ancestor of the preview (no merge needed) |
| RC head | the records commit that carries this file (named in STATUS and in Claude's message to Chad) |

## 2a. Clean history: old to new (records and GPT's reviews still cite the old SHAs)
| Old commit (no longer on any branch) | Replacement | Difference |
|---|---|---|
| `1c28bf12`, `0d319d3a` (assessment) | the same commits | none |
| `101e995c` (preview) | `be35ee2b7e676da064d695fb77d8b57d50cb89df` | `phase1/signals/test_build_soundscape.py` only: the corrected test (blob `9f641d4c…16da`) from the start |
| `b76bd592` (preview r1, GPT-reviewed) | `7da093b4f6a3c0cd5e425cd397396dee77886c3f` | the same single test file; 0 served paths differ |
| `35a7317e` (RC payload) | `7a0bd17429fe38e41579a3b19fe7a2a989384f76` (candidate) | the same single test file |
| `34de4619` (held candidate: the test fix) | dropped | it would be empty; its tree equals `7a0bd174`'s |
| `7c0c07e4` (held RC records) | this records commit | regenerated for the new candidate |

- **Unchanged in each replacement commit:** author, committer, both dates and messages are identical; the only difference is the one non-served test file.
- **Proof and scans** are in Mac `_review/2026-12-10-signals-c8-history-cleanup/` (`proof.txt`, `history-scan-summary.json`):
  - all 172 reviewed served paths are equal by bytes and sha256 in a clean export of `7a0bd174`;
  - the full history scan found the personal values in exactly one blob, the old test;
  - that blob is reachable from no replacement commit.
- **Private retention:** the originals are kept as a Git bundle (sha256 `b7ea6f92…fc32`) in Mac `_private-history/2026-12-10-c8-original/`. They are not published.

## 3. Final scope (against the in-force C3 manifest)
- **Served paths, the manifest's 172:**
  - added 4: `signals-soundscape.js`, `assets/signals/soundscape/SOURCE.json`, `…/nrs11-20201115-hmd-clip-vs-day.json`, `…/nrs11-20201115-hmd-day-r160.bin`;
  - changed 2: `signals.html` and `sources.html`;
  - removed 0.
- **Protected, unchanged:** the released recording module `signals-sound.js` and `assets/signals/sound/` (`signals-sound-ui` 87/0 checks their sha256); section 10 solar (`signals-solar-ui` 76/0; the cross-section test 29/0); the other 166 served paths.
- **Non-served:** builder and its test, the C8 suites, the SRI helper, `phase1/signals/release_manifest.mjs` (C8 header line, the new folder, the note), `REGISTER.md`, records under `reviews/`, `docs/`, `START-HERE.md`, `STATUS.md`.

## 4. Sources and REGISTER changes
- **Sources §4** (`sources.html#signals-sound`): one new paragraph, "The whole day: NOAA’s per-minute levels". It names the HMD day file (bucket path, size, sha256, retrieval date) and the method: 160 log rows, band-width weighting, flat within a band, edges per Martin et al. 2021 and its erratum, not NOAA's code. It gives the 0.5 dB / 40–120 dB scale, the clip minute (row 727 of 1,440), and the P5–P95 band ("not an uncertainty and not a typical day"). It states the 10–435 Hz check limit with the row status (113 / 1 / 46), the unlabelled column, the 03:15:06 row, the empty 2,497.5 Hz column, peak-per-pixel drawing, the lazy files (263,087 bytes), the built files with hashes, and one day / one station.
- **Credit and terms** in the same entry: the HMD citation as NOAA requests it, accessed 1 December 2026. The day picture and percentiles are labelled as Mother Earth's.
- **Sources width (Claude, Chromium):** `sources-narrow-check.json` compares the RC page with main's. At 390 px nothing overflows on either. At 320 px, both have the same document width (357 px) and the same 4 wide paragraphs, all in older entries. The new paragraph fits at both widths.
- **REGISTER:** a new entry after the section 4 NRS entry, status "release candidate `signals-c8-rc`, not live". It covers source and pins, private metadata kept out, terms, credit, what is shown, assets, limits, coverage, review cadence, what is not used, and commercial use. The section 4 entry gets one italic pointer; it is otherwise unchanged. The entry reaches main only by the approved merge (D10: REGISTER and production on Chad's own line).
- **No source recheck at this RC.** The REGISTER cadence is yearly and before any rebuild. C8 built from the retained, pinned inputs and fetched nothing. A metadata-only check of the bucket object was attempted from the Mac shell; this session's safety controls refused it, and it was not attempted another way. The entry says "last checked 1 Dec 2026 (retrieval)".

## 5. Served-file manifest and verifier
- Written from a clean `git archive` export of `7a0bd174`, run from the export root. Base: the in-force C3 manifest `reviews/evidence/2026-12-10-signals-c3-rc-manifest.json` (168 paths, `859f77e9…6816`).
- **Manifest `reviews/evidence/2026-12-10-signals-c8-rc-manifest.json`: 172 paths, 28,403 B, sha256 `a896f02276ced66102c7c03ba0825b0817b6aff5a9e98e7785f12b07fc973213`.** It differs from the held RC's manifest (`78470a38…86da`) only in its `candidate` field.
  - Added 4, changed 2, removed 0.
  - `--check`: "equal: 172 paths; added 4, changed 2, removed 0".
  - Progress line: 65 root page files, plus 35 SIGNALS data files in 11 folders, plus 72 kept from the base.
- **Independent check (`manifest-independent-check.json`):**
  - the 168 base paths keep their order, with the four new paths appended;
  - all 172 export files match their manifest bytes and sha256;
  - against C3, exactly `signals.html` and `sources.html` changed;
  - 166 base entries are unchanged;
  - `candidate` is `7a0bd174…`.
- **Verifier `reviews/evidence/2026-12-10-signals-c8-rc-live-verify.js`: 21,811 B, sha256 `1aa08b85b3cb769b5639fefa2923c464aa0f8698b82ea5d4219f2bea4c1f668e`.**
  - Written by the unchanged generator in `release_manifest.mjs`.
  - It pins the C8 manifest, its sha256 and the candidate.
  - Apart from those pins and the file list, its text is identical to the C3 verifier's.
  - Generated once for this candidate. It replaces the held RC's verifier (`505300e2…ab04`, candidate `34de461`).

## 6. Local integrity and negative controls
`reviews/evidence/2026-12-10-signals-c8-rc/local-verify-and-negative-controls.txt`. The runner is `local-verify.mjs`, a copy of the C3 runner with modes for the C8 module, day grid, comparison file and manifest. It serves the clean export and replaces only the verifier's `SITE` constant. Run 18:02:40–18:02:43 SAST, on the export of `7a0bd174`.

| Mode | `manifest_ok` | Result |
|---|---|---|
| clean | true | **172/172** |
| one byte of `signals-soundscape.js` flipped | true | 171/172, exactly the module bad |
| one byte of the manifest flipped | **false** | — |
| day grid removed (404) | true | 171/172, exactly the grid bad |
| C8 module removed (404) | true | 171/172, exactly the module bad |
| one byte of the comparison JSON flipped (new mode) | true | 171/172, exactly the JSON bad |
| main's `be06388` `signals.html` served | true | 171/172, exactly `signals.html` bad |
| ionosphere WebP removed (404) | true | 171/172, exactly the WebP bad |
| clean export checked with the **in-force C3 verifier** | true | 166/168, exactly `signals.html` and `sources.html` bad (C3's pins no longer fit once C8 is live) |

**After an approved release:** check the live manifest's sha256 first, then run this verifier unchanged and detached. **Pass = `manifest_ok` true and 172/172.** Until then, the C3 manifest and verifier stay in force.

## 7. Private-material boundary
- **The C8 inputs.** The HMD metadata holds provider staff names, e-mail addresses, phone numbers and street addresses. It stays private on the Mac and is staged into the cloud workspace only for runs, then deleted from there.
- **Found, fixed and removed from history.**
  - The first preview's builder test named three NOAA staff surnames as a guard list for its "no personal data" check.
  - The test now reads every contact name, name part, e-mail, phone and street address from the private metadata at run time (36 values) and checks that none is in any built file. Result 33/0. Control: one surname, read at run time, appended to a scratch copy of the module makes exactly 6e fail (32/1).
  - On Chad's instruction the C8 history was then rebuilt so the corrected test is there from the first commit (§2a). The old commits are on no branch.
  - The names were never in a served file or on a page.
- **C8 personal-data scan at the candidate** (`c8-personal-data-scan.py`; `c8-personal-data-scan-7a0bd17.json`, exit 0). The script prints counts and paths only, never a value.
  - Personal values from both private NOAA metadata files: 6 names, 6 e-mail addresses, 6 phone numbers, 6 addresses, 4 postal codes, 9 record uuids, and 12 name parts.
  - Exact values: **0 hits in all 3,937 tracked files.**
  - Postal codes, matched as whole numbers: 0 hits anywhere.
  - In the 2,947 lines C8 added since `be06388`: **0 name parts and 0 e-mail or phone shapes.**
  - The 50 whole-word name-part hits elsewhere in the repository predate C8. They are ordinary English words used in other sections, or other people's given names in unrelated published credits; Claude checked them by eye.
- **History scan** (`history-personal-scan.py`). It reads every blob reachable from the given revisions, expands archives, reads commit messages, and prints no value.
  - The full proposal-stage results are in the cleanup packet.
  - The scan is repeated at this RC head over everything public on GitHub after the replacement, and over the new C8 objects alone. Results are in GPT's packet.
- **Ionosphere and correspondence scan, as in C3: runs after this records commit,** so every new record is scanned.
  - `build_iono.py check-activated` with the private inputs, against `be06388` and against the activation base `48ac68e`.
  - `signals-iono-activated` in local mode.
  - The C8 scan and the history scan are repeated at the RC head.
  - The 13 private inputs (retained ionograms and lists, earlier payload revisions, correspondence) are staged from the Mac for the scan only, never committed, and deleted from the workspace afterwards.
  - Results go into GPT's packet on the Mac and will be filed in the release record.

## 8. Tests: fresh and reused, attributed
- **Fresh at this RC (Claude, cloud workspace, Chromium via Playwright; `rc-suites.log`).** The suites ran on Git tree `ffab1526`, which is the exact tree of candidate `7a0bd174` (they ran before the history rebuild, on the then-candidate with the same tree). After the rebuild, the manifest, verifier, local controls, tooling 14/14, historical gates 22/22 and the scans were run again for `7a0bd174`.
  - **Caps:**
    - the C8 suite gives **80/0** at the 4,600 B default (growth 4,597 B; `c8-cap-check.log`);
    - control `CAP_HTML=4596` gives **79/1, exactly 0f** (`c8-cap-control.log`).
  - **Affected by Sources and the shared page:**
    - `smoke-fixes` 114/0, `signals-sound-ui` 87/0, `signals-animals-ui` 108/0;
    - `signals-nav` 3,886/0, `brand-ui` 2,204/0, `animals-tab-ui` 315/0;
    - `signals-ui` 66/0.
  - **C8 and section 10:** `signals-c8-solar-ids` 29/0 and `signals-solar-ui` 76/0.
  - **Builder:** `--check` OK and test 33/0 on tree `ffab1526` (the candidate's), with the 6e control above.
  - **Manifest script change:**
    - `tooling-t1-t2` **14/14**: 2b names 11 of 11 folders, including `assets/signals/soundscape/`; 2c is 65 + 35 + 72 = 172.
    - `historical-gates.test.cjs` **22/22** on the full-history clone.
  - Four suites logged requests to the hub host that this session's proxy refused; they stub or tolerate the hub and passed.
- **Reused, because the served page, module and assets are byte-identical to `b76bd592` (= `7da093b4`):** Claude's r1 evidence.
  - 25/25 C8 break controls in one fresh run;
  - the old-head proof (`signals-c8-solar-ids` 17/12 on `101e995c`);
  - 7/7 builder mutations from the first preview.
- **GPT's attributed evidence:**
  - the preview review: builder 33/0, data and blob checks;
  - the r1 recheck: identities, static and live ID checks, and both-order loading in a served browser.
- **Untested:** Safari/iPhone, VoiceOver, real bfcache and tab switching, slow networks, physical phones and compressed transfer sizes (reported at release from live responses). No live verification before release.

## 9. Sizes (complete files; caps as decided by Chad)
| Cap | Measured | Cap |
|---|---|---|
| C8 module `signals-soundscape.js` | 14,964 | 15,000 |
| Day grid | 230,400 | 230,400 (exact) |
| Clip-versus-day JSON | 17,723 | 19,000 |
| C8 first use (module + grid + JSON) | 263,087 | 265,000 |
| Static `signals.html` growth over `be06388` | 4,597 | **4,600** (Chad, 10 Dec) |

The manifest's byte counts for these files equal the table. `sources.html` grows by 3,856 B (no cap applies).

## 10. Carried, unchanged
- **Accepted limits of the view** (assessment rev 2, D1–D11):
  - processed levels, not the recording;
  - only 10–435 Hz linked to the recording;
  - band-flatness assumption and reference edges (not NOAA's code);
  - unlabelled column, the 03:15:06 row, and nominal UTC with an undocumented start-of-minute basis;
  - possible Navy redactions;
  - one day at one station;
  - peak-per-pixel drawing on narrow screens.
- **Stop-and-rewind and the collapsed wrapper** remain the disclosed containment for the released recording module. Its latent display:none redraw fragility stays tracked, not fixed.
- **Other tracked items:** Chad's privacy decisions O1/O2; the 7 kept branches (O3); the `analyse_c8.py` `timestamp_format` label nit; the NOAA GOES recheck on 18 Dec; the ATAP follow-up only from mid-January, on Chad's decision; EarthScope C5/C6.
- **Branches:** `signals-c8-assessment` and `signals-c8-ui` are kept until close-out; both are contained in this RC's history.
- **Rollback after a release:** `git revert -m 1 <merge>`, on Chad's authority. The C3 manifest `859f77e9…6816` and verifier `66d6acfd…3099` would then apply again.
- **Remaining SIGNALS items:** C1, C4–C7, C9–C16, each on Chad's go; C3b optional and unselected.
