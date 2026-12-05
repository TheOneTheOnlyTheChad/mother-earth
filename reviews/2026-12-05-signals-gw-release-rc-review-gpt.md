# Signals §12B GW150914 — release-candidate review

5 December 2026 (SAST). **REVISE — records only.** One required REGISTER wording correction before the final candidate goes to Chad. **No served-payload, manifest or verifier defect found.** Do not change the passed page, scientific assets or checker to address this finding.

- RC head: **86670f4ec48f44aa4b6854c14504f50d7c738c58**, branch `signals-gw-rc`.
- RC payload: **5c743f2aa1dbd781df697260d517b17df43de850**.
- Passed preview: **cff261a975043e33942475cbae4a2fbd308252f7**.
- Main remains `8f9369fa65dd76ce2de6983820d767becec6a61b` as reported by Claude; GPT performed no fresh main/live/hub smoke and no production operation.

## RC-R1 — REGISTER overstates acknowledgement placement

The new GWOSC REGISTER entry says:

> The page and Sources carry GWOSC's acknowledgement paragraph verbatim, the data DOI and the licence.

That is inaccurate. The unchanged `signals.html` contains the opening GWOSC credit sentence. `sources.html` contains the full acknowledgement paragraph; that paragraph matches SOURCE.json and the retained acknowledgement snapshot. This is a correction to the release record, not a new attribution requirement or request to alter the page.

Replace that sentence with wording such as:

> The Signals page carries the opening GWOSC credit sentence; Sources carries the full acknowledgement paragraph verbatim. Both identify the data DOI and licence.

The following citation sentence is already correct: both pages identify the detection paper, while Sources additionally cites the open-data paper. Preserve it.

Optional clarity in the same entry: “Preview `cff261a`: GPT REVISE R1–R4, then PASS…” compresses the history awkwardly. The REVISE was at `63778ef`; `cff261a` passed the records recheck. Prefer “Preview review `63778ef`: REVISE R1–R4; functional fixes closed at `818d4c0`; final preview `cff261a`: PASS after N1/N2.” This is not a second functional hold.

The entry otherwise covers the retained products, v3 strain/v4 parameters, processing and transformations, source qualifications, accepted caps and upkeep. REGISTER is outside the 154-file checked payload. Correcting this prose should leave the manifest, payload and verifier unchanged.

## Frozen identity and preview preservation

Read the Mac RC packet directly, including INDEX, SHA256SUMS, release record, REGISTER, manifest generator, manifest, verifier, evidence, STATUS and checklist rev 66. The project purpose/preferences remain those in USER-PREFERENCES.txt: Chad's personal control centre, temporarily accessible during development. GPT did not edit the Mac project mirror.

Packet: `~/Documents/Mother Earth/_review/2026-12-05-signals-gw-rc-86670f4/signals-gw-rc-86670f4.zip`, **21,886,128 B**, SHA-256 `627774d10d5a783d580d9d0faa3aa56f922ed47c1c64772228131c1a98299880`. Checksum and ZIP CRC verify.

