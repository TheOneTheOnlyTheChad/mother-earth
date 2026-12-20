# Mother Earth — Animals viewer preview review

20 December 2026 · GPT independent review · **REVISE — focused tests/evidence and records before RC.**

Branch `animals-viewer-preview`, exact head `7290e91935e1b90cc2d00c128a44780e4d78c1b0`; approved assessment `eff29b6b4970872de76ceded0ae2d7a336f74875`; base/current main `00b9c778794133c601b0285830cae11fe61882a7`.

The implementation direction and byte scope are supported. I found no served-code defect in the independent checks below. The hold is that several explicitly approved acceptance checks have been narrowed or omitted, and one named keyboard fault does not reproduce the earlier fault it describes. Close those bounded evidence gaps on this same preview branch; no redesign or new source work is requested.

## Identity, authority and scope

Chad accepted D1(a)–D9(a), revised D10 and D11(a), and gave the bounded preview go. Those decisions and caps are now recorded as accepted, rather than awaiting his decision. This does not authorize RC preparation, merge or production.

- Fresh remote checks confirm the exact preview and unchanged main. There are **15 heads**: 13 retained baseline heads and the two active Animals branches.
- **73/73** checksum payloads match their SHA256 values and exact committed Git blobs. The supplied change list equals Git's rename-aware diff. README/change list are uncommitted packet metadata.
- Exactly two served files are added and one existing path changes. Of the 212 in-force pinned paths, only `animals.html` differs in the preview; the other **211** and both pin files are unchanged. Production itself is unchanged. The prospective release count is **214**, subject to the RC manifest tool, not 212.
- `animals.html` differs only by the bootstrap. Both embedded SRI values independently match the actual JS/CSS bytes. Real-cache delivery remains an RC task.
- The previous PASS review/zip are filed byte-identically; the zip's own checksum manifest verifies **26/26**. The candidate backlog differs from GPT's 61,772 B master only in ME-046.

| File | Actual | Accepted cap | Result |
|---|---:|---:|---|
| `animals-viewer.js` | 10,879 B | 12,000 B | Pass |
| `animals-viewer.css` | 2,002 B | 4,000 B | Pass |
| `animals.html` | +753 B | +1,100 B | Pass |
| Every other served file | +0 | +0 | Pass |

The released modules, data, scientific text and source files remain byte-identical. No new acquisition, collector or provider contact is part of this work.

## What the evidence supports

- Read the entire host, stylesheet, bootstrap, focused suite and affected source listeners. Inspected the actual desktop overview, zebra-on and phone overview screenshots. The 17 supplied screenshots use the disclosed stand-in imagery; they do not establish live NASA imagery behavior.
- Claude's final acceptance log is **116/0**. All **25 implemented break runs** fail the sections named in their outputs. This verifies the logged outcomes, not that every break represents the specified defect; R1 below addresses that distinction.
- Eight supplied settled keyboard states at four widths report complete forward/backward traversal, exact reversal, header coverage, visible controls and focus indicators.
- Five released suites' `?design=full` failures match exact main. Four host-on suites terminate early because their original targets are hidden before selection; the assessment suite passes host-on. These intentional initial visibility changes explain the early failures, but the assertions after each early stop remain unexecuted. Do not describe all of those later assertions as proven equivalents.
- Independent execution of the exact host in a DOM/event model passes **28 checks**: selection without activation, original rows/cards and complete shared introduction, reading visibility, independent active module state, fragment and same-fragment navigation, observed census name/failure state, tile/original-control focus recovery, original element order, later observer-fault teardown and partial-start recovery. Released module state is stubbed in this model; it is not a browser, graphics, layout or accessibility result.

## R1 — complete approved A13 and use a faithful truncation control

The approved assessment A13 requires **cold and settled** passes at 1440, 1024, 768 and 390 px. The preview's `keyboard()` always scrolls the whole page, waits 2.5 seconds and runs only the settled pair. The record describes settled results honestly, but this leaves the cold/lazy transition unchecked on the actual host.

The `truncate-reverse` mutation also differs from the approved fault. The assessment names “backward loop stopped at the forward count.” The preview uses:

`HARNESS === 'truncate-reverse' ? f.L.length - 5 : 0`

