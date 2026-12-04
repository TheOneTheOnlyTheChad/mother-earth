# SIGNALS section 7 (Infrasound): release record

4 Dec 2026 · Claude · page only, hub untouched.

## 1. Approval

Chad, verbatim: "Approve: release SIGNALS section 7 (Infrasound) from signals-infrasound-rc at 3304c7fa9c2f76e3e0d6403dc45d2455563ed2fa — payload 88b368b, 142-path manifest 4be38879…8d2b, pinned verifier 26b4634f…3197. Merge to main without force-push, deploy via Pages, run the pinned verifier unchanged and require manifest_ok true and 142/142, inspect the live section and save the evidence." **Used up by this release.**

## 2. Identity

| Role | Commit |
|---|---|
| GPT-passed payload (preview r1) | `88b368b7db1f04ca55cef677f982a9716b9fb45b` |
| GPT-passed RC | `1051ae12568c692f4778a4d75e87673bb906ffa6` |
| Chad-approved head (records-only) | `3304c7fa9c2f76e3e0d6403dc45d2455563ed2fa` |
| Release merge (deployed) | `75b27ddcea68570ea773941d76fae91e84c418d3`, `--no-ff`, parents `62bef71` (main, confirmed by `ls-remote` just before) and `3304c7f`; commit time 13:31:08 UTC; pushed 13:31:18 UTC (clock), fast-forward `62bef71..75b27dd`, no force |

- Merge tree `e283ed6f2d88a083becdaa84dafced42455b51d3` = the approved head's tree (checked before the push).
- All 142 manifest paths at the merge are byte-identical to the payload `88b368b` and to the manifest (checked before the push).
- GitHub Pages "pages build and deployment" run #1306 for `75b27dd`: **success**, created 13:31:19, completed 13:32:21 UTC (GitHub API via `gh`).
- Page only. **Hub untouched** (no Cloudflare action).

## 3. Live served-file check

- Verifier fetched from the live site and sha-checked in the page: 18,379 B, sha256 `26b4634fee94438b74385c24bd43d383f9ec2247515af1b10ed6110b758b3197` (= pinned).
- Run **unchanged**, detached, from the live manifest URL (no CSP): **13:32:38.603–13:33:30.919 UTC: `manifest_ok` true (manifest sha256 `4be38879…8d2b`), checked 142, ok 142, bad none**; every result status 200 and ok true.
- Report `reviews/evidence/2026-12-04-signals-infrasound-live-verify-report.json`, 29,959 B, sha256 `045387cdf83acedbdbe291179ee88f419055ad0ba9ced6b2d3ebe790880f5926`: **rebuilt from the manifest and the run's scalars, then verified byte-identical** (length and SHA-256) to the pane's own `JSON.stringify(report, null, 2)`. Not a direct browser export, not an unverified reconstruction.

## 4. Live functional inspection (`reviews/evidence/2026-12-04-signals-infrasound-release/live-inspection.json`)

13:33:51–13:34:10 UTC, browser pane: catalogue entry 7 live; **nothing fetched before Open**; on Open exactly the module (17,652 B decoded, 7,366 B transferred) and the data file (1,742 B decoded, 983 B transferred); states line 10 / 134 / 0 of 144; **default readout the published entry** (15 Feb 2013 07:00–07:30 UTC, window 63: 54.8° north-east, spread 1.7°, 0.066 Hz, 15 s, 331 m/s, 585 s, 5/5, Q 0.94, Chelyabinsk attribution with Hupe et al. 2022); Home gives window 1 and End window 144, both "No detection in this band"; no audio or video element; **synthetic** `pagehide` released the panel ("Released when you left the page…", Open back) and reopening returned to window 63; Sources `#signals-infrasound` live with DOI, CC BY 4.0, Hupe citation and data hash line. No screenshot saved (the cloud workspace cannot reach github.io).

## 5. Attribution and reviews

