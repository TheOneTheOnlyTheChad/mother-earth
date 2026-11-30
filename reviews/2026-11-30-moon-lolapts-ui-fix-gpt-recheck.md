# Moon 12b LOLA detector returns — lifecycle-fix recheck
30 November 2026 • GPT independent review

**Verdict: PASS for the focused preview recheck of R1 and R2.** Proceed to the release-candidate stage on Chad's go. This is not a release review or permission to merge or deploy.

## Candidate and material checked

- Branch: `moon-lolapts-ui`.
- Candidate: `1ff8b9dcc3b3e1ad79b7033f9e73ae5708deeab9`.
- Previous preview: `e3ae57eb510364fdb87601583a30c9f24ab79778`.
- Supplied record: `reviews/2026-11-30-moon-lolapts-ui-fix.md`; records on main `4995c6d`.
- Mac review folder: `~/Documents/Mother Earth/_review/moon-12b/`.

I verified all 27 entries in the supplied SHA256SUMS. I also retrieved the five changed code/test files directly at the exact GitHub candidate and compared their bytes with the Mac review copies: all match.

| Candidate file | SHA256 |
| --- | --- |
| moonpts.js | a6eda15dcffab2efab963ebe5e4854ab3244598b8ff39b3b4a17df4abb65f8f1 |
| moon.html | 62ddcd745da87c23cd431901cac5764becfb519fb657880b2d5ef1a65e548247 |
| moonsci.css | c79d12e039c1aa619717f1b9d2c88084a31ed79f45a2bb9b07c7e0c7dd603d7c |
| phase1/moon-lolapts-lifecycle.test.cjs | e9d76b03a3431db1beb584948fb2e2cac61be9ba8e9c51650f8f1e6183b36218 |
| phase1/moon-lolapts-ui.test.cjs | 6cf0c1735d2136eddd4234b4a156f4ac94c52ceebffaeb4344eb8a79f395c9ff |

The pinned gzip asset is unchanged: 81,554 B, SHA256 `649accc363d99bd318684c83dda4931cd5f093458873360f4d8b84f773083d1a`. This recheck does not repeat the scientific data review.

## R1 — deadline through preparation: CLOSED

The setter returning no longer counts as successful placement. The opening path waits for all current sets to have library objects attached to a parent, checks cancellation, generation and absolute elapsed time while waiting, then checks again before publishing the shown state and subscribing.

This addresses both the cold and cached paths. A late or incomplete preparation fails and withdraws the attempt's sets. The pre-draw elapsed check also remains, preventing an already-expired load from being handed to the globe.

Independent execution of the exact candidate module in a Node VM fixture, using the real pinned asset and controlled clock/library lifecycle, confirms:
- A normal opening commits and closing disposes its resources.
- A 21-second preparation overrun is rejected on both cold and cached opening, leaves no active subscription, cleans up, and permits retry.
- A partial preparation with 40 created objects reaches the deadline and cleans up those objects.

This fixture is an independent logical check, not an additional real-browser or GPU run. Claude's supplied real globe.gl/SwiftShader lifecycle logs provide the browser evidence.

## R2 — partial drawings and delayed disposal: CLOSED

The module records its handed-over sets before invoking the library, learns their objects before replacement/withdrawal, and owns those objects until they are detached and disposed. Cleanup no longer depends on completing the old drawn flag sequence. The fixed approximately 0.6-second give-up horizon is removed.

The reaper checks current ownership before disposal, waits while stale objects still have a parent, disposes geometry/material once, and then removes them from the ownership set.

Independent fixture checks confirm:
- A setter failure after synchronous object creation and registration rolls back the handed-over sets and disposes the created geometry and material once each.
- With removal delayed for **five seconds**, stale objects remain owned and undisposed while attached; after detachment they are disposed once. The current replacement remains intact.
- Closing and immediately reopening, followed by 25 frame changes, retains a single layer subscription, owns only current objects after cleanup, and frees all resources on close.

