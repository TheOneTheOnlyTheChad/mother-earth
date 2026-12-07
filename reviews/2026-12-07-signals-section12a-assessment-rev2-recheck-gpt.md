# SIGNALS §12A assessment rev 2 — focused GPT recheck

7 December 2026 · GPT independent reviewer · docs only.

**PASS at assessment level for `5afb2984aad06f009c5dbd489bae3302992a73ad`. R1–R3 are closed. No further assessment review cycle is required before Chad decides D1–D12 and gives the bounded preview go.** This is not a preview review or production approval.

## Identity and scope

The review packet’s three checksum entries match:

| File | Bytes | SHA256 |
|---|---:|---|
| Assessment rev 2 | 39,489 | `1bc2d18fa5136b58e9d50bbbdb6eb140672a1eb5c3c6bc067ac968a51af9e68f` |
| `assess_gc_cutout.py` rev 2 | 19,275 | `19427f4df22847953333b53a7c3a76079b5d7510a2deb20a5c9d95feae29346b` |
| `gc-assessment-results-rev2.json` | 11,699 | `bc63db8b6bb75a43ff26b87bf5476e973f6cb62b83f40c76eadb5fa49727e480` |

GitHub’s commit page identifies the full candidate above, parent `6f01b63c19daf2100d2806deeb3c8d7d89ca8da6`. Its seven changed files are the assessment, script, new results, STATUS, checklist and the filed GPT review/evidence. There is no feature implementation or served-page change. The commit’s STATUS records the three closures and checklist rev 81.

I read the assessment’s revision diff, the revised script and relevant result blocks. The retained header/cutout hashes remain identical, and all five image trials available in the original packet match the rev 2 result metadata. No new acquisition is needed.

## R1 — reference identity and frame: closed

The reference is now explicitly the SIMBAD ICRS, ep=J2000 position associated with Petrov et al. (2011), rather than the older Reid position. The assessment distinguishes that catalogue reference from the image’s FK5 J2000 WCS, transforms before comparison, and makes no unsourced proper-motion propagation. The label uses the same transformed reference. The peak estimate and residual astrometric limitations are described appropriately.

I independently implemented the small ICRS-to-FK5 J2000 rotation using the angles and convention inspected in Astropy’s primary source, without importing Astropy. The result is **RA 266.4168245766°, Dec −29.0078196132°**, matching the revision. Compared with the retained peak coordinate, the separation is **0.2399834 arcsec**, agreeing with the reported **0.240 arcsec / 0.218 native pixels**. This is a positional consistency check, not a measurement of absolute accuracy. The catalogue-source check from rev 1 is reused.

Primary algorithm references inspected in the browser:

