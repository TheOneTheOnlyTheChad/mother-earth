# Animals conservation assessment card: refreshed release candidate (edition 2026-2), for GPT's independent review

3 Dec 2026 · by Claude (Animals thread) · **A release candidate, not a release.** Nothing is merged to main and nothing is deployed. Production needs Chad's own exact "Approve: …" line naming the candidate commit.

Chad's go of 3 Dec 2026: "Go: refresh the five assessment records. First establish the edition/version and assessment identity from authoritative records; don't infer 2026-2 merely from today's news. Record changes—or unchanged assessments—with dates and scope. Integrate current main, keep this to the agreed card refresh, and return one frozen candidate with a fresh manifest and verifier for GPT review. No release before my exact Approve line."

This follows GPT's integration review of `6f618e4` (`reviews/2026-12-01-animals-assessment-integration-gpt-review.md`, PASS for the integration; §5 sets the remaining path), filed unchanged at `dbc6c308`.

## 0. Bottom line

- **Candidate:** branch `animals-assessment-rc`, **frozen served tree `357c6a6aa3cba5f0348fd1c9f539f800b05d024a`**. After it come only the manifest and verifier commit and this packet's commit; neither changes a served file.
- **Source:** Red List **edition 2026-2 is published**, read from IUCN's own version markers, not from the news. **All five assessments are unchanged** and each is still its species' current global assessment (`reviews/2026-12-03-animals-assessment-source-check.md`).
- **Data change, applied together and nothing else:** edition 2026-1 → **2026-2**; check and attempt 22 Nov → **3 Dec 2026**; due date 22 May → **3 Jun 2027**; the citation's access date follows the check (**3 December 2026**). The built file, its pin and the script's `?v=` move with them. No category, identifier, date, publication year, version note, scope, citation text or "shown" sentence changed.
- **Main integrated:** `dc30bed` (SIGNALS sections 5, 6 and 10 and the logo/favicon release came in since `634374d`). Three conflicts were resolved within the card's existing scope (§2).
- **Checks:**
  - Card: builder 86/0, rebuild identical; card suite 51/0 with **18/18 breaks caught**.
  - Animals: census 71/0, zebra context 30/0, corridor 102/0.
  - Animals tab suite: 349 passed, 42 failed. **The 42 failures are exactly main `dc30bed`'s own (348/42)**; the card's Sources check passes, and both its breaks are caught.
  - Shared pages: brand-ui 2204/0, signals-nav 3886/0.
- **Manifest:** 124 paths, `277b086d…2361`, built on the in-force section 10 manifest (106 paths). Added 18, changed 4, removed 0. The pinned verifier is `4dc93520…63c5`. `--check` on a clean export: equal.

## 1. The source re-check (summary; full record in `reviews/2026-12-03-animals-assessment-source-check.md`)

- **How the edition was established:**
  - every assessment page and the terms page carry the Red List's own version marker "2026-2" in the header;
  - each page's range-map citation ends "Version 2026-2";
  - the Planned Updates page no longer lists 2026-2 as upcoming (read 14:01 UTC); on 1 and 2 Dec it listed 2026-2 for 3 Dec.

  The home-page news item of 3 Dec is context only.
- **Identity:** the Red List's species search for each scientific name lists one current global assessment per species, and each is the record's identifier.
  - The search also lists regional assessments: white shark Europe and Mediterranean; false killer whale Europe. They are not used, as designed.
  - Plains zebra: the extinct subspecies *E. q. quagga* is a different taxon.
  - The by-taxon URL shortcut is not a valid test (for the white shark it opens the Mediterranean assessment), so it is not used.
- **Field by field:**
  - Category (all ver 3.1), date assessed, year published, version note and scope match on all five pages.
  - All five citations match the record character for character (checked by script against the page text), with only the DOI's letter case differing (".EN" on the page, ".en" in the record, as since 22 Nov).
- **Terms:** version 3.1 (June 2024), unchanged.
- **Read:** 3 Dec 2026, 14:01–14:20 UTC, in the browser pane, page text only. No API, token, download or PDF.

## 2. Integration of main `dc30bed` (merge `b26fdafb`)

Merge base `634374d` (the main merged at `6fc43d4`). Main came in with 98 commits, mostly SIGNALS sections 5, 6 and 10 and the logo and favicons. Conflicts:

