# SIGNALS section 2 — preview r1 focused recheck

**PASS at `2f2bb0937ba6df51dcb608fe3d057390d450c6a6`. Preview R1 is closed; C1 and C2 are addressed.** A few records-only corrections below belong in RC preparation and do not require another preview implementation round. No release approval is implied.

Branch `signals-spectral-ui`, prior preview `e766d19384dacdd7a33b6a5a7417619839e4ff74`, base main `58f6a8f93107bb05771dea965d6301fb7d95b248`. GitHub branch/main refs were read independently, and the review checkout is detached at the exact candidate with a clean tree. This recheck covers the reset/control regression, its tests/breaks, wording and identity/size changes. The previous source/graph review remains in force through byte identity.

## R1 closed

`clearView()` now sets `S.band = false`. It is used before a fresh Open, on leave and on failure. `build()` initializes the checkbox from `S.band`, so the default, checkbox and SVG rendering share the same state. Normal toggling inside one Open is unchanged.

I reran the independent harness against the **actual r1 module bytes**: **34/34 pass**. The two previously failing paths now produce a ready graph with state false, checkbox unchecked and zero band polygons:

- band on → pagehide → explicit reopen;
- band on → drawing failure → Try again.

The off-state control and subsequent on/off toggling also pass. Against the **actual old e766d193 module**, the same harness gives **32/34**, failing exactly those two assertions. This is controlled Node VM execution with DOM/SVG/fetch doubles, not a browser, hardware or real-bfcache result.

I also applied the candidate's actual two affected band mutations and executed them in that harness:

| Variant | Independent result |
|---|---|
| `band-state-retained` (reset removed and checkbox synchronization removed) | 32/34; exactly the two original failures |
| `band-default-on` (per-open reset changed to true) | 30/34; four default/control assertions fail |

Both apply and parse correctly. This demonstrates the checks distinguish the fix from the restored defect; it does not claim a GPT browser-suite rerun.

I read browser checks 8c–8f and 13b, the old-code log and the affected-break log. Their assertions cover the requested paths. Claude records **87/87** on r1; against old module/page **84/87**, exactly 8e, 13b-2 and the new C1 wording check failing, with controls passing. Those counts remain Claude's browser evidence.

The independent inline-loader checks still give **12/12**. All **22 current mutations** apply and parse with the correct loader target. Only the two affected band mutations were behaviorally rerun by GPT; the unchanged browser-break evidence is reused. No whole-suite or source sweep is needed for this small correction.

## C1 and C2

C1: the static disclaimer now begins **“Reference only: these are laboratory reference spectra …”**, retaining the no-identification statement and correcting the reversed old lead-in. This is directly verified in the candidate HTML.

C2: the record now identifies section 5's historical whole-page growth gate accurately. **107/108** and +8,521 B are retained measurements from the e766d193 run; the current page's static growth is independently measured as **+8,529 B**. The “passes after merging” claim is withdrawn as a validation argument, including an appended correction in `suites.txt`. No gate was raised or removed, and no Animals-tab work is needed because of this assertion. The 107/108 result is reused prior evidence, not a newly executed r1 suite.

## Integrity, costs and reused evidence

- The two spectral assets, builder and builder test are identical Git objects across the two preview commits. Source parsing, exact representation and the previous 34/34 independent numerical/static checks are reused. Claude's builder 27/27 result is retained; GPT did not rerun it here.
- Graph geometry/readout/drawing logic is unchanged. The previous reviewed composition and source evidence stands.
- `sources.html`, REGISTER, shared styles and worker are unchanged in r1. HTML changes only the disclaimer wording and section 2 loader SRI/cache identity.
- The filed previous GPT MD and ZIP have identical Git blob identities to the retained originals. Their correct SHA256s are `23f86caa4d439d36a2b211efd5888809aaba02bb802b2de8c869189c4d7903bd` and `2229683a10c147bb5ded26c1160c7cef1e53f5fc083ba8c3e1efc98d2dfd024e` respectively.

| Item | Verified bytes |
|---|---:|
| Module | 14,324 |
| Data (unchanged) | 26,115 |
| Lazy first open | 40,439 |
| Entire Signals HTML | 33,912 |
| Static HTML growth against base main | 8,529 |

Budgets remain satisfied: module target 18,500; data cap 26,500; lazy first-open cap 45,000 B. The static HTML cost is separate under the agreed contract.

Module SHA256: `1bf47ce11ee6b27792fcb7ff053ddd67cf299ec849eb511324a752dba8f3bae8`.
Data SHA256: `5df38d2238c86bc2c69a0d9ebdf90cdcf8c7c79c77e2beebfb9a5b9412a18350`.
HTML SHA256: `5febd7879ac37a2349d85ac6e0c65fab71644b575aad31078aa9c37a73b3de3c`.
SRI independently matches the module and the candidate's checker passes: `sha384-HFiiM2ewEvYeSog2I3uuH0VJ3IXomQR4X+UPcw/POTjNNQRSt29VAOLsKTg07KDq`, key `202612040700`.

## Records corrections during RC preparation

These do not block this preview PASS:

1. The current definitions are **19 module + 3 HTML = 22**, not the record's “23/23”. One break was retargeted and one added; retargeting does not add a definition. The accurate execution description is **two affected band breaks rerun, 20 unchanged definitions' prior evidence reused**. The unchanged set includes 17 module and 3 HTML definitions; do not describe every HTML pattern as unique when the harness deliberately selects the section 2 occurrence.
2. Label the old §0 14,224 / 40,339 B figures as original-preview measurements, or update the current summary to **14,324 / 40,439 B**. Keep the historical chronology.
3. The r1 addendum's MD-hash abbreviation `23f86caa…024e` mixes the MD prefix with the ZIP suffix. The MD ends **03bd**; ZIP ends **024e**. The actual filed bytes match; this is a record typo.

## Next boundary

The preview can proceed to bounded RC preparation: file this recheck/evidence unchanged, make the records corrections, complete the stated ScienceBase metadata recheck (size/MD5, no source-data download needed), and prepare a new manifest/verifier extending the **in-force section 1 133-path base**, preserving all inherited paths. Freeze the exact RC and return it for GPT review before Chad's approval line. Select any further tests from actual RC changes and reuse unchanged evidence; no new Animals pin chain, broad sweep, scientific download, account or provider contact is requested.

Real phones, Safari/second engine, screen readers, real bfcache, slow real networks and hardware/performance remain untested. The independent VM checks are scoped accordingly. Earlier source/description/XML/geometry qualifications remain carried. Nothing was merged, deployed or checked live in this recheck; Chad alone approves the eventual exact release candidate.
