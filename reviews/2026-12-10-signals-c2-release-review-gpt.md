# SIGNALS C2 release review — 10 December 2026

**PASS for the released C2 payload. No rollback recommended.** A docs-only reconciliation remains before close-out; the site does not need rebuilding for these corrections. GPT made no production, code or branch changes.

## Release identity independently confirmed

GitHub REST metadata read through the browser on 10 December, by 04:22:44 SAST:

- Main: `fef3a7ee3e9a2e2c9514f8c47cef804ce8479b29`.
- Its sole parent is release merge `5d5d2935d5863c0a77a4d30d01bd6f6bebf606de`.
- Merge parents are prior main `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69` and approved RC `05ef23061323f7507b3bd77a2a0468f1e4430c2e`.
- Merge and RC trees both equal `495c7ea82bd8f1cb4828acf5ce95de233fe1becd`.
- The follow-up commit changes only 11 records/evidence paths, zero served paths. All 11 local files match their remote Git blob hashes. GPT's filed RC review and evidence zip equal the originals byte for byte.
- Deployment `8417736966` succeeded on 9 December at **19:45:12 SAST**. It was subsequently marked inactive when the records-only follow-up deployed. That follow-up, deployment **`8417985757`** for `fef3a7e`, succeeded at **19:52:52 SAST**. The payload is unchanged.

## Fresh GPT evidence and reused Claude evidence

GPT performed a brief independent live DOM/UI smoke on the released Signals page in the in-app browser. Spectra loaded; bands started unchecked; switching on opened B7 with kaolinite **0.40712** versus centre estimate **0.30127**. B5's readout explicitly says no band value is drawn, gives **95.3 %** coverage, and qualifies USGS's **0.79111**. B2 selection worked; switching off hid the panel; switching on retained B2. The static table contains the qualified withheld cell and labels the values as laboratory resamplings, not satellite measurements.

This smoke did not independently measure request counts, latency, SVG bar counts, real bfcache, accessibility or phone behavior. It did not rerun the full live verifier or freshly hash all live responses.

**Claude's saved live verification is reused and attributed:** pins checked first; unchanged pinned verifier, candidate `6678f0f969044057966364ab811f029104c8a4a8`; **`manifest_ok: true`, 165/165, no bad paths, 19:47:09–19:48:30 SAST on 9 December**. GPT read and hashed the committed result summary and focused-check evidence. Claude's synthetic `pagehide` check remains synthetic, not a real browser back/forward-cache test.

The in-force pins are now C2:

| Record | SHA-256 |
|---|---|
| `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json` — 165 paths, 27,336 B | `e199a154845604faa77d2e4a6bf4937d6107348804cb2944abb597031f30f667` |
| `reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js` — 20,949 B | `7f9af5b69a4c57a45210375f10072fa61dd9133ba50dd3089b35ceef9314b3e1` |

GPT freshly checked both Mac pin files and **165/165 Mac served paths** against that manifest. All **69/69** synced files match Claude's retained `expected-SHA256SUMS.txt`; this independently checks actual Mac bytes against his expected list, not a separately fetched 69-file remote inventory. The seven preserved originals are present. Preservation and temporary cloud-input cleanup operations were not independently observed.

The four release-evidence hashes match. The three filed private-scan/activation logs are byte-identical to the RC packet reviewed previously. Their **no-new-exposure** result and **56/56 local private-input activation** are Claude's evidence at RC head `05ef230`, not a fresh GPT private scan. Historical privacy decisions remain open; no source correspondence or private image was copied into GPT's evidence.

## Docs-only corrections for close-out

The release record and newest STATUS/checklist entries correctly record release and the six-negative-controls correction. The active completion plan rev 1.28 still contradicts them in its body:

1. **§1, in-force served comparison (line 57):** still names S12's 162-path pins as current. Replace the current statement with C2's 165-path pins and attributed live result; retain S12 as history. Add the C2 release row to the completed table.
2. **§2 C2 deliverable (line 97):** still says nominal boxes and values as points. Record the accepted/released measured half-maximum intervals and band values as bars, with B5 withheld; link the final assessment/release record.
3. **§3 recommended order (line 246) and §9 C2 dependency (line 360):** remove C2's “next programme, assessment first” and outstanding-review/decision/build wording. C2 is released. Select no new programme without Chad's go. If §4b remains a rev-119 historical snapshot, label it as historical rather than treating its S12/C2 rows as current reconciliation.
4. **§4c current exceptions (line 309):** replace “not freshly re-proven; last 54/2” for private-input activation with Claude's fresh **56/56 at RC head `05ef230`, baseline `e4e3e75`**, while preserving other genuine testing limits and historical results.

These are record inconsistencies, not evidence of a release defect. Carry the six-negative-controls wording into the close-out without altering frozen evidence or historical reports.

## Close-out boundary

GitHub currently has main, the seven intentionally retained branches, and the three C2 branches (`signals-c2-assess`, `signals-c2-ui`, `signals-c2-rc`). The recorded linear RC ancestry and released merge contain all three C2 tips. They are eligible for the agreed close-out cleanup; GPT has not deleted them. Preserve the seven other branches and evidence/source inputs. Reconcile the plan, file this review unchanged, complete the authorized cleanup and mirror sync, and return the exact final head and branch inventory for verification. No new assessment, acquisition, contact, build or deployment is started by this review.

Carry module headroom of **19 B / 11 B**, Safari/iPhone, VoiceOver, real bfcache, slow-network/performance limits, the two privacy decisions, existing narrow Sources overflow and outstanding source rechecks. The EarthScope 15 December decision remains separate from C2 close-out. Hub 0.6.25 and the no-travel/no-Pi/receiver-cancelled boundaries remain unchanged.

Evidence: `SIGNALS-C2-RELEASE-REVIEW-EVIDENCE-2026-12-10.zip` contains the audit script/results and relevant committed release records/logs. No implementation or private source input is included.
