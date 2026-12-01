# Moon item 12a / P2 (V3.1 8 px/deg height) — released: record

29 Nov 2026, 13:40–13:46 UTC (15:40–15:46 SAST; clock readings) · Claude · **page only; no hub deployment, no acquisition.**

## Authority
- **GPT's release review:** PASS for exactly `1db31a8d2ea195e51efba9e55e3a7193d23a5eb3`. Filed unchanged as `reviews/2026-11-29-moon-lola8-release-rc-gpt-review.md` (sha256 `d8f1fe97…7897e7`, equal to the Mac copy `MOON-12A-LOLA8-RELEASE-RC-REVIEW-2026-11-29.md`).
- **Chad's Approve line (his own message):** "Approve: release Moon 12a P2 finer height from moon-lola8-ui at 1db31a8d2ea195e51efba9e55e3a7193d23a5eb3 to main, page only; no hub deployment."

## Merge
- **Reconciled main first.** Main was at `62bf798`. Since the candidate's base `62eae0c` it held only my RC records commit (packet, logs, checklist, STATUS, HANDOVER), with no served file.
- **Merge:** `33b5c3c6f566f7bbb6aba9c0f20969aaf325f4fc` (`--no-ff` of `1db31a8`), pushed 13:40:40 UTC (clock reading right after the push).
- **Before pushing:** `git diff 1db31a8 33b5c3c` lists only the five records files; `served_manifest.mjs --check` on the merge tree: "moon lola8 manifest: 59 files (39 root page files + 20 assets) match this tree".
- **Pages:** deployment "Release Moon 12a P2 finer height…" active by 13:42:24 UTC.
- **Rollback:** `git revert -m 1 33b5c3c`. That restores the V3.0 layer, whose files never left the repository.

## Served check (expected list taken from the reviewed manifest itself)
- **Manifest:** `reviews/evidence/2026-11-29-moon-lola8-manifest.json` read from the reviewed commit `1db31a8`, sha256 `a57bff95ed63d815e664a7a95e9625ee83bd39cc58bf72e9c013674f67df9e1e`. The page script was generated from that file's 59 entries.
- **Live manifest:** fetched from the live site and checked first: sha256 equal, and its entries equal the reviewed list.
- **Result:** run in the browser pane, no-store with a cache-busting query, finished 13:43:39 UTC: **59 of 59 match** (status, bytes and sha256); none bad.

## Live functional check (browser pane, fresh load of `moon.html`, tab in front)
- **Off by default:** the button reads "Show height (LOLA)", not pressed; legend hidden; **no height request** (0 resource entries matching `ldem`). Served keys: `moonglobe.js?v=202612291000`, `moonsci.js?v=202612291000`.
- **Entry:** "Lit as now" was turned on first. Pressing the height button made **exactly two requests**: `ldem8-v31-m-R1.i16.gz` (6,933,600 B body) and `ldem8-v31-colour-R1.png` (2,127,537 B body).
  - The layer committed in 1,525 ms on this machine; the page reports grid 1,502 ms and picture 654 ms (one run, observations only).
  - "Lit as now" switched off and its button disabled; the legend shows the V3.1 wording.
  - The globe material holds the 2880 × 1440 picture. It still held the 2048-wide Moon picture at the instant of commit; texture loading is asynchronous.
- **Named cells**, against the approved numeric file:
  - Tycho (43.3°S, 11.2°W) −2,800 m (row 1066, column 2790)
  - 0°, 0° −719 m
  - Copernicus (9.6°N, 20.1°W) −3,399 m
  - All equal. "Read height at centre" at Tycho: "43.30°S, 11.20°W (centre of view): −2,800 m relative to the 1,737.4 km reference sphere · value of the 0.125° cell containing this point (no interpolation)."
- **Appearance:** zoomed view at Tycho (`reviews/evidence/2026-11-29-moon-lola8-live-tycho.jpg`), as in the preview comparison.
- **Switching:** height → temperature (noon) → height made **no further height request** (still two entries); the 2880 × 1440 picture came back.
- **Exit:** switching height off returned the Moon picture, hid the legend and restored "Lit as now" (on, state on, shading uniform on, button enabled).
- **Details:** the Moon page links to `sources.html#moonheight`. The live Sources section is present with every key phrase (LDEM_16_FLOAT, V3.1, 0.125° cell, not a measure of accuracy, counts unused, neither more accurate, not re-examined for V3.1, both sizes) and its shortcut.
- **Not forced live:** the texture-limit refusal (covered by the suite and its break).

## Not verified
A real phone, Safari, a screen reader, hardware rendering, allocation and peak memory, device performance. `maxTextureSize` is a dimension limit, not proof that memory is available. Timings are single observations.

## Records
- REGISTER: the V3.1 entry is marked live and the V3.0 entry marked superseded on the page, with its files kept.
- Checklist rev 57 (12a released and closed); START-HERE live line and lessons; STATUS and HANDOVER.
- Branch `moon-lola8-ui` deleted once `git ls-remote` shows main contains it.
- Hub untouched (0.6.25). 12b and 12c stay queued.
