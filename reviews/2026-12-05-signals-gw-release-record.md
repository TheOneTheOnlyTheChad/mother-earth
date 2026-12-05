# SIGNALS section 12B (gravitational waves, GW150914): release record

5 Dec 2026 · Claude · page only; no hub change. Times are UTC clock readings from tool output (SAST = UTC + 2).

## 1. Authority

Chad's Approve line (5 Dec 2026), quoted exactly:

> Approve: release SIGNALS section 12B signals-gw-rc at 22b8809f690462dda3808341c95834b0da266fbb (payload 5c743f2aa1dbd781df697260d517b17df43de850; manifest 50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a, 154 paths; verifier e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73). Merge --no-ff into main, no force, Pages deploy, pinned verifier must pass manifest_ok true and 154/154. Page only, no hub change.

It followed GPT's final RC recheck PASS at `122e009`. Filing that recheck made `22b8809`, records only, with the payload, manifest and verifier unchanged; Claude reported that identity to Chad before he sent the line.

## 2. Identity

| Role | Commit |
|---|---|
| Passed preview | `cff261a975043e33942475cbae4a2fbd308252f7` |
| Payload (served bytes; manifest candidate) | `5c743f2aa1dbd781df697260d517b17df43de850` |
| Approved RC head | `22b8809f690462dda3808341c95834b0da266fbb` |
| **Release merge** | **`787b49b24478b15d54e8c654180a86d4028dc8e4`**, `--no-ff`. Its tree equals the approved head's (`git diff --quiet 22b8809 787b49b`). |
| Pages | Deployment observed on the live site; see below. |

- **Before merging:** `ls-remote` confirmed main at `8f9369f` and `signals-gw-rc` at `22b8809`, and main was an ancestor of the candidate.
- **The merge:** parents `8f9369f` and `22b8809`. Pushed at 11:50:49 UTC (clock) as a fast-forward `8f9369f..787b49b`, no force.
- **Pages (disclosed):** the `gh api` Actions query returned no run data from this session (`cannot iterate over: null`), so the Pages run number and times are not recorded here. Deployment was established on the live site instead. At 11:57:54.138 UTC, `signals-gw.js` (30,456 B, `100cd44b…`) and the RC manifest (25,524 B, `50b4e574…`) were served with HTTP 200 and their pinned bytes, and the pinned verifier below then passed.

## 3. Live checks

### 3.1 Pinned verifier

- **Fetched and checked first:**
  - live manifest: 25,524 B, sha256 `50b4e574…7f3a`, equal to the pin;
  - verifier: 19,723 B, sha256 `e96c385f…dc73`, equal to the pin.
- **The run:** the verifier ran **unchanged and detached** from a no-CSP page (the live manifest URL), 11:58:08.462–11:59:13.552 UTC.
- **Result:** **`manifest_ok` true, checked 154, ok 154, bad none.** Every status was 200. **Pass.**
- **Report:** `reviews/evidence/2026-12-05-signals-gw-live-verify-report.json`, 32,475 B, sha256 `555c6aeac21a885c0e234e84ced43ff676ffc05c01f5ca596b69f56f6bcce3c0`. It was rebuilt from the manifest and the run's scalars, then verified **byte-identical** to the pane's own `JSON.stringify(report, null, 2)` (same length and sha256, computed in the page).

### 3.2 Live inspection

`reviews/evidence/2026-12-05-signals-gw-release/live-inspection.json`, 12:00:10–12:00:22 UTC, in the browser pane on Chad's Mac (Chrome engine).

- **Before Open:**
  - no 12B request and no module;
  - the catalogue shows 12B "available: historical replay (one event, two detectors)" and 12A "not yet assessed";
  - the 8-row static table is present;
  - the wording checks pass: not live, not a recording, the GWTC-2.1 label with event version and date, the cautious injection wording, and no "latest catalogue".
- **On Open:**
  - exactly `signals-gw.js?v=202612050915`, the two grid PNGs and `gw150914-R1.json` are fetched;
  - the state is ready at generation 1, with both grids ready;
  - the defaults are the filtered view, model off and alignment off;
  - there are two panels of 1,639 points each and no audio element;
  - the readout is "+0.0246 s (09:50:45.425 UTC; GPS 1126259462.4246), sample 1280 of 1639. Filtered strain: H1 0.15 ×10⁻²¹; L1 −0.02 ×10⁻²¹."
- **First Play (H1 original):**
  - exactly one FLAC request, `gw150914-H1-orig-8k.flac`;
  - it decoded to 4.0 s and played, then Stop was pressed.

**Observation (follow-up, not changed in this release).** The Open button says "(three files, about 43 KB)". That counts the data file and the two grids (42,922 B) but not the 30,456 B module loaded with them; the first open is 73,378 B in four requests. The wording is unchanged since the GPT-passed preview, and fixing it needs its own small change and review.

### 3.3 Settle check after the close-out deploy

- **Deploy:** close-out commit `d70d94c` (records only; no served path changed), pushed 12:01:12 UTC. Its deploy was observed live: this record was served with HTTP 200.
- **Check, 12:02:33.789–12:02:38.282 UTC:**
  - the live manifest matches its sha256 pin `50b4e574…7f3a`;
  - all 11 added or changed served files (the module, the 8 GW assets, `signals.html` and `sources.html`) are equal by bytes and sha256, all 200.

## 4. Records closed out

- **REGISTER:** the GWOSC entry's status is now live, with the merge, the approved head and the verifier result.
- **Checklist:** G7c done.
- **STATUS:** entry added.
- **Mac mirror:** all 75 paths changed by `8f9369f..d70d94c` written and verified by `shasum -c` (75/75 OK).
  - 64 were transferred in one archive (`f5891322…3550`).
  - The 8 pre-existing files were first confirmed as known earlier versions, with no hand edits, then written in place, because deletion is not permitted in that folder.
- **Rollback reference:** the section 9 manifest (145 paths) and verifier are superseded by the 12B manifest (154). To roll back, revert merge `787b49b` (`git revert -m 1`) under a fresh decision by Chad.

## 5. Carried limits

- **Not tested:** Safari, real phones, screen readers, real bfcache and slow real networks.
- **Not measured:** transfer sizes.
- **Test debt:** the Animals 19b historical gate (+9,123 B), `smoke-fixes`, and the two stale Animals tamper definitions.
- **Scope:** 12A stays not assessed. The four hub observations remain uninvestigated.
