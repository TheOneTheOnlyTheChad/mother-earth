# SIGNALS C7 release record: Sentinel-2C beside the §1 Landsat 9 views

13 December 2026 · Claude · **RELEASED 13 Dec 2026** on Chad's Approve line: merge `2dd1f034`, Pages #1423, live manifest and pinned verifier **187/187 with manifest_ok**, focused live checks passed (§3–§5). Prepared with the RC; §3–§5 completed after the release.

## 1. Candidate and reviews

| | |
|---|---|
| Main before | `1338ff1e139abcaa6012f064d7ec4832daeb1cc9` |
| Served candidate | `769964d8e6f54eb0f640a9afff7c1174155d101d` (preview r1 `4653b5f1`, GPT recheck PASS, plus Chad's note wording) |
| RC branch | `signals-c7-rc`; head given in the RC hand-back; records only after the candidate |
| RC record | `reviews/2026-12-13-signals-c7-rc.md` |
| Manifest | `reviews/evidence/2026-12-13-signals-c7-rc-manifest.json`, 187 paths, sha256 `9ef3bd491a75158fc0616154556725b0316b961babb3abb8c933e4fd180a6def` (base: C5 manifest `11f49599…e836`; added 9, changed 3, removed 0) |
| Pinned verifier | `reviews/evidence/2026-12-13-signals-c7-rc-live-verify.js`, sha256 `d39f113d28a598c3dd88699fe6eae9e3e8c175ce7168a8b20b53a064a9a6b42f` |

**GPT reviews filed unchanged so far:**
- assessment review, R2 recheck;
- downloader review and r2 recheck (PASS for the pilot);
- science review (REVISE) and science r2 recheck (PASS);
- preview review (REVISE R1–R3) and preview r1 recheck (PASS).

GPT's final RC review: **PASS**, filed unchanged after the approved merge (so filing did not move the named RC head): `reviews/2026-12-13-signals-c7-rc-review-gpt.md` (5,868 B, `534a15d442702807853fa3d3cf7dfc1da202bfb4872a8255b34655694f1bc93b`) and `reviews/evidence/2026-12-13-signals-c7-rc-review-gpt/SIGNALS-C7-FINAL-RC-REVIEW-EVIDENCE-2026-12-13.zip` (28,757 B, `4d7bc679d7eb798e20798e6c218d5f1661221117cdc6ab8bc5cc50c464bb09a1`; internal sums 5 OK).

**Chad's decisions:**
- D1–D12 (D11 explicit exception for this product pair; D12 QUALIT rules);
- the pilot Approve line and the go for the remaining 43 files;
- the preview go with per-view reasons and caps (275,000 / 252,000 / 260,000 B);
- P1: WebP q89 with the caps unchanged;
- the note wording "no brightness matching is applied" (assessment rev 2.5). D6 deferred.

## 2. Release procedure (to run only on the Approve line)
1. Confirm that the remote RC head equals the approved head and that main is still `1338ff1e` (or an ancestor of the RC head).
2. Merge `signals-c7-rc` at the approved head into main with `--no-ff`. Check that the merge tree equals the RC head tree and that every served path equals the candidate.
3. Push, then record the GitHub Pages run, its result and its time.
4. Fetch the live manifest first: require HTTP 200 and sha256 `9ef3bd49…6def`.
5. Run the pinned verifier unchanged in a browser tab on the live site: require **manifest_ok true and 187/187**.
6. Focused live checks:
   - §1's first open is unchanged: 4 data files, and the host module at its new pin;
   - the panel's first use is 4 requests, a later view 2, a same-page reopen 3;
   - following views, the thermal fallback, the boundary toggle, the D11 note ("no brightness matching is applied") and the credit;
   - a pagehide and reopen.
7. Complete §3–§5 below, file GPT's RC review unchanged, and update REGISTER's Sentinel-2C entry status from "release candidate" to "live since …". The C7 manifest and verifier then become the in-force pins, replacing C5's.

## 3. Approval
Chad (13 Dec 2026, his own words): "Approve: Release SIGNALS C7 served candidate 769964d8e6f54eb0f640a9afff7c1174155d101d by merging signals-c7-rc at exactly 70f025a4af63f4ecf2d06921fbd77e61c9629a78 into main 1338ff1e139abcaa6012f064d7ec4832daeb1cc9. Deploy through GitHub Pages, then require the pinned manifest check and verifier with manifest_ok: true and 187/187. Complete the focused live checks and record the release. Keep C1 protected and all accepted limits unchanged. File GPT’s review unchanged after the approved merge so filing doesn’t move the named RC head."
- It names both the served candidate and the exact RC head, as GPT's final review asked.

## 4. Merge and deployment
- **Pre-merge check:** remote main `1338ff1e`, `signals-c7-rc` `70f025a4`, `signals-c7-build` `769964d8`, exactly as approved.
- **Merge:** `2dd1f03450550a9e885352e7645211c0563be88b`, `--no-ff`, parents `1338ff1e` and `70f025a4`.
  - The merge tree equals the RC head's tree.
  - Every served path equals the candidate `769964d8`.
- **Push:** 13 Dec 2026, 09:39:41 UTC (11:39 SAST).
- **GitHub Pages:** run **#1423** (id 49093866914), head `2dd1f034`, 09:39:42–09:40:51 UTC, **success**.

## 5. Live verification (Claude's built-in browser pane on Chad's Mac, the live site)
- **Live manifest first:** 09:41:12 UTC, HTTP 200, 31,221 B, sha256 `9ef3bd49…6def` = pin; candidate `769964d8`; 187 files.
- **Pinned verifier:**
  - fetched from the live site and its sha256 checked against the pin `d39f113d…b42f` before it ran, then run unchanged;
  - 09:42:10–09:43:08 UTC: **manifest_ok true, 187/187**, no bad path;
  - all 12 C7 paths match their pins (module, eight assets, `signals.html`, `sources.html`, `signals-landsat.js`).
- **Focused live checks:**
  - **Before Landsat:** no Sentinel-2 request; the button is disabled with "Open the Landsat comparison first".
  - **§1 first open unchanged:** host module plus the same four data files; bridge events "loading" then "ready"; the retained snapshot frozen; the button then enabled.
  - **Panel first use:** **4 requests, 262,057 B** (module, natural, its reasons, table); ready on natural.
  - **Wording:** the D11 note reads "…; no brightness matching is applied."; "as ESA delivered" appears nowhere; the credit and the offset wording are present; the boundary is off by default.
  - **NIR:** 2 requests, 213,461 B, with its label. **Thermal:** natural with the no-thermal line, 0 requests.
  - **Readout:** Sea off Cape Point, from the southern product, class "water". **Boundary toggle:** pressed, outline drawn.
  - **Pagehide:** the panel is retired, no bitmaps cached, button disabled with "Released".
  - **Same-page reopen:** **3 requests, 247,071 B**, module not refetched, no retries.
  - No console errors.
- **Evidence:** `reviews/evidence/2026-12-13-signals-c7-release-live-checks.json`.
- **Limits:** the browser pane was hidden (a background tab), so timings are indicative only; pagehide was synthetic; no phone, Safari or accessibility run.

## 6. In force from this release
- **SIGNALS release pins:**
  - manifest `reviews/evidence/2026-12-13-signals-c7-rc-manifest.json` (187 paths, `9ef3bd491a75158fc0616154556725b0316b961babb3abb8c933e4fd180a6def`);
  - verifier `reviews/evidence/2026-12-13-signals-c7-rc-live-verify.js` (`d39f113d28a598c3dd88699fe6eae9e3e8c175ce7168a8b20b53a064a9a6b42f`).
  - These replace C5's (`11f49599…e836` / `ecb69b0a…55c0`) as the pins to check.
- **Unchanged:**
  - C1, the protected private preview, untouched;
  - the accepted caps and limits (q89; 275,000 / 252,000 / 260,000 B; module 15,000 B), D11/D12 and D6 deferred;
  - no hub deployment in this release.
- **Carried:**
  - all other SIGNALS items; O1–O3, O5–O9;
  - ATAP follow-up only after 15 Jan 2027, drafted to Chad first;
  - the XRS re-release recheck on or after 18 Dec.
- **Close-out still to do (on Chad's word):**
  - delete the container's working copy of the 44 source files (the Mac copy stays);
  - move the Mac `_review` copies to `_to_delete`;
  - redundant merged branches (`signals-c7-assessment`, `signals-c7-build`, `signals-c7-rc`);
  - the handover.

**Rollback (after a release):** `git revert -m 1 <merge>`, then Pages. This restores main's C5 pins; the C5 verifier then applies again.
