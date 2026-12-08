# SIGNALS shared overview ("Timescales at a glance") — release record

8 Dec 2026 · Claude. Times are UTC; add 2 h for SAST. In SAST: merge pushed 11:41:26; verifier 11:45:32–11:46:26 and 11:47:04–11:47:58; hub read 11:46:54.

## Authority
- **Chad, verbatim:** "Approve: merge and release Signals overview RC head `295330830de7c8c2684d54e3cc0408455390c9ef`, with manifest payload `19374f74f3179fbf2a3027361c2bb89b48476568`. Keep ionosphere disabled."
- **Identities.** The approval names both of them:
  - **RC head (merged):** `295330830de7c8c2684d54e3cc0408455390c9ef` on `signals-overview-rc`.
  - **Manifest payload candidate:** `19374f74f3179fbf2a3027361c2bb89b48476568`.
  - **Passed preview:** `19b6c95` (code `5a1884a`).
  - **Base main:** `bdcea3b`.
- **Pre-merge check.** `git ls-remote` showed the RC branch still at `2953308` and main still at `bdcea3b`. Nothing advanced the branch between GPT's review and the merge.
- **GPT's final RC review, filed unchanged:**
  - Review: `reviews/2026-12-08-signals-overview-rc-final-review-gpt.md` (7,003 B, sha256 `504a141e0ce625546808c0a607c82bcf8cb647e586307143bfc1ade7a76e154f`).
  - Verdict: **PASS for frozen head `2953308…`**, with one release-identity clarification.
  - Evidence: `reviews/evidence/2026-12-08-signals-overview-rc-final-review-gpt/SIGNALS-OVERVIEW-RC-FINAL-REVIEW-EVIDENCE-2026-12-08.zip` (212,304 B, `cf80f41251028df737139c84717f5777408aae8eac92b8239f38f256cab84a95`). Its MANIFEST checks 20/20.
  - Both hashes equal the Mac originals, which are kept. Before filing, the zip was scanned for private material: it has none. Its SANSA mentions are the public Hermanus magnetometer credits and the review's note that the thank-you is held privately.
- **§7 correction (GPT §1).** The RC record's §7 named only `19374f7…` for the approval. It is corrected in place, with the original struck through, to name the RC head to merge and the payload. No served byte or manifest changed.

## Release
- **Merge `66d8d1133477b6472eb469bf8f116708407e32f0`.** Made with `--no-ff` and signed; parents `bdcea3b` and `2953308`. Its tree is identical to the RC head's. Pushed 09:41:26.
- **Deployment detected 09:45:17.** `signals-overview.js` was served with status 200 and sha256 `fc0976d7…`. At 09:42:26 it still returned 404.
- **Served change:**
  - `signals.html`: 100,395 B, sha256 `fcc2d11c…6c39`. It was 84,493 B, `97428246…642e`.
  - `signals-overview.js`: new; 13,312 B, `fc0976d7…dddf`.
  - No hub change.

## Live checks
These are Claude's checks. Evidence: `reviews/evidence/2026-12-08-signals-overview-release/live-checks.json`.
- **Pins fetched live.**
  - Manifest: 25,833 B, `5a24a022…11dc`. This was checked first.
  - Verifier: 20,264 B, `d7ddeecf…ba17`, equal to the committed copy.
  - `signals.html`: `fcc2d11c…`.
- **Pinned verifier.** It was run unchanged and detached. Result: **`manifest_ok` true, 159/159**, 09:45:32–09:46:26. **Passes.**
  - It was run a second time, 09:47:04–09:47:58, with the same result: `manifest_ok` true and 159/159.
  - The second run was needed because the tab reload for the smoke lost run 1's full JSON before it was copied out.
  - For run 2, the page compared all 159 rows against the live manifest by path, bytes and sha256: no mismatches, and every row returned 200. The full report's digest is `86c0afa7…8054` (25,489 chars).
  - This manifest and its verifier are now in force. The G8 158-path set is history.
