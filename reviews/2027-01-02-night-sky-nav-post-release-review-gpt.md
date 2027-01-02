# Night sky navigation · Independent post-release review

2 January 2027 · SAST · ME-052 · GPT reviewer

**PASS for the deployed navigation. Keep it live.** The release delivered the approved files and the new entry points work. Two usability findings remain open under ME-013. This verdict covers delivery and the navigation checked here. Separate records still require review and Chad’s own approval. This note grants no operational authority.

## Release identity

| Item | Checked reference |
|---|---|
| Approved RC3 | `9d6401940dd753ba919390448e69d6b15b94534d` |
| Served revision | `ee4547d279b9f860e046e95fe68ee24d2f8849a5` |
| Merge on main | `152853581be6be497959a933d138106e97009a87` |
| First parent | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |
| Second parent | Approved RC3 above |
| Candidate tree | `bb9a910364d174fc32b064590a8f9de0c95ab46a` |
| Pages | Run `53256050514` succeeded for the merge |
| RC3 manifest SHA-256 | `339620ce9c890bb39a50a5939d44de0d9b86abd9bcbbb4d56334e410be3b6fc9` |
| RC3 verifier SHA-256 | `6b361ef4db35b7bde43c6d0ee136f734cafd892f4431c0c3d41dffe296baefdb` |

I checked main, both parents, GitHub’s direct comparison of the two tips and the Pages run. The comparison showed identical contents. The candidate Git object gives the tree above. Claude’s filing record reports no newer entry at 07:46:06, other tabs checked at 07:46:22, before the reported 07:46:45 push. I reviewed that record. I did not observe the pre-merge read or repeat the separate document searches. The monthly check remains due 29 January 2027.

## My live checks

I checked the 26,816-byte verifier against the pin before running it at https://theonetheonlythechad.github.io/mother-earth/. Both runs matched the manifest and all 218 paths with no bad rows. They overlapped in one browser after a tool timeout. They are two observations in one environment.

| Start and finish, SAST | Matched | Manifest |
|---|---:|---|
| 08:32:55 to 08:34:25 | 218/218 | matched |
| 08:33:42 to 08:35:06 | 218/218 | matched |

The ordered result arrays in both reports and Claude’s retained run have the same compact JSON SHA-256, `f64a15235b84930def1e71f52412d1ba918b7e9cf038354683d8a523868f0068`. I checked all 218 distinct paths, sizes, hashes and successful statuses against the pinned manifest. The archived reports were reconstructed from those identical rows and my observed timestamps. Both complete reports matched the respective digests computed in the browser.

At 1280 × 720 I checked the eight tabs in order and nine Menu entries across all nine pages, including Night sky between Sun and Tides, Escape and focus return. I followed the tab, Back, and both original links from Orbital objects and Sources. At 390 × 844 I checked the Menu on Earth now and Night sky, navigation and Escape. The globe rendered in my browser. These checks do not establish globe input reliability.

I also recounted Claude’s 234 successful assertions per engine in Chromium, Firefox and WebKit, 702 in total. Each engine has 18 additional page-error observations and one split measurement outside that count. Six WebKit observations contain fetch errors during journeys. The separate 15-second idle checks logged none. The journey counts cannot establish that every data request succeeded. Claude’s separate note checks showed the note after Tides and Back in each engine. I did not independently rerun the three-engine suite. Real phones, Safari itself and screen readers remain open.

## Findings to retain

**E9 · Reading position.** The 300 starts per version were a local Chromium comparison with routed data at 320, 390 and 667 px wide, changing height from 520 to 400 and back. I recomputed the following from the supplied rows. The overlap measure counts visible text rectangles and can count several fragments of one line.

| Version | Median absolute shift | Maximum | Over 60 px | No original fragment retained |
|---|---:|---:|---:|---:|
| Before navigation | 0 px | 0 px | 0 | 0 |
| Revision 2 | 7 px | 4,171 px | 53 | 32 |
| Released RC3 | 4 px | 313 px | 14 | 3 |

The released version regresses against the old site on this measure. At 390 px, credits starts 95, 96 and 98 shifted 313, 254 and 138 px. Keeping a large block visible can lose every fragment someone was reading. Elsewhere the maximum was 111 px with some overlap at every start. No start returned to the top. Separately, 42 live starts per engine at 390 px used a different overlap measure. The reported maxima were 104, 105 and 104 px in Chromium, Firefox and WebKit respectively, with two shifts over 60 px per engine and no total losses. Earlier maxima are sample results. Preserve both scenarios for assessment.

**E8 · Keyboard focus.** On the live page at 390 × 441, Firefox showed 20.47 of Explore’s 44 px. In the separate 44-height sweep, the one released miss was at 390 × 442 with 19.93 px showing. Both fall below half. Recounting 6,644 stops per version gives 219 misses before navigation, 178 on revision 2 and one on RC3, with none fully hidden on RC3. These are different runs. The cause remains unproved. Keep both heights and test visibility before any recovery.

**Correction to my 2 January RC3 review.** I inspected the two original Explore images at 721 × 900 and 1366 × 800. Both show the label and a complete ring on all four sides. The exterior-pixel measure missed the inset outline. My earlier top-only description reflected the classifier output. This dated correction preserves the original review and is independent of the narrow-screen clipping above.

The reading loss deserves follow-up. Reverting would remove the new entry points and restore the version with substantially more focus misses in the matched sweep. I recommend keeping this release and carrying the two findings into the next assessment without relaxing the checks.
