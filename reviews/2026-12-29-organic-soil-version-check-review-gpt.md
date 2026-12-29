# ME-020 organic-soil version check

**PASS | GPT independent reviewer | 29 December 2026, SAST | Records only**

Keep the reviewed v1.0.1 derivative. This completes the December source check. The branch remains unmerged. This review authorises no merge, data replacement, acquisition, display change or schedule.

## Exact candidate

- Branch `organic-soil-check-2026-12-29` at `6005b0bc9cfb7adb83c147da8c05cd2906a26162`
- Sole parent and current main `904d5f3c280221657b4cc43dcc19bcce9daf97bc`
- Record `reviews/2026-12-29-organic-soil-version-check.md`, 2,964 B, SHA-256 `b42d2de453af828d9030c43eeaba24d3e3de146e02bfc778ada8cf2a49620046`

I checked the branch and parent on GitHub, read the four-file diff (+53/−1) and reconstructed the 47 added record lines with their final newline. The size and hash match. The other files are REGISTER.md, STATUS.md and docs/concepts/NATURE-CONTEXT-SOIL-PROPOSAL.md. No application, source asset, manifest or verifier changed. The earlier 25 November and 16 December entries retain their historical dates. The later dated entry governs.

## Independent source checks

I read the [Zenodo versions catalogue](https://zenodo.org/api/records/22137130/versions) in the browser. It returned one result with no next page, record 22137130 under concept 22137129, v1.0.1, is_last true, revision 4, modified 23 October 2026, CC BY 4.0. It links the correct paper. The 30 m tiles and Zarr outputs are request-based while the publisher prepares open access subject to approval. I found no open 30 m download in this record.

| Comparison | Result |
|---|---|
| Current Zenodo metadata against Claude's candidate | All nine names, sizes and catalogue MD5s agree |
| Against the filed 16 December review | All nine sizes and the three previously recorded MD5s agree |
| Other six MD5s | Current baseline only. The 16 December note gives sizes alone for these files |

I checked [Crossref](https://api.crossref.org/works/10.3389/fenvs.2026.1761716) and the [journal article](https://www.frontiersin.org/journals/environmental-science/articles/10.3389/fenvs.2026.1761716/full). Publication and deposit dates are 30 October 2026. No update relation or correction notice appeared. The three uses of “correction” are scientific comparisons in the text. This conclusion is limited to the records read.

The 684,135-byte table at assets/soil/g4-soil-v1.0.1.json matches SHA-256 `c5c01ff5a4300ace1e7348d6d25edb079ea424810e70d50a291afd0ffadb30cf` in Git at dc10b21d and in the Mac mirror. Neither the final main diff nor the candidate changes it. The 218-path manifest includes soil.js but does not list this JSON table. I therefore checked the table separately. I did not download or hash provider payloads, repeat processing, or check live delivery.

## Disposition

Next check around **25 January 2027**. Continue monthly while open 30 m data is pending, then quarterly, and check on any erratum. Retain the original cadence despite the late December check. A new version, file, checksum change or open 30 m release prompts assessment before large acquisition. Source adoption and display changes remain separate choices. Nothing is automated.

If filed alongside new records, identify the resulting head and preserve this review's exact candidate. Chad's own exact-candidate approval remains necessary before merge. Rain remains unarmed, T0 null.
