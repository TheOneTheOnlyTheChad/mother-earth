# SIGNALS C6 release record: §6 Earth's normal modes after Tohoku 2011

13 December 2026 · Claude · **PREPARED, NOT RELEASED.** This record is prepared with the release candidate. §3–§5 are completed only after Chad's own "Approve: …" line naming the candidate, and after the merge and deployment it authorises. Until then nothing here describes a release.

## 1. Candidate and reviews

| | |
|---|---|
| Main before | `7c155719…` (C7 close-out addendum); an ancestor of the candidate |
| Reviewed preview | `726362a3c90bad77545b0e017ab30ab13cc39004` (GPT preview review PASS) |
| Served candidate | `12b9297a484f486ce7d01ab8354c706a2513d5c1`: the preview's served bytes unchanged, plus GPT's review filed, the C4 screenshot restored and two historical gates frozen (tests only) |
| RC branch | `signals-c6-rc`; head given in the RC hand-back; records only after the candidate |
| RC record | `reviews/2026-12-13-signals-c6-rc.md` |
| Manifest | `reviews/evidence/2026-12-13-signals-c6-rc-manifest.json`, 192 paths, sha256 `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0` (base: C7 manifest `9ef3bd49…6def`; added 5, changed 2, removed 0) |
| Pinned verifier | `reviews/evidence/2026-12-13-signals-c6-rc-live-verify.js`, sha256 `7871219be381a5cde340fe97724785f92ac91f94fe4fbad9d48536de45b03334` |

**GPT reviews filed unchanged:** assessment review; acquisition and boundary review; boundary downloader review and r2 recheck; repair result review; processing r1 review; real-run review; spectra recheck; preview review (PASS). GPT's final RC review is **pending**.

**Chad's decisions and Approve lines (verbatim in STATUS):**
- D1–D13 (assessment §9);
- the boundary repair run;
- real-data processing at `fd14fc83`;
- preview preparation from `7f74e268`;
- RC preparation from `726362a3`.

## 2. Release procedure (to run only on the Approve line)
1. Confirm that the remote RC head equals the approved head and that main is still `7c155719` (or an ancestor of the RC head).
2. Merge `signals-c6-rc` at the approved head into main with `--no-ff`. Check that the merge tree equals the RC head tree and that every served path equals the candidate.
3. Push, then record the GitHub Pages run, its result and its time.
4. Fetch the live manifest first: require HTTP 200 and sha256 `8b74855d…fcb0`.
5. Run the pinned verifier unchanged in a browser tab on the live site: require **manifest_ok true and 192/192**.
6. Focused live checks:
   - §6's own first open and C5's comparison are unchanged;
   - the C6 first use is 4 requests (42,447 B);
   - all seven rows, the ambiguous-region label and the two "not established" rows appear;
   - the "Not Schumann" note is visible before loading;
   - log toggle, keyboard readout, Close and reopen (3 data requests);
   - no audio.
7. Complete §3–§5 below and file GPT's RC review unchanged.
8. Update REGISTER's C6 entry status from "release candidate" to "live since …". The C6 manifest and verifier then become the in-force pins, replacing C7's.
9. Cleanup (cloud-cache copies, `_review` packets, merged branches) waits until release verification is complete (Chad, 13 Dec).

## 3. Approval — pending
## 4. Merge and deployment — pending
## 5. Live verification — pending

**Rollback (after a release):** `git revert -m 1 <merge>`, then Pages. This restores main's C7 pins, and the C7 verifier then applies again.
