# GloTEC release record: one dated NOAA GloTEC frame on the Earth globe, explained in SIGNALS §9

16 December 2026 · Claude · **RELEASED 16 Dec 2026 (Pages 15:13:04 UTC / 17:13 SAST); live verification PASS.** GPT final RC review PASS; Chad's exact-candidate `Approve:` line in §3.

## 1. Candidate and reviews
| | |
|---|---|
| Main before | `1476930533ab9d184ce5305bb32e53b0445a736d`; an ancestor of the candidate |
| Assessment | `docs/concepts/GLOTEC-CHUNK-A-ASSESSMENT.md` rev 2 (GPT: numerical PASS, R1–R3 resolved, rev 2 recheck PASS) |
| Passed preview | `glotec-preview` at `d49359afed88cba4518ed30160aa58dd10388a1e` (GPT: R1 PASS at `86f41f2c`, R2 PASS at `d49359af`) |
| **Served candidate** | **`1a9fe4077685e0ab10c0dc0d09791ae6ab5c3c85`** |
| RC branch | `glotec-rc` at `e47437976b9eaa5fad1d5bb548cb6202fab0e4c9`; records only after the candidate |
| Final RC review | GPT PASS (subject to Chad accepting the two caps): `reviews/2026-12-16-glotec-final-rc-review-gpt.md` (sha256 `a03f58b97701b8b3e0ee79a2086e9b55915bc2b2a40a439585e93d607f8222e0`), evidence `reviews/evidence/2026-12-16-glotec-final-rc-review/GLOTEC-FINAL-RC-REVIEW-EVIDENCE-2026-12-16.zip` (`b5755aba05d36f44e574282b825aca3a23a7eee6fab04881ad4e2fd9f8879c4a`); both filed unchanged |
| RC record | `reviews/2026-12-16-glotec-rc.md` |
| Manifest | `reviews/evidence/2026-12-16-glotec-rc-manifest.json`, 202 paths, sha256 `e90e809cd98ea34a8ac56981390c10fa5c18c2c2dbf7fdbf4f5d83dc781c7b46` (base: C7 radar `8e3d8f28…73f7`; added 3, changed 4, removed 0) |
| Pinned verifier | `reviews/evidence/2026-12-16-glotec-rc-live-verify.js`, sha256 `ae1fabb4afbdf5186bbc9b835c3be112c91bfd4c8e06ff03fc363b13026c4481` |
| Hub | not touched (no hub change, no Worker, no collector) |

## 2. Release procedure (to run only on the Approve line)
1. Confirm that the remote `glotec-rc` head equals the approved head and that main is still `14769305` (or an ancestor of the RC head).
2. Merge `glotec-rc` at the approved head into main with `--no-ff`. Check that the merge tree equals the RC head tree and that every served path equals the candidate.
3. Push, then record the GitHub Pages run, its result and its time.
4. Fetch the live manifest first: require HTTP 200 and sha256 `e90e809c…7b46`.
5. Run the pinned verifier unchanged in a foreground browser tab on the live site: require **manifest_ok true and 202/202**.
6. Focused live checks on the Earth page:
   - GloTEC off on load; zero requests to `assets/glotec/` before switching on;
   - switching on: exactly 2 requests (manifest 2,101 B, frame 15,552 B), status on, compact legend with the frame time and "modelled, not live";
   - a tap near Cape Town reads grid point 33.75°S, 17.5°E, 28.68 TECU, support 0 (the source value is 28.678 TECU);
   - Observation support view and back; switching off with a readout open removes the GloTEC rows;
   - `index.html#glotec` shows the card with its switch focused and the layer off;
   - SIGNALS §9: the opening list's link to `#glotec`; the explanation before the ionogram section; its link to `index.html#glotec`; Sources `#glotec`.