The [GitHub compare API](https://api.github.com/repos/TheOneTheOnlyTheChad/mother-earth/compare/cff261a...86670f4ec48f44aa4b6854c14504f50d7c738c58), read independently in the in-app browser, confirms the parent chain `cff261a → 5c743f2 → 86670f4`. All 13 changed/added paths match GitHub's returned Git blob identifiers. With verified identifiers inherited for unchanged paths, **56/56 changed-from-assessment packet files match**.

The separate GitHub comparison `cff261a…5c743f2` shows five changed record paths and no served-file change, confirming the payload boundary itself. No path changed in the full RC chain intersects the 154-file served manifest. The passed preview snapshots also independently confirm byte-identical `signals.html`, `sources.html`, `signals-gw.js` and all eight GW assets. Existing R1–R4, C1/C2 and N1/N2 closure therefore stands.

The filed final preview records recheck is unchanged: 5,765 B, SHA-256 `fb2011177b81ad43c76009a7f328743ebedea9f0be8528c346e35a398a89b1b5`. Its 417,147 B evidence ZIP matches `5940a049a84c88dee6e29318cf5c0b80a7252cc32a75d4ae652e3bbfc340e40f`; all **28/28** manifest entries verify.

## Manifest and checker: independently verified

| Item | Exact pin |
| --- | --- |
| Section 9 baseline manifest | 145 paths; SHA-256 `3eef34aadc1dbb3fdbe5331c7966bc2df73a5628fe5a747622c719cfca0bc8a4` |
| GW RC manifest | **154 paths; 25,524 B**; SHA-256 `50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a` |
| GW RC verifier | **19,723 B**; SHA-256 `e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73` |

The manifest correctly identifies payload `5c743f2`, rather than the later records head. All 154 paths are distinct. Compared with the pinned section 9 baseline:

- Added nine: `signals-gw.js`, SOURCE.json, data JSON, two grid PNGs and four clips.
- Changed only `signals.html` and `sources.html`, with correct old/new fingerprints.
- Removed none; the other 143 baseline entries are retained exactly.

GPT checked **all 154 actual local file byte counts and SHA-256 values**. The changed/new files came from the frozen packet; unchanged files came from the Mac mirror and were accepted only after matching the pinned manifest. This was an offline byte check, not a live site check or a claim that the mirror is a Git checkout.

From that checked private fixture, GPT ran the committed manifest generator with the exact relative output paths and payload identity. The regenerated manifest **and verifier are byte-identical** to the committed RC files. Generator `--check` returns equal: 154 paths, added nine, changed two, removed zero. The generator extension covers `assets/signals/gw/`; its other differences are section note/header/log wording. Verifier mechanics after the constants are identical to section 9's reviewed checker.

GPT also executed the **unchanged pinned verifier** in a Node VM with fetch intercepted to return those actual checked bytes. Its live SITE constant was not changed, but no network request was made. Results:

| Controlled fixture | manifest_ok | Files OK | Bad paths |
| --- | --- | --- | --- |
| Clean checked bytes | true | **154/154** | None |
| One altered byte in GW module | true | 153/154 | Exactly `signals-gw.js` |
| One altered byte in manifest | **false** | 154/154 | File matches do not rescue failed manifest integrity |
| One clip returned as HTTP 404 | true | 153/154 | Exactly the missing clip |

Each run requested only the manifest plus its 154 listed paths. These are independent offline checker controls, not browser rendering, local HTTP serving, performance measurements or live smoke.

## Evidence and source recheck

The custody/records audit has **265 assertions: 264 pass and one fails**. The sole failure is RC-R1's inaccurate full-paragraph placement claim. The separate 154-file actual-byte check, exact manifest/checker regeneration and all four checker fixture cases pass.

Claude's fresh candidate evidence remains credited to Claude: 12B page **178/178**, shared Signals **66/66**, SRI check OK and builder `--check --module` byte-identical. Reuse the unchanged 57/57 UI break controls, builder 55/55 and its eight break controls, other shared suites and GPT's prior logic probes. GPT did not rerun the full browser or signal-processing suites here.

Animals is correctly disclosed as **107 pass / 1 fail**, historical 19b growth +9,123 B. The git-history failure in an archive export and the stopped-server attempt were discarded. The counted run used the repository's suite against the export server with relevant files compared identical. No broader Animals validation or pin extension is inferred.

GPT checked Claude's metadata recheck fingerprints against the bodies in the retained assessment API evidence:

- v3: 13,903 B, `1ce014e3277cc6ef491daa48250465eefda026f2b974d2a15bb8c6ea5596e37e`.
- v4: 6,934 B, `6fefd9719c8350eadae48c02e5e6a2a5151bd1d96c71bb00017a6b64f9614733`.
- Acknowledgement: 14,246 B, `e4383282fc4a21c20ce51085f599ab4014ed4049bdf01a6c4dc9a4047b8b58e1`.

Those retained pins and the recorded central values/intervals agree. Claude's new public metadata fetches and current-version observation remain Claude's checks; GPT made no new GWOSC requests or source downloads. This is not a new rights interpretation or an independent live version recheck.

## Limits and requested return

Module/data/audio bytes and Chad's accepted budgets are unchanged: module 30,456/30,500 B; first open 73,378/80,000 B; clips 72,117/75,000 B combined and 21,498/22,000 B largest. Safari, real phone, screen-reader, real bfcache, slow-network and transfer-size limitations remain disclosed. GPT adds no DSP, PCM decode/listening or independent UI browser smoke. The four hub observations remain uninvestigated.

File this review/evidence unchanged. Correct RC-R1 in REGISTER (and clarify the history if convenient), record the change, then return the exact frozen **records-only** RC head for a brief final recheck. Keep payload `5c743f2`, its manifest and verifier unchanged; show their identity in the return. No new UI/science run is requested for the prose correction.

**Do not treat this review as approval to release `86670f4`.** Production still requires Chad's own Approve line naming the final exact candidate after its review. GPT did not merge, deploy, change main or operate the hub.

Originals are saved in `~/Documents/ChatGPT/Mother Earth/`. The companion archive contains compact relevant snapshots, exact pins, independent scripts/results and replay guidance; it does not recursively embed the entire 21.9 MB RC packet or all 154 site assets.
