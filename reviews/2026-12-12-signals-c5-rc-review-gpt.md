# SIGNALS C5 — final RC review

12 December 2026 (SAST). **PASS. Ready for Chad’s exact-head production approval.** No new release-blocking finding; preview r1’s qualified PASS carries because every served byte is unchanged.

## Exact reviewed release

- RC branch **`signals-c5-rc`**, head **`f09ecfd83e7e07cd310ada4dd268d50b183fdc49`**.
- Served candidate **`f5aa961a01b4aac670b7c5eb7868acfd98cccd83`**, the passed preview r1 head.
- Remote main remains **`9cb17b1bd8ba563cc15d6936be70e4741d397068`**, an ancestor of the RC head.
- Every post-candidate change is in REGISTER, STATUS, docs or reviews. The manifest’s 178 paths equal both the clean candidate export and the RC tree.
- RC packet sha256 **`b91c82391865f6d30ef0ec92fa57040053c0dbf77ec1d139b8fb4af8e63598b1`**. ZIP integrity and all packet hashes pass; the checksum list correctly omits itself.
- Preview r1 PASS text is filed byte-identically to my original. P1 acceptance and P2 contract are recorded. REGISTER’s new MBAR entry and dated SUR access correction are consistent with the reviewed acquisition, provenance and limits; release record is explicitly prepared, not released.

## Independent RC verification

- Manifest sha256 **`11f4959989e65a6e423688a82748d6fa3cc63ee27b1939abd91c42457820e836`**; 178 paths, added 3, changed 3, removed 0.
- Direct hash/size comparison of all 178 against a fresh `git archive` export of the served candidate: all pass; same files also equal RC head.
- Candidate’s own `release_manifest.mjs --check`, against the in-force C4 manifest: **equal: 178 paths; added 3, changed 3, removed 0**.
- Pinned verifier sha256 **`ecb69b0a034c1a738ded646505882bf5a9c789eb8d398b4c2d30b65fcc6955c0`**. Ran its code unchanged in a Node VM with a read-only local-file fetch fixture: **manifest_ok true, 178/178**. It checks 179 responses including the manifest.
- Independent controls: tampered module, MBAR envelope and comparison JSON each fail exactly their own path (**177/178**); altered manifest gives **manifest_ok false**, even while individual served-file checks remain 178/178. This confirms release acceptance must require both manifest identity and all file checks.

These are local fixture and file checks, not live production/network verification. Claude’s recorded local Chromium verifier/control runs remain separately attributed to him.

## Preserved accepted behavior and limits

The passed first use is four files, **77,073 B ≤78,800 B**; module **17,872 B ≤18,000 B**, Chad accepted; reopen three data files, 59,201 B. One absolute 20-second deadline remains. No optimization is required merely because module headroom is 128 B; all later changes must be remeasured.

Preview fixes remain: one controller across repeated execution; no stale reveal after Close; cross-station observed trigger difference 240.37 s from full-precision subtraction. §6’s existing parent module and six SUR assets remain unchanged. T1’s historical C4 0g/0j use reviewed pair ec8c2f8/74c07b5 with unchanged assertions and 3,500-B cap. Reuse the previous independent 44/0 historical run and focused preview probes; no reason to rerun unchanged suites for records-only RC work.

Science limits remain: predictions, not picks; automatic association records only; no two-station location; no independently established absolute clock accuracy; path/site/instrument/response differences; aftershock overlap and assumed-word clipping caveats. Phones, Safari, screen readers, real bfcache and slow-network/Pages-compression behavior remain untested. Existing unrelated spectral-oli/kept-ui failures are carried, not repaired here. C1 remains a protected private preview with its separate public gates.

## Approval and post-release requirements

Recommended owner line:

> Approve: release SIGNALS C5 by merging signals-c5-rc at f09ecfd83e7e07cd310ada4dd268d50b183fdc49 (served candidate f5aa961a01b4aac670b7c5eb7868acfd98cccd83) into main with --no-ff and deploying through GitHub Pages. Recheck the heads, require the merge tree to equal the approved RC, verify the live manifest hash first, then run the pinned verifier unchanged and require manifest_ok true and 178/178. Complete the focused live checks, file GPT’s final review/evidence unchanged and finish release records and close-out. Keep C1 unchanged; start no next item yet.

The line names the **RC merge head**, not only the served candidate. File this final review during post-merge records if merging that exact head; if the RC branch moves first, obtain a line naming its actual reviewed head. Production authority comes from Chad relaying his own approval, not this suggested text.

Post-release: record merge parents/tree, Pages attribution, manifest and verifier identities, focused §6/comparison open/close/reopen behavior and any failures. Then return evidence for bounded GPT release confirmation before closing the thread. Branch cleanup follows the existing containment/owner rules; preserve unique C1 and owner-kept branches. Update the current C5 row in plan §9 (it still contains superseded “awaiting acquisition/nothing downloaded” wording), current checklist and handover; preserve historical entries as history.

## SIGNALS remainder after C5 is live

The current plan still tracks **10 other C-items**:

| Lane | Items | Count |
|---|---|---:|
| Assessment/source work can be selected next | C6 normal modes; C7 Sentinel-2 then separate radar; C11 terrestrial calls; C12 South African ocean data; C14 resolved radio spectrum | 5 |
| Waiting on permission, access, evidence or a dated gate | C1 private SUVI →public; C10 Watkins; C15 e-CALLISTO; C16 Schumann amplitude | 4 |
| Optional | C9 microbaroms | 1 |

C11/C14 have blocked named source routes, but alternative source-search work remains selectable. **C3b** (Schumann modes 2–3 long-term) is an additional optional proposal, explicitly not an accepted completion obligation. Separately carried: deferred V1–V4 verification, G11/F11 investigations, owner/privacy/branch decisions, ATAP follow-up after 15 January 2027 and the XRS check on/after 18 December. Completion requires explicit disposition of the remaining blocked/optional/deferred items, not an assumption that they disappeared.

The plan’s §3 recommended order puts **C7 (Sentinel-2 first; radar separately later)** next among that larger-work lane, ahead of optional C9 and C6. Recommend C7’s bounded docs-only assessment in the next implementation thread after C5’s release and close-out. C6 remains available if Chad prefers to finish the seismic additions first. No next item is authorized by this release approval or by a handover.

## Scope

Fresh GPT work: remote heads/ancestry, RC diff and provenance records, full clean-export served identity, manifest check, packet hashes, pinned-verifier local fixtures and controls, and current-plan remainder. No new UI/ObsPy/TauP run, source acquisition, provider contact, account action, merge, deploy or live-site verifier was performed.
