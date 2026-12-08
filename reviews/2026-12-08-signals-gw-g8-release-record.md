# SIGNALS 12B G8 Open wording fix — release record

8 Dec 2026 · Claude. Times are UTC; add 2 h for SAST (merge pushed 05:33:09 SAST; verifier 05:34:21–05:35:12 SAST; hub read 05:35:33 SAST).

## Authority
- **Chad, verbatim:** "Approve: release the SIGNALS 12B G8 wording fix from `signals-gw-g8` at `3c2d884f03274a53c724eff9284f8cf3988b349b`, using the reviewed 158-path manifest and pinned verifier. Keep ionosphere disabled; no hub changes."
- Before merging, `git ls-remote` showed `signals-gw-g8` at `3c2d884` and main at `4429e5a`, both unchanged since the RC.
- GPT's review of this RC was not supplied when this record was first written (03:37 UTC); it existed on the Mac (written 05:05 SAST). **Filed 8 Dec, unchanged:** `reviews/2026-12-08-signals-gw-g8-rc-review-gpt.md` (7,341 B, sha256 `25f774aaef82a722178bab3bbb9bf615932e48f565e9dd88e44f5c6c751a66e3`) — **PASS, 54/54; one RC review sufficient, no separate preview step**; evidence `reviews/evidence/2026-12-08-signals-gw-g8-rc-review-gpt/SIGNALS-12B-G8-RC-REVIEW-EVIDENCE-2026-12-08.zip` (124,775 B, `a7872a29fe480fb749a95c5d129ba7230d23671410c0646097472441ebf63b2c`; its MANIFEST 28/28). Hashes equal to the Mac originals, which are kept.

## Release
- **Merge `e73be9073eec753bea818f6bd7377430a7e6b0ff`** (`--no-ff`; parents `4429e5a`, `3c2d884`); tree identical to the RC head; pushed 03:33:09.
- **Deployment detected 03:34:15:** `signals.html` served 200, 84,493 B, `97428246…642e`. At 03:33:54 the old file (84,482 B, `382baf92…`) was still being served.

## Live checks — Claude's (GPT's separate focused live smoke is in the next section). Evidence: `reviews/evidence/2026-12-08-signals-gw-g8-release/live-checks.json`
- **Pinned verifier.** Fetched from the live site and hash-checked against the committed copy (`64705db3…9d6a`), after the live manifest sha (`844683cb…0100`). Then run unchanged and detached: **`manifest_ok` true, 158/158**, 03:34:21–03:35:12. **Passes.** This manifest and its verifier are now in force; the §12A set is history.
- **12B functional check (03:35:27).**
  - Before Open, the button reads "Show the detector data (about 43 KB)". The status reads "…the first time also loads this section's code (about 30 KB), so about 73 KB in all. …".
  - Open made exactly four requests: module 30,456 B, grids 9,639 B and 9,252 B, data 24,031 B. That is 73,378 B in total, matching the stated sizes.
  - Status after loading: "Loaded: GW150914 … Historical data, not live."
- **Ionosphere still disabled.** `signals-iono.js`, `assets/signals/ionosphere/` and the WebP path all return 404. There is no ionosphere element and no "ionogram" text on the page.
- **Hub `/status`, read only (03:35:33).**
  - `collector_version` 0.6.25.
  - Not OK: opensky-bbox, history:drifter-fixes, firms:recovery and ships, all down.
  - All four are within the five carried observations. At this read, drifters is OK and ships shows down rather than degraded.
  - Not investigated; nothing changed.

## GPT's independent live functional smoke (added 8 Dec, after this record was first written)
- **PASS for the focused live functional check; no rollback recommended; close-out can proceed.** Filed unchanged: `reviews/2026-12-08-signals-gw-g8-live-smoke-gpt.md` (5,694 B, sha256 `44dba17d26d78f20ecd8c7b8c78d20f227685b1c37efa9a0853d2b8bd7eae42b`); evidence `reviews/evidence/2026-12-08-signals-gw-g8-live-smoke-gpt/SIGNALS-G8-LIVE-SMOKE-EVIDENCE-2026-12-08.zip` (4,318 B, `749643065b23704de4225918932a0a37638edc01d227b28c0ae1ee5652c9e56c`; its MANIFEST 3/3). Report written 05:47 SAST (03:47 UTC) by its file time.
- GPT observed independently in a fresh in-app browser tab: the new button and status wording; no 12B assets before Open; after Open, the loaded status and the four expected 12B resources (no audio); both detector panels and the spectrogram rendering; keyboard and whitened readouts updating; no browser errors; no ionosphere section or ionogram viewer.
- Scope as GPT states it: a desktop functional smoke, not a full Signals regression. GPT did **not** rerun the 158-file verification, measure transferred bytes or repeat the three ionosphere URL probes, and its own native HTTP hash attempt could not resolve the host (an access failure, recorded in its `live-pin-checks.json`).
- The full **158/158 verifier, the four-request byte measurement, the ionosphere 404 probes and the hub read remain Claude's**, as above. No GPT live smoke is claimed for §11 or §12A (none was run).

## Rollback
`git revert -m 1 e73be90` returns main to the §12A manifest and its verifier (`reviews/evidence/2026-12-07-signals-radioastro-rc-*`).

## Next
- G8 is closed.
- The Signals programme close-out is the next step. Chad's go covers it ("you can go ahead": G8, then the close-out). **Done 8 Dec:** `reviews/2026-12-08-signals-programme-closeout.md`; no next programme selected.
- Ionosphere stays disabled pending SANSA. The five hub observations and the OpenSky pause stand.
