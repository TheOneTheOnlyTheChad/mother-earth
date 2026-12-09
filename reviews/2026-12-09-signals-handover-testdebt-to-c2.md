# Mother Earth: next-thread handover after the SIGNALS remaining test debt (9 Dec 2026). Next programme: C2 spectral band overlays, assessment first, only on Chad's next go. Orient, report and hold

9 Dec 2026 · Claude. This supersedes `reviews/2026-12-09-signals-handover-s12-to-testdebt.md`, which stays in Git. Project copy: `claude/HANDOVER-SIGNALS-TESTDEBT-TO-C2.md`, which replaces `claude/HANDOVER-SIGNALS-S12-TO-TESTDEBT.md`. Operational times are SAST (UTC + 2). Every identity below was checked against the repository at close-out. Close-out record: `reviews/2026-12-09-signals-closeout-testdebt.md`.

## 1. Roles and how Chad works
- **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
- **Claude** implements and tests, prepares candidates, deploys after approval, verifies live and keeps the records.
- **GPT** reviews independently; its reviews are in `~/Documents/ChatGPT/Mother Earth/`. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:** call him "bro". Direct, practical and focused, bottom line first. Use SAST for operational times. Tell him up front when he's needed at the Mac, and warn before anything long.
- **Downloads:** give the files, purpose and size first, then wait for his go.
- **Email:** show drafts to Chad first; send only on his explicit send instruction.
- **Records:**
  - printed clock times only;
  - hashes from committed bytes;
  - GPT reviews and zips filed unchanged, with sha256 checked against GPT's originals. Before writing "not received", look in GPT's folder.
- **Testing:**
  - run selected tests, not blanket ones, and reuse evidence when inputs are unchanged;
  - prove that new checks bite, and disclose carried failures;
  - no blanket repinning of historical tests;
  - keep fresh and reused results apart.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook; the Pi stays home. The OpenSky pause is accepted and receiver capture is cancelled. No hub, Pi or travel work.

## 2. Access and approval rules (Chad, close-out note, verbatim)
> Chad explicitly authorizes project access to Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare, including creating, editing and deleting within the agreed scope. Production still requires Chad's own Approve: line naming the exact candidate; GPT's suggested lines are never approval. Never type, print or paste secrets from KEYS.md. Discover actual tools, deferred tools and browser surfaces before declaring access missing. Identify any genuinely required session-specific permission precisely.

## 3. Main, release and in-force evidence
| | |
|---|---|
| Main at hand-over | `10bb6deb21efdb3193873c80622811610f8f4ccb` before the close-out, then the close-out commits (**records only**: this file, the close-out record, plan, checklist, STATUS, START-HERE, HANDOVER pointer). Recheck with `git ls-remote`; anything newer than the close-out must be explained before work starts. |
| Production release: **S12** | Merge **`e8622a26e8c2f926235424c74c9e4a1934976c94`** (tree = RC head) of RC head **`85bf85ab915b8dfa35093157f885ffa6336be4d8`**, payload **`366571ac278f2adbb7dd99cfdc61fb928c30a228`**; Pages success 07:13:53 SAST, 9 Dec. Later integrations changed **no** served file (the 162 paths are byte-identical from `e8622a2` to `10bb6de`). |
| Manifest in force | `reviews/evidence/2026-12-09-signals-s12-rc-manifest.json`: 162 paths, 26,234 B, sha256 **`6c6197ec18a0b98b51452cd29814087da793c231173691922cdb26c8ac575643`**. `release_manifest.mjs --check` on a clean export of `10bb6de`: equal, 162. |
| Verifier in force | `reviews/evidence/2026-12-09-signals-s12-rc-live-verify.js`: 20,603 B, sha256 **`5d3e9d3b5bc0571830d18d510aff805a6d90258c0a5ee93b0287d56cb3cb4a08`**. |
| Live evidence (attribution) | **Claude**, pinned verifier, `manifest_ok` true and 162/162: 07:23:11–07:23:59 and 07:27:01–07:27:54 (S12), 08:54:20–08:55:12, 09:23:41–09:24:34 and 12:40:14–12:41:06 SAST, 9 Dec. Reused at close-out because nothing served changed. **GPT**: the three S12 live artifacts equal to the RC (07:32:09); not a full 162-path run. |
| Rollback | `git revert -m 1 e8622a2`, on Chad's authority. The F1 manifest `30138af2…e2b8` and verifier `a186c7bb…af44` would then apply again. |
| Hub | **0.6.25, untouched.** `/status` shows the latest row per job; old rows do not prove feeds are dead. |