That deliberately discards five entries even in a static overview. Its failure demonstrates detection of an arbitrary shortened reverse list. It does not reproduce the old forward-count cap when lazy content adds controls. On the current settled-only scenario, a cap of exactly `f.L.length` can produce a correct-looking reverse list, because the forward and backward populations are already equal.

Required:

1. Run and retain the approved cold and settled pairs on the actual preview at the four widths. Both directions must reach their own boundary; retain controls/identity, visibility and focus-indicator evidence. Do not require exact cold equality when lazy content legitimately arrives between passes; account for the added controls and prove all common/header controls are reached.
2. Add a deterministic lazy-arrival case that makes the real old error observable. Use the actual forward-count cap for the named fault; it must fail header/complete-reverse coverage once additional controls are present. Keep the current minus-five mutation only if renamed as a different generic truncation control.
3. Preserve the passing settled checks and the BODY-count control. Update the record's distinction between these cases.

No layout or served-code change is requested by this finding.

## R2 — finish the specified control and Retry integration checks

Approved A14 names speed and “Journey area” as well as Play/Pause, slider keys, census Escape and the corridor disclosure. The actual A14 checks Play/Pause, slider movement and the disclosure; it never operates `#replay-speed` or `#replay-goto`. The released `animals-tab-ui` host-on run stops at its initial visibility checks, so it cannot supply the missing host-on control proof.

Required: through the actual moved controls, demonstrate speed changes the released replay speed and “Journey area” restores the documented journey view without changing the chosen journey or independent corridor state. Cover the desktop and phone layout paths; reuse existing scientific/camera expectations rather than inventing new ones.

Also calibrate Retry claims. The census Retry A20 case currently proves focus/visibility after explicit teardown; it does not press Retry or verify recovery. The record's broad statement that every listed control remains usable goes beyond that specific case. A9's journey-list integrity case similarly proves a visible Retry, not its operation. Exercise the already-required Retry recovery paths with a failing-then-good fixture (including the retired census Retry), or state precisely what remains unproven and bring it back for disposition. This requires no provider retrieval: use the existing pinned fixtures.

Keep the original-controls recovery tests. This is a bounded completion of the approved acceptance plan, not a request to adapt and rerun every legacy suite.

## R3 — A15 needs accessibility-tree evidence, not only focusable DOM coordinates

Approved A15 is “the order a screen reader reads in (accessibility tree) matches the visual order at 390 px.” The current A15 inspects focusable elements' DOM order and their vertical coordinates. That is useful, but excludes static headings, explanations and other nonfocusable content and never reads the accessibility tree.

Required: retain a bounded browser accessibility-tree check at 390 px for the overview and representative selected journey/counts views. Check that meaningful headings/text and controls are exposed in the intended reading order, host-hidden content is excluded, and the live regions retain their roles/names. Keep the DOM-order check as a separate check. This is not a request for VoiceOver, a real screen reader or device smoke; those remain explicitly untested. Do not label the DOM proxy as completed accessibility-tree coverage.

## Records and return

- Qualify the host-on legacy suite stops as intentional visibility differences **plus unexecuted later coverage**, not proof of every later behavior. Preserve exact main failures and their names. The carried `animals-tab-ui` 13f failure remains unrelated.
- Update the acceptance record to match what actually runs, including direct teardown versus a later-fault trigger, focus-only versus usable Retry, and cold versus settled traversal. Do not erase the current evidence or inflate the existing 116/0 result to include checks added later.
- File this review/evidence unchanged, adopt the refreshed single master, complete these focused checks on the same branch and return the exact new head for recheck. Reuse unchanged screenshots and earlier evidence explicitly. No new served change is assumed; report any actual code change with its reason, budgets and proportionate retesting.
- Then HOLD. No RC, merge or deployment follows from this review. Keep real-cache delivery for RC after the preview passes and Chad gives that go.

## Limits

Independent work here is exact Git/packet/SRI/hash/source/log/measurement review, inspection of three supplied screenshots and a 28-check DOM-model execution. No new native browser, live Pages, real-device, screen-reader, actual bfcache, power/performance or scientific-source test ran. Browser and screenshot results are Claude's supplied headless Chromium evidence; native device/browser limitations remain in ME-014, with no new deferral inferred. No inbox/email or maintenance task was started.