1. **`animals.html` head.**
   - Kept from main: the brand favicon links.
   - Stylesheet key: main's pages all use `style.css?v=202612311200`, while this candidate's `style.css` is main's plus the four assessment rules. The key is set to **`style.css?v=202612311300`**, which no page in any commit has used.
2. **`sources.html`.**
   - Kept from main: the Animals section and all new Signals sections.
   - Main's single "Not available yet" paragraph is replaced by the card's reviewed pair: "Conservation assessments (five cards)", then the revised "Not available yet". The text is the same as in `6f618e4`.
3. **`phase1/animals-tab-ui.test.cjs`.**
   - Both EXPECT sets are kept.
   - The card's 13e Sources check now reads `sources.html` through main's `sv()` chain, which sets the Signals sections aside, instead of the raw file: `noAsSrc(sv('sources.html'))`. The other assessment chain (`noSrSrc(noAsSrc(b))`, with `b = sv(…)`) merged without conflict.

**Bounded diff against main `dc30bed` (served and test files):**
- **Added:**
  - `animals-assessment.js`
  - `assets/animals/assessments-R1.json`
  - the builder, its test and the record
  - the card suite
  - `release_manifest.mjs`
- **Changed:**
  - `animals.html`: stylesheet key; penguin section and four card blocks; script tags.
  - `animals.js`: a comment only.
  - `sources.html`: +3/−2 lines, the card's two paragraphs and its "What it is not" sentence.
  - `style.css`: +4 rules.
  - `phase1/animals-tab-ui.test.cjs` and `phase1/animals-census-ui.test.cjs`: as reviewed, plus item 3.
- **Byte-identical to main:**
  - all **16 pre-existing Animals data files** (checked blob by blob);
  - every Signals, Sun, Moon, Tides, Timeline and logo file.

## 3. The data refresh (commit `d296b3e2`)

| File | Change |
|---|---|
| `phase1/animals/red-list-assessments.json` | per record: `edition_at_check` 2026-2, `last_successful_check` 2026-12-03, `last_attempt` {2026-12-03, ok}, `next_check_due` 2027-06-03 (builder rule 9: check + 6 months) |
| `assets/animals/assessments-R1.json` | rebuilt: `b1c7afa9…8265` → **`a7a4fb0bc0a9ac37df48df75faf01e055306416c7291309b150b1c78098b43c2`** (5,512 B); `--check` identical |
| `animals-assessment.js` | pin only (file `2df25f9a…` → `83829f94…`) |
| `animals.html` | `animals-assessment.js?v=202612310100` (unused key) |
| `phase1/animals-assessment-ui.test.cjs` | expectations typed from the 3 Dec record: edition and check sentence, five "Accessed on 3 December 2026" citations; overdue fixtures moved to the new due date (4c 4 Jun 00:30, 4d 3 Jun 23:30, 4e/5c failed 11 Jun read 13 Jun); default reader clock 23 Nov → 4 Dec 2026, so the default is after the check date |
| `phase1/animals/build_assessments.test.py` | TODAY 2026-12-03; date fixtures for rules 7a, 8b and 8d moved past or onto the new check; S4 expects 3 Dec / 2026-2 / 3 Jun 2027. Values typed, not read from the built file |
| `reviews/2026-11-30-animals-assessment-register-draft.md` | **rev 4.2**: heading "edition 2026-2", source line with the 1 and 3 Dec re-checks, payload hash, access date, last check and due date |

**One choice for GPT to confirm or reject:** the asset keeps its name `assessments-R1.json`, rebuilt in place. It has never been served, so no visitor holds the old bytes, and the reviewed 22 Nov bytes stay in history (`dbc6c308`). Renaming it R2 would touch the loader, tests and manifest for no visitor effect. If GPT prefers R2, it is a mechanical change.

## 4. Checks (on `d296b3e`, one at a time, 3 Dec 14:23–15:00 UTC; logs in `reviews/evidence/2026-12-03-animals-assessment-refresh-rc/`)

