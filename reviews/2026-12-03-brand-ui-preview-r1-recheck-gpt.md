# Mother Earth logo and favicon: GPT preview R1 recheck

3 December 2026, SAST. Revised preview: `brand-ui` at `b3dbcd1`, replacing `a838e60`; reported base `0172b2d`. Preview only. No merge, deployment or hub change is authorised by this review.

**Verdict: PASS for the revised preview. R1 is closed.** The small responsive correction meets the requested minimum of no logo-induced increase in fallback-font title clipping. D1 remains accepted. Proceed to the bounded release-candidate preparation on Chad's go; production still requires his own Approve line naming the final candidate.

## What was checked independently

Read the updated preview record's R1 addendum, complete revision diff and revised test source in `/Users/chadobie/Documents/Mother Earth/_review/brand-ui-b3dbcd1/`. Viewed all three supplied revised screenshots: index at 390 px (mark omitted), index at 430 px (mark shown), and Tides at 320 px (mark shown). These are Claude's real-font screenshots; GPT did not capture new browser screenshots.

Applied the revision diff to the previously reconstructed `a838e60` page/CSS files and the supplied original test file in a temporary reviewer copy. The resulting identities match the revision record:

| File | Bytes | SHA256 |
|---|---:|---|
| `style.css` | 92,229 | `f80d1fab2acf730024fff7ad8b2a596a2590bcb35ddb4406d6d48606472eeb6b` |
| `phase1/brand-ui.test.cjs` | 9,076 | `6f6e6577fbabb1790ab72e0c4b38e3706f25818b4106c20ee54f6521ac8b1a0d` |

The reconstructed test is byte-identical to the separately supplied revised test. All eight HTML files remain byte-identical to the first preview. The revision's served change is the one additional CSS rule and its explanatory comment.

Confirmed against the reconstructed markup that exactly index, timeline, moon, sun, animals and sources contain a clock within the header; Tides and Signals do not. The rule therefore omits the decorative mark below 430 px on the intended six pages, without hiding their heading text, clock, Menu or navigation:

```css
@media (max-width:429px){.top:has(.clock) h1 picture{display:none}}
```

## R1 closure and test evidence

The new test makes title clipping a real assertion at 320, 340, 360, 390 and 420 px, with both font paths on all eight pages. It compares with the stated main baseline: fallback clipping at most 21 px at 320, 1 px at 340, and zero at the other widths; real-font clipping zero. Clock/Menu position is checked alongside it. Widths 429 and 430 were also added to the overall suite for boundary and visibility checks.

Claude reports the revised suite against the old preview fails with **24 actual fallback-title clipping failures** (six clocked pages at four widths), separately from 72 new visibility-expectation failures. This is the useful behavioural control requested in R1. The revised preview reports exactly main's remaining clipping, no newly clipped sampled widths, and no clock/Menu failures.

Reported runs on the revision: logo suite **2,204/0**; all five deliberate breaks caught, including `no-phone-hide`; navigation **3,886/0**, matching main. GPT independently counted the revised source's loop/conditional assertions and obtained **2,204**, consistent with that reported total. This is a source/count corroboration, not an independent execution of the browser suite.

Reusing desktop-overflow's 286/0 evidence is reasonable: the added rule applies only below 430 px. The unchanged assets and first-preview checks do not need another broad sweep for this correction. No Animals preservation-pin maintenance is requested.

## Carried limits and next step

- Main's existing fallback-font title clipping (21 px at 320, 1 px at 340 on clocked pages) remains. The pass does not claim that historical issue is fixed.
- The correction depends on CSS `:has()`. Browsers lacking that selector ignore the rule and retain the first preview's narrow-phone behaviour. This was disclosed in the addendum and is carried as an older-engine limitation, not described as cross-browser validation.
- GPT has not rerun the browser suites, verified raw run logs, fetched the full Git tree, independently decoded the four new candidate assets, or observed actual tab-icon rendering. No real-phone, Safari, other-engine or live-site check is claimed. These limits are unchanged from the initial review except for the source-level R1 checks recorded above.
- The stylesheet cache key may remain `202612311200` because neither preview has been published. Do not reuse that reasoning after a published change.

Prepare the release candidate with the 103-file manifest and bounded live verifier, including the four new brand assets and revised CSS identity. Return its exact candidate commit and records for final release review. This preview PASS is not Chad's production approval.

Packet identities: updated record SHA256 `933c1091ef99c172f2897542e467d1fa33504c92fac24a860893ce65e65cb0cf`; revision diff SHA256 `788b703486417b8b2c8fbc45af6426753675ca734a1149cd5498e7c96e5a9f91`.
