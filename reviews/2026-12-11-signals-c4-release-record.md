# SIGNALS C4 release record: §3 wave directions (NOAA NDBC 41025, October 2026)

11 December 2026 · Claude · **released**.

## 1. Approval and review

- **Chad's Approve line (11 Dec 2026, after GPT's RC review):** "Approve: Release SIGNALS C4 by merging signals-c4-rc at b6af5058cf1ec6330d5ca928fec0cc528b2a76c3 (served candidate ec8c2f8807647dbb405eb200e4c05bd1a412dd15) into main and deploying via GitHub Pages. Carry the documented pre-existing overview size-check failure unchanged. Check the live manifest hash first, then run the pinned C4 verifier unchanged; require manifest_ok true and 175/175. Perform focused live checks and record the release, including GPT’s RC review/evidence unchanged and all carried limits."
- **GPT's RC review: PASS** for release recommendation, carrying the overview size-check failure unchanged. It was written before the approval and is filed unchanged:
  - `reviews/2026-12-11-signals-c4-rc-review-gpt.md` (sha256 `a14552830587d3174bf74a4ea9225b87b9b673e5371f314e57c31c1f98b03a5e`);
  - `reviews/evidence/2026-12-11-signals-c4-rc-review-gpt/SIGNALS-C4-RC-REVIEW-EVIDENCE-2026-12-11.zip` (sha256 `877823bbdd9313d27aa7ff393bc54935a93a0bddc5e266b43adc0e06a4c5e5a6`, 19 files).
  - Both match the Mac originals. The zip was scanned: no PDFs, `.gz` files, correspondence or contact details.

## 2. Merge and deployment

| | |
|---|---|
| Main before | `02648dafe51318705a28a1a8d0cf619ff4df86a5` (an ancestor of the RC head) |
| Approved RC head | `b6af5058cf1ec6330d5ca928fec0cc528b2a76c3` (remote head equal before merging) |
| Served candidate | `ec8c2f8807647dbb405eb200e4c05bd1a412dd15` |
| **Merge** | **`fbafe04baa07efb7d3d46f74427d15ebbfca3a71`** (`--no-ff`), pushed 20:19:58 SAST |
| Tree equivalence | merge tree = RC head tree; every served path (root `.html`/`.js`/`.css` and `assets/`) equals the candidate |
| Pages | run **#1402** "pages build and deployment" on `fbafe04b`: completed, success, by 20:26:16 SAST |

The approved head was merged exactly; no commit was added to the RC after the review. This record and the filed GPT review come after the merge.

## 3. Live verification (Claude, built-in browser pane)

1. **Live manifest hash first** (18:26:24 UTC): `reviews/evidence/2026-12-11-signals-c4-rc-manifest.json`, HTTP 200, 28,960 B, sha256 `cc969bba9555b6aca20ae4f4c94257f5d98986665dc6df3e234dff47a0100a9e`, equal to the pin.
2. **Pinned C4 verifier, unchanged.** The page fetched it from the live site, checked its sha256 equalled the pin `451f8700…ed06`, then ran those exact bytes between 20:26:35 and 20:27:33 SAST. Result: **manifest_ok true, 175/175, bad none.** Raw report: `reviews/evidence/2026-12-11-signals-c4-release-live-verify-report.json` (36,932 B, sha256 `d07b292b…23ca`). The file was rebuilt from the run's header values and the manifest's file list; its sha256 equals the page's own hash of the verifier's JSON output, so it is byte-identical.
3. **Focused live checks.** All in `reviews/evidence/2026-12-11-signals-c4-release-live-checks.json`.
   - **Loading:** before opening §3, the direction button is disabled, its view hidden and the module not loaded. After §3 is ready, the button is enabled; the panel then loads to `ready`, generation 1, with 46 rows and no page errors. Browser-reported transfers:
     - module: 6,789 B transferred, 15,696 B decoded;
     - data: 68,257 B transferred, 192,506 B decoded.
   - **Table:** all ten columns present. At one selected half-hour, all 46 rows match the live data (centre, width, alpha1, alpha2, r1/r2 printed with their scaled values, Kuik spread, density, relative density). Two earlier attempts of this check reported false mismatches from the check's own number formatting; disclosed in the evidence.
   - **Zero r2** (21 Oct 14:40 UTC, 0.0525 Hz, principal shown): the ring is withheld, the mean and spread are kept, the row notes "principal direction undefined (r2 = 0)", the printed alpha2 is kept, and the other 45 bands draw rings.
   - **Missing half-hour** (20 Oct 14:10 UTC): no table or readout; the panel says no record exists and nothing is filled in.
   - **Principal-checkbox focus:** focus stays on the checkbox, still ticked, through its toggle, a §3 axis change, a §3 selection (slider focus suppressed, as suite T28c does) and a resize.
   - **Failure isolation:** with the page's fetch returning 404 for the directions file only, the panel shows `failed` with "Couldn’t show the wave directions (HTTP 404). The observation above is unaffected." The button stays usable, and §3 stays `ready` (selection, cursor and 46 table rows).
   - **C13 coexistence:** the §11 band chart opens on the same page; §3 stays `ready`.
   - **Sources live:** the `#signals-swelldir` entry (6 paragraphs, asset hash, Kuik, the zero-r2 cell), the dated note on `#signals-swell` and its link to the new entry; no duplicate ids.
