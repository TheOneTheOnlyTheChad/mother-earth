# SIGNALS C13 — independent release-candidate review

11 December 2026 · GPT independent reviewer.

**PASS. The reviewed RC is suitable for Chad’s release approval, with the carried limits below. No production action was taken by GPT. The suggested Approve line is not Chad’s approval.**

## Exact release identity

- Current remote main: `c1d4fae80f225c52ebaaed1e1e24356335500bdb`.
- Served candidate: **`b7bfa8a1d23d887db5628cfb5a502c306812c78a`**. Its sole parent is current main.
- Reviewed branch `signals-c13-rc`, exact merge head: **`2e8f625c614f8a343291be53309e5e8faa8642fd`**. The candidate is its common ancestor; one records commit follows it.
- Passed preview: `4ede7af4c92af3d28ae3f46fcaed9ee71a9628f2` (r2 payload `7914ab6e406e23b842a1c7f31548d4aca692d16b`).

Fresh recursive Git-tree comparisons confirm the candidate differs from the passed preview in exactly four non-served files: REGISTER.md, the manifest generator’s header/note, GPT’s r2 recheck and its evidence ZIP. The generator’s executable behavior is unchanged apart from the manifest description string. The preview’s entire served payload is preserved.

The head differs from the candidate in twenty-three records/evidence paths, including the manifest/verifier and four governing records. No served path or other executable implementation path changes. Relative to main, the served scope remains **one added file (signals-bandplan.js), two changed files (signals.html and sources.html), no removal**. No hub or unrelated site feature changes.

The r2 review and evidence match their original local bytes through the remote Git-blob hashes. Their SHA256 values are `eea056d3422805c944edb2f2035575a84265d71ce196be06ce49729e928b8354` and `c68fcf91697868f0070a125fb399d8bf14a2080803ee8e12bca7c3e58e082534`.

## Manifest and pinned verifier

| Item | Bytes | SHA256 |
|---|---:|---|
| reviews/evidence/2026-12-11-signals-c13-rc-manifest.json | 28,286 | `9791611c5560ec023688779fb662aabb12ae86146868e6f1b42781e103f7fc48` |
| reviews/evidence/2026-12-11-signals-c13-rc-live-verify.js | 21,910 | `789911524c2e7fae2c8f1a7109eb0b93bb1a6bd4bf67551f47f0b2b0d32dd841` |

Mac packet and remote copies match. The manifest pins the correct candidate and the in-force C8 manifest’s full SHA256. It contains **173 unique paths**. The verifier’s embedded 173 path/byte/hash tuples equal the manifest exactly, and its manifest path, hash and candidate pins are correct. The earlier /tmp-path mistake is absent from the pinned verifier.

Independently checked **173/173 candidate files** for bytes and SHA256. Each checked file’s content was first tied to the candidate’s actual Git-tree blob SHA, using matching retained local bytes where available and candidate raw GitHub bytes otherwise. Thus this is a candidate-content check, not an assumption that the Mac mirror or a preview is the candidate. The evidence lists every file, byte count, SHA256 and result.

Against the pinned C8 baseline, exactly signals.html and sources.html change and signals-bandplan.js is added. The other 170 baseline entries are unchanged. The candidate and merge head have identical served bytes.

## Independent verifier controls

Executed the pinned verifier text **unchanged** in a Node VM with a local fetch adapter over those Git-blob-verified candidate files. The adapter supplies HTTP-like status/body responses; it makes no browser, HTTP-server or production request. Faults modify responses in memory only.

- Clean: **manifest_ok true, 173/173**, manifest fetched first.
- One module byte flipped: exactly the module fails.
- Manifest byte flipped: **manifest_ok false**, even though all 173 payload files remain correct. The manifest and payload requirements are both mandatory.
- Module missing: exactly the module fails.
- C8 grid missing: exactly the grid fails.
- C8 comparison JSON byte flipped: exactly that JSON fails.
- Main’s pre-C13 signals.html returned: exactly signals.html fails.
- Ionosphere WebP missing: exactly that WebP fails.
- Extra historical control: the in-force C8 verifier applied to the C13 candidate gives **170/172**, with precisely signals.html and sources.html bad.

The verifier’s logic is identical to C8’s after normalizing only the header, pin constants and embedded file list. Claude’s separate HTTP-server clean/negative-control results were also inspected and are consistent. These are local integrity checks, not live deployment evidence.

