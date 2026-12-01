# Sun step 2 rev 2 — independent recheck

30 November 2026 · GPT · docs only

**Verdict: PASS for the bounded technical proposal, with the execution qualifications below.** R1–R3 are closed; R5 is sufficiently specified for an authorised branch build under those qualifications. R4's documentation correction is addressed, but its SDO Rule 9 applicability question remains explicitly open as D9. This is not an unconditional clearance of rights for publication, a build go or a release approval.

## Identity and verification

Reviewed the actual package at `/Users/chadobie/Documents/Mother Earth/_review/sun-step2-rev2/`.

- **31/31 entries pass SHA256SUMS.** Its SHA256 is `48707b3c6bb6e652a530f8a081314623ebd94aeceaa0046245a991c5e3abbe91`.
- Proposal rev 2 SHA256: `541085e1c1930882fc722495face71efba53cd83aa6b6ae49248dae26e016c77`.
- GPT's prior review is filed unchanged, byte for byte.
- Read the corrected script, output, proposal and four-panel contact sheet, including the retained superseded evidence.
- Independently read the fixed EUVI pixels directly from the retained uncompressed FITS files using standard-library FITS-header parsing and binary decoding. The retained EUVI hashes still match their pins.
- Independently decoded the NPY mask, compared it byte for byte with the superseded mask, and recomputed the sampled-neighbour seam count.

The package is identified by these local hashes. Claimed main `958183e` was not independently byte-authenticated. SunPy/reproject remain unavailable here, so this is not a full independent reprojection or PNG-generation rerun. The unchanged plasma evidence was reproduced in the preceding review; it was not rerun unnecessarily in this correction check.

## Findings disposition

### R1 — CLOSED

The explicit input table and header assertions now select EUVI processing correctly. Both branches actually subtract BIASMEAN before exposure normalization; unknown processing kinds fail.

My independent decoded-pixel checks agree exactly with the output:

| Input | Raw DN | Bias DN | Exposure, s | Processed DN/s |
|---|---:|---:|---:|---:|
| EUVI-A | 1982 | 725.277 | 8.00386 | 157.01461544804633 |
| EUVI-B | 1004 | 689.432 | 8.00764 | 39.28348427251974 |

The revised examples and normalization factors (2.713745 and 2.450329) are clearly distinguished from the superseded outputs. Non-positive measurements are retained at the display floor instead of being classified as unseen. The output reports none among accepted samples for these particular inputs; that report was not independently reprojected here.

The 2048 × 1024 mask is byte-identical to the previous mask, with categories -1, 0, 1 and 2. Independently rebuilding the neighbour-based edge set gives exactly **4,056** marked texels, all sampled. The source key and plain gaps remain intact in the corrected sheet.

### R2 — CLOSED

The proposal now restricts no-record claims to the queried intervals. It withdraws archive-wide conclusions about quality rejection, end time and the first full returning hour. Missing chart rows use the product-level wording, and the partial-hour note is correctly limited to the sampled density/flag record span. Gap cause, restart and minimum-sample rules remain unestablished, as allowed by Chad.

### R3 — CLOSED

The revised record reports low-correlation fitted components, including the approximately 1.67-degree two-component example, without treating them as a local accuracy bound. The known-shift controls establish the stated sign convention. The new overlap mirror controls corroborate coarse orientation; the inconclusive region-by-region mirror test is labelled honestly. These remain orientation-consistency checks, not proof of precise coronal registration.

### R4 — DOCUMENTATION ADDRESSED; D9 REMAINS OPEN

The direct STEREO notice and SDO rules are now distinguished from credit statements and calibration claims. The unresolved Rule 9 issue is visible rather than silently counted as cleared.

D9 should be treated as an **applicability question**, not a discretionary waiver of an applicable source condition. Chad may choose a courtesy notification or document the reason this display use falls outside that rule. Choosing not to notify does not itself establish that classification. Preserve the rationale and any unresolved qualification in the release record before publication. No provider contact is authorised by this review, and no blanket need for new permission is inferred.

This open publication question need not force another technical-assessment round or prevent otherwise authorised private branch implementation. It does prevent describing gate 4 as unconditionally resolved.

### R5 — PASS AS A BUILD CONTRACT, WITH TWO EXECUTION QUALIFICATIONS

Pair validation, failure fallback, late-result rejection, deadline, hidden recent-mode expiry, per-series missing states, endpoint selection, pinned builds, Tides reproduction, frozen tests and reviewed-manifest release verification are now explicit.

1. **Rendered gap edges:** post-decode canvas rewriting addresses JPEG contamination of gap texels. Do not treat it as proof of zero GPU-filtering bleed, or rely on the unmeasured “at most one texel” bound. The proposed rendered gap test must enforce the promised plain unsampled regions across the actual views and sampling settings. If it does not, change the sampling or enforce the categorical mask when rendering. Keep seam lines confined to sampled pixels. This is verification of the existing contract, not a new visual feature.
2. **Lifecycle deadline:** the 15-second total deadline must cover synchronous/deferred preparation as well as fetching, with an absolute elapsed check before committing imagery. A generation counter must prevent a late reference or recent result replacing the newly selected mode. Validate both directions and preserve cleanup ownership through partial failure. State actual device/platform limits in the preview evidence.

Apply these qualifications to the build brief; no further proposal review round is required merely to file them. They must be demonstrated in the branch preview before release review.

## Decisions and remaining limits

The corrected sheet can now support Chad's D3 choice. I favour **ex2 with the optional source-key toggle**, Reference as default, and the historical hour arc, with the final-bin “hour continues beyond the checked path” explanation. Ex1 remains an honest per-image contrast alternative; the source-key toggle is optional, not a condition of this PASS. Brightness normalization remains visual processing, not cross-calibration.

The 121-row proposal explicitly handles the inclusive 27 December endpoint, and correctly excludes the 29 December gap from the displayed window. DATE-OBS, source resolution and extrapolation limitations are now stated consistently. EUVI level 0.5, local registration uncertainty, O2/O6, temperature exclusion, position-frame offset and the accepted Moon-era device/render limitations remain carried.

Chad still chooses D3/D7/D8 and resolves or records D9, then authorises any branch build in his own words. A later production action still requires his own Approve line naming the exact candidate and action. This review performs and authorises no build, deployment, merge or change to Sky, Tides, the hub or collector.
