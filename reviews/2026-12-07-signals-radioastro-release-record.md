# SIGNALS §12A radio astronomy — release record

7 Dec 2026 · Claude. Times are UTC unless marked SAST (UTC + 2).

## Authority
- **Chad, verbatim:** "Approve: release SIGNALS §12A radio astronomy from `signals-radioastro-rc` at `2622f9ff2c09582afee671e617493f7e8618d10c`, using the reviewed 158-path manifest and pinned verifier. Keep ionosphere disabled; no hub changes."
- Before merging: `signals-radioastro-rc` at `2622f9f` and main at `dc3f27d` by `git ls-remote`, both unchanged since the RC.
- **GPT's RC review of `2622f9f`: PASS, release-ready for Chad's explicit approval; 52/52 independent packet, custody, manifest, verifier and evidence checks.** Filed unchanged after the release, from the Mac originals (hashes equal on the Mac and in the repository):
  - `reviews/2026-12-07-signals-radioastro-rc-review-gpt.md` — 8,232 B, sha256 `0d1b505a03d047f0de6cb7795ec9457986337a8e38f41def98e7935c3a87c798`.
  - `reviews/evidence/2026-12-07-signals-radioastro-rc-review-gpt/SIGNALS-SECTION12A-RC-REVIEW-EVIDENCE-2026-12-07.zip` — 68,450 B, sha256 `b32632c1b566bf4ac1ff1db96b3b112af942630add77b5aaff9a751b51889092`; its MANIFEST (`files`) 23/23 members match.
  - GPT's optional wording tidy, recorded here rather than by editing the reviewed RC record: in RC record §3, not every break line has exactly `fails=1`; each has **at least one** failed assertion. The total (20) and the detection result stand.

## Release
- **Merge `c1c69c7fe415a4a6d2f1fd685967b47569d7c3db`** (`--no-ff`; parents `dc3f27d`, `2622f9f`); tree identical to the RC head; pushed 18:35:06.
- **Deployment detected 18:36:34:** `signals-radioastro.js` served 200, 17,049 B, `6c056286…afc4` (404 at 18:35:18).

## Live checks — Claude's (no GPT live smoke) (evidence `reviews/evidence/2026-12-07-signals-radioastro-release/live-checks.json`)
- **Pinned verifier (run by Claude):** fetched from the live site and hash-checked (`491d8c65…e4d4`) against the committed copy, with the live manifest sha first (`751778a5…9452`). Then run unchanged and detached in a Chrome tab on the site: **`manifest_ok` true, 158/158**, 18:36:42–18:37:47. **Passes.** This 158-path manifest and its verifier are now the ones in force; the 155-path set is history.
- **§12A functional check by Claude (18:38:38):** Open loaded exactly two requests, the module (17,049 B) and the image (184,656 B). State ready, readout **verified**. Status text says historical, not live. CC BY-NC 4.0 credit present. (The tab's first load served the browser's cached pre-release page; it was reloaded with a query string.)
- **Ionosphere still disabled:** `signals-iono.js`, `assets/signals/ionosphere/` and the WebP path all 404. No ionosphere section or "ionogram" text; the catalogue still says "ionosphere not yet assessed".
- **Hub `/status`, read only (18:38:49):** `collector_version` 0.6.25. The same five carried observations are not ok: opensky-bbox, history:drifter-fixes, firms:recovery and drifters down; ships degraded. Not investigated, and nothing changed.

## Rollback
`git revert -m 1 c1c69c7` returns main to the 155-path manifest and its verifier (`reviews/evidence/2026-12-06-signals-radio-rc-*`).

## Carried and next
- Limits as in the RC record §10.
- Next, as separate steps on Chad's go: the 12B G8 wording fix, then the Signals programme close-out.
- Ionosphere stays disabled pending SANSA. The OpenSky pause stands.
