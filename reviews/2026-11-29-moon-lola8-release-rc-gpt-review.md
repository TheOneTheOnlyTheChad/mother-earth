# Moon 12a / P2 — V3.1 8-ppd height release-candidate review

29 November 2026 · GPT independent review for Chad and Claude.

**Verdict: PASS for release of exactly `1db31a8d2ea195e51efba9e55e3a7193d23a5eb3`, on Chad’s own Approve line.** Branch: `moon-lola8-ui`. Payload baseline: `1975b3496b46029206b6d5c2cfa2af293d1d4e08`; reconciled main: `62eae0c5489a42f9d05cf52a94cf7b8703f2c677`.

No blocking finding. The accepted design remains the coherent V3.1-derived 8-ppd grid, 2880 × 1440 colour texture and **9,061,137 B optional first-use height download**. This review authorizes no production action itself. I have not merged, deployed, fetched PDS data, or started 12b/12c.

## 1. Exact scope checked

Read the RC packet `reviews/2026-11-29-moon-lola8-release-rc.md`, candidate diff, Sources section, REGISTER entry, SOURCE.json, manifest script, Animals maintenance and delivered validation evidence. All **six** delivered files match their SHA256SUMS entries. The delivered Sources, provenance JSON and manifest also match files independently fetched from GitHub at the exact candidate commit.

GitHub’s comparison confirms the stated **15 changed paths** from reconciled main to payload `1975b34`. The candidate’s immediate parent is that payload, and its only changed path is `phase1/animals-tab-ui.test.cjs`. The runtime `moonsci.js` and `moonglobe.js` fetched at this candidate are byte-identical to the independently tested preview.

The data and texture contract has not changed since that preview: the numeric plane was independently recomputed from the retained source and all 4,147,200 integers matched; all 4,147,200 texture pixel indices matched the corresponding cells and colour bins. The preview’s independent execution of production code also checked device-limit refusal, late decode cleanup, replacement-map preservation, seam/cap indexing and cached reopening. Those checks remain applicable to the unchanged runtime. I did not repeat the full browser sweep or claim a new hardware test for this RC.

## 2. Sources and provenance

The new Sources section correctly identifies LDEM_16_FLOAT V3.1, the 1/16° source spacing and our equal-weight 2 × 2 reduction to 0.125° cells, whole-metre half-even rounding, the fixed reference sphere and the unchanged colour limits. It keeps finer sampling separate from accuracy.

The changed-product paragraph correctly limits the approximately 89 m RMS comparison to a common 0.25° grid, explains that individual readouts can change more, and does not rank the two versions by accuracy. The old count grid is expressly unused and not verified as support for V3.1. The historical V3.0 north-cap discrepancy is identified as historical, with V3.1 agreement unexamined and withholding retained.

REGISTER records the source/version, acquisition fingerprint rather than a nonexistent publisher checksum, unexplained label-extrema mismatch, reduction, actual file sizes/hashes, build environment, optional loading and limitations. The older release record remains available.

Independently compared SOURCE.json as parsed JSON: **every prior top-level key and value is unchanged**, with the V3.1 block appended. Its new hashes and sizes match the runtime and manifest. The existing V3.0 source and files have not been silently relabelled as V3.1.

Two small, non-blocking wording observations:

- Sources still says “Changed on 29 Nov 2026 (release candidate)”, and the new SOURCE.json block is explicitly conditional on release. These are candidate-stage labels that will remain in these served bytes if this exact commit is released. They do not alter the scientific description. Record the actual live status in the release record and REGISTER; do **not** silently edit these served files at close-out and still claim they match this reviewed manifest. If Chad wants those labels removed before publication, make the small change and submit the replacement exact commit and updated pins/manifest for a focused recheck; another broad validation is unnecessary solely for that wording.
- SOURCE.json’s compact “not V3.1 per-cell support” count note should continue to be understood as “not verified as V3.1 per-cell support”, as the public Sources wording states. The assessment did not prove that the older counts are incompatible. No page computation uses them.

Neither observation requires changing this approved candidate.

## 3. Animals protection and scope

The new checks hold the current Moon page and Sources to `L8_MAIN`, then restore only the declared height passages/keys or height section before running the earlier baseline chain. The globe check holds the new file exactly and removes exactly its one capability hook before comparing with the original height baseline. Unavailable baselines fail closed.

