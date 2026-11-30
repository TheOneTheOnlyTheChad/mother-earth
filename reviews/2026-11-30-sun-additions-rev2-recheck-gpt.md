# Mother Earth — Sun additions rev 2 recheck

30 November 2026 · GPT independent review · docs only

**A: PASS for implementation planning. C: PASS for the one-still design and orientation; release-input currency gate remains open. B: feasible and can be developed privately on Chad's go; public-use clarification and the remaining timing contract must precede release.** Nothing in this review is a build or production approval.

The revision substantially answers the first review. It does not mean B is impossible or must wait until all other Sun work finishes. The source's contact request concerns publication, not the act of making an unpublished prototype. Chad can authorise bounded B preparation while the use question is being clarified, with raw files and derived numeric assets kept out of public branches.

## Evidence checked

Reviewed all four files in `~/Documents/Mother Earth/_review/sun-additions-rev2/`, supplied as `sun-additions-assess` at `c93a889`, main reported unchanged at `684f03f`. The current remote commits were not independently checked in this recheck.

- **4/4 packet hashes match.** SHA256SUMS SHA256: `5606fcfcde08e72a7c6c6b70678e9c934fba7c83a1f4056357858203fddc6fd4`.
- Assessment rev 2 SHA256: `ff67f741c8f0d275a472203301684a1fec6db80d58176af7ddc4a693d11dbcab`.
- A/C brief SHA256: `3a297a8f79cd3d1912c49aea793eec374218b738aac91d53115b64d97af7ddc8`.
- Orientation JSON SHA256: `265353f08f7fa2cd4bdddd25fc0a9f1089989180c1afe2ff26c7e2ee76f6066f`.
- GPT's original local review SHA256 is `6effdffeba445ea321794f93dc0d9b73f0ba875ec54755465fd0b460728629de`, agreeing with the packet's stated filed-review identifier. I did not independently inspect the branch's committed copy.
- Read the actual retained FITS WCS and independently evaluated its ZPN projection, PC matrix and inverse transform with standard-library mathematics. Read the existing Mac `craft.js`, `parkerdata.js` and COHO builder to compare the proposed contracts with actual code.
- Directly read NRL's current data page, release notes and top-level L3 release listing, plus the IS☉IS terms page. The individual NRL orbit/day listing failed; a separate shell request also failed. No science data was downloaded, no provider was contacted, and no build, broad tests or production action was performed.

## A — temperature: PASS

**A1 is answered.** The four-hour comparison is now described as consistent with a possible averaging rule, with the constant and record population unestablished. Temperature does not borrow density's measured support duration. Reusing the pinned COHO input, retaining parameter-order evidence and adding a fourth chart are bounded changes.

The proposed new `q` code must be handled in validation, drawing and readout. The existing implementation only accepts `v/u/p` and gives special treatment to `p`, so adding metadata alone will not implement the new state. Keep the planned break that swaps `q` for `p`.

Use wording such as “published hourly value; temperature's within-hour support not verified” for `q`. The sampled speed/density records are incomplete in that hour; temperature's own exposure has not been established. Do not let the short label accidentally claim a verified temperature duration or complete support for other hours.

Preserve the three original quantities and statuses exactly, along with the current/historical marker separation. The brief's builder, value, gap, failure and narrow-layout checks are appropriate. A is ready for Chad to give a branch-build go.

## C — one WISPR still: design PASS; G1 remains conditional

**C1 is answered.** The source-side processing now includes the multi-orbit background model, distance normalisation and remnant-bias correction, separately from Mother Earth's display stretch. The fixed dated panel avoids a false connection to the hourly selector. The proposed credit and Sources records are appropriate for this derivative; the dead metadata link is not being used as evidence.

**C2 orientation is independently confirmed.** For the retained file and row-flipped rendering:

| Check | GPT recomputation |
|---|---|
| Image-centre longitude/latitude | 31.58781084°, −5.83056684° |
| +0.5° latitude step in FITS pixels | (−1.99704629, +11.77953500) |
| North from screen-up | −9.62216250°; toward screen-left |
| +0.5° longitude step | (+11.70976789, +1.96870826) |
| Sun-centre FITS pixel, zero-based | (−448.61828728, 508.60830252) |

The four reported corner coordinates also agree to their quoted precision. A north arrow is a good choice. Anchor it consistently with the location where the direction was evaluated; this is the projected north direction at the image centre, not a claim that every image column is solar north. No resampling is needed.

### C/G1 — useful new evidence, but no individual-file comparison

