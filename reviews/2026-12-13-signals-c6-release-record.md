# SIGNALS C6 release record: §6 Earth's normal modes after Tohoku 2011

13 December 2026 · Claude · **RELEASED 13 Dec 2026 (merge `bf914a91`, Pages #1428 success). Live verification is incomplete: the pinned verifier has not yet produced 192/192 (§5).** Held as an open item on Chad's choice ("Hold; send it to GPT as is"). Cleanup stays held until independent post-merge verification passes.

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

## 3. Approval
Chad, 13 Dec 2026, verbatim: "Approve: release C6 served candidate 12b9297a484f486ce7d01ab8354c706a2513d5c1 by merging signals-c6-rc at 0767ffc55f4c751590d4482a133302a15d2f71c2 into main and deploying GitHub Pages."
With: "Recheck both heads before merging. After Pages succeeds, verify the live manifest, then run the pinned verifier unchanged: require manifest_ok true and 192/192. Complete the focused live checks and return the release evidence to GPT. File GPT’s final review unchanged. Keep cleanup held until independent post-merge verification passes."

GPT's final RC review is filed unchanged: `reviews/2026-12-13-signals-c6-final-rc-review-gpt.md`, 6,597 B, sha256 `31e466747a709abbb628966e39966efeadbe6821fd204d3f8a5b4aa95d6e34a4`, PASS. Its evidence zip is 323,417 B, `9259ba534e5d876c80dcb82330b807492fff86977a0a269623e995dd648d9e64`, with internal SHA256SUMS 27 OK. GPT carried one non-blocking note: the manifest's narrative `note` still describes C7. The pinned manifest is not rewritten.

## 4. Merge and deployment
- **Heads rechecked at 19:57 UTC** with `git ls-remote`: main `7c155719f6aee3044830c90d8a32eeb9bcdacc00` (expected) and `signals-c6-rc` `0767ffc55f4c751590d4482a133302a15d2f71c2` (approved).
- **Merge `bf914a9122a17410026fe74e795a82cbe5584553`** (`--no-ff`; parents `7c155719` and `0767ffc5`).
  - Its tree equals the RC head tree.
  - Every served path equals the candidate `12b9297a`.
  - Pushed at 19:57:55 UTC.
- **GitHub Pages:** run #1428 (id 49156507871) ran 19:57:56–20:08:20 UTC.
  - build, report-build-status and deploy all succeeded;
  - the deploy step took about 10 minutes.

## 5. Live verification (Claude's built-in browser pane on Chad's Mac, the live site; the pane was hidden)
- **Live manifest first:** fetched at 20:08:54 UTC; HTTP 200, 31,825 B, sha256 `8b74855d…fcb0`, equal to the pin.
- **Pinned verifier.** Before each run it was fetched from the live site and its sha256 checked against the pin `7871219b…3334`; then it was run unchanged. Three runs:

| Run (UTC) | manifest_ok | Result | Failing paths |
|---|---|---|---|
| 20:09:07–20:12:40 | true | **176/192** | 16 unchanged paths, each HTTP 200 with a 0-byte body |
| 20:13:39–20:17:08 | true | **175/192** | 17 *different* unchanged paths, same symptom |
| 20:17:58–20:19:29 | true | **175/192** | 17 *different* unchanged paths, same symptom |

- **All seven C6 paths matched their pins in every run:** `signals.html` 136,085 B, `sources.html` 262,895 B, the module, the four assets.
- **Rechecks:** every failing path from runs 1 and 2 was fetched again on its own, run 2's with the verifier's own `signals-served-check` parameter. Each matched its manifest bytes and sha256 (x-cache MISS, age 0).
- **Diagnosis:** no path failed twice for content. The failing set changes from run to run and includes files that C6 does not touch. The likeliest cause is the browser path (a hidden-pane background tab, or the pane's response capture) rather than the site.
- **Status:** **the required "manifest_ok true and 192/192" has not been obtained.** On Chad's choice this is held as an open item and sent to GPT as is. A clean run (in Chad's Chrome, or with the pane in front) remains to do.
- **Focused live checks (fresh page, live site):**
  - **Before the click:** no C6 request. The intro and the "Not Schumann" note are visible, and the note links to §8. The loader key is `202612131930` with the pinned SRI.
  - **First use:** **4 requests, 42,447 B** decoded (6,807 + 3,087 + 13,532 + 5,808 B transferred), ready after 505 ms (hidden pane, indicative only), with tries 1. Status "Shown: 5 of 7 search bands pass the frozen test."; 2 canvases; no audio element.
  - **Rows:** all seven as reviewed. ₂S₁ and ₁S₂ read "not established by this test"; the region reads "enhanced peak consistent with ₃S₁ / ₁S₃ region (ambiguous)". There are seven limit notes.
  - **Controls:** the log toggle changes the scale. The readout runs from Home 0.2002 mHz to End 1.1997 mHz. Close returns to idle with "Show Earth ringing again (3 data files, about 0.03 MB)". A reopen makes 3 data requests and does not refetch the module.
  - **§6 and C5 unchanged:** §6's own first open made 5 requests (module plus 4 files) and was ready; C5's comparison made 4 requests and was ready; all three views showed together.
  - No console errors.
- **Evidence:** `reviews/evidence/2026-12-13-signals-c6-release/c6-release-live-checks.json`.
- **Still open:**
  1. A clean 192/192 run of the pinned verifier.
  2. GPT's independent post-merge verification.
  3. Then close-out and cleanup (Chad's hold).

**The C6 manifest and verifier are the in-force pins.** They describe the live tree, and the live manifest matched. Final confirmation waits for the 192/192 run.

**Rollback (after a release):** `git revert -m 1 <merge>`, then Pages. This restores main's C7 pins, and the C7 verifier then applies again.
