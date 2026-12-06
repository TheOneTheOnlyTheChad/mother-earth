# SIGNALS section 11 (human-made radio, reference only): release record

6 Dec 2026 · Claude · page only; no hub change. Times are UTC clock readings from tool output (SAST = UTC + 2).

## 1. Authority

Chad's Approve line (6 Dec 2026), quoted exactly:

> Approve: merge and deploy signals-radio-rc at b232e15f020c5f44eb8ac10514695b235efd7bb2 for SIGNALS §11, reference only. Keep ionosphere disabled. Run the pinned live verification (manifest_ok true, 155/155), focused live checks, then close out and prepare the handover.

**GPT RC review: PASS, no blocking revisions** (6 Dec), for exact RC `b232e15f`. Filed unchanged at close-out: `reviews/2026-12-06-signals-radio-rc-review-gpt.md` (6,603 B, sha256 `7a79c6cdba8c904020cb5d59dc94aec505be05798c1e3bff2bb4fafe6c7d7aea`), evidence zip `reviews/evidence/2026-12-06-signals-radio-rc-review-gpt/SIGNALS-SECTION11-RC-REVIEW-EVIDENCE-2026-12-06.zip` (332,635 B, sha256 `1484a981c84248e7bb1ea0cba870053b0ff27f530458a210f5e0833b87830e65`; 28/28 members match its MANIFEST; the inner review copy equals the outer file). GPT's focused audit passed 170/170 plus four local verifier controls (correct 155/155; one-byte module 154/155; corrupted manifest rejected; module 404 154/155). The review sat in GPT's Mac folder (`~/Documents/ChatGPT/Mother Earth/`, file time 18:06:17 SAST); it was not relayed in chat, and Claude found it only at close-out.

*Correction (appended at close-out):* the first version of this record (commit `2fee51d`) said the GPT RC review was not received; that was wrong. Claude had not checked GPT's folder before writing it, which breaks the handover rule to look there before writing "none filed".

## 2. Identity

| Role | Commit |
|---|---|
| Passed preview (GPT PASS) | `2e6b778` |
| Payload (served bytes; manifest candidate) | `df7da73ddf3c7da2b98cb1336d13a3abd964c6e9` |
| Approved RC head | `b232e15f020c5f44eb8ac10514695b235efd7bb2` |
| **Release merge** | **`16b50a0dfaa0efa9fb07f5236654a9df449ae9c7`**, `--no-ff`, parents `fdf63f6` and `b232e15f`. Its tree equals the approved head's (`git diff --quiet b232e15f 16b50a0`). |

- **Before merging:** `origin/main` at `fdf63f6`, `origin/signals-radio-rc` at `b232e15f` (fetched).
- **Push:** 17:16:23 UTC (clock), fast-forward `fdf63f6..16b50a0`, no force. 44 files changed against main.
- **Pages:** the "pages build and deployment" run for `16b50a0` was observed `completed` / `success` at 17:17:29 UTC (`gh api` Actions query, polled every 15 s).

## 3. Live checks

### 3.1 Pinned verifier

- **Fetched and checked first (17:17:47.939 UTC):**
  - live manifest: HTTP 200, 25,342 B, sha256 `e9099b0c…200c`, equal to the pin;
  - live verifier: HTTP 200, 19,823 B, sha256 `aa4a1eb8…0508`, equal to the pin.
- **The run:** the verifier text just fetched and hash-checked ran **unchanged and detached** (indirect eval) from a no-CSP page (the live manifest URL) in the browser pane on Chad's Mac, 17:17:47.943–17:18:49.728 UTC (the verifier's own clocks; 19:17:47–19:18:49 SAST).
- **Result:** **`manifest_ok` true, `manifest_error` null, checked 155, ok 155, bad none.** Every status was 200. **Pass.**
- **Report:** `reviews/evidence/2026-12-06-signals-radio-live-verify-report.json`, 32,669 B, sha256 `d5f2a9ad9a1a76d4882b2564991db0a060f969a585847f75db05046da54cb18d`. It was rebuilt from the manifest and the run's scalars, then verified **byte-identical** to the pane's own `JSON.stringify(report, null, 2)` (same length and sha256, computed in the page).

### 3.2 Focused live inspection

`reviews/evidence/2026-12-06-signals-radio-release/live-inspection.json` (2,247 B, sha256 `14d1bd08…0709`), 17:19:14–17:19:48 UTC, browser pane (Chrome engine).

