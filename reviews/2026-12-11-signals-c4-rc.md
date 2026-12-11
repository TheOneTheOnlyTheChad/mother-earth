# SIGNALS C4 release candidate: §3 wave directions (NDBC 41025, October 2026)

11 December 2026, 19:58 SAST · Claude · **release candidate for GPT's RC review. Not merged, not deployed.** Production needs Chad's own "Approve: …" line naming the exact candidate commit.

On Chad's go of 11 Dec: "GPT's C4 preview r1 recheck is PASS. File the review and evidence unchanged, then prepare the separate RC on current main, preserving the Animals records. Include the new JSON in manifest coverage, complete Sources/REGISTER and the dated provenance note, and retain all accepted caps and carried limits. Return the exact served candidate and merge head for GPT's RC review. No merge or deployment yet."

## 1. Identity

| | Commit |
|---|---|
| Current main (base) | `02648dafe51318705a28a1a8d0cf619ff4df86a5` (Animals records rev 12, on workflow v1.3 `74c07b56`) |
| Passed preview (GPT recheck PASS) | `c9302ae7d27848c7d46c427115896f035e96b837` |
| Integration merge (preview into RC from main) | `11f94ab4` |
| **Served candidate** | **`ec8c2f8807647dbb405eb200e4c05bd1a412dd15`** |
| RC branch head (merge head for review) | `signals-c4-rc` head, given in the hand-back (records after the candidate only) |

Every commit after the served candidate changes only `reviews/`, `REGISTER.md`, `phase1/` and `docs/`; no served path changes after `ec8c2f88`.

**Animals records preserved:** `START-HERE.md`, `STATUS.md` and `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` (rev 12) equal main's at the merge; the C4 branch touched none of them (no overlapping files).

**File identity against the passed preview `c9302ae7`:** `signals-swelldir.js` (15,696 B, `f1355455…ce98`), `signals.js`, `signals.html` and the data asset (192,506 B, `9d36bdca…8d59`) are byte-identical. The only served change since the preview is the new Sources content in `sources.html` (§3 below).

## 2. Filed unchanged

- `reviews/2026-12-11-signals-c4-preview-r1-recheck-gpt.md`, sha256 `e4df4c9402ed30bd277ecffbcadf122ac5604c2b6384e8fe904f92a37810856a` (as on the Mac).
- `reviews/evidence/2026-12-11-signals-c4-preview-r1-recheck-gpt/SIGNALS-C4-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-11.zip`, sha256 `48016fd73c4a5fa6399b035f8316f47dd568e01e8dc3c9912dd784e3588c8ba8`. 16 files; scanned: no NDBC originals, papers, correspondence, addresses or contact details.

## 3. New in the RC

**Served (candidate `ec8c2f88`): `sources.html` only.**
- New entry `#signals-swelldir`: what it is, the four source files (links, gz sizes, short hashes, Last-Modified, fetch date, kept privately), alignment, conventions (alpha1/alpha2 degrees from true North, clockwise, coming from; r1/r2 dimensionless, printed in hundredths, scaled ×0.01), Kuik spread with its meaning and limits, the 81° bound (no shape claim), r1 = 0 and r2 = 0 rules (the one zero-r2 cell named), 1 % fading as a display choice, accuracy and uncertainty limits, the MWD check as internal consistency only, untested platforms, credit and terms, builder and asset hash.
- §3 `#signals-swell` entry: **dated source-location note (D13)**. The original address is kept as the address it was fetched from; the note says the October file is now listed at `data/swden/Oct/41025a2026.txt.gz` and that its decompressed bytes were checked equal to the pin on 11 Dec 2026. The not-directional sentence now points to the new entry.

**Records and tooling (after the candidate):**
- `REGISTER.md`: the dated D13 note on the §3 entry (original record unchanged), and a new C4 entry covering sources, sizes, hashes, fetch times, alignment, conventions, terms, build, computed values, limits, coverage, review cadence and commercial use.
- `phase1/signals/release_manifest.mjs`: coverage extended to `assets/signals/swelldir/`; note names C4. Nothing else changed.
- `reviews/evidence/2026-12-11-signals-c4-rc-manifest.json`: 175 paths, sha256 `cc969bba9555b6aca20ae4f4c94257f5d98986665dc6df3e234dff47a0100a9e`, against the in-force C13 manifest (`9791611c…fc48`). **Added 2:** `signals-swelldir.js`, `assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json`. **Changed 3:** `signals.html`, `signals.js`, `sources.html`. **Removed 0.** `--check` on a clean export of `ec8c2f88`: "equal: 175 paths; added 2, changed 3, removed 0". This matches GPT's runtime inventory (two additions, two modifications) plus `sources.html`.
- `reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js`: pinned live verifier written by the tool from that manifest, sha256 `451f8700d2abba76f06748b4e61b42a071888a6cb0bae6ff3d81d97b6c43ed06`.
- C13 gate `0e` frozen (§5).

