# Mother Earth logo and favicon: GPT final release-candidate review

3 December 2026, SAST. Candidate `c1bd7fadc1c9783e913b366dd7ce673e2a324eb2` on `brand-ui`; reported base main `0172b2d`; passed preview `b3dbcd1`.

**Verdict: PASS for this page-only release candidate. No new release blocker found.** The supplied manifest, served-file diff and verifier are consistent with the passed preview and the stated scope. This is a pre-release review, not production approval or a live check. Chad must write his own Approve line naming this exact candidate.

## Independent identity and scope checks

Read the RC record, full served-file diff, manifest and verifier in `/Users/chadobie/Documents/Mother Earth/_review/brand-ui-rc-c1bd7fa/`.

Confirmed the exact publication pins:

| File | Bytes | SHA256 |
|---|---:|---|
| `reviews/evidence/2026-12-03-brand-ui-manifest.json` | 16,251 | `646a8048944c0a828951b806212ef1eeeee861e591b3befd8ed2264f7195daf8` |
| `reviews/2026-12-03-brand-ui-live-verify.js` | 13,763 | `82c2c4ede6d5af2fd0d07ee1ca49730ec03d36a0e93224a6a9902d1b0192a6b1` |

Compared all manifest entries with section 6's 99-file manifest: **103 unique paths; 50 root files and 53 assets; nine changed, four added, ninety unchanged, none removed.** The nine changes are precisely the eight HTML pages and `style.css`. The four additions are precisely `assets/brand/apple-touch-icon.png`, `favicon.ico`, `me-mark-small.svg` and `me-mark.svg`. The prior 99 entries retain their order.

Independently reconstructed the text changes from the RC's served diff in temporary copies. All nine changed page/CSS files are byte-identical to the reconstructed passed `b3dbcd1` preview, and match the RC manifest's full hashes and byte counts. No new feature implementation change is present in that diff.

The packet does not include standalone binary assets, so the four assets were corroborated as follows:

- Both SVG files were reconstructed exactly from the supplied diff. They match the manifest in bytes and full SHA256, contain only SVG/circle/path/ellipse elements and no scripts, event handlers or external references.
- The existing private kit's `favicon.ico` matches the manifest byte-for-byte. Independently decoded its 16, 32 and 48 px images.
- Removing only the kit touch PNG's additional `caBX` metadata chunk reconstructs exactly the manifest's 8,549 B PNG (full SHA256 match). Decoded it as 180 x 180 RGB and viewed the resulting image. This was a temporary reviewer reconstruction; source kit and implementation files were not edited.

Also checked the bytes and full SHA256 of the ninety unchanged entries against the local main mirror. Together, **all 103 entries match actual locally read or reconstructed bytes**. This is a local artifact/reconstruction check, not an independent fetch of the candidate Git tree or deployed site.

## Verifier checks

- Parsed the embedded list and compared it entry-for-entry, including order, against the reviewed manifest: exact match.
- Checked the embedded manifest path, byte count and hash against the reviewed manifest.
- After normalising only the header comment, manifest identity declaration and embedded file list, the remaining verifier source is byte-identical to the reviewed section 6 verifier. Its SITE is unchanged.
- `node --check` passes.
- Ran the supplied verifier source unchanged in a controlled Node VM, with local-file fetch fixtures and actual SHA256 calculations:

| Fixture | Result |
|---|---|
| Correct manifest and all 103 files | Manifest gate true; 103 checked, 103 good, no bad entries; 104 fetches including manifest |
| Same-size manifest byte altered | Manifest gate false; zero file checks; only the manifest fetched |
| Same-size small-logo SVG byte altered | 103 checked; exactly that asset reported bad; 102 good |
| ICO response status 404 | 103 checked; exactly that asset reported bad with status 404; 102 good |

The fixture checks also confirmed same-site URLs, the no-store option and per-fetch abort signals. These are local simulated responses, not live HTTP checks. No provider or production requests were made.

## Reused evidence and carried limitations

The preview PASS and R1 closure remain valid for unchanged served inputs. Reuse Claude's logo 2,204/0, five caught deliberate breaks, old-preview R1 failure versus revised-preview pass, navigation 3,886/0, and desktop overflow 286/0 evidence. No browser suite or unrelated feature sweep was repeated by GPT.

The accepted hiding at 721-960 px and below 430 px on clocked pages remains. Main's existing fallback title clipping at 320/340 px remains; it is not fixed by this release. Browsers without `:has()` ignore the narrow clocked-page omission rule. Real browser-tab favicon display, iOS touch-icon use, real phones, Safari/other engines and screen readers remain unverified. These are disclosed limits, not new release blockers.

Animals preservation pins were not extended. Unchanged Animals implementation/data and known smoke-fixes failures are not reported as newly tested or resolved. The hub is outside this release; GPT has not independently read its current status in this review.

## Release and records

If Chad approves, reconfirm main and the merge relationship before release. Check the merge tree against the reviewed candidate; account explicitly for any later records-only main commits rather than assuming equality. Page only; no hub deployment.

After publication, fetch and hash-check the pinned verifier, run those fetched bytes unchanged against the reviewed 103-file manifest, and perform the short live header/navigation check. The RC record proposes a second settled served-file check; record the actual times and results. Retain the verifier's original full returned report, including failures; do not substitute a reconstructed per-path list and call it raw output.

File this review unchanged with a SHA256 comparison. Keep the prior preview review and R1 recheck with the review record. The production approval is consumed by the named release and authorises no subsequent code change.

Suggested line for Chad to write himself, not an approval from GPT:

```text
Approve: release the Mother Earth logo and favicon, page only, by merging candidate c1bd7fadc1c9783e913b366dd7ce673e2a324eb2 and pushing main.
```