- **Claude** built, tested, recorded, merged, sha-checked the live verifier, ran it unchanged (manifest_ok true, 142/142) and inspected the section live.
- **GPT** reviewed the assessment (rev 1 REVISE, rev 2 PASS, rev 2.1 tidy), the preview (REVISE R1; r1 PASS) and the RC (PASS for `1051ae1`, C1/C2 tidies applied), reproduced the manifest and verifier byte-identically and ran the verifier's mechanics offline. GPT has not inspected section 7 live (optional).
- **Chad** accepted D1–D11, P1 (module ≤ 18,000 B, first open ≤ 20,000 B) and the static growth (+10,607 B), and gave the Approve line above.

## 6. Carried

- Real phones, Safari/second engine, screen readers, real bfcache, slow networks, hardware: deferred. Keys and leaving were checked here with synthetic events only.
- Science limits as in Sources and REGISTER: amplitude excluded (157/1,029 implausible rows), the file-specific `num` order, the paper's mean-period discrepancy, provider-rounded coordinates; direction is arrival direction, not source location.
- `signals-animals-ui` 19b historical whole-page gate: disclosed failure; no Animals pin extension.
- BGR freshness: header equality only (RC packet §3); recheck at the REGISTER cadence.

## 7. Rollback

`git revert -m 1 75b27dd`, on Chad's authority, reviewed against later main; then verify against the section 8 manifest (139 paths, `e94e0791…70b3`) with its verifier `…-schumann-rc-live-verify.js` (`f52d15db…8929`).

## 8. Close-out (4 Dec 2026)

- **Identity.** All 142 served paths are the same git blob at the payload `88b368b`, RC `1051ae1`, approved head `3304c7f`, release merge `75b27dd` and release-records commit `c747491` (checked in git). The close-out commit (the one that adds this section) changes records only; its served paths are checked after it is pushed and the result is recorded in STATUS.
- **Live settle check (Claude), 13:42:17–13:42:19 UTC:** the live manifest returned 200 and its sha256 equals `4be38879…8d2b`. The five files this release added or changed (`signals-infrasound.js`, `assets/signals/infrasound/SOURCE.json`, `assets/signals/infrasound/is26-2013-02-14-16-maw.json`, `signals.html`, `sources.html`) each returned 200 with the manifest's bytes and sha256. The full 142-path sweep (§3) is reused per GPT's close-out note, not repeated.
- **Hub: 0.6.25, untouched.** Read 13:42:06 UTC (`/status` `collector_version`).
- **GPT close-out note** (relayed by Chad in chat; no file): it confirms the identity above. **Attribution:** Claude ran the live pinned-verifier sweep and the bounded live inspection. GPT independently checked the RC's local payload and the verifier's mechanics offline. **No independent GPT live smoke was performed** (checklist I9, optional). GPT's next proposal is recorded in the handover.
- **Branches:** `signals-infrasound-ui` (`ea41743`) and `signals-infrasound-rc` (`3304c7f`) were confirmed in main on full history (0 ahead) and deleted on GitHub (branches page) and locally. `git ls-remote` shows neither.
- **Carried, not resolved:**
  - Real phones, Safari or a second engine, screen readers, real bfcache, slow real networks and hardware were not tested. Keys and leaving were checked with synthetic events only, in the suite and live.
  - Science and source limits:
    - Amplitude is excluded (implausible in 157 of 1,029 rows).
    - The `num` order is file-specific (the file attribute is followed; the paper's prose reverses it).
    - The paper's mean-period figure disagrees with the data.
    - Coordinates are as rounded by the provider.
    - Direction is arrival direction, not source location.
    - The BGR freshness check rests on header equality only.
  - `signals-animals-ui` 19b is a historical whole-page size gate (+10,607 B for this section). It is a disclosed failure; no Animals pin was extended.
  - GPT could not rerun the headless browser suites. UI 122/122, the break results (10 rerun, 25 reused of 35), builder 145/145 and the shared-suite results are Claude's evidence.
  - The three hub jobs reported "down" stay separate and uninvestigated: opensky-bbox (31 Oct), history:drifter-fixes (3 Dec 22:08 SAST) and firms:recovery (4 Dec 06:00 SAST).
