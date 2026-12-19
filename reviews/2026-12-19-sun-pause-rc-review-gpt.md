# Sun pause — independent GPT release-candidate review

**Verdict: PASS for Chad's exact-candidate production decision.** No further revision requested. This report does not approve, merge or deploy the candidate. Device smoke and Sun programme close-out remain open.

19 December 2026, Africa/Johannesburg. Remote branch **`sun-pause-rc`**, exact head **`7e4e36ea991ad14067b0c7af1b51700b1016bad5`**. Passed preview/served candidate **`ef83ebe40aefbf1b6bbcb611c72cdce98e1a5b03`** is an ancestor; remote main remains **`e3fc3b51eb01afef7a30ce0c4306764253b9d447`**. Packet read directly from `/Users/chadobie/Documents/Mother Earth/_review/sun-pause-rc/`.

## Exact scope and pins

All **208 served git blobs** at the RC head are identical to the passed preview. Only records under `docs/` and `reviews/` differ since that preview. Against current main, the served changes are exactly **`sun.html` and `sunglobe.js`**, with no added/removed path. `phase1/worker.js` and the manifest generator are unchanged against main. No Moon served file changes.

| Pin | Bytes | SHA-256 |
|---|---:|---|
| `reviews/evidence/2026-12-19-sun-pause-rc-manifest.json` | 34,179 | `e7c2547e8b5376ad3e717ca13a7b56227451a7bc6002d5b0cfcd8ab202682927` |
| `reviews/evidence/2026-12-19-sun-pause-rc-live-verify.js` | 25,853 | `b1f62851abc27118987b38f4d113a21982f312be9b2a699182b12a5b7315fd4a` |

The manifest correctly identifies `ef83ebe4…` as its served candidate; Chad's approval names the enclosing **RC head `7e4e36ea…`**. These are compatible identities because every served blob is equal. The manifest's base is the in-force 208-path Sun viewer manifest, SHA-256 `6800446f515242d50582b38038774eda22538c6bdea7ac83a3526750e6fbff0c`. New pins are prospective until an approved release; nothing here changes which release is currently in force.

`sunglobe.js` remains **33,594 B, +1,449 B**, within Chad's accepted +1,450 B / 33,595 B maximum. `sun.html` remains **17,531 B, +0 B**, with only its preview's module-cache-key change against main. Every other served path remains unchanged. Accepted remaining allowances stay in force.

## Fresh independent checks

- All **11 packet checksums** pass. The manifest, verifier, RC record and six RC evidence files match their blobs in the fetched RC tree. The supplied served patch matches the actual git diff.
- GPT's rev 3 review and evidence zip are filed **byte-for-byte unchanged**. All **30** entries in that previous evidence manifest verify.
- An isolated **served-file snapshot**, 208 files / **24,369,819 B**, was assembled from actual local bytes. Each file independently matches both its RC git blob and the new manifest's length/SHA-256. The two changed files were obtained from the fetched RC; the other 206 came from the Mac mirror and were individually bound to the RC tree. This is a verified served snapshot, not a claim of exporting every repository record.
- The generator's root-file/asset-directory discovery was checked against the complete RC tree; no discoverable served path was omitted by that snapshot. Running the unchanged generator's `--check` returns **`equal: 208 paths; added 0, changed 2, removed 0`**.
- In a second isolated directory, the unchanged generator reproduced the **complete manifest and verifier byte-for-byte**, including description, candidate identity and hashes. Its existing `--check` validates file/change rows; the independent regeneration additionally establishes the complete pin bytes.
- The exact pinned verifier body was run in a **Node VM against an isolated local HTTP server**, changing its `SITE` constant alone. Embedded expected rows equal the new manifest. The server allows only the manifest and named served paths; this test makes no production requests.

| Fresh GPT verifier case | Manifest pin | Served result |
|---|---|---|
| Normal | Pass | **208/208**, no bad paths |
| Alter `sun.html` response | Pass | **207/208**, only `sun.html` fails |
| Alter `sunglobe.js` response | Pass | **207/208**, only `sunglobe.js` fails |
| Alter manifest response | **Fails** | 208/208 files; manifest failure still rejects the overall verification |
| Restore | Pass | **208/208**, no bad paths |

This fresh verifier test supports integrity and failure detection; it is **not** a browser rendering, browser-cache or live-site test. A successful release check requires **both** `manifest_ok: true` and all 208 paths passing.

## Attributed and reused evidence

Claude's exact-RC browser-cache JSON and log agree on **17 passed, 0 failed**. Candidate cases A–E fetch/run the new module and record zero hidden frames. Old-key negative control N and still-cached-old-page case F each record **120 hidden frames**, showing the old module is retained there. The latter is an explicitly tested existing cache state, not evidence that every already-open/cached page instantly upgrades. No fresh GPT browser-cache run is claimed.

Behavioural evidence is reused without pretending it ran again: rev 3 focused **46/0** and its three affected fault controls; remaining seven fault results and six regression suites from rev 2 as named in the prior review. Reuse is justified here by equality of all 208 served blobs with the passed preview. The uncaught Chromium `no-draw-wait` mutation remains a disclosed gap; its guard is retained. The no-IntersectionObserver fallback and pre-existing late-start sizing delay remain accepted limitations, not newly repaired capabilities.

The RC record correctly uses the committed rev 3 first-draw/canvas-unhide timings: **19.7/34.4 ms** viewer, **13.5/27.4 ms** scroll, **81.5/146.5 ms** late start. They meet the accepted desktop targets; unhide is not proof of screen paint or a universal device deadline. Timing was not freshly measured in this RC review.

Claude's private-material scan is attributed and bounded to its stated method. GPT additionally checked the packet RC record and six evidence text files for email/private-key markers and found none. This is not a comprehensive confidentiality scan of all history, binary assets or prior archives. The newly filed GPT archive is the unchanged reviewer-owned evidence already checked above.

## Release gate and remaining work

File this review and its evidence unchanged. Chad may now decide on production using the **exact RC head**, not a shortened preview identity. Suggested wording for **Chad to issue himself**, not approval from GPT:

> Approve: merge sun-pause-rc 7e4e36ea991ad14067b0c7af1b51700b1016bad5 into main for the Sun globe pausing release, including its reviewed records and harness repair. No hub deployment.

After an authorised release, confirm the deployed served set against the new manifest and run the pinned verifier unchanged on the site, requiring manifest success and 208/208. Record Pages/build identity, actual main and live results. The bounded device smoke still needs Chad's availability; it does not become complete through desktop evidence. Preserve carried qualifications and S14b history, close Sun only after the remaining agreed steps, then perform the records-only adoption of the same master backlog. B, C1, Unified Workspace and incoming spec candidates remain outside this release selection.

No production action, broad behavioural rerun, real phone/Safari/VoiceOver/background-tab check, or power/memory measurement was performed. The master backlog is updated in place to RC PASS/pending Chad, retaining 52 items.

Evidence: `SUN-PAUSE-RC-REVIEW-EVIDENCE-2026-12-19.zip`; expanded work at `reviewer/2026-12-19-sun-pause-rc-review/`. The archive includes audit/probe outputs and pins, not duplicate copies of all 24.37 MB of unchanged served assets; exact recovery identities and the full normal verifier rows are retained.