## Feature, budgets and records

The r2 preview review remains applicable to the identical served files: all R1–R4 are closed within that review’s scope. No fresh broad UI testing is claimed here.

- Module / module-only first Open: **19,983 B**, cap 20,000 B, **17 B headroom**.
- signals.html growth: **1,782 B**, cap 2,500 B.
- sources.html growth: **856 B**, cap 1,500 B.
- The reviewed facts, qualifications, corrected display precision, visible chart key, guarded failure behavior and released radio bytes are preserved.

Read the new REGISTER entry. It is accurately marked release candidate, not live; carries the source pin, reference-only interpretation, limited terms route, provenance, required qualifications, cadence and exclusions. Sources is the same file passed at preview. Claude’s narrow-screen comparison shows the new paragraph fits at 320 and 390 px. At 320 px the document retains the same older DOI overflow as main (357 px document width); it is not evidence of an overflow-free whole page.

Inspected Claude’s RC run log at the candidate: C13 80/0, radio 35/0, page shell 66/0, C3 111/0, C8 80/0, navigation 3,886/0, branding 2,204/0, smoke-fixes 114/0, tooling 14/14 and frozen gates 30/0. These are **Claude’s container runs**, not GPT reruns. The 25 mutation controls and old-module proofs are reused from the byte-identical passed preview.

## Privacy evidence and carried limits

Inspected the candidate’s counts-only C13 boundary scan and the Mac packet’s post-head ionosphere/correspondence reports against both c1d4fae and 48ac68e. The local suite reports 56/0; the direct reports show the permitted public ionosphere image once, eight forbidden hashes, two forbidden-pixel references, and only pre-existing correspondence-marker matches. No new private-data finding is reported. These private-input scans are attributed to Claude; GPT did not rerun them or import the private correspondence/source inputs. The scan results should be filed with the release record as promised.

Carry, without treating them as resolved:

- C3’s earlier intermittent 12a focus timeout (108/1, then two unchanged 111/0 reruns). The clean RC run does not establish its cause or close it.
- Only 17 B of module headroom; later edits require measurement and new integrity pins.
- Physical phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and CDN transfer remain untested. No GPT live or browser UI check was performed at this RC.
- Reference-only allocation interpretation, dated plan and limited supersession check; source differences 55048/55046 and 1,092.3/1,093.3 MHz remain qualified and unresolved.
- The existing Sources overflow at 320 px, unchanged here.
- O7’s cached pre-cleanup C8 commit IDs and every unrelated carried project item remain outside C13. No contact with GitHub Support or another provider is authorized here.

## Approval and release procedure

The packet sometimes calls the served candidate the approval target, while the project procedure and RC record call for the exact merge head. Avoid ambiguity by naming **both**, with the merge head explicitly identified. Merge the exact reviewed head rather than substituting another head that happens to share its served files.

Suggested owner line (only becomes approval when Chad sends it):

> Approve: Release SIGNALS C13 by merging signals-c13-rc at 2e8f625c614f8a343291be53309e5e8faa8642fd (served candidate b7bfa8a1d23d887db5628cfb5a502c306812c78a) into main and deploying via GitHub Pages. Verify the live manifest hash first, then run the pinned C13 verifier unchanged; require manifest_ok true and 173/173. Perform the focused live checks and record the release, including GPT’s RC review and evidence unchanged and all carried limits.

File this review/evidence with the release records without silently changing the approved merge target. After deployment, confirm the exact merge’s served bytes, manifest/verifier pins and settled-site result; mark REGISTER live only with the release record. Production requires Chad’s actual line above, not this report’s suggestion.

## Evidence and reproduction

The evidence ZIP contains identity/ancestry and all-file results, manifest/verifier copies, exact verifier-control harness and output, the clean verifier report, scoped REGISTER excerpt, source-tool comparison inputs, prior-review preservation and attributed Claude reports. It excludes the 23 MB reconstructed served export and all private source/correspondence inputs.

The verifier-control harness expects the reconstructed candidate files under export/ and the pre-C13 signals.html as main-signals.html; check-rc.py documents how files were tied to the candidate before those checks. It requires the retained Mac files or network access to recover missing public candidate blobs. The included JSON reports provide every expected path/byte/hash independently of that environment. No evidence here substitutes for the required post-approval live check.
