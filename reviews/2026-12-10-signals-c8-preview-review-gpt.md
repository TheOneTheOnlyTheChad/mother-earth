# SIGNALS C8 preview — independent GPT review

10 December 2026, SAST. **REVISE: one blocking cross-section regression; HTML cap decision also outstanding.**

## Identity and evidence

Reviewed `signals-c8-ui` at **`101e995c13eaba6a9f5eb450e42062d45fb83bac`**, from assessed head `0d319d3aa2392b42b67d6c1fbab4793e49277ed2`. GitHub comparison independently confirms this identity and the changed-file scope. The packet's SHA256SUMS entries all verify. The local page, module and builder Git blob hashes match the remote comparison.

Fresh GPT checks: builder suite **33 passed / 0 failed**, including its independent grid/percentile recomputation and internal controls; code and page-diff inspection; measured sizes; browser reproduction on a loopback server serving the unchanged packet over the released public dependency files from the Mac mirror. This was the actual preview page, not an injected replacement module. Private source inputs were used locally only by the builder suite; the preview server allowed public paths only.

## R1 [P1] — C8 duplicates the solar section's DOM IDs

The C8 additions introduce `sx-status` and `sx-view`, already used by released section 10. In the committed preview these occur at page lines **304/565** and **306/567**. Both modules and the existing solar loader obtain elements with document-wide ID lookups. The original solar loader and module therefore target C8's earlier elements.

**Fresh browser reproduction:** open the actual preview, choose “The whole day (NOAA levels)” and let it load. The day chart and 12:06 readout appear. Then click section 10's “Show the X-ray record”. The solar view stays empty and its status stays “Not loaded…”. C8 changes to “The day view could not be drawn (a drawing step failed); it has been withdrawn.” Its view is empty too. This is a regression in a released neighbouring feature, not merely an HTML-validation concern.

**Required fix:** give C8 collision-free element IDs, update every C8 reference (module, loader, markup, ARIA and tests), and preserve solar's released IDs. Add a whole-page duplicate-ID check and an interaction check which opens both sections in both orders, closes/retries C8, and verifies independent DOM, messages and data. Demonstrate those tests fail at this preview head. Run the focused solar suite as an affected shared-section regression, alongside the already selected C8/sound/shell checks. Byte-identical solar code alone does not prove preserved behaviour when its DOM bindings change.

Return a revised preview for focused recheck. No RC progression yet.

## Recording workarounds

The two changes are reasonable in principle, and are not additional holds:

- Using the existing player's **Stop** action gives truthful “Stopped.” status, but **rewinds playback**. Record this as stopping/rewinding, not pausing with position retained. The original audio pause handler does not update its message; code inspection supports Claude's explanation.
- The zero-height/overflow/visibility wrapper with `inert` preserves child layout and removes the collapsed recording from interaction. This is a reasonable containment of the released module's redraw fragility without changing released bytes. Keep the latent issue tracked. It is containment, not a repair of the released module.

GPT reviewed those implementations and the relevant released code. Claude's playback/round-trip checks are reused with attribution; GPT did not independently play the audio or re-prove the observer failure in the browser. Recheck both workarounds after R1's DOM rename.

## Cap recommendation

Measured static growth is **4,575 B** against the frozen 121,071-byte `be06388` page, **575 B over the currently agreed cap**. GPT recommends option **(a), 4,600 B**, keeping the interpretation/quality qualifications beside the chart. That would leave only 25 B headroom at this head. The revised namespace fix must be remeasured; no additional cap increase is implied.

Module 14,931 B, grid 230,400 B, comparison JSON 17,723 B and total first use 263,054 B agree with the packet. These are raw assets, not measured network transfers. No cap decision is attributed to Chad in this review.

## Science, tests and limits

The builder tests independently reproduce the assessed grid hash, the 1,088 exact clip values and per-band percentiles, short-minute metadata, corrected codec and 113 checked / 1 mixed / 46 unchecked row classes. The source-edge and constant-density assumptions are disclosed. The actual plotted clip and percentile values fit the fixed spectrum axis; no out-of-axis clipping defect was established for this payload.

Claude's UI 79/1 at agreed caps (80/0 with CAP_HTML=4600), shared 87/87, 66/66, 114/114 and privacy findings remain attributed to Claude. The 25 break controls are **composed**: 24 ran before test 8m and one reran after it. The statement that adding a test cannot turn an existing failing control into a pass is reasonable if the underlying tested bytes stayed unchanged; it is not one fresh final 25-control run. No redundant blanket rerun is requested.

GPT did not rerun the full UI suite (local Playwright package unavailable), all break controls, shared suites, narrow-screen visuals, private activation scan, physical devices, accessibility, hidden-tab/bfcache or slow-network tests. The independent browser exercise was a bounded functional check. The R1 regression shows why the next focused check must cover solar as well.

No implementation file, production setting or release was changed by GPT. The report and evidence should be filed unchanged by Claude.
