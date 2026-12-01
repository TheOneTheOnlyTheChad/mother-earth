# Moon item 8 (Mini-RF) — released: record

29 Nov 2026, 05:00–05:04 UTC (07:00–07:04 SAST; clock readings) · Claude · **page only; no hub deployment, no acquisition.**

## Authority
- **GPT's release review:** PASS for exactly `0930fa74b3c5210eac4d2ed55af240b4eff9cd6a`, page only, "no further changes required", relayed by Chad in chat on 29 Nov. GPT could not copy the file into the Mac folder at first; Chad saved it later on 29 Nov. **Filed unchanged** as `reviews/2026-11-29-moon-minirf-release-rc-gpt-review.md` (sha256 `82a3e38b…396c83`, equal to the Mac copy `MOON-MINIRF-RELEASE-RC-REVIEW-2026-11-29.md`).
- **Chad's Approve line (his own message):** "Approve: release Moon Mini-RF from moon-minirf-ui at 0930fa74b3c5210eac4d2ed55af240b4eff9cd6a to main, page only; no hub deployment."
- Chad's earlier message quoted GPT's suggested line inside GPT's reply; that was not taken as approval. The release began only after his own line.
- One thread performs the release (this one); the thread that built the candidate stood down (Chad).

## Merge
- **Reconciled main first.** Main was at `fd3ed03`. Since the branch's last main merge (`94f4ecb`) it held only the RC records commit (packet, logs, checklist, STATUS, HANDOVER), with no served file.
- **Merge:** `ad0dff981ec73a53e03835b8895073b533565d4f` (`--no-ff` of `0930fa7`), pushed about 05:00 UTC (push completed before the 05:00:04 UTC clock reading).
- **Before pushing:** `git diff 0930fa7 ad0dff9` lists only the five records files; `served_manifest.mjs --check` passed on the merge tree ("moon minirf manifest: 57 files (39 root page files + 18 assets) match this tree").
- **Rollback:** `git revert -m 1 ad0dff9`.

## Served check (expected list taken from the reviewed manifest itself)
- **Manifest:** `reviews/evidence/2026-11-29-moon-minirf-manifest.json` read from the reviewed commit `0930fa7`, sha256 `2b7c5b8f5b1a9876f09fe7cedd1ea0b01c5182b7e43339917fe4064614be825a`. The fetch script was generated from that file's 57 entries.
- **Result:** run in the browser pane on the live site, no-store and a cache-busting query, finished 05:02:14 UTC: **57 of 57 match** (bytes and sha256); none bad.
- **Keys:** the live page serves `moonsci.js?v=202612282100`; the data file is requested as `assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz?v=1`.

## Live behaviour check (browser pane, fresh page load of `moon.html`)
- **Off by default:** the button reads "Show south-polar radar CPR (Mini-RF)", not pressed; legend, pole and centre buttons hidden; **no request for the Mini-RF file before the button** (0 resource entries).
- **Entry:** "Lit as now" was turned on first. Pressing the button made one request for the file; the layer committed; the legend shows the title "Radar polarization ratio near the south pole — Mini-RF, 12.6 cm (archived)", the "Measured" tag, the help text ending "Not an ice map. Grid spacing is about 948 m at the pole; fine positional error is not quantified.", the fixed scale 0.25 to 0.85 with its end ticks, and the clipped-end sentence (3,148 and 13,724 cells). "Lit as now" went off and was disabled while the map was shown.
- **Readout:** after "Turn to the south pole" and "Read radar CPR at centre": "82.00°S, 0.00°E (centre of view): circular polarization ratio (CPR) 0.62 … archive grid cell at sample 648, line 391, centred 82.00°S, 0.11°E. Rounded once to 0.01; the rounding is not the accuracy." Checked against the retained archive file: cell (S 648, L 391) holds 0.61793 → 0.62; its centre is 81.9974°S, 0.1117°E.
- **Switching and cache:** Mini-RF → far-UV (LAMP) switched layers in the shared controller; back to Mini-RF made **no second request** (one entry in total).
- **Exit:** switching off hid the legend and restored "Lit as now" (on, enabled).
- **Details:** two links to `sources.html#moonminirf`; the live Sources page has the section ("Moon radar polarization ratio — Mini-RF on LRO, south of 70°S …") and its shortcut, and the carried LAMP wording now reads "included in the LAMP volume" ("copied into" absent).
- Not repeated here: the full suites and breaks, which ran on the frozen candidate (RC packet `reviews/2026-11-29-moon-minirf-release-rc.md`).

## Not verified
Real phone, Safari, a screen reader, hardware rendering and performance (as recorded in the RC packet).

## Records
- REGISTER entry marked live; checklist rev 49 (item 8 done); STATUS and HANDOVER lines; branch `moon-minirf-ui` deleted after `git ls-remote` shows main contains it.
- Hub untouched (0.6.25).