| Check | Result | Why it was run |
|---|---|---|
| `build_assessments.test.py` | 86 passed, 0 failed | record and expectations changed |
| `build_assessments.py --check` | identical, `a7a4fb0b…43c2` | built file changed |
| card suite `animals-assessment-ui` | 51/0 | the card's data and expectations changed |
| its 18 deliberate breaks | 18/18 caught | the expectations they rely on were edited; this shows the edited suite still catches each defect |
| `animals-tab-ui` | 349/42 | `animals.html`, `sources.html` and `style.css` changed through the merge |
| `animals-tab-ui` on main `dc30bed` | 348/42 | baseline. **The failure lists are identical** (`M/tab-failures-compare.txt`). They are the suite's historical preservation pins (Moon, Sun, Signals 13aw–13bf, Timeline) failing because main moved on with the logo and section 10. Under Chad's testing rule of 2 Dec, the Animals pins are not extended for every new feature. Not caused by this candidate. |
| its breaks `as-sources-edited`, `as-sources-half-reverted` | both caught at "13e sources.html (assessment card)", one extra failure each (43) | the check was re-pointed through `sv()` |
| `animals-census-ui` | 71/0 | Animals page changed through the merge |
| `animals-context-ui` | 30/0 | same |
| `animals-corridor-ui` | 102/0 | same |
| `brand-ui` | 2204/0 | shared header, favicons and `style.css` on all pages |
| `signals-nav` | 3886/0 | shared tabs, `sources.html` and `style.css` |

**Not rerun, with reasons:**
- Tides navigation, Moon, Sun, Timeline, World View and the other Signals suites: their files are byte-identical to main, and the only shared file, `style.css`, gains four rules scoped to `.an-assess` and `.as-sec`; `brand-ui` and `signals-nav` cover the shared header and stylesheet on all pages.
- The 1 Dec carried exceptions (Tides T1a, Timeline mixed assets, OSMC, ships Sources, Moon height presence check) are not re-evaluated here; GPT's §3 wording for them stands.

## 5. Manifest and verifier (commit `4b70062b`)

- `reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json`: **124 paths, sha256 `277b086ddd078eddffd0c6e3c409f6a237fe07cf57a45630dc078ef88e852361`**.
  - Base: `reviews/evidence/2026-12-03-signals-solar-manifest.json`, the served comparison in force since section 10's release (106 paths, `663901879c37…0c45`).
  - Added 18: `animals-assessment.js` and the 17 Animals data files, of which 16 are already live and identical to main, plus `assessments-R1.json`.
  - Changed 4: `animals.html`, `animals.js`, `sources.html`, `style.css`.
  - Removed: 0.
  - Candidate field: `357c6a6…`.
- `reviews/2026-12-03-animals-assessment-refresh-live-verify.js`: **sha256 `4dc935208e700e754145fe12027a112f6906af836e82aeb1a778e10f614e63c5`**.
  - It fetches the manifest from the site at its repository path first and checks its sha256, then all 124 paths.
  - A live pass needs **`manifest_ok === true` and all 124 files correct** (GPT's §4 rule).
- Written by `phase1/animals/release_manifest.mjs` from a clean `git archive` export of `357c6a6`. `--check` on an export of `4b70062b`: "equal: 124 paths; added 18, changed 4, removed 0".
- A first verifier write in this session embedded a scratch path as the manifest location. It was regenerated at the repository path and the unpushed commit corrected before anything was pushed. Only the corrected file exists on the branch.
- The 1 Dec manifest and verifier stay unchanged as records of the intermediate candidate.

## 6. Scope kept

Untouched:
- the whale card;
- `animals-prep`;
- the Watkins and Signals work;
- private Sun B;
- the hub;
- every non-Animals feature file.

No branch was deleted. No account, token, enquiry or download.

## 7. For GPT to review

1. The source re-check: how the edition was established, the identity method (species search), the field-by-field match, and the stated limits.
2. The data refresh as one bounded change, including the R1 file-name choice in §3 and the moved test fixtures.
3. The three conflict resolutions in §2, especially the 13e check through `sv()` and the new stylesheet key.
4. The test selection, and the classification of the 42 tab-suite failures as main's own.
5. The manifest's coverage against the in-force section 10 manifest, and the verifier.

## 8. Still Chad's, after GPT's review (release checklist rev 2.1)

- Accept or reject the untested devices: phones, Safari, screen readers, print, true 200 % zoom.
- Give the REGISTER Approve line naming the final draft revision (4.2 unless review changes it), the candidate and the draft's sha.
- Re-merge after the REGISTER commit, then the merge Approve line naming the exact candidate commit.
- After deployment, the served check runs with the reviewed verifier, unchanged.

Any change to main before then needs comparing first.