## 4. Completed this workstream (tests and records only)
| Item | Reviewed head | Merge | GPT (filed unchanged) |
|---|---|---|---|
| Frozen historical gates | `d411e77ca490bffd27e0fa6538fbfa1e2703d972` | `982dbd6` | PASS `d58688fb…dd5d`, zip `797ec4dc…f62a` |
| Sound 1c repair | `1cd4ea8fe11c391c0981fd038b9bd3dc182688e6` | `c637dd9` | PASS `f3ee988d…e1bb`, zip `bb7b1a90…c96c` |
| Animals test separation | `e74c0e48044443d0bc9385139b0d6ac5b0114144` (after HOLD at `98dc0e5`) | `e7d627a` (tree `ddf390f5…6192` = head) | HOLD `5f66ea7b…5225`, zip `ba87f61e…58c9`; recheck PASS `93430522…57a1`, zip `cf970e2b…9557` |

- Since the Animals merge, the test file has changed only in the two accepted N1 wording lines (`135ec1a`); `10bb6de` is records only.
- **Animals results, kept apart:** section 13 46/0 and 15 controls fresh at `8981589`; 269 functional results reused from `0c5b3b2`; 315/0 by composition (current 273, historical 42).
- **Historical gates:** `phase1/signals/historical-gates.cjs` compares the exact reviewed pairs from Git objects. Proof suite `phase1/signals/historical-gates.test.cjs`: 22/22, 8 fault controls. It needs full history, and a shallow clone fails closed.

## 5. Reading order
1. `START-HERE.md`: §2 standing rules, the top live line, the Signals pointer.
2. `STATUS.md`, newest first (9 Dec).
3. This file, then `reviews/2026-12-09-signals-closeout-testdebt.md`.
4. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 1.22**: §1, §2 C2, §4c and §9.
5. `docs/concepts/SIGNALS-CHECKLIST.md` **rev 119**.
6. For C2, when Chad says go:
   - `docs/concepts/SIGNALS-SECTION2-ASSESSMENT-AND-PROPOSAL.md` (§2.1 files, §3.1 to §3.3 product definitions and gaps);
   - `docs/concepts/SIGNALS-SECTION1-ASSESSMENT-AND-PROPOSAL.md` (band table);
   - `reviews/2026-12-04-signals-spectral-release-record.md`;
   - `reviews/2026-12-03-signals-landsat-release-record.md`.
