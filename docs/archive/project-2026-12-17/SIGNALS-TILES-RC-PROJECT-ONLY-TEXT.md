# Project-only text from `claude/releases/SIGNALS-TILES-RC-2026-12-17.md` (archived at the SIGNALS tiles close-out, 17 Dec 2026)

The Project document was removed under the lean-Project rule after this check:
- Its title, header line and §0–§10 are text from the Git record `reviews/2026-12-17-signals-tiles-rc.md` (rev 1). Distinctive lines from §0, §5, §9 and §10 were matched there exactly.
- Only the Project's condensed §11 and §12 summaries are Project-only. They are kept below verbatim.
- The Git record's own §11–§13 are fuller and are authoritative.
- **Superseded wording:** the bullet "Bounded retention (evicts on switch, leaving 3)" was corrected after GPT's post-release review. The cap is also enforced after loads, not only on a switch; see the record's §12 note and §13.

Project header line (as last written): "17 December 2026 · Claude · **RELEASED 17 Dec 2026** (§12): merge `d33dfd75` is live, 204/204. **HOLD** for GPT's post-release review before cleanup and handover. Rev 2 candidate `620da741` (GPT PASS); rev 1 (`e88bdba4`) superseded."

## 11. Rev 2: GPT final RC review R1 (style-sheet barrier)

**Chad (17 Dec), verbatim:** "Bro, GPT's final RC review is REVISE for R1 only. File his review and evidence unchanged. Confirm the viewer stylesheet loads successfully before starting the host. If it fails fetch or integrity, retain the full page with an honest notice and working controls. Add focused failure and delayed-load checks, preserving the existing script/startup fallback. Return a new exact candidate, manifest and pinned verifier for GPT's focused recheck. The accepted limits and previously passed subject work stand. No deployment yet."

- **GPT's review** is filed unchanged: `reviews/2026-12-17-signals-tiles-rc-final-review-gpt.md` (`a1d27567…a1c0`) and its evidence (`ab04a070…2384`; no image or payload).
- **The fix** is in `signals.html`'s bootstrap only (+501 B; the page is now 149,396 B).
  - The viewer script is requested only after its style sheet has loaded and passed its fingerprint.
  - If the sheet fails to fetch or fails its fingerprint, the page drops the link, shows a notice, and stays the full page with working controls.
  - Each load has one outcome only, so a late load or error changes nothing.
  - The script and startup fallbacks are unchanged.
- **Checks:** new group L in the focused suite:
  - L1: normal load;
  - L2: warm-cache reload;
  - L3: CSS 404;
  - L4: CSS SRI failure;
  - L5: CSS delayed 1.5 s;
  - L6: JS 404;
  - L7: JS SRI failure.
- **Results:** the focused suite gives 550/0. The breaks give 46/46, including the new `rc-css-no-barrier` and `rc-css-error-ignored`. Every SIGNALS suite gives the same results as in §5; `signals-iono-activated` gives 55/0 at the records head.

| | |
|---|---|
| **Served candidate** | **`620da741cf6da2b08eb68520e80e5f91ae66d8f1`** |
| Records head | `e9ccb7e6` (pushed; `main` unchanged at `d5a9e2f7`) |
| Manifest | `reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json`, 204 paths, added 2 / changed 21 / removed 0, sha256 **`d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc`**; only `signals.html` differs from rev 1's; `--check` equal |
| Pinned verifier | `reviews/evidence/2026-12-17-signals-tiles-rc2-live-verify.js`, sha256 **`3ac4d1c69aae38de057866727770a07b9f408c86328770861bdf8dfeb88adfef`**; local run 204/204; 24/24 tamper controls |
| First visit | viewer 7 requests, 312,167 B (+48,228 over main); full page 5 requests, 273,044 B (+9,105); no subject data |
| Packet | Mac `_review/2026-12-17-signals-tiles-rc2/` (checksums OK) |

## 12. Release

- **Chad's own Approve line (17 Dec)** named candidate `620da741` with the RC2 manifest and pinned verifier.
- **GPT's final recheck PASS** was filed unchanged first (`e3014ec8`, evidence `8ee8fbf4`).
- **Drift:** none. `main` was still `d5a9e2f7` and the branch was still `e9ccb7e6`.
- **Merge `d33dfd7542d1c45e379546586422ab9657edd769`:** before pushing, all 204 of its served paths equalled the manifest.
- **Pages run 50108102405:** success.
- **Live files:** the manifest and verifier on the site equal their pins.
- **Pinned verifier on the live site** (built-in browser): manifest_ok true, 204/204, 19:03:56–19:05:32 SAST.
- **Live smoke checks, all pass:**
  - The default viewer: CSS before JS, cap 3, no data before Open.
  - Magnetic Open and its readout.
  - Sound: no autoplay; Play, Stop, and silence on leaving.
  - Bounded retention (evicts on switch, leaving 3).
  - `?design=full`: 17 sections, no viewer files.
  - The `#ionosphere`, `#glotec` and `#calls` anchors.
- **Release record:** `main` `c3ec77ae` (records only; its Pages build also succeeded). Record §12 and `reviews/evidence/2026-12-17-signals-tiles-release/`.
- **GPT packet:** Mac `_review/2026-12-17-signals-tiles-release/`.
- **Scope:** no Worker, collector, settings or data change.
- **Rollback:** revert `d33dfd75`; then the GloTEC verifier must give 202/202.
