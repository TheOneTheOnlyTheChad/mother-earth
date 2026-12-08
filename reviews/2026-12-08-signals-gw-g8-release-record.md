# SIGNALS 12B G8 Open wording fix — release record

8 Dec 2026 · Claude. Times are UTC.

## Authority
- **Chad, verbatim:** "Approve: release the SIGNALS 12B G8 wording fix from `signals-gw-g8` at `3c2d884f03274a53c724eff9284f8cf3988b349b`, using the reviewed 158-path manifest and pinned verifier. Keep ionosphere disabled; no hub changes."
- Before merging, `git ls-remote` showed `signals-gw-g8` at `3c2d884` and main at `4429e5a`, both unchanged since the RC.
- GPT's review of this RC was not supplied to this thread. If Chad passes it on, it will be filed unchanged next to this record.

## Release
- **Merge `e73be9073eec753bea818f6bd7377430a7e6b0ff`** (`--no-ff`; parents `4429e5a`, `3c2d884`); tree identical to the RC head; pushed 03:33:09.
- **Deployment detected 03:34:15:** `signals.html` served 200, 84,493 B, `97428246…642e`. At 03:33:54 the old file (84,482 B, `382baf92…`) was still being served.

## Live checks — Claude's (no GPT live smoke). Evidence: `reviews/evidence/2026-12-08-signals-gw-g8-release/live-checks.json`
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

## Rollback
`git revert -m 1 e73be90` returns main to the §12A manifest and its verifier (`reviews/evidence/2026-12-07-signals-radioastro-rc-*`).

## Next
- G8 is closed.
- The Signals programme close-out is the next step. Chad's go covers it ("you can go ahead": G8, then the close-out).
- Ionosphere stays disabled pending SANSA. The five hub observations and the OpenSky pause stand.
