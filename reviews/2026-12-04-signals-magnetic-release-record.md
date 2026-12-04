# SIGNALS section 9 (magnetic field): release record

4 Dec 2026 · Claude · page only, no hub. Times are UTC clock readings, or labelled commit times (SAST = UTC + 2).

## 1. Approval

Chad, verbatim:

> Approve: release `signals-magnetic-rc` at `1808aebef8b809383fc4c1df3e8f54acc28fed2e`. File GPT's review and evidence unchanged. Merge and deploy, then run the pinned checker unchanged, requiring `manifest_ok: true` and 145/145, inspect the live magnetic section and save the evidence. No hub change or source download. Apply GPT's small timestamp tidy during records close-out.

This line is used up by this release.

**GPT's RC review:** PASS, no blocking revision. Filed unchanged:
- `reviews/2026-12-04-signals-magnetic-release-rc-review-gpt.md`, sha256 `5f226e6196e233479f18798b1d9d30951142f90f6e25dcc19b3fe2f74e1d4cb2`;
- zip `reviews/evidence/2026-12-04-signals-magnetic-release-rc-review-gpt/SIGNALS-MAGNETIC-RELEASE-RC-REVIEW-EVIDENCE-2026-12-04.zip`, sha256 `1d6a4a80cd1e6eab5f3f02b9cc89c7be81cf9e3bd734df9a521b87df93010c56`;
- both equal to the Mac copies; 23/23 MANIFEST entries OK.

## 2. Identity

| Role | Commit |
|---|---|
| Passed preview | `f07694e29badb2c127d2b0a0f337c373c1223c19` |
| Payload (served bytes; manifest candidate) | `da51e97a4d0ac1e601a4ea329d4db530f1400a7b` |
| Approved RC head | `1808aebef8b809383fc4c1df3e8f54acc28fed2e` (tree `513f58c317a92814a201d3c9665bb8e59a564a8d`) |
| **Release merge** | **`73d4b11caae01af0e8e701a822b75fe05629c8dc`**, `--no-ff`, parents `98aaa27` (main, confirmed by `ls-remote`) and `1808aeb`. **Tree `513f58c3…` = the approved head's tree.** Commit time 17:56:02 UTC. Pushed 17:56:10 UTC (clock) as a fast-forward `98aaa27..73d4b11`, no force. |
| Pages | "pages build and deployment" #1313 for `73d4b11`: success, created 17:56:12, completed 17:58:15 UTC (`gh api`). |

## 3. Live checks

**Pinned verifier.** Live manifest fetched in the pane and checked: 23,824 B, sha256 `3eef34aa…c8a4` (pin). Verifier fetched and checked: sha256 `71894156…0935` (pin), 18,712 B. It was then run **unchanged and detached** from a no-CSP page (the live manifest URL), 17:58:47.974–17:59:43.572 UTC.

**Result:** **`manifest_ok` true, checked 145, ok 145, bad none.** Every status was 200. Pass.

**Report:** `reviews/evidence/2026-12-04-signals-magnetic-live-verify-report.json`, 30,585 B, sha256 `b05b865c2884f0d031240e88bff0afc34493ef2d84661e0fa07fe744d65cb2b8`. It was rebuilt from the manifest and the run's scalars, then verified **byte-identical** to the pane's own `JSON.stringify(report, null, 2)` (same length and sha256, computed in the page).

**Live inspection** (`reviews/evidence/2026-12-04-signals-magnetic-release/live-inspection.json`, 18:00:08.716–18:00:09.732 UTC):
- **Before Open:** no section 9 request; no module; catalogue entry 9 live; ionosphere marked not yet assessed; three-row static table; C1 wording present.
- **On Open:** exactly `signals-magnetic.js?v=202612041700` and `her-2024-05-10-12-min.json` are fetched. The state is ready, generation 1.
- **Default selection:** index 1591, and the readout is exactly "11 May 2024, 02:31 UTC (04:31 SAST), minute 1592 of 4320. X (north) 9224.9 nT; Y (east) −4877.0 nT; Z (down) −22880.3 nT. Lowest horizontal intensity (H, computed from X and Y) in this interval."
- **Panels:** three, each 120 px tall with 4,320 points. No audio or video element.
- **Keys:** Home goes to minute 1; End goes to 4,320, with the SAST date shown as 13 May; Page Down moves back one hour.
- **Leaving:** a synthetic `pagehide` releases the panel, and reopening returns to 1591.
- **Sources:** `#signals-magnetic` is live, with the C1 wording and CC BY-NC 4.0.
- **No screenshot saved:** the container cannot reach github.io.

