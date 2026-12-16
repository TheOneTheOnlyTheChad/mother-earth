# GloTEC release record: one dated NOAA GloTEC frame on the Earth globe, explained in SIGNALS §9

16 December 2026 · Claude · **PREPARED, NOT RELEASED.** Waiting for GPT's final RC review and Chad's own exact-candidate `Approve:` line. Nothing below §2 has been run.

## 1. Candidate and reviews
| | |
|---|---|
| Main before | `1476930533ab9d184ce5305bb32e53b0445a736d`; an ancestor of the candidate |
| Assessment | `docs/concepts/GLOTEC-CHUNK-A-ASSESSMENT.md` rev 2 (GPT: numerical PASS, R1–R3 resolved, rev 2 recheck PASS) |
| Passed preview | `glotec-preview` at `d49359afed88cba4518ed30160aa58dd10388a1e` (GPT: R1 PASS at `86f41f2c`, R2 PASS at `d49359af`) |
| **Served candidate** | **`1a9fe4077685e0ab10c0dc0d09791ae6ab5c3c85`** |
| RC branch | `glotec-rc`; head given in the RC hand-back; records only after the candidate |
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
(Chad's Approve line, verbatim, when given.)

## 4. Release and live verification
(To be recorded.)

## 5. Close
(To be recorded.)