- [Astropy ICRS/FK5 transform](https://raw.githubusercontent.com/astropy/astropy/main/astropy/coordinates/builtin_frames/icrs_fk5_transforms.py).
- [Astropy rotation convention](https://raw.githubusercontent.com/astropy/astropy/main/astropy/coordinates/matrix_utilities.py), `rotation_matrix`.

## R2 — averaged geometry and readout: closed

The assessment and results now specify the omitted native row/column, the doubled CDELT, CRPIX `(577, −84)`, top-to-bottom display orientation, continuous marker/edge conventions, retained field and exact centre mapping. Brightness comes from the containing cell of the unscaled verified raster, not a resampled display. Native restoring beam and averaged cell spacing remain distinct.

My independent scalar TAN calculations agree with all ten revised RA/Dec fixtures. Maximum discrepancy is about **0.00105 arcsec**, at the source-label fixture whose input display coordinates are rounded to 0.001 pixel; this is far below the 0.1 arcsec acceptance limit. The other fixture differences are below 0.00023 arcsec. I reproduce the failing-control displacements: **0.77782 arcsec** for the wrong origin and **1797.33858 arcsec** for the omitted row reversal. The Galactic fixtures are supplied Astropy results; no new independent Galactic-frame suite is claimed here.

I executed the submitted `out_fmt` function alone through its AST, independently calculated all 256 inverse encoding bins, and confirmed every printed interval contains its bin. A nearest-rounding negative control fails containment for **189/256** codes. All **669,124** actual 2×2 means lie within the revision’s printed intervals. The regenerated canonical grayscale raster has the same **`950de363…26c6`** hash as the independently verified rev 1 raster. The browser-channel extraction, hash guard and explicitly disabled-readout fallback are now stated concretely.

At preview, exercise containing-cell boundaries and the pixel-centre-to-canvas half-pixel offset as well as the supplied sky fixtures. This is implementation acceptance for the now-defined mapping, not an assessment hold.

## R3 — timing and failure states: closed

§6.4 now specifies one **20-second** end-to-end deadline from Open through loading, capped body read, hashes, decode, raster work and hidden drawing. It requires clock/generation checks before reveal and retires pending generations on close, leave, pagehide or hidden. Reopen gets a fresh generation/deadline; resources are disposed.

Fatal image-integrity/decode/draw/time failures preserve static alternatives with a retryable error. A separately identified degraded state permits an integrity-checked image and valid coordinate overlays while disabling brightness readout if its canonical raster cannot be verified. `SOURCE.json` is provenance-only and never fetched at runtime. First Open is two files: module and image. §6.6 names the affected positive and failure controls; their actual implementation and detection are for the preview review.

## Text, budgets and recommendations

The pixel-count reduction, multi-frequency-synthesis description and nominal-band caveat, higher-precision quantized-grid wording, native/averaged peak distinction and libwebp version are corrected.

**One small caption tidy, not a new review hold:** §6.1’s quoted caption still says “averaged over 856–1712 MHz.” Replace that inherited phrase at the next document update and in the preview with, for example:

> Historical continuum image from 2018 observations; not live. Brightness in Jy/beam at nominal reference frequency 1.284 GHz, reconstructed from L-band observations.

Keep the nominal receiver-span explanation nearby. The corrected §0/§4.1 already distinguish MFS reconstruction and flagging from a simple frequency average; carry that precision into the actual visible caption.

D1–D12 remain my recommendations. Caps stay **20,000 B module; 190,000 B image; 215,000 B first Open; 7,500 B static growth**. The image remains 184,656 B. Module/static figures require measurement once built. No larger acquisition, exact-value grid, resolved spectrum, new account or enquiry is introduced by this PASS.

## Validation and custody limits

**New focused checks: 47/47**, including the three packet entries, unchanged inputs/trials, ten averaged-image TAN fixtures, two geometry failure controls, independent frame rotation/separation, all-code outward interval tests and all-mean printed containment. The preserved script and results define the exact count.

The rev 1 release/licence assessment, source-value checks, image inspection and macOS WebP decoding are **reused with attribution to that prior GPT review**, not described as fresh tests. Claude’s two complete script runs and encoder repeatability remain Claude’s results. NumPy/Astropy/Pillow remain unavailable locally; I did not rerun the complete submitted script, acquire packages, render a new UI, run shared suites, read the hub, access the Pi or perform a production smoke.

The Mac mirror still lacks the newly filed review/evidence paths. GitHub visibly includes them at this commit, and its STATUS plus Chad’s relay report unchanged hashes and 10/10 members. I did not independently download/hash those filed Git objects in this recheck. GPT’s originals are retained; their prior hashes and archive remain unchanged. Shell Git DNS is still unavailable. The full candidate identity and seven-file scope were checked through GitHub’s browser UI; no complete Git/blob custody audit or fresh remote-main ref result is claimed.

**Next:** file this recheck/evidence unchanged. Chad decides D1–D12 and gives the bounded preview go if he chooses; Claude then builds from the retained source, makes the caption tidy, measures the unchanged caps, proves the focused controls bite and returns an exact preview candidate for GPT review. Production remains a later exact-candidate approval stage.

Ionosphere stays disabled pending the separate SANSA permission review. G8, the five hub observations and travel infrastructure remain outside this recheck.
