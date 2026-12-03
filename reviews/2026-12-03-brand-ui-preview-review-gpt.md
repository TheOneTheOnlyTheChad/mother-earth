# Mother Earth logo and favicon preview: GPT review

3 December 2026, SAST. Candidate: `brand-ui` at `a838e60`, reported base `0172b2d`. Preview only; this review authorises no merge, deployment or hub change.

**Verdict: REVISE, one bounded correction (R1).** The normal-font header previews look good and the change is appropriately small. Hiding the decorative mark in the crowded 721-960 px band (D1) is acceptable. The logo-induced increase in phone-title clipping with fallback fonts (F1) should be corrected before the release candidate.

## Evidence and independent checks

Read the supplied preview record, complete nine-file page/CSS diff, and new test source in `/Users/chadobie/Documents/Mother Earth/_review/brand-ui-a838e60/`. Viewed all eight supplied header screenshots: Earth at 1440, 1024, 600, 390 and 320 px; Moon at 1280 px; Signals at 800 and 320 px. These are Claude's real-font screenshots, not independently captured GPT screenshots or fallback-font evidence.

Applied the supplied diff to temporary copies of the nine current Mac mirror files. Patch application succeeded and **all nine reconstructed files matched the byte counts and SHA256 prefixes in the preview record**. This verifies correspondence between the supplied patch, local baseline copies and record. It is not an independent Git fetch or verification of the complete candidate tree.

Packet identities:

- Preview record: 7,604 B, SHA256 `dd4fd138c7494fce8402d0b51065e4408b09a54133c5ca563dbe1a3dd249c541`.
- Page/CSS diff: 12,053 B, SHA256 `650c3f0035c3935ebcf331bd96af896e479a4a77cf931bf1cf34fb3aad5dd706`.
- `brand-ui.test.cjs`: 7,982 B, SHA256 `e61e9aefe115c87d56b167a710e1c62463e26da06670645c41c5cb233e9db95f`, matching the recorded prefix.

The scoped diff preserves the eight heading texts, subtitles, clocks, navigation and current-page attributes. It adds the decorative picture/image, three icon links per page, a fresh shared stylesheet reference, and one appended CSS block. The fallback typography itself is unchanged; the added mark consumes more of the existing title space.

## R1: prevent the logo from worsening fallback-font title clipping

Claude's own measurements establish the regression:

| Width | Main fallback title clipping | Preview fallback title clipping |
|---|---|---|
| 320 px | 21 px | 51 px |
| 340 px | 1 px | Not quantified in the supplied record |
| 360 px | Not listed as clipped | 11 px |
| 390 px | Not listed as clipped | 26 px |

This expands a baseline problem into additional common phone widths. The stated goal includes a readable header at narrow widths. Real fonts fitting does not remove the fallback path: the pages use externally loaded fonts and the preview explicitly tests their failure.

The new suite currently cannot reject this regression: for real fonts it asserts `m.clip <= 0`; for fallback fonts it merely appends positive clipping to `fallbackClips` and reports it. Therefore 1,924 passed checks do not establish fallback-title readability. The existing navigation/overflow suites cover other header properties and do not establish that either.

**Requested correction:** make a small responsive adjustment that removes the logo-induced loss of title space on clocked pages. A conditional reduction/omission of the decorative mark where space is insufficient is acceptable; a compact arrangement is also acceptable. Keep the title, clock/UTC, Menu and navigation available. There is no requirement to redesign the header or repair unrelated pre-existing typography.

**Minimum acceptance:** fallback title clipping is no worse than the unchanged main baseline at the affected widths, and no newly clipped width is accepted merely because another width clipped on main. Showing the full title would be preferable, but fixing all historical baseline clipping is not a prerequisite for this logo change.

Add a focused assertion for the clocked pages with fallback fonts at 320, 340, 360, 390 and 420 px (and any breakpoint introduced by the correction). Prove that the assertion fails on this preview and passes on the revision. Check the real-font path and the no-overlap/Menu behaviour alongside it. Do not merely change the reported exception list to accept F1.

## Accepted scope and proportionate validation

- **D1:** hiding the decorative mark at 721-960 px is a reasonable layout tradeoff. Heading text, navigation and Menu take priority. This does not require a broader header redesign.
- Decorative `alt=""`, explicit dimensions, regular versus heavier small artwork, local assets and icon declarations are appropriate in the supplied markup.
- Claude reports navigation 3,886/0 and desktop overflow 286/0 on both main and branch, logo suite 1,924/0, and four caught deliberate breaks. Those are Claude's results. The invalid overlapping runs were disclosed and replaced; they are not relied upon here.
- Keep the selected-testing approach. Reuse unchanged asset evidence. Recheck the shared-header behaviour affected by the responsive correction and its focused assertion; no Animals preservation-pin chain, unrelated feature sweep or mandatory phone/Safari programme is requested.

## Verification limits and next step

The packet contains the diff, record, test source and screenshots, but not the four new asset files or raw run logs. GPT has not independently decoded those candidate assets, rerun the browser suites, observed tab-icon rendering, or tested real devices/other engines. No claim of a complete candidate-tree or live-site check is made. Candidate assets and their exact served identities can be checked in the release candidate.

Return a small preview revision addressing R1, its exact commit and focused evidence. After that recheck, proceed to the bounded release-candidate manifest/verifier work on Chad's go. No production approval line is proposed at this preview stage.
