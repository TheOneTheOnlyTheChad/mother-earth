# SIGNALS C5 release record: §6 second station (II.MBAR.00.BHZ, 6 Feb 2023 Türkiye M7.8)

12 December 2026 · Claude · **PREPARED, NOT RELEASED.** This record is prepared with the release candidate. §3–§5 are completed only after Chad's own "Approve: …" line naming the candidate, and after the merge and deployment it authorises. Until then nothing here describes a release.

## 1. Candidate and reviews

| | |
|---|---|
| Main before | `9cb17b1bd8ba563cc15d6936be70e4741d397068` |
| Served candidate | `f5aa961a01b4aac670b7c5eb7868acfd98cccd83` (preview r1, GPT recheck PASS) |
| RC branch | `signals-c5-rc`; head given in the RC hand-back; records only after the candidate |
| RC record | `reviews/2026-12-12-signals-c5-rc.md` |
| Manifest | `reviews/evidence/2026-12-12-signals-c5-rc-manifest.json`, 178 paths, sha256 `11f4959989e65a6e423688a82748d6fa3cc63ee27b1939abd91c42457820e836` (base: C4 manifest `cc969bba…0a9e`; added 3, changed 3, removed 0) |
| Pinned verifier | `reviews/evidence/2026-12-12-signals-c5-rc-live-verify.js`, sha256 `ecb69b0a034c1a738ded646505882bf5a9c789eb8d398b4c2d30b65fcc6955c0` |

**GPT reviews filed unchanged so far:**
- assessment review, R2 recheck and R5 closure (PASS);
- acquisition review (PASS);
- preview review (REVISE R1/R2);
- preview r1 recheck (PASS).

GPT's final RC review is **pending**.

**Chad's decisions:**
- D1–D9 (assessment rev 2.1);
- acquisition Approve line (12 Dec);
- P1 module cap ≤ 18,000 B (12 Dec), with the first-use ≤ 78,800 B in 4 requests retained;
- P2 reopen contract accepted through GPT's recheck.

## 2. Release procedure (to run only on the Approve line)
1. Confirm that the remote RC head equals the approved head and that main is still `9cb17b1` (or an ancestor of the RC head).
2. Merge `signals-c5-rc` at the approved head into main with `--no-ff`. Check that the merge tree equals the RC head tree and that every served path equals the candidate.
3. Push, then record the GitHub Pages run, its result and its time.
4. Fetch the live manifest first: require HTTP 200 and sha256 `11f49599…e836`.
5. Run the pinned verifier unchanged in a browser tab on the live site: require **manifest_ok true and 178/178**.
6. Focused live checks:
   - the §6 first open is unchanged;
   - the comparison's first use is 4 requests and reopen 3;
   - the predicted-marks and notes wording;
   - Close and reopen.
7. Complete §3–§5 below, file GPT's RC review unchanged, and update REGISTER's MBAR entry status line from "release candidate" to "live since …".

## 3. Approval — pending
## 4. Merge and deployment — pending
## 5. Live verification — pending

**Rollback (after a release):** `git revert -m 1 <merge>`, then Pages.
