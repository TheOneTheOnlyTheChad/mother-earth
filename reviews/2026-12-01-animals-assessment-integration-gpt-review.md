# Animals assessment card — independent integration review
1 December 2026 · GPT · All times below are SAST unless explicitly marked otherwise.

**PASS for the integration at `6f618e4641746efa989fbe109d706684a499a63f`. No new blocking code defect found. This is not final release clearance: the agreed source/data refresh, its exact candidate review, the owner's outstanding decisions and explicit production approval still come first.**

Branch: `animals-assessment-rc`.
Served snapshot: `68337e18fdaac6dd1a964ca3dafb7d9a026a2f03`.
Integrated main: `634374d93c2ce5e02b3029d161075efc66efce36`, via `6fc43d4`.
At this review's fetch, main was `c05744cdac7b9abb2f9595491a33dc7f44aea196`; its only commit since the integrated main is the Animals RC STATUS entry. No new production change was identified.

## Evidence actually checked

- All **21 entries** in the supplied Mac packet's SHA256SUMS passed. The packet, source-check record and verifier also match their actual Git candidate blobs, rather than just the supplied sums.
- Read the packet, source-check record, release checklist, register draft, actual production diff, assessment loader, builder, test changes, manifest tool/verifier, and relevant detailed A–D logs.
- Independently bound **all 89 manifest entries** (size and SHA256) to the named Git candidate; no mismatch. Confirmed that changes after the served snapshot are only the manifest, verifier and review packet.
- Independently reran the **86 builder checks**, the builder's identical-output check and the manifest tool's check: all passed. Built asset hash remains `b1c7afa961875ab302eff3556110d78fe60b7422fdd015178214cd9fe5d58265`.
- Opened the exported candidate in desktop Chrome. All five assessment blocks rendered their expected species, categories, dates, publication/version wording and two source links; inspected the penguin block visually. The zebra context and census blocks also loaded alongside the assessment additions.
- Read the official IUCN updates page directly in Chrome: https://www.iucnredlist.org/assessment/updates. It currently displays edition 2026-1 and schedules 2026-2 for **3 December 2026**, with an explicit schedule-may-change qualification. This resolves my earlier uncertainty from blocked fetches and stale indexed results.
- I did **not** rerun the 35-suite browser sweep, every deliberate break, or independently reread all five live IUCN assessments in this review. Those source readings remain Claude's dated evidence, with the final refresh still required. No new scientific data acquired; no live deployment or repository mutation performed.

## Numbered findings

### 1. PASS — integration and conflict resolution

The actual production diff is bounded to the assessment feature. The Animals stylesheet key changes; both `animals-context.js` and `animals-assessment.js` survive in the final page. The assessment loader, built assessment JSON and both builder files are byte-identical to parked `ab1a223`; this integration has not silently rewritten the earlier reviewed feature.

The four new stylesheet rules target the new assessment classes. The existing `animals.js` change is commentary only. All **16 pre-existing Animals data files** are identical to integrated main. Sun, Moon and Tides production content is preserved; the four changed carried-manifest paths are exactly `animals.html`, `animals.js`, `sources.html` and `style.css`.

### 2. PASS — Sources allowance and regression protection

The new `asSrcOk` gate requires both exact replacement passages once each and rejects either old passage. `noAsSrc` restores the old passages only when that gate succeeds.

I independently evaluated this transformation against actual candidate Sources bytes: the result is **exactly integrated main's sources.html**. This is a bounded allowance, not removal of the shared-page comparison.

The detailed logs show the edited-paragraph and half-reverted breaks reaching the intended assessment assertion. The existing dropped-zebra-context control is also caught. Cascading failures in a deliberately broken shared page are expected and do not weaken that result. The separate card-content suite retains exact expected assessment wording, so the tab suite's updated card selector does not replace the specific content checks.

### 3. ACCEPTED WITH STATED LIMITS — wider test exceptions

The evidence supports treating the listed failures as outside this feature's new regressions:

- **Tides T1a:** a historical branch-scope assertion. Its reported paths are the expected assessment integration changes, not a Tides rendering failure. It is clearer to describe it this way than claim every possible branch must fail.
- **Moon height:** missing `LOLA_SRC` source-presence check. This lane is incomplete, not fully passing. The actual Moon files are unchanged and the missing input is disclosed.
- **Moon laser returns:** the later staged-input run records 125/125; do not report the earlier unstaged run as a pass.
- **Ships Sources:** candidate and integrated-main logs fail the same named assertion. That supports a baseline classification. The proposed causal explanation involving live fires is not independently established by matching failures alone.
- **Timeline mixed assets / OSMC:** carried exceptions consistent with the prior Sun review baseline; their affected production files are unchanged here and the added assessment CSS is isolated. No fresh independent run of these two baselines was performed by GPT.
- **Header suite:** unavailable and not run; the large Tides-navigation run is relevant coverage, not a claim to have run that missing suite.

Keep these distinctions in the final record. There is no need to acquire a large Moon source solely to turn an unchanged-file presence check green for this integration.

### 4. PASS — manifest coverage and pinned verifier

Reviewed manifest:
`reviews/evidence/2026-12-01-animals-assessment-manifest.json`
SHA256: `e3da66da34a022547ae87233aafc98efff329df841496a606dc8af1bc68deb3b`.

Reviewed verifier:
`reviews/2026-12-01-animals-assessment-live-verify.js`
SHA256: `03c1d046b0a54c667fd136b3952cbd7120265097db9d4a367957b51670937da9`.

The 89 paths preserve all 71 previous manifest paths, add the assessment script and 17 Animals assets, and omit no previous path. The carried set has four expected changed files. All manifest entries match Git, and the verifier's literal expected tuples exactly equal the manifest. Its pinned manifest hash also matches.

For a live pass, require **manifest_ok === true AND all 89 files correct**, not merely an “89/89” file count. The verifier continues collecting file results after a manifest failure; its explicit manifest result must therefore be read.

These hashes apply only to this intermediate candidate. The final data refresh must produce a newly reviewed manifest/verifier from the new frozen tree, preserving these records. Live expected values must then come from that reviewed record, never a fresh regeneration from live content.

### 5. PASS — option B and the remaining release path

Keeping 22 November dates in this intermediate snapshot is explicit and truthful; the successful 1 December reading is retained separately. This is the agreed temporary deferral of applying a successful check, not permission to ship stale check metadata as today's result.

Wait for **actual publication** of 2026-2, not merely the calendar reaching 3 December. Then:

1. Check the five assessment pages, actual edition, identifiers, category/global scope, assessed date, publication/version notes and full citations, and relevant terms. A replacement or withdrawal requires the suppression/replacement rules; do not automatically carry an obsolete assessment.
2. Update the hand-kept record, built asset, loader pin, cache key, check/access/due dates and REGISTER draft together. Keep independently sourced test expectations current; do not replace them with values read from the generated asset.
3. Freeze and push the exact revised candidate. Rebuild, run the affected checks and appropriate deliberate breaks, verify protected-file identity, and create the new manifest/verifier. Broader testing is needed only if the final changes warrant it.
4. Return the actual diff, source evidence and exact commit to GPT. If assessment content changes, review its meaning and display impact rather than treating everything as a mechanical date edit.
5. Complete Chad's outstanding acceptance/REGISTER steps and his own exact production Approve line. Any intervening main changes need comparison before release.

The existing IUCN permission record remains the basis for the agreed five-species use; this integration review does not reopen it or expand its scope. No further enquiry is required merely because the edition changes.

## Limits and next action

This review adds a desktop Chrome inspection and independent builder/hash checks. Real phones, Safari, screen readers, print, true 200% zoom and hardware/performance verification remain unclaimed. No live candidate smoke test is possible before deployment, and none is claimed.

**Next: file this review unchanged and retain the candidate as the reviewed integration checkpoint. Return the final source/data refresh for review once the edition is actually published. No production action is authorised.** The whale card, Animals preparation branch and private Sun B remain outside this review.