- **Before Open:** `#radio` present and placed before `#gw`; the catalogue says "available: reference explanation (no receiver measurements)"; the three static tables are present (5, 6 and 2 rows); no `signals-radio` request and no module; the view is empty; the status reads "Not loaded. The text and tables say the same without it."
- **On Open:** exactly one request, `signals-radio.js?v=202612061400` (SRI-pinned load succeeded); six figures, each with the caption "Illustrative diagram from cited technical references; not a measurement."; status "Shown: six illustrative diagrams. No measurements."; figure SVG min-width 600 px. The seventh SVG element is the zero-size defs holding the arrow marker. No standalone hex message in any text node; no ionosphere request.
- **Ionosphere still disabled (17:19:42 UTC):** `signals-iono.js`, `assets/signals/ionosphere/` and the WebP path all 404; no ionosphere section, link, "ionogram" text or request; catalogue still "ionosphere not yet assessed".

### 3.3 Hub (read only)

`/status` (its `now` 17:19:48.324 UTC): `collector_version` 0.6.25. The five carried layers are not ok: opensky-bbox, history:drifter-fixes, firms:recovery down; drifters down HTTP 500; ships now reads **down** (earlier reads in this thread said degraded). Same five carried observations, not investigated, nothing changed.

## 4. Records closed out

- **REGISTER:** the §11 entry's status now says live, with the merge, the approved head and the verifier result.
- **Checklist:** rev 79, H7 done; programme row 11 live.
- **STATUS:** entry added.
- **Rollback reference:** the §12B manifest (154 paths) and verifier are superseded by the §11 manifest (155). To roll back, revert merge `16b50a0` (`git revert -m 1 16b50a0 && git push origin main`) under a fresh decision by Chad; the 12B manifest (`reviews/evidence/2026-12-05-signals-gw-rc-manifest.json`) and its verifier are then back in force, run unchanged.

## 5. Carried limits

- **Not tested:** Safari, real phones, screen readers, real bfcache and slow real networks.
- **Not measured:** transfer sizes.
- **Scope:** receiver-data extension deferred (no Pi collection, no measured charts). Ionosphere disabled pending providers. §12A not assessed. G8 wording fix and the five hub observations separate and uninvestigated.

## 6. Close-out (6 Dec 2026)

### 6.1 Identity: approved, payload, merged, deployed

| Role | Commit | Link |
|---|---|---|
| Reviewed by GPT (RC review PASS) | `b232e15f020c5f44eb8ac10514695b235efd7bb2` | Same commit as approved |
| Approved (Chad's Approve line) | `b232e15f020c5f44eb8ac10514695b235efd7bb2` | Child of manifest commit `6890941`, which is a child of payload `df7da73` |
| Payload (manifest candidate; served bytes) | `df7da73ddf3c7da2b98cb1336d13a3abd964c6e9` | Served files identical to preview `2e6b778` (GPT preview PASS) |
| Merged | `16b50a0dfaa0efa9fb07f5236654a9df449ae9c7` | Tree equals `b232e15f`'s |
| Deployed | `16b50a0`, then records-only `2fee51d`, `9262740`, `704efec` and the close-out commit | All 155 served paths keep the payload's bytes (verifier §3.1; settle check 17:21:59 UTC on `2fee51d`) |

### 6.2 Attribution
- **GPT** independently reviewed the assessment (rev 2 REVISE, rev 3 PASS), the preview (PASS) and the RC (PASS). All four reviews and their four zips are filed byte-identical to GPT's originals in `~/Documents/ChatGPT/Mother Earth/` (re-checked 6 Dec at close-out, 8/8).
- **Claude** ran the live verifier (§3.1) and the focused live checks (§3.2, §3.3). **No GPT independent §11 live smoke occurred.**

### 6.3 Cleanup and exceptions
The handover §10 has the counts and reasons:
- **Deleted on the Mac:** 14 files, 577,145 B (two staged folders), each matched to a committed blob first.
- **Kept:** `_sync-preserved` (103 unique files, 6,428,675 B) and three Downloads files: the Watkins signed copy, which has a kept duplicate but is Chad's signed document, and two soil source files with no other local copy.
- **Container scratch removed:** 20,259 files, 929,959,090 B.
- **Project:** 4 superseded docs removed.
- **Branches** `signals-radio-assess` (`0f4d9b5…`), `signals-radio-ui` (`ced00c5…`) and `signals-radio-rc` (`b232e15f…`) are **not deleted**. Each tip is an ancestor of main (0 commits ahead).
  - The container push-delete failed with HTTP 403.
  - The API ref delete was refused by the session's safety check ("Reason: [Undermining Oversight]").
  - No workaround was tried. Chad can delete them manually.

### 6.4 Hub and rollback
- **Hub:** 0.6.25, read only. Five observations, separate and uninvestigated; ships' latest observed state is down.
- **Rollback, page only, on Chad's decision:** `git revert -m 1 16b50a0 && git push origin main`. The 12B manifest and verifier are then back in force.
