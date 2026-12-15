# Mother Earth — Stage 2.c focused recheck and Earth readiness review

15 December 2026 · GPT independent reviewer

**Verdict: PASS — R1 and R2 closed for this checkpoint.** The Animals proof can be accepted within its bounded scope, with the prior device/integration limitations carried. Recommend the source-supported record corrections and a bounded Stage 2.d Earth Layers/card proof, subject to the preparation requirements below. No merge or deployment approval.

## Identity and independent checks

- Reviewed candidate: `6db20a99b4fc3592592b9fe30a6370679b417510`, `uw-stage2c-animals`.
- Remote main: `3b0b531dc7a39b425926ce5badec4750e2b173ce`, unchanged.
- ZIP: 71,003 B, sha256 `53f6ecaa4710c7da7d6b2a311a7477a03e267c295835a068ddb5e3b36264d7b6`. All 51 members/files pass archive/path checks and match the candidate Git tree.
- No served file changed since reviewed candidate `364145343ab998c6f927e6da689fff3ba71cea57`, including the added proof hosts/styles. All 192 production-mirror served files still match the C6 manifest. This is not a new live verifier run.
- Independent pin/key checks on the reconstructed candidate pass. Changed test/preload files checked here parse.
- Six isolated unit-level tests execute the actual rev 2 preload callbacks: good proof, mixed missing tags, mixed parsed/quick-close, mixed broken host, released parsed/closed, and released mixed/proof tags. All have the intended result. These are not independent browser runs; Claude's supplied 12 real-browser controls cover the fuller fixture matrix.
- Independent live-hub read, **15 December 2026 at 05:23 SAST**: `GET https://mother-earth.chadoberholzer.workers.dev/snapshot/seaice` returned HTTP 200 and a top-level citation containing Stafford, 2025, DOI `10.7265/a98x-0f50` and `Date Accessed 12-15-2026`. Receipt: 11,444 B, sha256 `277f361a70c0dc50561d0c90f6468adb786859003e4ae15901670d19958d4df3`. This closes the “deployed hub not checked” factual gap for that observed snapshot, not every historical snapshot.

## R1 — Final Moon receipts: closed

The seven final `fu2` raw logs are now present in `batch2-fu2-final/`. Normal proof/released runs are 70/0; proof marker off/altitude/shift and path-altitude faults fail the named intended checks; the released marker-shift case also fails as reported. The earlier uncaught shift result is retained separately in the superseded batch. Batch identities/settings and history are explicit.

The renamed current suite has fresh proof/released receipts in `batch3-renamed/`: 70/0 each, 15/15 documents confirmed under rev 2. The row-name/comment change does not change the assertion expressions, so reusing the final fault results with that attribution is proportionate.

The path-versus-marker distinction and replacement criterion are now explicit: predetermined catalogue samples outside the true limb, bounded element-space sampling and ≥75% path-colour hits; separate marker input/altitude/facing/occlusion checks. The diagnostic's actual extent is correctly qualified. Do not relabel this as a visible edge-on marker pixel test. G10/G15 and their failure history remain unchanged.

## R2 — Every exercised document accounted for: closed

Rev 2 registers document start, DOMContentLoaded and load through an init script/binding, rather than inferring that a closed page had no assertions. One unconfirmed document fails the run even if another is good. Missing host tags, failed host responses and loaded-but-broken hosts fail explicitly. The released mode's earlier confirmation point is justified by the end-of-body gate's synchronous insertion of host tags; it is rechecked at load if load occurs.

The fixture controls include mixed good/hostless in both orders, mixed broken host, quick close, navigation away, and released equivalents. The original preload's wrong zero exits are preserved. The updated Animals tab receipts now confirm 82/82 documents in each mode; the affected Moon suites/hostless cases are consistent with the report. Pin/confinement receipts remain green.

`UW_EXPECT_UNLOADED_OK=1` is an explicit fixture opt-out, not ordinary suite permission. No acceptance suite in this round used it. Keep it unset in normal acceptance runs; do not use a blanket exemption to recreate the gap. At each later proof, require nonzero confirmation of the intended target page(s), not merely process success with “no host page was opened.”

## Requested record edits — yes, with precise evidence and preserved history

These are factual corrections on the working branch. They do not require changing served pages, hub code, credentials, attribution placement or provider terms.

### GIBS entry and dependent credit-map row

Use the proposed historical heading:

> NASA GIBS — WMS imagery (VIIRS true colour; NOAA-21 since 8 Nov 2026, NOAA-20 before)

Retain the original dated NOAA-20 measurements/readings and the recorded 8 November switch. The register already contains that switch in its body. Correct the current coverage summary's “previous day” wording to the actual policy: UTC date of page-load time minus 36 hours, labelled by date and not live. Preserve the distinction from NOAA-20 FIRMS and night-lights uses; do not globally replace NOAA-20.

Update the corresponding C05 credit-map heading/current-use reference in both markdown and JSON. Do not blindly regenerate unrelated rows or erase their hand-review/unresolved status. The Animals backdrop is a separate currently matching constant, not literally derived from the same object; preserve that qualified duplicate-maintenance note.

### NSIDC gap, carried citation and current status

