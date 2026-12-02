# SIGNALS section 5 (Animal calls): release candidate for GPT release review

2 Dec 2026 · Claude · branch `signals-animals-ui`. **Candidate: `302a370dc55b6d79c777c77f10bc1bb8e8dffb53`**: the Animals-suite maintenance on top of the payload `7980d84`. This packet's commit adds records only. Page only: nothing merged, deployed or changed on the hub. Times are UTC clock readings.

## 1. Authority and base

- **Chad's decisions and go (2 Dec 2026, his own line):** "Accept P1: corrected 4 kHz blue-whale playback, and P2: a 55,000-byte module cap. Go: prepare the SIGNALS section 5 release candidate from passed preview 21d7d7c. Complete Sources, REGISTER, narrow Animals pins, frozen manifest, pinned verifier and affected checks. File GPT's recheck unchanged and return the exact candidate for release review. No merge, deployment or hub change."
- **GPT's preview r1 recheck** (PASS, R1–R4 closed) is filed unchanged as `reviews/2026-12-02-signals-animals-ui-preview-r1-recheck-gpt.md`: 7,174 B, sha256 `75444ce20816fccd35e6887cc8fa5b6131061a4163da707cfdd4f6ff77dd3b2f`, equal to the Mac original.
- GPT's recheck records that Chad listened and it sounded good. That is his subjective feedback; it does not identify the exact freeze he heard, and it is not a release condition.
- **Base:** main `aae04b036068710f92f62016b850778656f13c5e` (SIGNALS section 4 live and closed out). `git ls-remote` showed it unchanged at the start of the RC work and again before this record. No merge from main was needed.
- Untouched: the parked Animals branches (`animals-assessment-rc`, `animals-prep`) and the private Sun B branch (`sun-isois-proto`).

## 2. Commits since the passed preview

| Commit | What |
|---|---|
| `9fb7513` | GPT's preview r1 recheck filed (records) |
| **`7980d84`** = SA_MAIN, payload | `sources.html`: the "Signals: Animal calls" section (`#signals-animals`, after `#signals-sound`, before Search) and one shortcut. `REGISTER.md`: the NOAA NCEI PAD / SanctSound entry. `phase1/moonsci/served_manifest.mjs` → 91 paths. `reviews/evidence/2026-12-02-signals-animals-manifest.json`. `reviews/2026-12-02-signals-animals-live-verify.js`. |
| **`302a370`** = candidate | Animals-suite maintenance only (parent `7980d84`; it changes `phase1/animals-tab-ui.test.cjs` and nothing else) |

`git diff --name-only 21d7d7c 302a370` lists exactly those seven paths. **The module, the nine section 5 assets, `SOURCE.json`, `signals.html`, the builder and its tests are byte-identical to the passed preview `21d7d7c`.** The page's credit line already linked `sources.html#signals-animals` in the preview; that anchor now exists.

## 3. Sources and REGISTER text

**Sources** (`sources.html#signals-animals`), seven paragraphs:

1. **What it is:** section 5 of the Signals page; the four NOAA labels; the shared 10 Hz–24 kHz axis; nothing fetched until a choice (2 files, 0.13–0.44 MB; the module on the first choice; the 6× file only if chosen); not live; not abundance.
2. **Source:** NOAA NCEI PAD, SanctSound (ONMS and U.S. Navy). The five bucket objects, each with its path, bytes and sha256, read anonymously on 2 Dec 2026 with the provider MD5 matched.
3. **Labels, evidence and place:**
   - "Mother Earth identifies nothing".
   - Each recording's same-recorder context, labelled as "not a check of the excerpt". This includes the unresolved blue whale offset and the dolphins' "no species or manual check is stated".
   - The recorder positions, rounded, plus the Santa Barbara / Santa Rosa caption discrepancy.
   - The animals' distance, number and direction are unknown.