## 4. Verification on the RC tree (fresh, Claude)

| Check | Result |
|---|---|
| C4 UI (`signals-swelldir-ui`) | **82/0** |
| Builder tests | **36/0**; `--check` byte-identical 192,506 B |
| §3 `signals-ui` | 66/0 |
| C13 `signals-bandplan-ui` | **80/0** (0d, 0h, 0e historical) |
| Historical gates | **36/0** (12 results; each of 15 fault controls fails exactly its own gate) |
| `signals-nav` | 3886/0 |
| `smoke-fixes` | 114/0 |
| `signals-gw-ui` / `signals-animals-ui` / `signals-iono-activated` | 179/0 / 108/0 / 55/0 |
| `signals-iono-disabled` | not run by design: it refuses activated trees; covered by `iono-activated` 0f |
| `signals-overview-ui` | **45/46, the same failure as main** (§6) |
| New JSON, independent read | 336 slots × 46 bands; slot 124 null; all integers; alpha 0–359, r1 3–98, r2 0–99 |
| Local verifier on a clean export of `ec8c2f88` | manifest_ok, 175/175. Controls: tampered module fails only that path; tampered JSON fails only that path; tampered manifest gives manifest_ok false |
| Privacy scan of the RC diff | no PDFs, `.gz`, correspondence, names from provider metadata, contact details or addresses |

Logs are in `reviews/evidence/2026-12-11-signals-c4-rc/`. The break controls (22 UI, 6 builder) are unchanged since preview r1 and are not rerun here; the served module, parent and page they test are byte-identical.

## 5. C13 0e: named, frozen on the same pair, same threshold

C13's `signals-bandplan-ui` 0e compared the current tree's `sources.html` with C13's base `c1d4fae`, with a 1,500 B cap. Once C4's Sources entry lands it fails by construction (this tree: 6,057 B), as GPT anticipated. 0e now lives in `phase1/signals/historical-gates.cjs` as **`bandplan 0e (historical)`**, alongside 0d and 0h:
- It measures `sources.html` of C13 candidate `2e8f625c` over base `c1d4fae8` from Git objects: **856 B, within the unchanged 1,500 B**, growth greater than 0 as before.
- Fault control `bandplan-0e-over` pads the candidate to 1,501 B and fails exactly `bandplan:0e`, both in `historical-gates.test` and through the C13 suite (79/1).
- Missing history fails, as for every frozen gate.
- The suite prints this tree's growth for information.
- Nothing else in the C13 suite changed. C4's own Sources content is checked by this record and GPT's review, not by C13's cap.

## 6. Raised, not changed: `signals-overview-ui` 0d fails on main

The overview suite's 0d (signals.html growth against its frozen base ≤ 16,500 B) **fails on current main `02648daf`**:
- On main: 29,268 B, 45/46 (run here for comparison).
- On the RC: 31,139 B, because C4 adds its 1,871 B. That is the only difference.

No release since 8 Dec ran this suite, so the failure was never recorded. It is the same kind of problem as the C13 freezes (a growth budget measured against the current page). It is left unchanged here because it is not C4's gate and GPT asked that no threshold be relaxed silently. One option for GPT and Chad is to freeze overview 0d on its reviewed pair as a separate tooling item. All of the suite's other 45 checks pass.

## 7. Caps (accepted, all met) and carried limits

Module 15,696 / 16,000 B (Chad's cap) · data 192,506 / 215,000 B · first use 208,202 / 229,000 B · `signals.js` delta 1,423 / 1,500 B · page growth 1,871 / 3,500 B. Nothing changed since preview r1.

Science and the parent/child lifecycle contract are unchanged.

Untested: physical phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and Pages transfer. Spread sampling uncertainty is not quantified. The MWD check is internal consistency, not validation. No GPT browser run.

## 8. Still open (unchanged by this RC)

O7 (GitHub cached C8 commits) and O8 (retained C13 branches) are Chad's decisions. ATAP follow-up only after 15 Jan 2027. NOAA GOES recheck 18 Dec. Animals: NOAA DIVER lead filed for later, not pursued.

## 9. Next

GPT's RC review of the served candidate `ec8c2f88` and the RC head. Then, only with Chad's own "Approve: …" line naming the candidate: merge `--no-ff`, Pages, live pins, the pinned verifier, close-out. Rollback after release: `git revert -m 1 <merge>`.
