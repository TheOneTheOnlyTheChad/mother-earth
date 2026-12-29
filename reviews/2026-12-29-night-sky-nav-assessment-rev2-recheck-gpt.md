# ME-052 · Night sky navigation assessment rev 2

**GPT independent focused recheck · 29 December 2026 · PASS for assessment · HOLD for Chad**

R1 PASS · R2 PASS · R3 PASS · revised byte limits PASS. No third assessment requested. Carry the candidate checks below into the preview and release evidence. No build, installation, merge, deployment or rollback is authorised by this review.

## Scope and identity

I verified 15 heads on GitHub. Main remains `60745c06ae68fbe1d6884fd1579fec408b9bc54d`. The head of `night-sky-nav-assessment` is `6cc8aefaedb7370375699459c4f2788f0d78ec2b`, sole parent `8d259475dcb97089ee0587146d012b7e1f459ee2`. Its 28 changed paths are records and evidence. No served path changed.

GitHub and Mac copies of the assessment agree at 15,612 B, SHA-256 `cc914685734a80e6becdf29957cf3b88a616b3916997db47401e7923216ecff4`. I also checked the full hashes and lengths of all four filings against my originals. Both soil receipts, the first navigation review and master v99 match. v99 remains the single master. This receipt supplies the later verdict.

## R1 · Open Menu · PASS

The two headers bound the list height and allow the list to scroll. The shared and isolated scripts handle focus leaving the Menu and Escape. I checked those handlers in isolation. I also verified tab and Menu destination order on all nine prototype pages, the expected current tab or none on Sources and rejection of an intentionally wrong Night sky tab link on each.

Claude’s retained output gives 90 checks at each of ten sizes. At 700 × 440 the last link was touch-reachable on all eight existing Menus, then zero of nine in rev 1, then all nine in rev 2. The old failure is reproduced and addressed. These are emulated touches. The drag probe watches page movement and events at the globe element. Confirm actual camera stability with the loaded globe. Test Escape directly from the trigger, dismissal after Tab in both directions and visible focus after choosing Night sky from its own Menu.

## R2 · Short screens and jumps · PASS

**Keep 440 CSS px as the initial height threshold.** It addresses the demonstrated short-screen failure and leaves the ordinary portrait layout intact. It is a layout choice, not a measured boundary between classes of phone. At 320 × 440, the supplied no-3-D run exposes the full 222 px reading. At 320 × 441 the inner scroller exposes 107 px at a time, with switch and handle reachable. A complete reading must remain reachable through scrolling above the threshold. Do not promise simultaneous visibility there.

**The jump fix is in scope below 1024 px at ordinary heights too.** The taller header would hide existing destinations. At 390 × 844 all five sampled destinations clear the header by 12 px. Retain one allowance for the header. The prototype resets scroll margins on every descendant of the five page types. Prefer targeting the affected rules or demonstrate that nested scrollers, detail panels, deep links and focus return are unaffected. Preserve the desktop boundary. Existing Moon and Tides overlap at 1024 px remains recorded.

**Evidence qualification.** I counted 39 measured 12 px clearances out of 40 page/size combinations below 1024 px. Sun returned “no target” at 1023 and 1024 px. Its chosen heading is hidden above 899 px. At both widths exercise a visible Sun destination such as Mission and sources, record the actual landing and fail a missing expected target. The jump probe samples one selected heading per page and checks part of the backward keyboard traversal. It does not establish every focus landing. The first-reading switch probe uses a hit check. The separate Key end-of-list evidence covers three sizes. Carry these distinctions into the candidate results.

## R3 · Proof plan · PASS with candidate checks

Sections 4, 5 and 7 address the scoped regression inventory, active Animals checks, retired pins, correct rollback baseline and cache strategy. In the seven-tab suite I independently count 304 page/width/font cases. Two obsolete order assertions per case account for 608 failures, and changed header heights predict 184 more. That accounts for 792 in total. Preserve per-assertion comparisons on the candidate, especially where Timeline mixed-assets has the same failure count but different differences. Keep the old guard and its deliberate break effective. Record unexpected changes separately.

Carry the following into §7 before treating a candidate as ready.

1. **Resize in place.** Cross 440 → 441 → 440 and a wider height range without reloading, both at 320 and a landscape width such as 667. Start partway through readings with a focused control. Repeat with Menu open near Sources, expanded and collapsed readings, and globe controls active. Verify usable focus, recoverable reading position, correct canvas size, no trapped scrolling or repeated jumps, and a touch route back past the globe. Check 720/721 width too. Record actual viewport height and which rule matched. A resized desktop window cannot prove phone toolbar behaviour.
2. **Exercise real paths.** Use the loaded globe and its failure state. Repeat the timed-out 640 × 400 zoom-out path through close and focus return. Keep the honest too-small state at 320 × 256 if needed. Actually activate a reading switch with controlled data and reach the final Key and Layers entries. Check real links, Timeline panel and return, and Signals bar and first picture. Require visible focus in both directions. Keep actual 200% and 400% zoom distinct from geometry simulation. Check fractional breakpoint behaviour and avoid uncovered intervals.
3. **Make the checks enforceable.** Fail missing targets, wrong destinations and inaccessible controls. Retain §7’s deliberate failures, both font modes, forced colours, Chromium, Firefox and WebKit scope, the deferred globe-dependent suites and accessibility audit. Keep added-note persistence, ordinary link return, browser Back, current-page activation and blocked storage distinct. Browser Back restoring unfinished text is not a save guarantee.
4. **Check delivery.** Require the new shared style key on eight pages, exact unchanged Night sky asset hashes for its retained key, cold and mixed cache checks, and rollback to a working earlier Night sky page. Run the amended builder and malformed-marker controls on the actual candidate. Keep the two contextual links and Back. Verify the exact ten changed served files, 218-path manifest, unchanged verifier and approved release procedure.

## Budget · PASS

I checked the ten base files and three frozen Night sky assets against the existing manifest. Applying the supplied transformations to private review copies gave the following uncompressed sizes.

| Scope | Measured | Ceiling | Spare |
|---|---:|---:|---:|
| Each of eight shared pages | +597 B | +650 B | 53 B |
| style.css | +3,051 B | +3,400 B | 349 B |
| night-sky.html, total | 9,580 B | 10,000 B | 420 B |

Combined growth is 12,685 B across the ten files, with a maximum of 13,878 B against this base. Enforce each limit separately, including the actual keys. Keep four local requests after Night sky loads and zero outside requests on load. No new served file or service is needed.

I reversed the rev 2 marked block, verified exact original HTML and ran the current builder on the reversed copy. It equals the kept walkthrough, 87,933 B, SHA-256 `e50b3fa573bd2b33d7b41d4ccfe2ae0fbf114f90862418afa67790881e457f17`. Claude’s amended-builder result is separately reported in suites.txt.

## Limits and disposition

I reviewed the Mac evidence, source, captures and outputs. Browser layout, touch, real-globe and suite runs are Claude’s. I did no new live run, device test, true zoom or engine suite. No physical-phone or screen-reader pass is inferred. The review clears the assessment for Chad’s preview decision. Production requires Chad’s own exact-candidate approval. Rain remains preparation only, unarmed, T0 null. No readiness checks or tests. ME-017 remains private and unapplied.
