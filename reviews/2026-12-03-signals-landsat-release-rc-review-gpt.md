# SIGNALS section 1 — release-candidate review

**PASS for RC `85da331639c211c696dd3af578959f58fb8a8835` on `signals-landsat-rc`.** No further implementation change is requested. Finish the records-only filing and checklist corrections below before Chad's merge line. This review is not Chad's production approval.

Reviewed 3 December 2026. Main was independently read from GitHub as `b447251eef3bffbe703d8f84441633bbb28fa08f`; the RC branch resolved to the exact hash above. A fresh read-only review clone had that HEAD and a clean working tree.

## Candidate identity and integration

Every one of the 133 manifest files was independently read, sized and SHA-256 checked against the actual RC checkout, then compared byte for byte with its Git object at the passed preview `25e67bb5b3f4f3a522926fee936a8eabd9ceb612`. All matched. The nine changed paths after that preview are records, evidence and the manifest tool; no manifest payload path changed.

Main `b447251` is an ancestor of this RC, so the stated clean integration is supported directly by Git ancestry; a fast-forward is possible. The private review checkout was not merged or pushed. `phase1/worker.js` is unchanged against main. No hub request or deployment was made by GPT; the previously reported hub version remains 0.6.25, with no fresh GPT version observation here.

The section module remains 24,231 B; first open is 278,392 B, below Chad's 30,000 B / 300,000 B caps. The loader SRI matches the module and the cache key is `202612032000`. The prior preview reviews, including closure of R1–R3 and C1, carry forward through byte identity. No new feature-suite run is needed for this records-only transition.

## Manifest and verifier

| Item | Independently checked result |
|---|---|
| Base | Animals 124-path manifest, unchanged from main |
| Base SHA-256 | `277b086ddd078eddffd0c6e3c409f6a237fe07cf57a45630dc078ef88e852361` |
| New manifest | 133 unique paths; 22,390 B |
| Manifest SHA-256 | `61bffef2bfb6a3d6e19eaa38f0bd2dd71888439bd2e2ef102dfffb2b46e857b7` |
| Verifier | 17,367 B |
| Verifier SHA-256 | `da35dd605930d29646a2440b6be8e02718b318b3cafd382dac1ccd14d63274fe` |
| Base retained | All 124 paths; 122 entries identical |
| Changed | Only `signals.html` and `sources.html` |
| Added | `signals-landsat.js` and all eight `assets/signals/landsat/` files |
| Removed | Zero |

All site-root HTML, JavaScript and CSS, and every Landsat asset, are covered in addition to the inherited paths. I compared the stated added/changed lists and base provenance with the underlying files, rather than relying only on the tool's `--check`, which compares the file and change arrays. The tool's own `--check` also returned equal: 133 paths, added 9, changed 2, removed 0.

I read the adaptation from the Animals manifest generator. Its functional changes select the Landsat asset directory and use the Signals cache-buster label; other changes are names and wording. The verifier's embedded expected tuples match the manifest exactly. It pins the manifest path/hash and checks that manifest first, then the status, byte count and SHA-256 of each payload file. Both records name `25e67bb` as the payload provenance; the packet maps that unchanged payload to the release candidate `85da331`. This is a valid identity distinction, not a second approved release hash.

I independently executed the **exact verifier unchanged** in a Node VM, with `fetch` supplied solely by local checkout fixtures. No external URL was requested. Results:

- Positive fixture: manifest true; 133 checked, 133 correct.
- One changed byte with unchanged length: exactly the altered file rejected by its SHA-256.
- Truncated file: exactly that file rejected.
- HTTP 503 while returning the correct bytes: exactly that file rejected.
- Fetch exception: exactly that file rejected and recorded as an error.
- Wrong manifest bytes: `manifest_ok: false` even though all 133 payload files still match.

This last case confirms the release condition must require **both** `manifest_ok === true` and all 133 files correct. The per-file count alone is insufficient. These are local verifier-mechanics checks, not a live-site or browser check. Claude's earlier local trial remains attributed evidence, not a GPT live result.

## L5 — checksum recheck accepted

I independently compared the 12 retained SHA-512 pins with every matching occurrence in the filed SR/ST checksum evidence. All 12 match after the `1340` multihash prefix is removed; shared assets agree between the two entries. The evidence records both items as HTTP 200 and a read at `2026-12-03T18:02:48.698Z` (20:02:48 SAST).

This accepts Claude's recent provider read and independently checks its comparison. GPT did not re-fetch USGS or download source data. The file described as raw evidence is a recorded extraction of the item IDs, status, updated stamp and checksum fields, not the complete raw STAC response. That narrower description is adequate for this checksum comparison and should be retained accurately.

The previously missed GPT R1-fixes evidence zip is now filed unchanged at SHA-256 `5cb554cf4f9d8d01e1b02e74442e9eae005546b589a8de21e5c32045faf4d314`; the preceding review text also matches its recorded `590ade82…567b` hash.

## Routine records completion before approval

The missing final preview PASS and its evidence are now saved in Chad's Mac GPT folder, with the original bytes verified:

- `SIGNALS-SECTION1-PREVIEW-R1B-RECHECK-2026-12-03.md`: 6,449 B; SHA-256 `0883a409160e0c107b52589b384de8e4e668d7479b9cd9dcb637f031145a0c4f`.
- `SIGNALS-SECTION1-PREVIEW-R1B-RECHECK-EVIDENCE-2026-12-03.zip`: 51,874 B; SHA-256 `35e9d0e1948539e58a134bef82c33a7b7e29c75249d430aa80f86ad53944140a`.

Claude should file those and this RC review/evidence unchanged, with the usual hash comparisons. Update the packet's missing-file note, checklist L3d/L6 and the next checklist revision. The programme summary row for section 1 still says assessment rev 2 / no build; replace it with the actual RC state. Reconcile any earlier L2a/L2c statuses using the existing review history, preserving their chronology rather than implying a new assessment is needed. These are records corrections, not an implementation REVISE.

Freeze the final records-only branch head and provide a short identity addendum naming it and proving: all 133 payload files unchanged from `85da331`/`25e67bb`; manifest and verifier hashes unchanged; current main still integrated; clean tree. No new page tests or full RC review are needed if those are the only changes. If any payload, manifest or verifier changes, return that exact candidate to GPT. Chad's eventual `Approve:` must name the **final exact head**, not automatically reuse `85da331` after filing creates a new commit.

## Release boundary and carried limits

Only after Chad's own approval: merge without force-pushing, verify the resulting payload identity, wait for deployment, fetch and SHA-check the reviewed live verifier before running it unchanged, require manifest true and 133/133 correct, save the full report, and inspect the settled live section (all four views, aerosol marking/legend and the eight-place table). Record approved head, merge commit and payload identity separately; different commit IDs can contain the same reviewed served files. Mark REGISTER live with the observed release time and keep the rollback command explicit: `git revert -m 1 <release-merge-sha>` for a merge commit, or the corresponding revert of the release changes if a different merge strategy is used. A rollback has its own production authorization boundary.

Real phones, Safari/second engine, screen readers, real bfcache, real slow-network behavior and hardware/performance validation remain untested. The inherited Animals tab-suite result is 349 pass / 42 historical failures, not a fully passing suite; no new Animals run was warranted by this records-only RC. USGS caveats and lack of independent field validation remain stated. The four-view science, pixels, lifecycle behavior and screenshots reuse the earlier reviewed evidence; this recheck adds no new real-browser rendering claim. Section 1 is not live, and GPT has not checked it live.
