# SIGNALS C7 release record: Sentinel-2C beside the §1 Landsat 9 views

13 December 2026 · Claude · **PREPARED, NOT RELEASED.** This record is prepared with the release candidate. §3–§5 are completed only after Chad's own "Approve: …" line naming the candidate, and after the merge and deployment it authorises. Until then nothing here describes a release.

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

GPT's final RC review is **pending**.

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

## 3. Approval — pending
## 4. Merge and deployment — pending
## 5. Live verification — pending

**Rollback (after a release):** `git revert -m 1 <merge>`, then Pages. This restores main's C5 pins; the C5 verifier then applies again.