4. **Time:** nominal start times from the file names; "absolute UTC accuracy is not established"; no detection marks, and why.
5. **Levels and processing, computed by Mother Earth:**
   - Relative dB re FS²/Hz on a fixed scale. "Consistent with normalisation, but NOAA's processing is not documented."
   - The STFT parameters per recording; the row rule; marked band states; max-pooling.
   - Table winners are chosen "before rounding and capping".
   - The humpback 8 kHz derivative, with its filter and the about 0.07 % of energy removed.
   - The blue whale 4 kHz playback derivative: "the Chromium browser tested refused audio at 2,000 samples/s (other browsers not checked)"; suppression of at least 89 dB by design; level within 0.0001 dB RMS; "a filtered derivative, not NOAA's own".
   - The 6× version: content only to about 166.7 Hz; about 21 dB "by an RMS estimate, which is not a known NOAA setting".
6. **Limits:** not calibrated; NOAA's quality bands (blue whale 20–50 Hz Compromised; the dolphin recorder's drift note from 5 Sep, with the clip on 4 Sep); below 20 Hz not stated; hearing and speakers; volume only turns it down; the text fallback; browsers checked and not checked; a yearly review.
7. **Credit and terms:**
   - The raw-data citation (doi:10.25921/saca-sp25) and the four product citations with DOIs, accessed 2 Dec 2026.
   - The PAD Open Data Policy quoted ("no restrictions placed upon their use"); "This is not a Creative Commons licence"; NCEI disclaimers; no endorsement.
   - The builder, and all nine derivatives with bytes and sha256.

The shortcut "Signals: animal calls" follows "Signals: underwater sound".

**REGISTER** (last entry), header "release candidate, not live":
- Filed with Chad's line.
- **Source:** the route; the fetch window; 29 objects and 5,456,858 B retained and pinned; the five clip objects with bytes, sha256, MD5 and generation; what else is retained.
- **Deployments**, with recorder positions only.
- **Labels and evidence**, as the builder asserts them.
- **Terms**, verbatim PAD policy.
- **Credit**, as requested.
- **Access:** anonymous; visitors load only the static derivatives, lazily; no hub.
- **Built:** all derivatives with sha256; the module and its accepted 55,000 B cap; the accepted P1 derivative.
- **Limits** and **Coverage**.
- **Review cadence:** yearly; last checked 2 Dec 2026.
- **Not used:** Watkins and Orcasound (enquiries pending; no permission assumed); detection overlays.
- **Commercial use: yes.** PAD Open Data Policy, no restrictions on use; not Creative Commons; citations given; no endorsement implied.

No personal contact data from the metadata files is copied (the builder reads no contact field; the Sources and REGISTER text were checked by hand).

## 4. Animals suite maintenance (narrow)

**Constants:**
- `SA_MAIN` = `7980d84`, `SA_PARENT` = `aae04b0`.
- The literal `SA_FILES`: the 113 paths of `git diff --name-only aae04b0 7980d84`.
- `SA_OWN`: the module and the ten asset files.
- `SA_SHAS`: the nine derivative sha256s.
- The exact section 5 strings: the live catalogue line (and the old line it replaced), the shell section, the loader, the Sources section and its shortcut.

**Checks:**
- **Set-aside `saOff`** (section 13 only), applied **first** (`sv = f => sgOff(f, sdOff(f, saOff(f, served(f))))`). Without that order, section 4's shell and Sources patterns would swallow the section 5 additions.
  - On `signals.html` it puts the old catalogue line back and removes the shell and loader. On `sources.html` it removes the section and shortcut. Each only if present exactly once.
  - The shell pattern starts after the preceding newline (a lookbehind). My first version ate one newline, so the set-aside page was one byte short; it was fixed before the maintenance commit.
- **13aw** (section 3) and **13az** (section 4) now read through `saOff`, so they still hold those files to `SG_MAIN` and `SD_MAIN` exactly.
- **13bc:**
  - The 11 section-5 files are byte-identical to `SA_MAIN` (the FLAC and PNG files compared as raw bytes against `git show`).
  - `signals.html` and `sources.html` are byte-identical to `SA_MAIN`, carry their additions exactly once, and with them set aside equal main exactly.
  - `sources.html` also: the section sits between underwater sound and Search, and holds ten key statements and all nine derivative sha256s.
