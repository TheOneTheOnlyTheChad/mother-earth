# Moon 12b (one pass of LOLA laser returns) — released: record

30 Nov 2026, 05:42–05:48 UTC (07:42–07:48 SAST; clock readings from the push and the browser pane) · Claude · **page only; no hub deployment, no acquisition.** 12c stays queued.

## Authority
- **GPT's release review:** PASS for exactly `f7584e54741021845d39663cec4b44b7685e89f7`, with the startup-picking limitation carried. Filed unchanged as `reviews/2026-11-30-moon-lolapts-release-rc-gpt-review.md` (sha256 `ed51c97bfbe48a3e612c829ebb8f127c8a03d32b02e7d6c313545639fb55c491`, equal to the Mac copy `MOON-12B-LOLAPTS-RELEASE-RC-REVIEW-2026-11-30.md`).
- **Chad's Approve line (his own message):** "Approve: release Moon 12b LOLA detector returns from moon-lolapts-ui at f7584e54741021845d39663cec4b44b7685e89f7 to main, page only; no hub deployment."

## Merge
- **Main reconciled first.** Main was at `148045a`. Since the candidate's base `32ba17a` it held only my RC records commits (packet, logs, checklist, STATUS, HANDOVER, the fix-record correction), with no served file.
- **Merge:** `3685c6ffbef5e2ec5397babe2d16a87793c9b41d` (`--no-ff` of `f7584e5`), pushed at 05:42:30 UTC (clock reading right after the push).
- **Before pushing:**
  - `git diff f7584e5 3685c6f` lists only those six records files;
  - the served files (`moon.html`, `moonpts.js`, `moonglobe.js`, `moonsci.css`, `sources.html`, `assets/`) are identical to `f7584e5`;
  - `served_manifest.mjs --check` on the merge tree: 61 files match.
- **Rollback:** `git revert -m 1 3685c6f`.

## Served check (expected list taken from the reviewed manifest itself)
- **Manifest:** `reviews/evidence/2026-11-30-moon-lolapts-manifest.json`, read from the reviewed commit `f7584e5`, sha256 `dec135c95ff83e3eef6270111cea82779041bbd6de582ac94d047b8f1a06dacd`. The browser script was generated from that file's 61 entries.
- **Live manifest:** fetched from the live site first (05:43:35 UTC, 9,122 B). Its sha256 equals the reviewed one.
- **Result:** run in the browser pane, no-store with a cache-busting query, finished 05:44:49 UTC: **61 of 61 match** (status, bytes and sha256); none bad.

## Live functional check (browser pane, fresh load of `moon.html`, pane displayed)
- **Intro settled first:** the check waited until globe.gl's intro had started and finished (globe group visible, rotation 0, scale 1), as GPT asked. That took 707 ms after the check began, then a 300 ms pause.
- **Off by default:**
  - the button reads "Show one pass of laser returns (LOLA, 4 Aug 2013)", not pressed, and enabled;
  - the legend and readout are hidden;
  - **no return-file request** (0 resource entries matching `lolapts2`);
  - served keys `moonsci.css?v=202612300400`, `moonglobe.js?v=202612291900`, `moonpts.js?v=202612300400`;
  - two Details links to `sources.html#moonlolapts`.
- **First use:**
  - **exactly one request**, for `lolapts2-132161507-s28-R1.bin.gz` (81,554 B body);
  - shown after 465 ms (load 439 ms, apply 22 ms; one observation);
  - 131 sets owned and drawn, one click subscription added (two in all);
  - the camera, "Lit as now" state and globe picture were unchanged by opening;
  - the legend was shown.
- **Turn to the 2013 pass:** the view moved to 73.33°S, 112.68°W.
- **Real click on a marker** (pane mouse click at the globe centre):
  - it selected the frame at 16:32:44 UTC (frame 1040 of 2070), 5 of 5 returns, with detector 3 marked;
  - all five lines equal my own decode of the reviewed file. Detector heights are −3,281, −3,285, −3,281, −3,279 and −3,283 m; each cell is −3,279 m; the differences are −2, −6, −2, 0 and −4 m;
  - the decoded time is 16:32:44.37 UTC.
- **Stepping:**
  - Next frame went to 16:32:45 UTC (frame 1041);
  - Next return moved the marked return from 0 to 1;
  - Previous frame went back to the 16:32:44 frame.
- **Coexistence:**
  - with the LRO path on, the both-dates note appeared within about 50 ms of the button press, and it hid when the path went off;
  - height on with the returns shown kept all 131 sets;
  - screenshot `reviews/evidence/2026-11-30-moon-lolapts-live-height.jpg` shows the height map, the LRO path and the pass.
- **Closing:**
  - state off, nothing drawn, unsubscribed (one subscription left), nothing of ours left in the globe's particle data;
  - readout `display: none`, legend hidden;
  - after about 0.9 s the owned objects were 0, and every object made had been freed.
- **Cached reopening:** shown with 131 sets and subscribed again, with **no new request**.
- **Details:** the live `sources.html` holds one `moonlolapts` section, its shortcut, and the not-footprint and asynchronous-cleanup wording.
- **End state:** returns, LRO path and height all off; one subscription.

## Carried, not resolved
- **Startup picking:** during globe.gl's roughly 1.2 s intro spin, picking by screen coordinates may be offset. It is not gated and not measured, and must not be declared verified. A later focused change could gate picking until the intro ends; that would be separate work.
- **moon-lit:** the picture-difference checks were intermittent in the test environment (G10 and G15 failed on main and on an earlier candidate tree; 138/0 on the final tree). The cause is not established.

## Not verified
A real phone, Safari, a screen reader, hardware rendering, device performance. Timings are single observations from the pane.
