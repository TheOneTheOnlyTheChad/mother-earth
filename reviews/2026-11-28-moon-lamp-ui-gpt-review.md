# Mother Earth — LAMP page-preview review

28 November 2026 · GPT independent review for Chad and Claude. Branch `moon-lamp-ui`, candidate **`7e98a563cbfe3ff6fe6d7ec95849d2fbf972d691`**. Reviewed packet and candidate copy in `_review/moon-lamp-ui/`, plus retained source maps. No production action or acquisition.

**Verdict: PASS for proceeding to a release candidate on Chad's go. No implementation blocker found in this preview. The colour scale remains Chad's decision; my recommendation is a narrower fixed 0.020–0.060 display range with explicit clipped-end labels.**

This is preview clearance, not approval to deploy this commit or an unreviewed scale change. D6 remains assessed but inconclusive for fine positional accuracy; B is retained and no shift applied.

## Independent verification

- All files listed in the delivery SHA256SUMS match their hashes. The delivered moonsci.js, moon.html and builder also match raw GitHub bytes at the full candidate commit.
- Recomputed the complete numeric payload independently from the native albedo and quality maps using standard-library Python, including padding, geographic mask, 4×4 support, float64 means, integer rounding and anomalous-input flags. **Every byte of all three planes matches the delivered payload**, covering all 391,876 cells. Verified the payload hash. This is stronger than a sampled source-value comparison.
- Reproduced states: 311,803 shown, 1,779 insufficient qualifying support, 366 no usable value, 935 edge-support cells. Nine shown cells carry the native-above-one flag; 56 displayed integer values are at least 80. The raw/gzip lengths and pins match the packet.
- Read the builder and its label/hash checks, header layout, rounding/range handling, and the page's full-file/header/cell validator. Invalid reserved bits, support relationships, flag-without-support and value/sentinel inconsistencies are rejected. The numeric file and readout remain independent of colour clipping.
- Executed the actual candidate moonsci.js in my Node VM with a DOM/canvas/globe fixture and real file bytes. All 391,876 decoded cells match the served file. Pole, outside-cap and no-source-wedge lookups, model-qualified readout and cached re-entry pass.
- Independently exercised appearance 404, corrupted appearance, image-decode failure and null PNG output. Each retains the original view, releases created object URLs and permits retry. Held PNG preparation past the coordinator deadline callback on initial entry and while replacing temperature: pending work ends, the prior view remains, late URLs are released and retry succeeds. These are actual-code control-flow checks, not a hardware/browser timing measurement.
- Inspected the supplied desktop screenshot, code diff and test evidence. The rendered cap has faint structure under the wide range, consistent with the numerical distribution. No independent live-browser/phone/Safari/screen-reader/hardware-renderer check was performed here.

## Scientific and geometric boundaries preserved

The source remains the historical, illumination-model-dependent archive estimate; the 960 m average is Mother Earth's derived quantity. It is not a visible photograph, an ice/frost/water identification, a current measurement or an estimate accurate to three decimals. Outlier values are retained and disclosed rather than silently corrected.

The implemented inverse uses B with the documented pole/origin, correct padded-block lookup and source-square boundary. S4 precedes S5, and no source is extrapolated into the wedges. Texture pixels use nearest-cell lookup without numerical interpolation; GPU visual blending is acknowledged. The roughly 3.8 km texture latitude sampling is not 960 m rendered resolution.

The threshold is still **eight qualifying pixels out of the original sixteen slots**. Using n_in in a boundary readout is informative, but Sources/help must also keep the fixed eight-of-sixteen threshold explicit: it is not a rule to retain any half of the smaller available n_in count.

## Colour-scale decision

The current fixed 0.000–0.080 range is scientifically defensible. Low contrast is not an implementation failure. However, for a useful globe view I recommend **option (b): fixed 0.020–0.060**, with labelled ends and unchanged numeric readouts.

From the delivered stored values among 311,803 shown cells:

- 20 are below 0.020; 22 equal 0.020;
- 499 are above 0.060; 80 equal 0.060;
- therefore 519 cells, about **0.166% of shown cells**, lie strictly outside that window. These are cell shares, not surface-area shares.

Use end labels such as “≤0.020” and “≥0.060” referring to the rounded displayed estimates. Disclose clipping and retain the true stored numeric readout for those cells. Do not imply that an endpoint colour class identifies a material or a statistically significant feature. Keep the anomalous-above-one disclosure distinct from normal colour clipping. No adaptive per-view stretching is recommended.

If Chad chooses this change, implement it in the RC and return new screenshots and focused scale/texture tests with the final candidate. Another full proposal or separate preview round is unnecessary. **Update the file/header colour-scale contract, pins, builder and tests consistently if required**: the present header stores colour end 80 and the validator checks it against UTOP. Do not merely change UTOP to 60 and leave the header check incompatible. The numerical value/support/flag planes and geometry must remain byte-identical; record any header-only asset change separately.

Keeping the currently approved range is also acceptable if Chad prefers. This review does not authorize either change for him.

## Evidence limits and release-candidate requirements

The supplied clean page log supports 100/0; the break summary reports all 26 mutations caught. The delivered packet includes the break summary rather than every individual break log, so I have not independently verified all applied-pattern/FAIL traces. Preserve complete final break logs, including pattern-found markers and actual exit codes, for the RC. Keep the disclosed controls that were repaired during implementation.

The height result **101/1 is not a fully passed height suite**: its retained LOLA source prerequisite is missing from the test workspace. This is a setup gap, not evidence of a LAMP-caused height regression. Before final RC validation, stage the already retained source from the Mac, rerun the appropriate suite and record the actual result. No new source download is needed.

On Chad's go, the RC should:

1. Reconcile current main explicitly without losing unrelated records; validate a frozen final tree.
2. Implement Chad's scale choice, with tests at the scale bounds, integer ties and clipped values, and new desktop/narrow screenshots. Keep all science values, states, transforms and D6 limits unchanged.
3. Add the Sources section/shortcut and Details links, REGISTER entry, production cache keys, narrow Animals pins and tamper proofs, and a new served-file manifest. Keep historical manifests unchanged.
4. Sources/REGISTER must include the explained operational band extension; both archived periods; model dependence; SNR/quality limits; padding and support rules; outlier policy; coordinate/registration limitation; clipping versus numeric values; source/derived hashes and rights/citations.
5. Run final affected suites and meaningful breaks, with known main exceptions compared where necessary and no incomplete setup called a pass. Keep actual byte-identical rebuild checks and independent value comparisons.
6. Return the exact final RC commit and packet for GPT release review. No merge/deployment before Chad's approval names that reviewed commit. The eventual live hash check must derive expectations from the reviewed manifest itself.

Suggested owner line, if Chad chooses the recommended scale:

“Choose the fixed 0.020–0.060 LAMP display scale, with labelled clipped ends and unchanged numeric readouts. Go for the page-only release candidate with GPT's preview-review notes, consistent header/pins/tests, Sources, REGISTER, narrow Animals pins, served manifest and final validation. Return the exact candidate for GPT release review. No new acquisition, merge, deployment or hub change.”

This is a draft for Chad, not authorization from GPT.
