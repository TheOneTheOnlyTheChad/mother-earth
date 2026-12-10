# SIGNALS C8 preview r1 — focused independent GPT recheck

10 December 2026, SAST. **Functional PASS: R1 closed. Cap decision remains outstanding.**

Exact preview head: `b76bd592d07254d4dcf296e9202cf5ea8d82fb85`, independently confirmed through GitHub's comparison with `101e995c13eaba6a9f5eb450e42062d45fb83bac`. The local page, module and new cross-section test Git blob hashes match that comparison. All packet SHA256SUMS entries verify.

## Fresh independent checks

- C8's module is exactly the previously reviewed module with `sx-` renamed to `sdd-`; no other module behaviour changed.
- Static page: 177 IDs, no duplicates.
- Actual local preview served with unchanged public dependencies: **C8 then solar** both load successfully, with one C8 canvas and one solar SVG, their own correct loaded messages, and no live duplicate IDs.
- Switch C8 to recording and back: solar retains its loaded message; C8 reloads successfully.
- Fresh reload, **solar then C8**: both again load in their own sections, correct independent messages, no live duplicate IDs.
- These directly reverse the cross-section failure GPT reproduced at the old head. No application code was injected or replaced in this browser exercise.
- Remeasured: module **14,964 B**; HTML **125,668 B**, growth **4,597 B** against the frozen 121,071-byte base. Grid and comparison files are unchanged; total first use **263,087 B**.

## Evidence attribution

GPT inspected the new cross-section test. It does not assume the new C8 element IDs and can exercise the same old and revised pages. Claude reports 17/12 on the old head and 29/0 on r1, plus solar 76/0, C8 79/1 under the agreed cap or 80/0 with CAP_HTML=4600, and all 25 UI break controls caught in one fresh final run. These are **Claude's results**, not fresh GPT suite runs. The unchanged builder's 33/0 was independently run by GPT during the preceding review and is reused here; no new builder run was warranted by a namespace-only fix.

The test's solar preservation checks compare DOM size and status, rather than independently re-hashing numerical data at every step. Its breadth should be described accordingly. Solar's own 76/0 suite and the namespace-only implementation diff support the intended isolation.

## Cap and next step

The functional regression is closed. The currently agreed HTML-growth cap is still **4,000 B**, so the preview is not an unconditional all-requirements PASS. GPT continues to recommend **4,600 B** so the qualifications remain beside the chart. That leaves **3 B HTML headroom** and **36 B module headroom** at this exact preview; all later edits must be remeasured. No owner acceptance is inferred from this report.

Once Chad accepts that cap and gives the RC go, Claude may prepare the exact candidate, Sources and REGISTER changes, manifest, unchanged pinned verifier and required private-material checks. Return the candidate for independent review. This report authorises no REGISTER filing, merge or deployment.

The Stop-and-rewind and collapsed-wrapper containment disclosures remain accurate; their implementation changed only in namespace. The latent recording redraw fragility stays tracked. No independent audio playback, retry fault injection, full UI/shared suite, 25-control rerun, phone/Safari/VoiceOver, real hidden-tab/bfcache, slow network, compressed-transfer or private-activation check was performed by GPT in this focused recheck. Earlier scientific/calibration and device limits carry forward.