- **13bd:** `SA_PARENT..SA_MAIN` changes exactly the 113 listed paths. Of the root page files, only `signals-animals.js`, `signals.html` and `sources.html`. No hub file.
- **13be:** this maintenance is the first commit after `SA_MAIN` that touches the suite; its parent is `SA_MAIN`; it changes only the suite.

**New breaks, each caught at its expected check (SECTIONS=13):**
- `sa-signals-shell-edited`, `sa-signals-catalogue-edited`, `sa-signals-loader-edited` → 13bc signals.html
- `sa-module-edited` → 13bc signals-animals.js
- `sa-sources-claim`, `sa-sources-shortcut-renamed` → 13bc sources.html

**One existing break repaired.** On the first candidate (`1d01688`), section 4's `sd-sources-claim` "did not apply": its phrase "absolute UTC accuracy is not established" now also appears in section 5's Sources text, and the suite requires a break's text to occur exactly once. Its pattern is now the unique "per-minute product, but absolute UTC accuracy is not established". The maintenance commit was amended (suite only) to `302a370`, and on it `sd-sources-claim` is caught at 13az sources.html.

**Section-13 breaks at the candidate:** 96 defined, **94 caught**. The other two (`tl-script-edited`, `mh-sources-section-edited`) "did not apply". They are the same two stale definitions carried as test debt since the Sun checklist (S14), as on the section 3 and 4 RCs.