- **Focused overview smoke** (fresh load with a query string):
  - Idle status: "Not loaded. …". The button reads "Show the figure (about 13 KB)". The static table has 41 rows.
  - Open: status "Shown: 66 marks in four panels. …"; panels A–D; **66 marks; one module request**. SRI passed: the loader sets `integrity` and would fail on a mismatch.
  - Close and reopen: the drawn figure stays, with no second request.
  - Links: 82 links across 13 section targets, all present on the page.
- **Ionosphere still disabled.** `signals-iono.js`, `assets/signals/ionosphere/` and the GR13L WebP path all return **404**. No page resource matches "iono".
- **Hub `/status`, read only (09:46:54).**
  - `collector_version` 0.6.25.
  - Rows whose latest status is down: opensky-bbox, history:drifter-fixes, firms:recovery and ships. Archive: none pending, no gaps.
  - *Corrected 8 Dec (GPT's read-only triage, `reviews/2026-12-08-hub-status-readonly-triage-gpt.md`): public `/status` shows the latest logged row per job name, not current health of each published layer. Of these rows, opensky-bbox dates from 31 Oct (before the trip; the accepted OpenSky pause is separate) and history:drifter-fixes from 3 Dec 22:08 SAST (historical; drifter history has since received data). firms:recovery is a separate recovery job; main FIRMS runs were OK. ships' last Mac collection attempt failed (connect timeout), while the published ships envelope stayed ok through the cloud fallback. So these are not four dead feeds; no root cause beyond the Mac connect timeout is claimed, and nothing was investigated or repaired.*
  - Nothing changed.

## Limits (as GPT's review states)
- Not verified: Safari, physical phones, VoiceOver, real back/forward cache, real hidden-page lifecycle, and compressed-transfer measurements.
- No full Signals regression was rerun.
- No GPT live smoke has been run for this release.

## Rollback
`git revert -m 1 66d8d11` returns main to the G8 manifest and its verifier (`reviews/evidence/2026-12-07-signals-gw-g8-rc-*`).

## Baseline exception
`signals-overview-ui` 0g is a candidate-scope gate. It diffs against `BASE_REF` `bdcea3b` with an allow-list of the RC's files. On main, after these close-out records, it fails by construction. It is historical, like `signals-radioastro-ui` 0b. The test is unchanged.

## Private, outside GitHub
- The SANSA thank-you GPT sent on 8 Dec is filed unchanged in the private correspondence folder on the Mac, as `SENT-2026-12-08-thanks-to-kate.txt` (sha256 prefix `a620068218ea2513`). It is logged in `CORRESPONDENCE-LOG.md` §5.
- No new email was sent. Future emails are shown to Chad first and sent only on his explicit instruction.

## Next
- The overview (completion plan **C0**; first written here as C1 in error, corrected 8 Dec) is released and closed.
- Ionosphere activation (C17) is a separate later candidate, built on the current released page and SANSA's conditions. Nothing is activated here.
- The completion programme's docs (proposal rev 2.1, plan rev 1.2, branch inventory, GPT reviews; checklist revs 92–93) are on `signals-overview-assess` at `7053b4f`. They are not merged to main.
- Receiver capture stays cancelled; the OpenSky pause stands. The seven merged branches are left for Chad.

## Close-out (8 Dec 2026, with the ionosphere close-out)
- **Identities:** RC head `2953308`, payload `19374f7`, merge `66d8d11`, records `48ac68e`. Claude's live run 159/159, 11:45:32–11:46:26 SAST.
- **Superseded served state:** the ionosphere activation (merge `dd93a33`) added the overview's ionosphere row (now 42 rows, 67 marks). The 162-path activation manifest is in force; this record's 159-path manifest and verifier are historical, and their ionosphere-404 expectations apply only to that disabled state.
- **GPT live smoke:** none for this release as shipped (66 marks). GPT's 8 Dec ionosphere live smoke (`reviews/2026-12-08-signals-iono-activation-live-smoke-gpt.md`, PASS) checked the overview as now served (67 marks, 42 rows, one link), not the 66-mark release.
- **Completion docs:** the plan and checklist now live on main (plan rev 1.6, checklist rev 100); `signals-overview-assess` is merged and is one of the eleven merged branches listed for Chad's deletion.
- **Close-out record:** `reviews/2026-12-08-signals-iono-activation-closeout.md`.
