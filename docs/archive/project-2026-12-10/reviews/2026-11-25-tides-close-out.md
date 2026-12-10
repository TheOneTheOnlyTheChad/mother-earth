# Tides — release close-out (25 Nov 2026)

**Live:** main merge `54642c5` (Tides explorer, `tides.html`), from `tides-nav-rc` `a503def` on Chad's own Approve line, page only, no hub deploy. Pushed 18:55:54 UTC. Records commit `c8313b4` (docs only). **Then the dedication line: merge `1cc3f87` (19:11:44 UTC push); records `cf7b4b9`. Main = `cf7b4b9`.**

## Approval chain
- GPT final review `reviews/2026-11-25-tides-release-rc-gpt-review.md` (filed unchanged, sha256 `e7f1cff5…9160`): release content PASS on `72e0011`.
- Reconciled main `3b3dc4d` into the candidate → `a503def`. Delta from `72e0011`: `STATUS.md` (= main's) and the filed review only. All 37 manifest files byte-identical.
- Chad: "Approve: release Tides from tides-nav-rc a503defe551cabaaa71d9bbc69e9a5413aba0435 to main (page only, no hub deploy)".

## Verification (browser pane, github.io)
- Served hashes 18:58:16 UTC: 37 checked, 37 ok, 0 bad, against the reviewed manifest (`reviews/evidence/2026-11-25-tides-release-manifest.json`, not regenerated).
- Function: World View → Tides tab opens the page; First quarter → slider 90°, neap text; Moon-only mode and Angled view switch; Reset → 0°, New Moon, both bodies, Overhead, spring text; `sources.html#tides` link lands on the section, shortcut present; the Tides tab opens Tides from Moon and from Animals.

## Dedication follow-up (done 25 Nov)
- `tides-dedication-rc` `2618182`: `tides.html` only, `<p class="dim">Dedicated to my friend Mark Tobias</p>` as the last line of `<main>` (`tides.html` `77dd7829…a746`, 22,831 B). Packet `reviews/2026-11-25-tides-dedication-rc.md`. Suites: tides-model 42, tides-ui 60, tides-nav 2,882, Animals section 13: 18, all passed.
- GPT's OK relayed by Chad (no written review file). Chad: "gpt happy i am happy: approved lets get it live".
- Merged `1cc3f87`; served check 19:13:45 UTC against `reviews/evidence/2026-11-25-tides-dedication-manifest.json`: 37 of 37. The line shows on the live page. (`release_manifest.mjs --check` now reports `tides.html` different by design; the release manifest stays as the release record.)

## Close-out
- REGISTER "Tides explorer" → released; START-HERE live lines (served count 37); STATUS entries 19:05 and 19:15 UTC.
- Branches `tides-rc`, `tides-nav-rc`, `tides-dedication-rc` deleted on GitHub (all 0 ahead of main). Branch deletes through `git push --delete` from the workspace fail ("remote end hung up"); use the trash icon on the GitHub branches page in the pane.
- Mac `_review/` empty (Tides copies in `_to_delete/20261125-tides-close-out/`). Mac synced to `cf7b4b9` preserve-first (prior copies in `_sync-preserved/tides-closeout-<ts>/` and `tides-dedication-<ts>/`).
- Rollback: `git revert -m 1 1cc3f87` (dedication), `git revert -m 1 54642c5` (Tides).

## Next (pick up 26 Nov)
1. GPT's wording narrowing in Sources and REGISTER: "nothing is fetched while the page is open" → "no tide observations or live feeds are fetched". Touches `sources.html`, so the Animals suite's Tides pins (`TIDES_MAIN` 13b/13e Sources byte-identity) need a narrow update; then GPT's look and Chad's Approve line.
2. The Sun reference-globe investigation stays a separate workstream.
