# Moon item 7 (LAMP) — released: record

28 Nov 2026, 17:32–17:36 UTC (19:32–19:36 SAST; clock readings) · Claude · **page only; no hub deployment, no acquisition.**

## Authority
- **GPT's release review:** PASS for exactly `83fff725b20ae764469e01b35638a101d95eb4b7`, page only, subject to Chad's own Approve line. Filed unchanged as `reviews/2026-11-28-moon-lamp-release-rc-gpt-review.md` (sha256 `1b58ecaf…3204`, equal to the Mac copy).
- **Chad's Approve line (his message):** "Approve: release Moon LAMP from moon-lamp-ui at 83fff725b20ae764469e01b35638a101d95eb4b7 to main, page only; no hub deployment."

## Merge
- **Reconciled main first.** Main was at `0bf795c`. Since the branch's last main merge (`eb3ae1c`) it held only the RC records commit (packet, logs, checklist, STATUS, HANDOVER), with no served file.
- **Merge:** `bc657d0cd1ab550092a8e202335d3b998ebf1239` (`--no-ff` of `83fff72`), pushed 17:32:08 UTC.
- **Before pushing:** all 56 manifest paths at the merge were byte-identical to the reviewed candidate (`git diff 83fff72 bc657d0` lists only the five records files). `served_manifest.mjs --check` passed on the merge tree.
- **Rollback:** `git revert -m 1 bc657d0`.

## Served check (expected list taken from the reviewed manifest itself)
- **Manifest:** `reviews/evidence/2026-11-28-moon-lamp-manifest.json` was read from the reviewed commit `83fff72`, sha256 `05d9d7958a588c3448d370940e2ee88d00dee51893fbd8dd21cfa86a444c3abc` (equal to GPT's). The fetch script was generated from that file's entries, not from a working-tree list.
- **Result:** run in the browser pane on the live site at 17:34:37 UTC, with no-store and a cache-busting query: **56 of 56 match** (bytes and sha256); none bad.
- **Keys:** the live page serves `moonsci.css?v=202612281200` and `moonsci.js?v=202612281200`.

## Live behaviour check (browser pane, fresh page load, `moon.html`)
- **Off by default:** legend and pole button hidden; **no request for the LAMP file before the button is pressed**.
  - Disclosed: the first page used for this check had already fetched the file during the served check, so it could not show this. A fresh load was used.
- **Entry:**
  - one request for the file; the layer commits; the legend shows "fixed scale 0.020 to 0.060";
  - "Lit as now", turned on beforehand, goes off while the map is shown;
  - decode 110 ms and draw 156 ms in the pane (indicative only, not a performance measurement).
- **Readouts:**
  - pole cell: 0.051, from 16 of 16 pixels;
  - centre of view after "Turn to the south pole" (85°S, 0°E): 0.040;
  - stored 20: the bottom-end wording; stored 60: the top-end wording;
  - an outlier cell reads its true stored value 1.247 with the top-end wording **and** the separate "archive values above 1" sentence;
  - S1 reads "only 7 of … 16 … a value needs at least 8 of the cell's 16 pixel slots"; S2 reads "no usable value";
  - the wedge (80.01°S, 0°) and north of 80°S read their own sentences;
  - the live grid counts 311,803 shown, 579 at or above 60 and 42 at or below 20;
  - colours: 19 and 20 take the first colour (8,48,107); 60 and 31,069 take orange (253,141,60).
- **Switching and cache:**
  - far-UV → neutron record keeps the saved lighting choice;
  - back to far-UV makes no new request (cached);
  - leaving restores "Lit as now" (on) and hides the legend.
- **Details:** two links to `sources.html#moonlamp`. The live Sources page has the section ("Moon far-ultraviolet albedo — LAMP on LRO …") and the shortcut.
- **Visual:** a pane screenshot shows the cap coloured at the pole at normal zoom, as in the RC screenshots.
- The layer was switched off at the end.

## Not verified
Real phone, Safari, a screen reader, hardware rendering and performance (as recorded in the RC packet and GPT's review).

## Follow-ups (not part of this release)
- **GPT's editorial note:** in a later Sources edit, write "included in the LAMP volume" instead of "copied into the LAMP volume" for the projection algebra, because provenance is not demonstrated. This needs its own small reviewed change; it does not alter the method.
- **Branch:** `moon-lamp-ui` is fully contained in main (merge `bc657d0`). It is deleted from the GitHub branches page after this record.
- **Next:** Moon item 8 (Mini-RF) is not started; Chad chooses. Sun/Parker still wait for the full Moon-spec close-out.