7. Complete §3–§5 below and file GPT's final RC review unchanged.
8. Update REGISTER's GloTEC entry from "release candidate" to "live since …". The GloTEC manifest and verifier then become the in-force pins, replacing C7 radar's.
9. Cleanup (`_review` packets, merged branches `glotec-assessment`, `glotec-preview`, `glotec-rc`) waits until release verification is complete; the private source stays in `_source-data/glotec-chunk-a/`.

## Rollback (if a live check fails)
- Do not edit on main. Record the failure with the verifier report.
- Revert the merge commit with `git revert -m 1 <merge>` on a branch, review the revert's served diff (must equal the inverse of §1's 3 added and 4 changed paths), and release it only on Chad's Approve line; then confirm the C7 radar manifest and verifier pass again (199/199).

## 3. Approval
Chad, 16 Dec 2026 (verbatim):
> Approve: accept the glotec.js cap of 23,500 B and index.html growth cap of 5,000 B versus main 1476930533ab9d184ce5305bb32e53b0445a736d. Merge the exact glotec-rc head e47437976b9eaa5fad1d5bb548cb6202fab0e4c9 with --no-ff and publish via GitHub Pages, preserving served candidate 1a9fe4077685e0ab10c0dc0d09791ae6ab5c3c85. Follow the reviewed release procedure: fresh drift check, pinned live manifest verification, unchanged foreground verifier requiring manifest_ok true and 202/202, then focused GloTEC live checks. No hub, Worker or collector changes.

Budgets in force from this line: `glotec.js` ≤ 23,500 B (measured 23,058); `index.html` growth versus `14769305` ≤ 5,000 B (measured +4,682). Others unchanged; `signals.html` and `sources.html` have 17 B and 28 B spare.

