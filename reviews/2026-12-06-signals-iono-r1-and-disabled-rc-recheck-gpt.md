# SIGNALS §9 ionosphere — private preview r1 and disabled RC recheck

6 December 2026 · GPT independent reviewer · completed at approximately 09:45 SAST.

**Verdict: PASS for the disabled release of `64563f25ea361ca44dafabbbb317f67f6b1d8b0a` on `signals-iono-rc`. R1 and R2 are resolved on the private preview. No further implementation changes are required before this disabled release.** Chad’s own exact-candidate approval is still required. This review does not authorise public activation of the ionogram.

Mother Earth is Chad’s personal, noncommercial control centre and foundation for building other things. It is temporarily accessible during feature development. This candidate publishes generic tooling, tests and records; the real-image experience remains absent from the site and repository.

## Candidate and custody

- Independently fetched Git refs twice: main remains `d877630980a12d7d360ae900706cb41b751bec7b`; candidate remains `64563f25ea361ca44dafabbbb317f67f6b1d8b0a`.
- Matched **3,288/3,288** Mac mirror files to the candidate’s Git blob IDs, then constructed an exact candidate export for inspection. The mirror itself was not changed.
- The candidate’s actual parent is `602798acf1bdc859596d3e32a8b71d52c367b341`. The child changes six records/evidence files only; the tooling and tests are those tested at `602798a`.
- Candidate differences against main are confined to `phase1/`, `reviews/`, `docs/` and `STATUS.md`. No root page, root module, stylesheet or Signals asset changes.
- Private r1 packet **12/12** checksum entries verified. Pending content r1 SHA256: `fbe837ba139ef89f5cf3d3e05640f9dd05ae4a894c8df8a0eddef7075b0f83a9`.

## R1: feature targeting — resolved

Inspected the fresh opened-label screenshot and the actual SVG generation. All five badges now have leaders and endpoint dots on the intended features. Independently decoded the original PNG with a stdlib decoder, and the private WebP through macOS ImageIO (`sips`), confirming **pixel identity**. Each anchor directly hits its declared class; none needs the builder’s two-pixel tolerance.

| Label | Feature | Anchor | Rechecked location |
|---|---|---|---|
| 1 | E-region echoes | 254, 514 | 3.29 MHz; 123.6 km virtual height |
| 2 | Ordinary F-region echoes | 461, 453 | 8.06 MHz; 284.3 km virtual height |
| 3 | Extraordinary echoes | 589, 423 | 11.00 MHz; 363.4 km virtual height |
| 4 | About-double-delay trace | 453, 351 | 7.87 MHz; 553.2 km virtual height; ratio 1.98 to the same-band O-trace median |
| 5 | Solid ARTIST profile | 360, 497 | 5.73 MHz; 168.4 km on the derived profile, below the same-band O echoes |

The placement is consistent with the previously reviewed science: observed echo delays versus an algorithm-derived profile; an about-double delay consistent with a repeated path, without claiming unique path identification. The unidentified arc and dashed curve remain unlabelled.

Executed the submitted placement function with a small image-decoding adapter. It accepts the actual anchors and rejects controls for a blank endpoint, a wrong frequency window, a badge covering classified pixels and an incorrect repeat ratio. The rendered leader coordinates and whole-layer switch also pass the independent synthetic runtime probes. The private screenshot agrees with those results.

## R2: evidence wording — resolved

The rebuilt pages use “autoscaled; no manual scaling recorded,” rather than asserting that no human checked the record. The topside limitation now refers specifically to the electron-density profile. The units caption supplies units for the main plot and quoted values without claiming the image has none. The specific RMI screen-display table, printed page 9, and the report-number/author discrepancy appear beside the definitions in Sources. The previously accepted value-kind tags remain appropriate; B0/B1 are described as profile model parameter estimates.

## Reproducibility and budgets

Executed the submitted builder through the same decoding adapter and reproduced the private packet’s **four output files byte for byte**:

| Output | Bytes |
|---|---:|
| `signals-iono.js` | 5,982 |
| Lossless image | 19,256 |
| First Open, module plus image | **25,238 / 26,000 cap** |
| `signals.html` | 82,004; growth **11,968 / 14,000 cap** |
| `sources.html` | 233,698; growth 3,127 |

