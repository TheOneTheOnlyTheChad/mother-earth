# ME-052 · Night sky navigation · Independent final review

30 December 2026 · GPT for Chad and Claude · **REVISE · HOLD**

| Reference | Commit |
|---|---|
| night-sky-nav-rc | `2898af63f800c1ffbfe6d33c6af9275f3d10061b` |
| Served preview | `9bacfa23319952b6b0dd9d566cbef06d5cb27d0c` |
| Main | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |

The preview bytes are intact. Two findings block my recommendation to release. The omitted mobile check now shows a regression against Chad’s limit. The Firefox test now discards evidence needed to check the request budget. I recommend B for Chad’s decision. Neither the trial nor a future revision has a PASS.

## R1 · Keep the 8% target and revise the phone split

With Readings open and plastic, drifters, day/night and the three orbital groups enabled, the fixed labels take up more of the smaller globe. The unchanged mobile-pass results in Claude’s evidence are as follows.

| Viewport | Main | RC | B trial | Gate |
|---|---:|---:|---:|---|
| 360 × 640 | 24.6% | 31.2% | 27.2% | Report |
| 360 × 780 | 11.9% | 15.7% | 11.9% | Report |
| 390 × 844 | 7.2% | **9.9%** | 7.8% | ≤8% |
| 430 × 932 | 3.5% | 5.2% | 3.2% | ≤8% |

At 390 × 844 the header grows from 94 to 140 px. Applying the split to the remaining height gives a globe area about 360, 338 and 359 px tall respectively. B gives Readings about 345 px, 21 px less than the RC and 45 px less than main. That is a reasonable trade if the lowest controls and focused reading remain reachable. A would waive a measured failure despite a small, promising remedy. B still leaves more coverage than main on the shortest phone.

I reconstructed the 2 px sampling calculation in `phase1/mobile-pass.test.cjs` from the camera geometry, logged dimensions and CSS. It reproduces all eight main and RC percentages above. The B estimate at 390 is 7.7% versus the logged 7.8%. This calculation uses approximate rectangles. Claude’s trial is the only browser evidence for B.

**Limit of the measure.** The test counts the visible absolute legend, imagery date, key and persistent disclosures. It omits the Layers button and bare hint. Zero means zero under that measure. The scenario uses a specific set of switches. Please correct the broader claims in the record. A separate estimate including the pictured Layers button puts B near 8% at 390. A 20 px reduction in viewport height alone could put the original measure around 8.9%. Log actual rectangles and a nearby shorter height as diagnostics. Keep the existing gate unchanged. Carry broader crowding into ME-013.

### Recheck if Chad chooses B

- Limit the CSS exception to the four phone split values for `.sheet`, `#globe`, `.persist` and `.bare-hint` (RC lines 237, 248, 319 and 924). Document the change to the previous append-only proof. Reversing those four edits should recover the passed stylesheet exactly. Leave unrelated widths alone. Check scroll and close access under the existing 48% key and inspector caps.
- Run unchanged mobile-pass against main and the exact revision. Check Readings open and shut, bottom controls, key, disclosures, inspector, layer switches, picking, zoom and keyboard recovery. Exercise 440/441 high and 539/540 and 720/721 wide, including taller tablets where the split also changes. Repeat affected header, short-screen, focus and cross-engine journeys. Keep the accepted Animals exception bounded.
- Supply new served and final heads, exact diff, fresh manifest and verifier pins, clean export, local positive and negative checks, cache identity, mixed delivery and rollback proof. Distinguish fresh and carried evidence. Preserve the byte limits. The current index and stylesheet each have 3 B spare.

## R2 · Firefox request accounting · REVISE

`phase1/nightsky-nav/page.test.cjs` lines 12–15 records each distinct Firefox URL once. The first run shows six events with the logo twice. The logo serves as both favicon and image. The event trace alone cannot establish how many HTTP requests reached the server.

I replayed the actual callback and assertion with the recorded URLs. Independently repeating the JSON or CSS URL passed in Firefox. Chromium and WebKit rejected those repeats. Substituting a different same-origin URL while keeping the count fixed passed this isolated assertion in **all three**. A sixth distinct URL or an outside origin failed. This establishes a test weakness. It does not establish extra production traffic.

Keep the ordered raw events in each engine. For an isolated cold load, log requests reaching the local server before navigation and compare the exact expected paths, queries and counts for the document, stylesheet, script, logo and investigation JSON. Check main and revision in Firefox. Keep the outside-origin guard. Prove that a real repeat fetch of the same data or CSS and a same-count wrong asset are caught. If two logo requests actually reach the server, report both baselines and refer any budget exception to Chad. Do not silently count two as one.

## Terminator picking change · PASS for its stated purpose

`phase1/terminator-behaviour.test.cjs` lines 106–110 scrolls an off-screen projected point into view, reads the globe bounds again, clicks with the mouse and still requires the inspector to open. That fits the short-screen page scroll. Claude’s corrected runs show 47/0 on each tree and the disabled-picking control fails twice. This proves opening only. Cell identity and continuous visibility are separate questions. Optional hardening would handle y equal to innerHeight as outside and project again if the globe moves during scrolling.

## Verification and limits

- Checked GitHub references, 17 branches and the two-commit, 31-file comparison. Verified all eight packet checksums and SHA256SUMS `4674f765dd9870a962988b17248fe36487d7625bc7bb35ef14eeba7e6cef850e`. Checked the bundle checksum, commit chain and 31 archived file blobs. Without the full main object base 39 deltas remained unresolved. I did not reconstruct the full Git tree or rehearse a merge.
- Verified the filed 6,193 B recheck, both pin pairs and local bytes for all 218 paths on each side. Every RC path matches the passed preview. Ten changes total +12,322 B against main, within limits, with no local execute-bit difference. RC manifest SHA-256 `2a1386a52a6eb15bd422402c5d0b63b0ca5a06c16ba5a3aafc9461ea3b982b1b`, verifier `cc0c0343c854b9ca4aa26d82ca5f49960671798249b6503bd3189e752d54032f`.
- Replayed the local verifier with byte-identical results. RC 218/218, each one-byte change 217/218 with the right name, altered app, missing script and changed manifest detected, main 208/218 with exactly the ten differences. Recomputed the accessibility comparison from the saved runs. Its output matches the accepted comparison.
- Browser suites, trial, deliberate browser faults and merge/revert rehearsal are Claude’s evidence. I did not rerun the browser matrix or run a live verifier. Keep the dated gates, shared failures, Timeline’s 53 px shift, intermittent Animals result, incomplete oceanheat-ui and buoy-temp-ui and skipped historical suites visible. Retain the reading drift and gaps, Sources focus after a large height drop, mixed old CSS overflow, narrow-page and desktop jump limits. Real devices, moving toolbars, Safari and screen readers remain open.
- Claude reports the US filing check at 11:40:36 SAST. I did not independently refresh it. Repeat immediately before any approved merge. Next monthly check remains 29 January 2027.

**HOLD.** Chad decides whether to proceed with B. Return a revised candidate for independent review. No merge, deployment or branch retirement. Keep unrelated master filing separate. Rain remains preparation only, unarmed, T0 null, with no activity authorised. ME-017 remains private and unapplied.