**Full suite at the candidate:** `animals-tab-ui` **378 passed, 0 failed** (section 4's RC: 363). The 15 extra are 13bc ×13, 13bd and 13be.

## 5. Served-file manifest and live verifier

- **Manifest:** `reviews/evidence/2026-12-02-signals-animals-manifest.json`, **91 paths** (49 root page files + 42 assets), 14,229 B, sha256 **`54f9ac44bacd4f26465394bdf7188581cdba492571482a536ef40ce4399f2ae0`**.
  - Against section 4's live manifest (80): added `signals-animals.js` and the ten files of `assets/signals/animals/`; changed `signals.html` and `sources.html`; removed none.
  - `served_manifest.mjs --check` matches the candidate tree.
- **Verifier:** `reviews/2026-12-02-signals-animals-live-verify.js`, sha256 **`2c85a7678281571476abf5dda2c1d3d75a8b42c154653977ba53c7d7026b60a2`**.
  - It differs from section 4's reviewed verifier only in its header, manifest identity and list.
  - It fetches the live manifest first and stops unless it matches, then fetches every path (no-store, 20 s each) and reports status, bytes and sha256.
  - Dry run in Chromium against the local server at the candidate tree (SITE swapped for the run only): **91/91**. A one-byte tamper of the midshipman grid PNG was caught, as 90/91 with that path named (`verifier-dry-run.log`).
  - GPT may use its own pinned verifier instead.

## 6. Final affected validation (serial, one static server, frozen detached tree)

**Setup:**
- Suites ran 06:29:58–07:42 UTC on a detached worktree at the first candidate `1d01688` (`tree-commit.txt`), in Chromium 158.
- The amended candidate `302a370` differs from `1d01688` **only in `phase1/animals-tab-ui.test.cjs`** (one break's pattern). The served tree is identical, so the page suites carry over.
- On `302a370` itself, the full Animals suite, `served_manifest --check` and all 96 section-13 breaks were re-run (07:42–08:00; `amended-302a370/`).
- Main baselines ran afterwards on a detached `aae04b0` tree for every suite that failed.

| Result | Suites |
|---|---|
| Pass, 0 failed | **signals-animals-ui 108**, with **23/23 breaks caught** at their intended assertions; `animals_sri --check` OK (`202612021300`, `sha384-CpUbKzAU…gBZ`) and `sound_sri --check` OK; **test_build_animals 25** and **`build_animals.py --check` OK** (claude-science kernel, same tree); signals-sound-ui 86; signals-ui 66; signals-nav 3,886; desktop-overflow 286; timeline-ui 594; backdrop-layer 27; dustrgb-ui 67; fire-status-ui 279; freshness-wording-ui 156; nature-context-ui 78; night-lights-ui 152; optional-layers-status-ui 230; ships-retain-ui 42; soil-ui 47; sun-globe 103; sun-reference-ui 120; **parker-data-ui 52 and wispr-still-ui 22** (added this time because `sources.html` changed); moon-globe 67; moon-diviner-ui 178; moon-height-ui 120 (12a source staged); moon-crater-ui 51; moon-lamp-ui 108; moon-minirf-ui 118; moon-lolapts-ui 125/125 (12b source staged); timeline-changes-build 49; test_build_swell 33 (NDBC source staged); `served_manifest --check`; **animals-tab-ui 378** (on `302a370`) |
| Identical FAIL lines on main `aae04b0` (baseline exceptions) | kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1 (live hub data); ux-round1 33/1; timeline-mixed-assets (one FAIL line, identical); **smoke-fixes: ten failed assertions and then the harness timeout (11 FAIL lines), identical on main** |
| Differs from main, by design | tides-ui **T1a** only: it fails on any branch that changes an existing file outside the Tides navigation list (here `signals.html`, `served_manifest.mjs` and the two catalogue-maintained suites); main 60/0. Same as on the section 3 and 4 RCs. |

**Logs:** `reviews/evidence/2026-12-02-signals-animals-rc/review-logs.tgz` (sha256 `e622f82f9c8b3477ebf487f2eb4ff2bd8e629068a656c6737df2def9fe1664d2`). It holds:
- `summary-candidate-1d01688.txt`, every suite log, and `sabreak-*.log`;
- `summary-main-aae04b0.txt` with `MAIN-*.log`;
- `animals-breaks-13.log` (on `1d01688`, showing `sd-sources-claim` not applying);
- `amended-302a370/` (the Animals suite, the manifest check and the 96 breaks on the candidate);
- the builder logs, `verifier-dry-run.log` with `vdry.cjs`, and `tree-commit.txt`.

Outbound requests to the hub (`workers.dev`) were refused by this environment's proxy during the sweep. The suites that touch the hub route or stub it, and the one hub-data failure (quakes-ships-status-ui) is identical on main.

## 7. Sizes (measured; static server, no compression)

| Item | Size | Budget |
|---|---|---|
| `signals.html` | 16,370 B (**+3,195** over main's 13,175) | ≤ +3,500 (preview gate 19b) |
| `signals-animals.js` | **54,829 B** | ≤ 55,000 (accepted by Chad, P2) |
| Initial page load | **136,636 B**, 4 requests (`signals.html`, `signals.css`, `signals.js`, `style.css`; the last three byte-identical to main); section 5 fetches nothing until a choice | — |
| Optional, all four + 6× + module | **1,195,942 B**, 10 requests; largest first opening B humpback 492,221 B; the 6× file 30,241 B | per-recording gates in the builder |
| Shared CSS | +0 | — |

## 8. Carried limits (from the preview and GPT's recheck)

- Not checked: other browser engines, real phones, Safari/iOS audio unlock, screen readers and hardware audio timing. Headless Chromium never uses the back/forward cache.
- Source times are nominal. Exact animal positions and individuals are not identified.
- NOAA exemplar labels come with differing levels of same-deployment context, and the dolphin species is not identified.
- Clip levels are relative and uncalibrated (NOAA's processing is undocumented). The blue whale detector timing is unresolved.
- NOAA's quality bands and processing caveats apply.
- The Watkins and Orcasound enquiries remain separate and imply no additional permission.

## 9. Release, if approved

- **Chad's own line,** for example: `Approve: release SIGNALS section 5 (Animal calls) from signals-animals-ui at 302a370dc55b6d79c777c77f10bc1bb8e8dffb53 to main, page only; no hub deployment.`
- **Mechanics:**
  1. `git merge --no-ff` of the candidate into main (main still `aae04b0`, so no conflict expected), push, and wait for the Pages build.
  2. Fetch the live manifest (sha `54f9ac44…2ae0`) and run the verifier for 91 paths.
  3. A live functional look: open each recording; play and stop; the 6× switch with the volume carried over; the readout and table; the Sources link.
- **Records:** release record, START-HERE live line, STATUS, the REGISTER header's live line, checklist, close-out.
- **Rollback:** `git revert -m 1 <merge>`.
