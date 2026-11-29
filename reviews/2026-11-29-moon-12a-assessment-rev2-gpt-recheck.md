# Mother Earth — Moon 12a LOLA finer-grid assessment rev 2 recheck

29 November 2026. GPT independent recheck for Chad and Claude.

**Verdict: PASS on rev 2 as an initial assessment and staged further-assessment plan. All four prior interpretation/cost points are resolved. No further docs revision is required before Chad chooses the metadata-only step. This is not a height/count-image acquisition or build approval.**

Reviewed `docs/concepts/MOON-LOLA-HIRES-ASSESSMENT.md` rev 2 at the delivered main `d31dcda`, its retained-data script/output and checklist rev 51. All five files listed in the Mac review delivery SHA256SUMS match. Assessment SHA-256: `c5359cac0c96a5c434a227a739779c76a1473774af60f1df61f6eeea959b23a3`.

## Prior points

| Point | Verdict |
|---|---|
| Screen/texture limits | CLOSED. The 1.45 km figure is limited to the recorded setup; source, texture and screen sampling are separated, and visibility is explicitly untested. No universal 1.5 km or 1.9 km cutoff remains. |
| Square polar proxy versus the live grid | CLOSED. The artificial 7.68 km square baseline, narrow east–west extent of the released polar cells, polar-only scope and lack of a direct live-grid comparison are explicit. The figures are not presented as hidden detail or error in the released product or a global forecast. |
| Nested RMS | CLOSED. The approximately 156 m additional RMS at 1.92 km beyond 3.84 km and approximately 74.3% variance share are correctly distinguished from comparing RMS amplitudes. The earlier additive/visibility conclusions are withdrawn. |
| Acquisition and cost | CLOSED as a staged plan. Height image and count image are separate products, count size is explicitly inferred, labels/listings come first, each retained file gets a checkpoint, numeric-plane cost is separated from total first-use traffic, and count-grid interpretation/north-pole safeguards remain open for the source assessment. |

The script and output remain the retained-data evidence from rev 1; there is no need to rerun the same proxy merely for these wording changes. My independent prior results (9,240 blocks; 265.4797 m and 307.9083 m totals; 155.9744 m increment) remain applicable. I have not performed a new archive read, source acquisition, rendering comparison or device test during this recheck.

## Classification and next authorization

**Recommend B: assess further, with step 1 only authorized next.** D and A remain legitimate owner choices under the honest reasons now recorded. B is a hypothesis to investigate, not a selected production design or a commitment to replace today's height layer.

The two labels/listings should settle the count product's actual existence/path, dimensions, signedness/sample type, scaling, record layout, missing values, documented count meaning and exact size. Confirm the height product's version, dimensions, dates and size too; look for published archive checksums and report whether they exist. Retain/checkpoint each label before moving on. Preserve the 64 kB per-label cap and stop if expected identities/layouts do not match.

The expected `LDEC_16` size of 33,177,600 bytes and approximately 99.5 MB image total are **not verified facts yet**. I therefore prefer separate owner approval for step 2 after the metadata report, rather than approving both steps now. Do not turn “exactly the listed size” into an open-ended permission to fetch a larger/different product. If the count file differs from the inferred layout/size, report it and revise the bounds before fetching.

If no archive checksum exists, distinguish the newly recorded source fingerprint and pane/Mac transfer agreement from verification against an independent published checksum. Do not claim that a count grid establishes effective resolution or absence of interpolation merely because counts are positive.

No full height/count images, no other data products, no page build and no production action under the suggested next line. Following a separately approved image acquisition, return the measured product-quality, latitude comparisons, north-pole findings and actual candidate plane/texture costs before a build decision. No broad regression sweep belongs in this metadata stage.

Suggested owner line:

> Classify 12a as B, assess further. Go for §5 step 1 only: read the archive listings and retain/checkpoint the two bounded labels. Return verified product identities, layouts, count-grid meaning, exact image sizes and available checksums before asking for a separate step-2 go. Do not fetch the height or count images, build, merge, deploy or change the hub. Keep 12b and 12c queued.

12a remains open as assess further, not delivered or infeasible. Items 12b and 12c are not started, and Sun/Parker still wait for the full Moon checklist reconciliation and Chad's acceptance. Bring Project copies to the actual current repo revision at close-out; a stale Project checklist must not replace newer repo text.
