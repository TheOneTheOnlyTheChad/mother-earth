# Mother Earth — Moon Mini-RF release-candidate review

29 November 2026. GPT independent release review for Chad and Claude.

**Verdict: PASS for release of exactly `0930fa74b3c5210eac4d2ed55af240b4eff9cd6a` on `moon-minirf-ui`, page only, subject to Chad's own Approve line. No required further code or wording change. This review does not merge or deploy anything.**

## Identity and scope

Reviewed the packet from main `fd3ed03`, the exact pushed candidate files, Sources and REGISTER additions, manifest, test maintenance, pin changes and committed final evidence archive. This session runs in a cloud workspace; the Mac review folder is not mounted. I therefore fetched the immutable GitHub copies rather than claiming to verify the 17-file Mac delivery's SHA256SUMS or retained Mac inputs again.

GitHub compare confirms the 14-path payload from main `94f4ecb` to `0d543c2939c2a95db4d9bf4ba1c77cb5eb51484c`. Candidate `0930fa7` has that payload as its parent and changes only `phase1/animals-tab-ui.test.cjs`. No hub, collector, craft/globe implementation, other page, LEND asset or LAMP asset change is in the payload.

Compared with the passed preview `a78fb50`, `moonsci.js`, `moonsci.css` and the Mini-RF asset are byte-identical. The Moon HTML diff is limited to the qualified averaging wording, the legend's Sources/Details links and the new Mini-RF Sources line. The shared layer code, seam handling, header checks and numeric content therefore retain the independent preview verification; they have not been accepted merely on a fresh test count.

## Reviewed served manifest

File: `reviews/evidence/2026-11-29-moon-minirf-manifest.json`.

SHA-256: **`2b7c5b8f5b1a9876f09fe7cedd1ea0b01c5182b7e43339917fe4064614be825a`**.

It contains 57 unique paths: the previous LAMP manifest's 56 plus `assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz`, with no removals. Exactly four existing entries change: `moon.html`, `moonsci.js`, `moonsci.css`, `sources.html`. I checked the exact candidate bytes, lengths and SHA-256s for those four files and the new asset against the manifest. The other 52 entries match the previously reviewed LAMP manifest. This is a manifest/delta verification, not a new fetch of all 57 files or a live-site comparison. The supplied frozen-tree manifest run records 57 matching files.

Independently checked the candidate asset again:

- Compressed: 1,032,247 bytes, SHA-256 `7d5a09c89e2529e5e30987ef3f3530fe93a533df3056ce4adea957a5ed7d4f1f`.
- Unpacked: 3,349,064 bytes, SHA-256 `1762a5b4b6029b38f2ad58116fc35f5e3666233489b4f336b1f2e37332cd9889`.
- Numeric plane: SHA-256 `12bda4ca6e9f065b9a514a07824f62d7a3a1a2430e0c3aeb8940ad03252ebe64`, exactly the independently recomputed native-source result from the proposal/preview reviews.
- Header: MRFC format 1, 192 bytes; 1294×1294; scale 100; sentinel 65535; colour ends 25/85; range 2–120; count 1,284,859; payload 3,348,872 bytes. Five geometry fields match, reserved bytes are zero and source-image/label/payload hashes match.

## Release additions

PASS on the required wording: “not a known average over time” appears in the feature, Sources and REGISTER. It does not claim that unknown provenance proves no averaging took place.

The new `sources.html#moonminirf` section and one shortcut are correctly placed, and both Moon Details links target it. The section covers the archived ratio, both date statements and transmitter caveat, unknown per-pixel history, fixed scale and single rounding, source/derived hashes, coverage as counts of cell centres, nulls, unquantified effective resolution and fine positional error, seam convention and rendering limits. The literature findings are attributed to their studies and distinct data products; no ice presence, absence or material-specific interpretation is adopted. The archive's metadata disagreements remain unresolved and are not converted into a measured error for this mosaic.

The carried LAMP correction is present once as “the 2011 projection algebra included in the LAMP volume.” The LAMP suite's additional check and narrowly adjusted Sources boundaries/shortcuts are appropriate. The Diviner test maintenance only accounts for the new Sources shortcut; it does not weaken its scientific checks.