Preserve “Gap found 4 Nov 2026” as a historical observation. Add a dated correction noting:

- the repository worker's citation generator has the 2025 form;
- the page/Sources runtime observations already recorded by Claude show the 2025 form;
- GPT independently observed the **deployed** `/snapshot/seaice` citation in the 2025 form at 05:23 SAST on 15 December, with the attached receipt.

Update the current status so it no longer claims that this citation change is pending deployment. Reconcile the current Terms/carried-citation sentence too: line 97 still quotes the former carried form. Keep that old form as history if useful, but do not present it as the currently observed snapshot citation.

This is more accurate than editing only two lines and leaving a contradictory third. It does not assert that every earlier snapshot was rewritten, or invent a deployment date not independently established here.

**No placement/legal clearance is implied.** The live phone card observation shows source identity, retrieval state and a Details link; the full citation is in Sources. That is a presentation finding, not a new determination that placement satisfies every condition. Keep the open placement question and preserve all existing credits through the proof.

These corrections can be made without another permission question if Chad sends the suggested scoped go below. Do not push served changes to main as part of the records update.

## Earth readiness — sufficient to start the bounded preparation/proof

The source mapping, draft preservation categories and suite inventory are useful. Two qualifications matter:

1. The browser observation is phone layout at 592 px. Complete a desktop runtime pass before Earth code, including Sources anchor/citation, visible footer and imagery date/source label. Preserve exact observed actor/time/width; do not turn the mobile receipt into a desktop claim.
2. “40 suites / 1,914 rows / 108 faults” is a static, heuristic inventory, not a run count or coverage proof. Some suites are primarily cross-page flows. Curate the affected suite/behaviour matrix before starting long batches, reuse still-applicable evidence explicitly, and explain any legitimate placement adaptation with a named fault.

### Recommended Stage 2.d scope

- Complete a width-matched runtime contract at 1280/1000/390 before implementation, including dynamic controls, card-specific qualifications/credits, failure/retry states and an expected changed-file list.
- Build only the internal **Layers/card shared-state proof** described in readiness, gated by `?uw=proof`. Existing Earth data modules and scientific processing remain unchanged; `index.html` outside the gate remains identical.
- Both entry points must operate the same existing authoritative layer state. Preserve distinctions between requested, loading, available and drawn, and keep readings available while their map layer is off. Keep reading-only products reading-only. No invented toggle for sea ice/Kp/CO2.
- Preserve bare-Earth entry, existing deep-link/history behaviour, mutual exclusions, lazy optional loads and resource limits, selected-record/search limitations, imagery date/dark-area caveats, operational failures and product-specific freshness/withholding rules.
- Keep credits attached to their current cards/contexts and footer/phone clone. No new attribution disclosure decision, presets/persistence, feed repair, hub/collector change or source acquisition.
- Extend expected-mode verification to Earth **including both `/` and `/index.html` routes** and its host files/global. The current checker recognises Moon/Animals only. Require the target documents actually be observed/confirmed; retain mixed/quick-close/hostless negative controls.
- Capture cost and representative layout/keyboard/failure tasks against the baseline. No shared-header changes in this proof. Return the proof, tests/faults and measurements to GPT before broad integration or more viewers.

No framework migration or final whole-site implementation is being authorized. Inspector/disclosure work still outstanding on Animals is tracked in `ANIMALS-OPEN-WORK.md` for Stage 3. That is a useful destination; preserve its acceptance requirements and do not mark Animals or the entire UX programme complete. The final deliverable remains one coordinated whole-site preview under governing rev 3, with the recovered rev 1 retained as history.

## Held/carry-forward

Production merge/deployment remains held. Signals expansion/RC still needs foreground real-browser bfcache evidence. C1 stays protected; remaining SIGNALS items stay paused/tracked. G10/G15, Mini-RF wording and old fault patterns stay qualified. Safari/iPhone/VoiceOver and other named lifecycle cases remain pending. XRS: raise on/after 18 December 2026. ATAP: after 15 January 2027, draft to Chad first. Future connected-exploration ideas add no scope here.

## Suggested owner reply

> Bro, file GPT's recheck and evidence unchanged. R1/R2 are accepted.
>
> Go ahead with the scoped record corrections GPT specifies: GIBS history/current heading and credit-map row, plus a dated NSIDC update preserving the old gap and recording the now-verified deployed citation. Keep attribution placement unresolved; no page or hub change.
>
> Then go with Stage 2.d's bounded Earth Layers/card proof only. Complete the desktop readiness check, runtime preservation contract, expected changes and affected-test matrix before coding. Preserve the existing data modules, freshness rules, credits, bare start and layer semantics, and extend expected-mode checks to both Earth URL routes.
>
> Return the proof for GPT before shared-header or wider integration. No merge or deployment; the Signals bfcache gate remains.

## Review limits

Independent work verified exact commit/tree/packet, unchanged served scope and production mirror, current pin/key checks and syntax, and six rev 2 document-accounting callback controls. Independently fetched the deployed sea-ice citation as a read-only GET. Browser suite/fixture results are Claude's inspected receipts, not independently rerun here. No independent desktop/phone/assistive-technology UX pass is claimed. No production or Claude working files were changed.