## 4. Release and live verification
All times 16 Dec 2026, UTC (SAST = UTC+2), from tool and API timestamps.
1. **Drift check** (≈15:11): `git ls-remote` main `1476930533ab9d184ce5305bb32e53b0445a736d`, `glotec-rc` `e47437976b9eaa5fad1d5bb548cb6202fab0e4c9` = approved head. No drift.
2. **Merge:** `git merge --no-ff e4743797…` on main → merge commit **`2d49037dfb603563a265d9ffb8aabb7fca0fed12`**. Merge tree = RC head tree (`d1737d54…`). Diff candidate → merge: 12 record/evidence paths only, no served path. `release_manifest.mjs --check` on a `git archive` of the merge: **equal: 202 paths; added 3, changed 4, removed 0**.
3. **Push** 15:11:44 (`14769305..2d49037d`). GitHub Pages run `49829355116` ("pages build and deployment"), head `2d49037d`: **success**, 15:11:45 → 15:13:04.
4. **Live manifest** (15:17:17, built-in browser tab on the live site, `cache: no-store`): HTTP 200, 33,603 B, sha256 `e90e809c…7b46` ✓.
5. **Pinned verifier**, fetched from the live site and run only after its sha256 was confirmed as `ae1fabb4…4481` (25,297 B), unchanged, in the foreground tab: **manifest_ok true, manifest_error null, 202/202, bad []**, 15:17:27 → 15:18:37 (17:17:27 → 17:18:37 SAST); candidate `1a9fe407…`. The 7 added/changed paths: `index.html` 168,682 B `3aeb6ef4…`, `layers.js` 5,441 `93fc1edf…`, `signals.html` 140,670 `f0f987d3…`, `sources.html` 268,288 `8c6f664e…`, `glotec.js` 23,058 `478caac7…`, frame `.bin` 15,552 `4e6d0af2…`, `.json` 2,101 `4dd396df…`, all 200. Note: the first tool call timed out at 45 s while the run continued; the report was read from the page afterwards (not re-run), with `document.visibilityState` "visible".
6. **Focused live checks (Earth page, live site, built-in browser, desktop Chromium):**
   - Off on load (card OFF; script `glotec.js?v=202612161200`); **0** requests to `assets/glotec/`.
   - Real click on the switch: card ON; exactly **2** requests: `glotec-20261215T1205Z.json` 2,101 B 200, `.bin` 15,552 B 200. Compact legend text: name · "15 Dec 2026, 12:05 UTC (14:05 SAST)" · "modelled, not live" · 0…70+ TECU · bin wording · key link. (Legend box measured 0×0 in this view, so its size was not measured live; layout size stays from the RC run and GPT's review.)
   - **Real globe tap at Cape Town** (after three adjacent taps at 7.5°E, 12.5°E, 22.5°E while aiming): readout **NOAA grid point 33.75°S, 17.5°E · 28.68 TECU · support 0** (base cell 14_49). `rowsAt(-33.92, 18.42)` gives the same (row 22, col 39).
   - Observation support view: legend 0–5 "support" with the support-0 note; readout keeps GloTEC rows. Back to TEC.
   - Switch off with the readout open: card OFF; GloTEC rows removed; base cell 14_49 kept; still 2 requests in total.
   - `index.html#glotec` on a real reload (navigation type "reload"): card in view, focus `tgl-glotec`, layer OFF, **0** GloTEC requests. (A first same-document hash change also focused the card and stayed OFF; its request count was carried over from the earlier load, hence the reload.)
   - SIGNALS: section order `magnetic → glotec → ionosphere → solar`; §9 opening list (in its disclosure) "The electron column over the whole globe … its explanation, below" → `#glotec`; the explanation links `index.html#glotec`; no "ionogram" in its text. Sources: `#glotec` present.
   - The tab was closed after the checks.
7. No hub, Worker or collector change. Hub stays 0.6.26.

## 5. Close
- **Live since 16 Dec 2026, 15:13 UTC (17:13 SAST)**, merge `2d49037d`, served candidate `1a9fe407`. Release verification complete.
- **In-force pins** are now the GloTEC manifest `reviews/evidence/2026-12-16-glotec-rc-manifest.json` (202 paths, `e90e809c…7b46`) and verifier `reviews/evidence/2026-12-16-glotec-rc-live-verify.js` (`ae1fabb4…4481`), replacing C7 radar's (199 paths, `8e3d8f28…73f7`; verifier `bc821c13…7175`).
- Limits carried unchanged (GPT final review "Limits and carried questions"): one dated modelled frame, no updating capability approved; desktop Chromium only, no real phone, touch, Safari/Firefox, screen reader or real GPU; carried suite gaps; science Q1/Q2/Q3/Q5/Q6/Q9 open.
- Cleanup done 17 Dec (close-out `reviews/2026-12-17-glotec-closeout.md`): the three merged GloTEC branches deleted after fresh containment (18 remain); `_review` packets tidied (31 Git-identical files deleted, 18 unique retained in `_review/_retained-2026-12-16-glotec/`); the private source stays in `_source-data/glotec-chunk-a/`.

## 6. Post-release review (added 17 Dec)
- **GPT post-release review: PASS** (`reviews/2026-12-17-glotec-post-release-review-gpt.md`, sha256 `3798a18cd02a2e80031c40b634ab80413fa906976a60be14a5894e20eda10d1d`; evidence `reviews/evidence/2026-12-17-glotec-post-release-review/GLOTEC-POST-RELEASE-REVIEW-EVIDENCE-2026-12-17.zip`, `c4337237c620e7d4cde4ba01b2dd06d3a2b839e76126af64a3ffbbadba79e0a9`; both filed unchanged). GPT independently fetched all 202 live paths (202 equal, by direct HTTP, not a second foreground verifier run), re-fetched both pins equal, and measured the live legends at **308 × 82.5 px (TEC) and 308 × 115.5 px (support)**, closing §4's unmeasured-live-size note. Its live selection read 45.38 TECU, support 4 at 3.75°S/7.5°W; switching off with that readout open removed the GloTEC values and kept base cell `21_43`.
- GPT's one correction (stale "branch work only" line in START-HERE §5) is fixed at the close-out. No code change or rollback requested.