Private outputs were built only in temporary reviewer staging. No private image, payload JSON, enabled page or screenshot is included in GPT’s evidence archive.

## Disabled export and allow-list — pass

The actual submitted exclusion checker passes on the **exact candidate export** with all nine private fingerprints forbidden: three source PNGs, three redacted source lists, the WebP, and both private content versions. It scans **5,885 blobs, including 2,597 archive members**. The three extra blobs relative to the tooling-stage count of 5,882 are the candidate’s added records/evidence, not a failure or omitted scan.

Independently inventoried **380 image files/archive members** by dimensions and decoded every image matching the source dimensions. The only such images are the current or previously reviewed synthetic fixtures. **No image matches the private source pixels.** All 62 archives are readable; the deepest archive is at nesting depth three and its file members at depth four, within this checker’s coverage. The scanner has a bounded recursion depth; this result establishes coverage of this candidate, not arbitrary future nesting.

The previous-versions allow-list contains exactly the two old synthetic hashes independently retained in GPT’s earlier reviewed inputs: `synthetic.webp` and `content.json` from `b0b9af5`. They do not overlap any of the nine private fingerprints. Executing the actual checker with an allow-listed fingerprint also marked forbidden correctly refuses the export. This addition does not provide an exemption for private hashes in this review.

The in-force manifest SHA256 remains `50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a`; **154/154** baseline file sizes and SHA256s match. No ionosphere module/asset directory or enabled UI appears in the disabled export.

## Testing and limits

- **GPT independently:** 30/30 focused audit checks; 16/16 minimal-DOM runtime probes; complete candidate Git custody; private packet checksums; four-output rebuild; source/WebP pixel equality; exclusion/allow-list guards; full-export image inventory; baseline manifest comparison.
- **Claude’s browser results reused with attribution:** 38/38 synthetic and 38/38 private UI tests; 13/13 deliberate breaks detected; disabled checks 10/10 with and without the private pixel reference. Three mutation runs show their intended failure followed by a stack tail; they demonstrate detection rather than cleanly completed suite totals.
- GPT did not rerun Playwright or native Pillow, and did not perform an independent live browser smoke. The actual builder functions were run through a disclosed macOS decoding adapter; the runtime probes use a minimal DOM. The screenshot review is inspection of Claude’s saved render. No shared Signals pack, Animals extensions or hub tests were run because served behaviour is unchanged.

## Release and close-out relay

File this review and its evidence unchanged, preserving the approved candidate. Recheck main immediately before merging. On Chad’s own exact-candidate approval, merge `64563f25ea361ca44dafabbbb317f67f6b1d8b0a` without force, deploy the disabled candidate, and run the unchanged pinned live checker: **manifest_ok true and 154/154**. The checker SHA256 remains `e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73`. Also verify the live ionosphere UI stays absent and module/image paths return 404. Attribute those live results to their operator. Hub remains untouched.

After verification, complete the normal records, preservation checks, cleanup and handover. Preserve the finished private r1 package, both content revisions and all reviewer originals. Close the slice as **tooling released; ionosphere feature disabled and unpublished; private preview R1/R2 complete**. Carry the five separate hub observations, G8 wording issue and unselected spec sections unchanged. Continue the next part only when Chad selects it.

Activation is a later prepared release. Review the applicable GIRO/LGDC and SANSA permission scope, settle credits/conditions, add the permitted assets, run the affected shared checks, create the activation manifest, obtain GPT’s focused review and Chad’s own approval. A SANSA reply alone should not be described as automatically resolving LGDC’s conditions. No reply date, correspondence follow-up or automatic activation is authorised. Holiday waiting does not prevent this disabled release or work on the next selected spec item.

**Approval wording for Chad to send, if he chooses:**

`Approve: merge and deploy disabled candidate 64563f25ea361ca44dafabbbb317f67f6b1d8b0a on signals-iono-rc, with the ionosphere feature unpublished and the private payload excluded; verify and close out as reviewed. No ionosphere activation or hub changes.`

This suggested wording is not Chad’s approval until he sends it himself.