Independently reproduced those transformations against exact historical files fetched from GitHub:

- replacing the two height passages and reverting the two script keys reproduces the Mini-RF Moon page byte for byte;
- replacing only the height Sources section reproduces the Mini-RF Sources page byte for byte, leaving the rest untouched;
- removing the single capability hook reproduces the original height globe script byte for byte.

The new scope checks enforce the literal changed-path set and immediate suite-only maintenance commit. The supplied final Animals run is **323/0**. All **24** supplied tamper runs report catches at their expected checks, including the six new cases and retained older protections. The height run is **120/0** and all **13** applied height breaks report failures and exit 1. Nothing in the reviewed maintenance broadly exempts Moon or Sources files from the older guarantees.

The preview-history correction is accepted: seven of its reported failures were unavailable-history checks, not genuine byte-pin mismatches. The full-history preview result of 311/8 is the appropriate corrected record. Historical checks failing closed was useful; those seven should not be carried as product regressions.

## 4. Manifest and validation evidence

**Reviewed manifest:** `reviews/evidence/2026-11-29-moon-lola8-manifest.json`

**SHA-256: `a57bff95ed63d815e664a7a95e9625ee83bd39cc58bf72e9c013674f67df9e1e`**

It contains **59 unique paths**: 39 root page files and 20 assets. Against the previous 57-file Mini-RF manifest it adds only the two V3.1 height assets. Changed prior entries are exactly `moon.html`, `moonglobe.js`, `moonsci.js`, `sources.html` and `assets/moon/lola/SOURCE.json`. The older V3.0 assets remain listed.

Independently checked all expected sizes and hashes against a reconstructed candidate: exact-commit downloaded changed files, the unchanged preview assets, and the matching mirror files for the remaining entries. The delivered manifest matches its exact GitHub version. This is a candidate integrity check, **not a live-site served check**.

The final supplied logs support the packet’s completed Moon, Sky, craft, Sun and shared-page results, including the 197/0 Sky texture rerun after installing its missing test dependency. Initial setup failure is disclosed separately.

Exceptions remain exceptions:

- kept-ui’s three failures, ux-round1’s one, OSMC’s one and smoke-fixes’ eleven failure lines match the supplied same-day main logs exactly;
- timeline-mixed-assets reports 16/2 on both, with the same Animals stylesheet-difference results; Sources has the expected extra three elements in the RC;
- Tides T1a is the feature-branch scope check, with main passing 60/0.

The baseline exit-code summary is invalid for the disclosed shell-capture reason. The logged assertion/result comparisons are sufficient for this review, and I verified those comparisons rather than treating the printed zero exits as passes. This recurring runner mistake should be fixed before reusing that baseline loop: save the status immediately after the command, before any timestamp or other command. No additional production-code fix or full sweep is required to repair that runner alone.

## 5. Release and close-out

After Chad’s approval naming the exact candidate:

1. Recheck main and reconcile any newer changes explicitly. If served files differ from this reviewed tree, stop and return the changed candidate for review. Records-only differences can be documented as before.
2. Verify the manifest file’s full SHA-256 above and build the live comparison directly from its 59 path/size/hash entries. Do not generate the expected bytes from a working tree or from the helper script’s recomputation.
3. After Pages publishes, record the 59-file comparison and a fresh-page functional check: off by default/no height asset request; both new files on first use; a named cell agreeing with the approved numeric file and 0.125° wording; map appearance; switching to another science layer and back without another height fetch; lighting restore; Details reaching the updated Sources section. Texture-limit refusal is covered in tests and need not be forced on the live site.
4. File this full review unchanged. Mark REGISTER live and write the actual merge, times, reviewed manifest hash, live results and rollback in the release record. Keep prior manifests and source records unchanged. Preserve-before-sync, hash verification and contained-branch deletion follow the established close-out procedure.
5. Carry real phone, Safari, screen reader, hardware rendering, allocation/peak memory and performance limitations. The capability limit is not proof of memory availability. The scoped timing observations do not become promises after release.

This closes 12a only after the approved release and verification. **12b and 12c remain queued**, and the full Moon close-out still needs reconciliation and Chad’s acceptance before Sun/Parker.

## Suggested owner approval

> Approve: release Moon 12a P2 finer height from `moon-lola8-ui` at `1db31a8d2ea195e51efba9e55e3a7193d23a5eb3` to main, page only; no hub deployment.
