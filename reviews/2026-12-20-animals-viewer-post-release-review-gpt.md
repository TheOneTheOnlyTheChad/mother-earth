# Mother Earth — Animals viewer post-release review

20 December 2026 · GPT independent review · **PASS. No rollback indicated. Proceed with the authorized records close-out.**

Release merge **`b31b86b7244fa605b5d697ca9da1d25e448818d6`**, approved RC **`289449623b4eb2233d18163d241ed58d58690d62`**, records/main head **`6d1d495eddafcc481904d08df3bfc4c7bcf4d5c1`**. Served candidate remains `7290e91935e1b90cc2d00c128a44780e4d78c1b0`.

## Release identity and owner gates

- Fresh remote main equals the reported records head. The merge parents are exactly the former main `00b9c778…` and the approved RC; the merge's entire tree equals the RC tree.
- Every change from the merge to the records head is under docs/reviews or STATUS. All **214 served Git blobs** and both pinned files equal the approved candidate.
- **7/7** packet checksum entries pass. Four are exact committed payloads; the packet brief, STATUS excerpt and identity listing are metadata. The STATUS excerpt occurs in committed STATUS.
- The exact-RC review and evidence zip are filed byte-identically; the zip's own manifest verifies **32/32**. The current master (61,933 B) was adopted unchanged.
- The release record §9 retains Chad's own exact-candidate Approve line and explicit Animals device/browser deferral verbatim. It covers real-phone touch/rotation, Safari/Firefox, screen reader, physical wheel/trackpad and true browser zoom, **untested, not passed**. The refreshed master below carries that decision into ME-014; no new device result is claimed.
- Claude records Pages run `50639362191` succeeding at 16:47:39 SAST. That Actions result is supplied release evidence; I did not independently open its Actions page. I independently observed the live release functioning afterward.

## Pinned live evidence — 214/214, with provenance kept explicit

In-force manifest: `reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json`, **214 paths**, SHA256 `3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68`.

In-force live verifier: `reviews/evidence/2026-12-20-animals-viewer-rc-live-verify.js`, **26,428 B**, SHA256 `5da628ca4b2399bc9d39aa14cd69ef212f2eff93ca025a02b98d0998b6a87f2d`.

Independently audited the retained per-file report:

- **214 results, 214 OK, every status 200, no bad paths, manifest true, no manifest error**;
- every path, byte count and SHA256 equals the pinned manifest, in the same order;
- report is 34,240 B, SHA256 `48a545114e1543fac95a714dbd3f73b207dad85103509fa5b0e4edc7cd7de507`;
- normalized path/bytes/SHA256 rows digest is `7b29f8227028111a422d8c660d90bfb9f1558631ed3d15cc09568960c2e68bb3`, matching the recorded inventory digest;
- UTC run timestamps correspond to 16:48:06–16:49:21 SAST, duration 75.163 seconds.

**Provenance:** the record explicitly says the retained JSON was reconstructed from pinned rows and the run metadata, and its hash equals the hash recorded in the page. The file/hash arithmetic is independently checked; GPT did not capture that original in-page hash. Keep this distinction rather than calling it an independently captured raw export. The original verifier execution and live-file fetches are Claude's reported browser run. This provenance qualification is not a release hold.

Rechecked the manifest tool on the identity-equivalent, completely enumerated served-policy export from the RC review: **equal: 214 paths; added 2, changed 1, removed 0**. No new full repository archive was needed. No new independent all-214 live fetch run is claimed.

## Fresh independent native Chrome functional smoke

Used the connected Mac Chrome browser through the available computer-use surface, with a temporary review tab. This was actual live-page interaction, not the container preview or a replay of Claude's results. Observed at **16:57:28–16:58:38 SAST**:

1. `animals.html` opened with six tiles and nothing activated. The census title moved from checking to its verified dated label, and the NASA backdrop line reported 19 December 2026 VIIRS NOAA-21 imagery.
2. Selecting zebra exposed the original switch and the full study reading while that switch remained off.
3. Pressing the original switch passed through loading to replay-ready, with the recorded first fix 25 October 2007 08:01:53 UTC and 13,045 recorded fixes disclosed.
4. Play changed to Pause and advanced the recorded time/slider. Pause returned to Play, with the later fix/time retained. The rendered globe imagery and marker were visually present.
5. `?design=full` restored the original page: zero tiles, no `anv-on`, panels in `an-stage`, and no host script or stylesheet tags. This is a DOM/visible-layout observation, not an independent full network trace.

Screenshot inspection was internal; no screenshot artifact was exported. The retained observation summary is derived from the tool transcript. This bounded desktop smoke does not resolve the deferred device/browser checks, performance, full accessibility, native bfcache or broad regression coverage.

## Close-out direction

The release is ready for the records close-out Chad already authorized after this PASS. GPT has not performed production, branch deletion or mirror edits.

- File this review/evidence unchanged and adopt the refreshed single master. ME-046 says released/post-release PASS awaiting final close-out; ME-014 now includes the actual Animals deferral. Do not mark device smoke passed.
- Complete final release/close-out records, START-HERE, PROJECT-INDEX, STATUS, current handover, preserve-first Mac mirror sync and matching Project pointers. The new handover must name the **214-path Animals pins** as in force, Tides **212-path** pins as rollback baseline, hub 0.6.26 as the recorded hub state, and all existing blocked/paused/untested work.
- At this check, all three Animals branches are ancestors of main and have **zero commits outside main**: `animals-layout-assessment` `eff29b6b`, `animals-viewer-preview` `ead1bb75`, `animals-viewer-rc` `28944962`. Recheck final heads/recoverability immediately before retiring precisely those refs. The other **13 heads remain**. Do not retire unrelated paused/unreleased endpoints.
- Clean only named Animals scratch/review packets after verifying durable Git/archive copies. Preserve unique README/checksum/identity metadata and originals, report real counts/bytes, keep `/tmp/code-sign`, and do not empty Trash or touch unrelated folders. No unmeasured whole-folder sweep.
- Return the final records head, branch inventory, pin/served comparison, synchronized paths/hashes and handover/opener. Then HOLD. No next backlog item is selected, and the new thread should orient/check/report/HOLD before Chad chooses one.

The NOAA XRS recheck remains raised/unselected, the organic-soil check is around 25 December, and ATAP is only after 15 January 2027 and drafted to Chad first. No such task or contact was started here.

## Scope and retained limits

Independent: Git/release-tree/packet/hash and live-report-row audit, exact previous-review filing, branch ancestry precheck, identity-equivalent manifest check, and fresh native desktop Chrome functional smoke. Claude's all-file live fetch/run remains attributed to him. No new full live verifier, real-phone/Safari/Firefox/screen-reader/wheel/zoom suite, native bfcache or performance test, hub deployment, provider enquiry or scientific-source study ran. Ordinary page loads requested the existing page assets/backdrop as part of the authorized smoke.

The preview's 134/0 and prior cache/tamper evidence remain reused with their stated bounds. Known F1–F7, legacy suite early stops and the unrelated tab-ui 13f failure are retained. The accepted feature is released; records close-out remains to be completed and verified. This report does not prematurely mark the branches retired or ME-046 fully closed.