REGISTER contains the candidate/not-live entry with the source identity, retained inputs, version check, method, format and hashes, native grid, fixed display scale and limitations. Marking it live belongs after release verification.

## Animals pins and supplied validation

The Mini-RF baseline is layered over LAMP's baseline rather than replacing historical guarantees. The section/shortcut set-aside and carried-word restoration preserve the comparisons to older releases. New scope checks 13ai/13aj hold the payload's literal path set and the separate suite-only maintenance commit. Their commit relationship agrees with the GitHub comparison. I inspected the pin maintenance and its targeted tamper evidence; no unrelated historical scope check was disabled.

The committed frozen-candidate logs support:

- Builder rebuild byte-identical; 38/0 builder tests; 11/11 builder mutants caught.
- Mini-RF 118/0; all 29 applied page breaks have exit 1, counted failures and no crash.
- Animals 319/0; all 18 tamper logs contain their expected BREAK CAUGHT outcome.
- All listed Moon, Sky, craft, Sun and other reported green shared/Sources suites, including height 110/0 and quakes-ships-status 124/0.

I reviewed the supplied final logs rather than independently repeating that full browser sweep in this new environment. The code/data are unchanged from my separately executed preview tests; no new live, hardware or browser-performance result is asserted here.

## Exceptions remain open, not passed

I compared the supplied main-side logs with the candidate logs:

- kept-ui 18/3 and ux-round1 33/1: identical logs/failures.
- osmc-reliability-ui 40/1: the same old-page `addEventListener` null error in both. This run reaches 40/1; do not describe it as the missing-history crash observed in a different release round.
- timeline-mixed-assets 16 pass/2 fail: same two failures, with expected changed-page element-count differences.
- smoke-fixes: same fire assertions and five-second wait timeout. It does not complete successfully.
- tides-ui: feature branch 59/1 at T1a; unchanged main 60/0. This is a branch-scope assertion, not a functional regression.

The main-side runner's printed exit codes are unreliable because `$?` was captured after another command. The packet discloses this; the baseline comparison rests on actual logs and counts, not those printed codes. This does not invalidate the comparison or require another release-candidate sweep. Fix exit-code capture in future runner use; do not relabel these exceptions as passes or silently rewrite the historical evidence.

Real phone, Safari, screen reader, hardware renderer, colour-vision simulation and production performance remain unverified. Preview SwiftShader timings remain scoped and variable. No new acquisition or further broad test run is required for this exact unchanged candidate.

## Owner approval and release follow-through

Chad may send:

> Approve: release Moon Mini-RF from `moon-minirf-ui` at `0930fa74b3c5210eac4d2ed55af240b4eff9cd6a` to main, page only; no hub deployment.

Use one Claude thread for the release; the other should read the same HANDOVER state and wait. Before merging, recheck current main and reconcile any intervening changes. If served files differ materially from this reviewed candidate, stop for the appropriate recheck. Records-only main changes are not themselves grounds for repeating the whole suite sweep.

After Pages publishes:

1. Check all 57 live paths against the expected list taken directly from the reviewed manifest above, not regenerated from a working tree. Record actual publication/check times and mismatches if any.
2. Bounded live check: off/no eager Mini-RF request; first load and fixed legend; pole/null/outside and shown-value readouts, including a value above 1; south-pole/centre controls; layer switching, cached reopening and restoration of the earlier lighting choice; both Details links. Leave the optional layer off afterward. A bounded live check is not a performance or complete accessibility test.
3. File the review unchanged, mark REGISTER live, record merge and rollback, update checklist/STATUS/HANDOVER and Project to the actual current revision, and sync the Mac preserve-first. Do not restore a stale Project checklist over the repo.
4. Preserve raw inputs, source checkpoints, historical manifests and evidence. Delete only the fully contained Mini-RF branch and close this item; leave other workstreams' branches untouched.

Item 8 is not yet live or closed by this PASS. After release and cleanup, Chad still needs to classify 12a–c and accept the reconciled full Moon-spec close-out. Sun/Parker remain waiting until that acceptance.