NRL's [release notes](https://wispr.nrl.navy.mil/release-notes), entry 1 March 2024, explicitly say that `VERS_CAL=20240215` applies going forward, including files beyond the outer-camera recalibration discussed there. This resolves the apparently older calibration statement on the generic data page and supports the retained file's calibration identifier.

NRL's [current L3 root listing](https://wispr.nrl.navy.mil/data/rel/fits/L3/) includes `orbit22/`. Its deeper directory did not load through GPT's web tool. Thus I could not compare the selected filename/size or identify a replacement there, and **I have not closed G1**.

Do not state that a matching filename and size establish byte identity. They can support release-version selection; exact equality of source copies requires a hash or equivalent content comparison. The retained SDAC hash remains the definitive pin for the file actually used.

Practical next step: a bounded read of the relevant listing or a small provider/archival metadata check; no encounter archive download. If a replacement file is selected, redo its hash, orientation and processing checks. Alternatively, Chad can choose a proposal explicitly based on this pinned NASA archive version with current-NRL equivalence unverified; that would be a documented change to G1, not a claim that the comparison passed.

The image-failure isolation, fixed timestamp, sidecar, local serving, narrow layout and reproducible builder checks are suitable. Exact asset bytes must be frozen for release even if the builder's reproducibility check uses decoded pixels. C can be prepared under its conditional scope; the brief's existing G1 requirement is still outstanding before its build.

## B — why it can proceed, and what remains

**B1–B4 are substantially improved.** There is no demonstrated blanket ban on derived charts in the quoted file instruction. Public availability and the published NASA product record are relevant evidence. Nevertheless, the file asks for team contact before publication, and the intended derived JSON would also be kept and served publicly. It is sensible to tell the team exactly what is proposed and clarify those uses rather than silently decide that “personal” removes the issue.

The [official IS☉IS terms page](https://spp-isois.sr.unh.edu/ISOIS_Terms_of_Use.html) names **Colin Joyce, cjjoyce@princeton.edu**, for questions about data use. The source requests contact before publication; it does not itself say that all private implementation must wait for a permission letter. This review does not invent such a requirement.

Recommended path if Chad wants B now:

1. Draft a short note covering the specific hourly chart, v27 HET band, small derived JSON in the public GitHub repository and its served copy, credits, and exclusion of the raw CDF. Chad can send it himself.
2. On Chad's bounded go, acquire the four additional daily files with the usual per-file checkpoints and make an unpublished candidate. Keep the CDF and derived numeric assets out of public commits while the intended public-use question remains open.
3. Review the completed interval, flags, missing values, uncertainty display and time/position contract. Release follows its own reviewed candidate and Chad's exact approval, with the use record resolved.

### B5 — the existing trajectory code does not interpolate

Rev 2 says the historical trajectory is “interpolated as Parker's track already is.” The actual `craft.js` explicitly promises **no interpolation** for selected times, and `ME.craftXY(i)` requires an integer sample index. IS☉IS's offset midpoint cannot already be obtained through that hook as claimed.

Correct the statement and specify an actual supported method before building B's synchronisation: for example, a separately identified and verified interpolation between valid historical samples, without changing the existing selector's exact-sample behaviour. Validate it in the same coordinate frame and within the checked path. Any shared-code change needs Moon protection. This is feasible implementation work; it is not a reason to abandon B.

Also treat “00:00:12” bounds as approximate explanatory times, not literal input filters. The sample midpoint is 11.901640 seconds beyond the half-hour, not exactly 12 seconds, and other days have not been read. Select the intended five daily products and use their actual per-record intervals, with explicit endpoint handling. The 120-record estimate must be confirmed after acquisition.

The new category-aware quality approach, explicit band edges, counting-uncertainty wording and separate final-endpoint behaviour address the earlier findings. One small implementation qualification: the “0 counts” log-floor label must be conditioned on actual zero counts. Do not label an unexpected negative or otherwise nonpositive valid flux as zero counts merely because it cannot be plotted on a log axis. Inspect and document such cases if they appear in the other files.

## Suggested scope for Chad

**A:** ready for a build go. **C:** one-still design and orientation clear, with G1 handled as above. **B:** can join the active Sun work as bounded private preparation if Chad wants it; team contact and release clarification can progress alongside A/C.

Using one branch with separable A/C commits or two branches is a routine implementation choice. Keep the final candidate frozen and protect the existing Sun, Moon, Sky and Tides behaviour. The assessment's “each build gets its own branch” sentence should be aligned with the brief's allowed two-commit option, without introducing another owner decision unnecessarily.

Overall Sun close-out remains held under Chad's stated sequence. The already live release is not reopened by this review. Existing device/performance/scientific limits remain carried. No release approval is implied.