7. Master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`, unchanged.

## 6. Folders
- **Repo:** GitHub `TheOneTheOnlyTheChad/mother-earth`; Pages serves main. In a fresh container, `add_repo` (push), then clone to `/home/claude/mother-earth` with full history (`--unshallow` before any ancestry or historical-gate proof).
- **Mac mirror:** `~/Documents/Mother Earth`, synced preserve-first at this close-out. Review packets go in `_review/`. Non-Git packet files are kept in `_review/_retained-signals-2026-12-08-09/`.
- **To delete:** `_to_delete/2026-12-09-testdebt-review-packets/` holds 89 Git-identical packet files for Chad to empty. Earlier differing copies are in `_sync-preserved/`.
- **GPT's folder:** `~/Documents/ChatGPT/Mother Earth/`. Originals untouched.
- **Private, Mac only; never commit or publish:**
  - `_source-data/signals-ionosphere/`;
  - `_review/2026-12-06-signals-iono-ui-preview-PRIVATE/`, `…-r1-PRIVATE/` and `_review/2026-12-08-signals-screens-PRIVATE/`;
  - `research/signals-correspondence/`;
  - `_source-data/signals-radio/`.
  
  Only the one GR13L WebP is public.
- **Collector folder:** `~/mother-earth` (KEYS.md; never type, print or paste secrets).

## 7. Current test setup
- `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`. Playwright is in `/opt/npm-tools`. In `/home/claude/spike`, run `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` (registry only).
- **Servers:**
  - most UI suites: static server `python3 -m http.server 8899 --bind 127.0.0.1` from the repo root;
  - **`smoke-fixes`: `python3 phase1/serve-core-on.py`.** Its check 0 refuses a Bare Earth server.
- **Expected current results:**
  - `smoke-fixes` 114/114;
  - `signals-ui` 66/66;
  - `signals-sound-ui` 87/87;
  - `signals-iono-activated` public 55/55;
  - `signals-overview-ui` 46/46;
  - `signals-radioastro-ui` 57/57;
  - `signals-animals-ui` 108/108;
  - `tooling-t1-t2` 14/14;
  - `historical-gates.test.cjs` 22/22;
  - `signals-seismic-ui` 80/80, `signals-seismic-targeted` 53/53;
  - `signals-schumann-ui` 153/153, `signals-solar-ui` 76/76;
  - `animals-tab-ui` 315/0 by composition.
- **Ionosphere boundary:** `python3 phase1/signals/build_iono.py check-activated …`. Public mode needs no private inputs. Local mode needs the 13 private files staged from the Mac, deleted afterwards.
- **Live verifier pattern:**
  1. open a live page;
  2. fetch the manifest and verifier with `cache:'no-store'`;
  3. check both sha256 values;
  4. indirect-eval the verifier unchanged, detached, storing the result on `window`;
  5. read it back.
  
  Pass means `manifest_ok` true and 162/162. A `javascript_tool` call times out at 45 s.

## 8. Remaining exceptions and limits
- **No formerly failing suite fails by construction.**
- **Not freshly re-proven:**
  - activation local mode (last 54/2 at `85bf85a`, the old 0g/0k; name the baseline next time);
  - the full sound BREAK set after T3;
  - the Animals non-13 mutation controls.
- **Schumann:** the pre-repair false pass was under parallel load.
- **Sources at 320 px:** 36 px overflow (DOI, LROC terms, MODIS), outside S12's contract.
- **Optional tidy:** unused legacy helpers in the Animals suite. The double full stop in the N1 owner text is left as is.
- **Investigations:** G11, F11. **Disclosures:** L13, A12.
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing, compressed transfer sizes.
- **Source rechecks due:**
  - EarthScope authentication, 15 Dec;
  - NOAA GOES v2-2-2, 18 Dec;
  - ICASA, ScienceBase and Zenodo, yearly;
  - SARAO, before any rebuild.

## 9. Cleanup results (detail in the close-out record §6)
- **Branches:** `signals-histgates`, `signals-sound-1c` and `animals-test-separation` were deleted on GitHub (web UI) and locally after containment proofs. Each can be restored on GitHub.
- **Kept, unique work, Chad's decision:** `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`.
- **Mac:**
  - 89 Git-identical packet files (1,428 KB) moved to `_to_delete/`;
  - 10 non-Git files kept;
  - private, source, correspondence and preserved folders untouched;
  - Trash not emptied.
- **Container and Project:** results in STATUS (close-out entry).

## 10. Unresolved owner decisions (Chad)
- **Privacy 1:** GPT's 6 Dec ionosphere review and zip contain the enquiry text and two provider addresses.
- **Privacy 2:** Chad's Gmail appears in REGISTER's GFW line and in three evidence archives.

  For both, nothing has been redacted and history has not been rewritten.
- The 7 kept branches.
- C5 and C6: an anonymous EarthScope download before 15 Dec, or an account later.
- External routes: C10, C11 (Xeno-canto), C14 (MALS), C15.

## 11. Remaining Signals programme (plan §9)
- **Done:** C0, C17, F1, S12, T1–T3, X14, Schumann check 12, historical gates, sound 1c, Animals separation, `smoke-fixes` lane.
- **Next:** **C2** (below).
- **Remaining, each on Chad's go:** C3, C8, C13; C1, C4, C5, C6, C7, C9; searches C11, C12, C14.
- **Blocked:** C10, C15, C16, and the Xeno-canto and MALS routes.
- **Deferred:** V1–V4. **Cancelled:** §11 receiver capture.

## 12. Next programme: C2 spectral band overlays, assessment first (only on Chad's next go)
- **Experience:** the master spec's "show where actual instrument bands sample those curves". It links §1 (Landsat) and §2 (spectra).
- **Deliverable to assess:** nominal passband boxes on the §2 graph, plus USGS's own band values for the three samples, shown as points.
- **Retained inputs, on the Mac (no download needed).** They are in `~/Documents/Mother Earth/_source-data/signals-spectral/`, and `sha256sum -c SHA256SUMS` passed 6/6 at close-out:
  - `ASCIIdata_splib07b_rsLandsat8.zip`: 1,366,336 B, sha256 `638b66a39e7b42ecfc9e18ed2018f59cb5283bc314a6dbe3470007626932e8e6`;
  - `ASCIIdata_splib07b_rsSentinel2.zip`: 1,456,919 B, sha256 `6fb23fcefa426566bbe3e41a3e163d65231528e16606a6b0b4d4b8459af8d378`;
  - also present: `ASCIIdata_splib07a.zip` (the measured spectra used by §2, `d2326457…`), `ds1035.pdf` (`ca2d25a0…`), the two XML metadata files and the `extract-candidates` set.
- **What the archives hold.** USGS DS 1035 calls these products *resampled*: `s07LSAT8`, `s07SNTL2`, made from the cubic-spline-oversampled splib07b. The work below calls them "band-convolved" values. Each archive holds the per-sample band values, error bars, and the Bandpass (FWHM) files: Landsat 8 has 7 bands, in nm and µm; Sentinel-2 has 13 bands.
- **The three samples** (the same Beckman 5270 records as §2, splib07a):
  - Kaolinite CM9 BECKb (Record 5976): `ChapterM_Minerals/S07LSAT8_Kaolinite_CM9_BECKb_AREF.txt` / `S07SNTL2_…`;
  - Hematite GDS27 BECKa (Record 4865): `ChapterM_Minerals/S07LSAT8_Hematite_GDS27_BECKa_AREF.txt` / `S07SNTL2_…`;
  - Lawn grass GDS91 green BECKa (Record 21373): `ChapterV_Vegetation/S07LSAT8_Lawn_Grass_GDS91_green_BECKa_AREF.txt` / `S07SNTL2_…`.
  
  **Careful:** the archives also contain other Kaolinite CM9 records (ASDNGb, NIC4b, NIC4bbb). Use **BECKb** only.
- **Landsat 8 response functions vs the Landsat 9 scene.**
  - The Landsat values use **Landsat 8 OLI** response functions (from ENVI 5.3; identical to pre-launch, Barsi and others 2014).
  - The §1 scene is **Landsat 9 OLI-2**: `LC09_L2SP_175084_20251125_20251126_02_T1`, path 175 / row 084, 25 Nov 2025.
  - USGS publishes **no Landsat 9 resampling**. Labels must say "Landsat 8 OLI response" and must not imply OLI-2 responses.
  - Sentinel-2 values are **Sentinel-2A (ESA 2015)** response functions. Later ESA versions and other satellites are not represented.
- **Interpretation limits.** These must be carried into the assessment:
  - a band-integrated value is not the curve value at a band centre;
  - nominal FWHM boxes are not the full response shape;
  - gaps in the measured spectra (including channels USGS deleted) stay gaps;
  - splib07b is interpolated, not measured, so it is not displayed;
  - laboratory reflectance of pure samples is not a surface-reflectance retrieval;
  - **no claim that any sample identifies material in the Cape Town scene.**
- **Acceptance**, from plan §2: band edges and band values reproduce the USGS files; the band-integration caveat is shown; gaps are preserved; no scene-identification claim.
- **Status:** existing retained inputs permit the **assessment**. They are **not build approval**. Nothing for C2 was assessed, built, acquired or contacted in this close-out.

## 13. Next agreed action
1. **The next thread orients:**
   - read preferences, memory, past chats and this handover;
   - establish main with `git ls-remote`, and a clean full-history tree;
   - check the manifest and verifier sha256 pins, and that the served manifest is the S12 one (`--check` on a clean export, or the pinned live verifier);
   - discover tools, deferred tools and browser surfaces;
   - report understanding and concrete limits in a few lines, then **hold**.
2. Receiving this handover does **not** authorise:
   - starting C2;
   - downloading data or contacting providers;
   - running broad tests;
   - deploying.
   
   **C2 starts only on Chad's next go.**

## 14. Opening message for the next thread
The copy-and-paste opening message is at the end of the close-out reply and in the Project copy of this file. It names the final close-out commit, which this file cannot contain.
