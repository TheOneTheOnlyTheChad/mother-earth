# ME-052 · Night sky navigation · Independent RC3 recheck

**2 January 2027 · PASS on the exact candidate below. HOLD for Chad.** This review confers no production authority. Keep this receipt and backlog reconciliation separate from the frozen branch.

| Reference | SHA |
|---|---|
| night-sky-nav-rc | 9d6401940dd753ba919390448e69d6b15b94534d |
| Served commit | ee4547d279b9f860e046e95fe68ee24d2f8849a5 |
| Main at review | 60745c06ae68fbe1d6884fd1579fec408b9bc54d |
| RC3 manifest | 339620ce9c890bb39a50a5939d44de0d9b86abd9bcbbb4d56334e410be3b6fc9 |
| RC3 verifier | 6b361ef4db35b7bde43c6d0ee136f734cafd892f4431c0c3d41dffe296baefdb |

## Independent checks

I confirmed the GitHub heads and 17 branches, checked the comparisons from F1 and from the served commit, verified the packet checksum list and its ten entries, and matched the filed F1 review. I traced the bundle chain to main and matched the 46 changed archive files to bundle objects. The incremental bundle still had 74 unresolved objects without the full Git base here. I did not independently rebuild the entire Git tree or repeat Claude’s merge and revert.

I checked all 218 files in the local candidate against the pins and compared them with the local r5 baseline. Ten paths changed, none added or removed, net +12,321 B. Only index.html and style.css changed among served files since RC2. Earth now is +808 B and CSS +3,395 B. The index change is confined to NS-NAV. Reversing the focus edit and two comment edits restores RC2 CSS exactly. Reversing the four split changes as well restores the earlier passed CSS. I reproduced all 15 local verifier outcomes including the ten individual mutations and the expected 208/218 on main.

I reviewed supplied browser evidence and test code. I did not independently rerun the browser suites or verify a live release. The merge rehearsal, ESR counts and repeated WebKit page runs remain builder evidence. Keep the older failures, incomplete suites and carried diagnostics identified as such.

## Section 9 and Menu

- **Menu PASS.** I exercised the extracted navigation and shared handler together with simulated DOM events. The existing button toggles the open class and expanded state, with no form submission. Escape from the button and link, focus leaving, and Escape while closed behaved correctly. The list currently has only the empty and open class states. Recheck the truthiness shortcut if another class is ever added.
- **Short and focus PASS for the agreed scope.** The focused switch can settle on the first return. About 178 px is the reported displacement in that case. The first bound is under 400 px, followed by a 4 px stability check. Identity, visibility and hit testing still matter. Looking above padding approximates the nearby reading. It cannot promise the same line. Separate reading checks reproduce the old reset.
- **Faults and CSS proof PASS.** The new targets follow changed source. Count the 88 failing controls and exclude the six invalid attempts. Keep the CSS reversal and stray-edit guard.
- **WebKit page change PASS.** Removing interception avoids the suspect condition. The local route retains external isolation and the page assertions. Preserve the original failure and the separate intercepted probe.

## Evidence and limits

Firefox recorded zero misses in each of three 2,265-stop phone runs and the 666 desktop stops. The five affected phone links show a label and four ring sides. Two desktop samples show a top cue only. Keep real-device, assistive technology and Safari work open under ME-014.

I recalculated the passive return figures in Chromium, Firefox and WebKit. Across 42 starts per engine, median shift was zero and maxima were 47, 48 and 48 px. Across 54 edge cases per engine, maxima were 24, 23 and 24 px. The 21 turns per engine reached 58 px. All 351 returns retained some matched text, as did the corresponding short views. Minimum return overlap by group was 50%, 70% and 3/7 (about 43%). The measure matches text nodes by identity or equal trimmed content. Repeated labels can inflate it. It cannot establish a fraction of visible words or exact lines. The 58 px maximum excludes focused-switch settling. The refresh exercise replaces equivalent markup. Changing live content remains open.

The 300 route records show successful Back returns with a note present. Separate process probes recorded ten intercepted Back errors coinciding with process replacement. With interception off there were zero Back errors in 70 trips each on main and RC3. Those probes check a storage marker on failure. They do not prove 140 successful note restorations. Main used a different route. This pattern supports a harness interaction without establishing sole cause. Preserve the reported loss after failures, the blocked dependencies and the Safari gap.

## Disposition

Carry exact place, genuine refresh variation, wider turns, direct taps, keyboard visibility, Back and phone crowding into ME-013 on the actual released baseline. The carried 7.8% at 390×844 does not generalise to 390×824 (8.9%). Keep the existing Menu resize, compatibility, width, desktop jump and Animals limits.

Only Chad can approve production for the exact head. Before any separately approved merge, reconfirm candidate and main, repeat the US filing check immediately beforehand and stop for a change or unavailable evidence. Use only the RC3 pair for the candidate and r5 for rollback. Verify all 218 live paths after any authorised release. The monthly filing review remains due 29 January 2027. No deployment, retirement or cleanup authorised here.