**Hub:** 0.6.25, untouched. `/status` read at 18:00:22.503 UTC.

## 4. Record tidies and corrections (no payload, manifest or verifier byte affected)

- **GPT's timestamp tidy (applied):** the RC record's "17:10 UTC" for the preview PASS is now labelled as GPT's GitHub identity-observation time, not the time the review was completed.
- **Verifier size corrected:** the RC record gave the verifier as 18,626 B. That was the size of the discarded first write, which had a `/tmp` manifest path. The committed verifier is **18,712 B**. Its sha256 pin `71894156…0935` was always that file's, and it is what GPT reviewed and what ran live. GPT's RC review repeats 18,626 B and is filed unchanged. Corrected in the RC record and noted here.
- **STATUS:** this release entry; the 17:24 → 17:22:50 correction from the RC was already appended there.

## 5. Rollback

`git revert -m 1 73d4b11`, on Chad's authority and reviewed against later main. Then verify against the section 7 manifest: `reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json` (142 paths, `4be38879…8d2b`), with its verifier `…-infrasound-rc-live-verify.js` (`26b4634f…3197`).

## 6. Carried (not resolved)

- **Not tested:** real phones, Safari or a second engine, screen readers, real bfcache, slow real networks, hardware. Transfer sizes were not measured.
- **Source qualifications O1–O7:**
  - SANSA's archive terms are an unpublished interpretation;
  - the fourth column's origin;
  - minute alignment unstated;
  - coordinate differences between sources;
  - no DOI and the individual review record not verified;
  - the G5 context is external;
  - gap-free does not mean uninterrupted, and the Nyquist frequency is a ceiling.
- **Test debt:** `signals-animals-ui` 19b, the historical page-growth gate, at +7,814 B (disclosed, not raised); `smoke-fixes`; the two stale Animals tamper definitions.
- **No independent GPT live smoke** has been run (optional).
- **Recheck cadence (D10):** yearly and before any rebuild.
- **Scope:** the ionosphere stays a separate subchunk, not assessed.
- **Close-out on Chad's word:** branches, Mac copies, mirror and handover.

## 7. Close-out (4 Dec 2026)

- **Identity:** preview `f07694e` → payload `da51e97` → approved `1808aeb` → merge `73d4b11` (tree `513f58c3…` = `1808aeb`'s) → records `9ef7dbd` → this close-out commit (records only). The 145 served paths are the same git blobs at `da51e97`, `1808aeb`, `73d4b11` and `9ef7dbd` (checked per path against the manifest's list); this close-out commit's served paths are checked after the push (STATUS).
- **Settle check** after the `9ef7dbd` deploy (Pages #1314 success, completed 18:02:40 UTC): live manifest sha `3eef34aa…c8a4` and the 5 added or changed files (module, SOURCE, data, `signals.html`, `sources.html`) equal by bytes and sha256, 18:03:06.497–18:03:08.862 UTC.
- **Hub:** 0.6.25, untouched (read 18:00:22.503 UTC). The three hub observations stay separate and uninvestigated.
- **GPT's close-out note** (relayed by Chad in chat; no file): no blocking finding. It confirms the correct verifier size is 18,712 B, its original evidence zip contains that same file and hash, and its review prose repeated the wrong size; the filed review stays unchanged and this record carries the correction.
- **Branches:** `signals-magnetic-ui` (`f07694e`) and `signals-magnetic-rc` (`1808aeb`) confirmed in main on full history (non-shallow fetch, 0 commits ahead each), deleted on GitHub (branches page; `git push --delete` refused) and locally; `git ls-remote` shows neither.
- **Mac:** Downloads: the 4 HER files (1,131,953 B) removed after `cmp` against the retained `_source-data/signals-magnetic/` copies; retained set `SHA256SUMS` 4/4 OK after. `_review/`: the two section 9 packets removed (38 files, 5,303,674 B; 36 were git blobs; their 2 `INDEX.txt` files kept first in `_preserved/2026-12-04-signals-magnetic-review-packet-indexes/` with `SHA256SUMS.txt`). `_sync-preserved/`: 103 files checked against every git object; 0 byte-identical, all kept.
- **Project:** before 1,802,984 / 2,000,000 B. Removed (each read first and equal to git): the section 9 preview record and RC record. The handover Project copy is replaced in place. Size after: see STATUS.
- **Carried:** §6 above, unchanged.