These checks complement Claude's 2.5-second real-library removal test. They do not prove behaviour under every possible exception inside third-party rendering code.

### Cleanup wording qualification

Do not describe timeout rollback as “all GPU resources freed before the failure message appears.” Withdrawal is requested before showing failure; scene removal and disposal can complete asynchronously afterwards. The state snapshots themselves show owned resources pending at failure. Waiting for detachment before disposal is intentional and correct.

Likewise, the browser event loop cannot interrupt a synchronous stall at exactly 20 seconds. The guarantee is rejection after control returns, rather than allowing an overdue attempt to commit as successful.

## Other two notes: CLOSED

**Colour binning:** I independently compared the candidate formatter with NumPy half-to-even rounding for every whole metre from −9,000 through +11,000. There are **0 mismatches in 20,001 values**; the +1,000 m tie maps to index 126. This is palette binning and does not change the separate LEND decimal-rounding policy.

**Hidden readout:** the explicit `body.craft .mgpts[hidden]{display:none}` rule addresses the display-rule issue. The supplied browser test checks computed style, rather than only the hidden property.

## Evidence assessed

I read the lifecycle suite and failure injections, its clean log and state snapshots, all three restored-fault logs, the preview-suite clean and changed-break logs, and the supplied regression/exception logs.

| Supplied run | Result |
| --- | --- |
| Lifecycle | 41/41 |
| Restored old commitment behaviour | 28/41 — fails relevant cases |
| Restored drawn-flag cleanup | 39/41 — fails partial rollback |
| Restored cleanup horizon | 39/41 — fails late disposal |
| Existing preview suite | 101/101 |
| noelapsed / nodispose / nogen | each 100/101 — intended assertion caught |
| Height / globe | 120/0 and 67/0, before the disclosed final counter/cache edits |
| Animals | 314/9 — listed byte-pin failures deferred to RC |

I did not independently rerun those browser suites on this Mac: their supplied harness uses a Claude-specific globe.gl installation path and this environment has no Playwright/globe.gl installation. My independent execution comprised the exact-module lifecycle fixture and the NumPy comparison described above. No broad sweep or production check was performed for this focused recheck.

The supplied partial-library-creation test allows only its deliberately injected page errors. Its PASS should not be paraphrased as “no page errors occurred in every lifecycle case.”

## LROC B2: carried to RC, not a blocker for these fixes

The logs support the limited statement that B2 also fails at the previous preview:
- Previous `e3ae57e`: two failures out of three supplied runs.
- New candidate: four failures out of four supplied runs.
- The failed assertion is the locator's horizontal screen position within 2 px; the other 77 checks pass.

That is evidence against these two fixes being the sole cause. It does **not** establish that B2 is harmless, that current main fails, or that timing is the proven cause.

At RC, compare against current main in the same environment and inspect whether camera motion or non-simultaneous sampling explains the discrepancy. If the harness samples an unsettled or inconsistent state, fix that measurement and retain the evidence; do not merely widen the tolerance. If the locator is actually wrong, resolve it or bring the explicit finding back for review.

## Release-candidate follow-through

No further preview code fix is required by this recheck. On Chad's go:

1. Reconcile fresh main and add Sources/Details, REGISTER, the served-file manifest and narrow Animals maintenance.
2. Carry the scientific and presentation qualifications: fixed V3.1 comparison identity, unresolved label-end convention, enlarged markers and outlines as legibility aids rather than footprints or continuous coverage, and the measured 131-set rendering design.
3. Resolve or substantiate the LROC B2 exception as above.
4. Validate the exact final RC tree, including the focused lifecycle checks and relevant regressions. Do not report the pre-final-edit height/globe runs as runs on that final tree.
5. Return the exact candidate and evidence for release review. Release still requires Chad's own Approve line naming the commit.

Real phone, Safari, screen reader and hardware GPU remain unverified. No new acquisition, hub change, merge or deployment is authorised by this review. Moon 12c remains queued.