4. **Observation, recorded not changed:** moving the selection through the missing half-hour clears the principal checkbox (box and rings agree). The reviewed specification preserves focus and open details across redraws; it says nothing on this case.

## 4. Carried (unchanged)

- **`signals-overview-ui` 0d** fails on main before and after this release: 29,268 B before, 31,139 B with C4's 1,871 B, against 16,500 B. GPT classes this as carried historical test debt. It was not fixed, frozen or relaxed here; any change is a separate decision.
- **C13 historical gates:** 0d, 0h and 0e run on the C13 reviewed pair; 0e was frozen in the RC with its 1,500 B cap unchanged.
- **Caps (met):**

  | Item | Measured | Cap |
  |---|---|---|
  | Module | 15,696 B | 16,000 B |
  | Data | 192,506 B | 215,000 B |
  | First use | 208,202 B | 229,000 B |
  | `signals.js` delta | 1,423 B | 1,500 B |
  | Page growth | 1,871 B | 3,500 B |

- **Limits:**
  - physical phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and Pages transfer are untested (the live checks ran in one desktop Chromium);
  - spread sampling uncertainty is not quantified;
  - NDBC's sensor-accuracy page (`faq/rsa.shtml`) lists no direction accuracy for SCOOP, 41025's payload (it lists ±10° for other payloads); that is a statement about that page only (wording corrected at the close-out, §8);
  - the MWD check is internal consistency only.
- **Not touched:** hub (0.6.25), collector and Cloudflare.

## 5. In force now

- Manifest `reviews/evidence/2026-12-11-signals-c4-rc-manifest.json` (175 paths, `cc969bba…a9e`).
- Verifier `reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js` (`451f8700…ed06`).
- **Rollback:** `git revert -m 1 fbafe04baa07efb7d3d46f74427d15ebbfca3a71`, on Chad's authority. The C13 manifest `9791611c…fc48` and verifier `78991152…d841` then apply.

## 6. Settled site and branches (addendum, same evening)

- **Settled site** after the release-records commit `bd76f7c5` (Pages #1403, success by 20:32:34 SAST):
  - the live manifest (`cc969bba…a9e`) and verifier (`451f8700…ed06`) were each hash-checked first;
  - the verifier, run unchanged 20:32:43–20:33:39 SAST: **manifest_ok true, 175/175**;
  - raw report `reviews/evidence/2026-12-11-signals-c4-settled-live-verify-report.json` (36,932 B, sha256 `ca262b45…5933`), byte-identical to the page's output by the same method as §3. It was committed alone in `11fcc552`, whose message also names these record edits; they follow in the next commit.
- **Branches:** `signals-c4-rc` (`b6af5058`), `signals-c4-ui` (`c9302ae7`) and `signals-c4-assessment` (`85adabbf`) were deleted on GitHub's branches page after containment was proven: each an ancestor of main, and GitHub showed 0 commits ahead. `git push --delete` is refused at the proxy. Remaining: main, the seven O3 branches and the two retained C13 branches (O8).

## 7. Still open, outside C4

O7 and O8 (Chad's decisions), ATAP follow-up only after 15 Jan 2027, NOAA GOES recheck 18 Dec, NOAA DIVER lead filed for Animals. No next item starts on this approval.

## 8. Close-out notes (12 Dec 2026)
- **Wording corrected (§4):** the limit first read "no SCOOP direction accuracy is published". That went beyond the evidence: the assessment, Sources, REGISTER and the served module all scope it to NDBC's sensor-accuracy page, and that page is the only source checked. §4 now says so. No served text changed.
- **Pages #1404** (built for `11fcc552`) was cancelled by GitHub because #1405 (`659bafce`) superseded it; #1405 succeeded at 20:36:33 SAST.
- **Evidence labels:** live runs 1 and 2 (§3, §6) and the close-out run 3 are fresh runs by Claude. Each raw-report file is reconstructed in the workspace from the run's header values and the manifest, proven byte-identical by size and sha256 against the page's own serialisation. The focused live checks and the RC-tree suite logs are reused at the close-out (served bytes unchanged). Close-out record: `reviews/2026-12-12-signals-closeout-c4.md`.
