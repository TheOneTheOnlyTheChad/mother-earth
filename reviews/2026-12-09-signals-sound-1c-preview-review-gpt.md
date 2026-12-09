# SIGNALS sound 1c repair — GPT focused review

9 December 2026.

**PASS at preview head `1cd4ea8fe11c391c0981fd038b9bd3dc182688e6`, change commit `7cdb3d55295c2e174b3adc503a2ad84ba7a4d780`.** No blocking finding or record correction. This is a tests-only integration candidate; no served RC or replacement manifest is needed. Chad's own exact approval is required before merging.

## Scope and provenance

Authoritative Git trees and the head commit were checked. Main remained `9c56cd50c40279bf1d163556da3d9f840f9f8626` at the ref read. The change commit modifies only `phase1/signals-sound-ui.test.cjs`; the preview head adds records/evidence only. All **162 in-force S12 served blobs** equal base main. The shared catalogue suite is unchanged.

The Mac packet passes **9/9** SHA-256 checks; the supplied test, preview record and committed logs match the head's Git blobs. The diff is bounded to retiring the duplicate comparison, improving the section lookup, adding its page fault and dispatch, and related comments.

## Retained assertion and ownership

The obsolete whole-catalogue list is removed. Its current contract remains owned by `signals-ui` 1e, with the 12A/12B labels covered by 1d. The sound-specific `/historical recording/` assertion is retained as check 1c, not discarded or frozen to an old snapshot.

The lookup now searches direct catalogue entries for the `#sound` link and requires exactly one matching entry. It no longer relies on fourth position. A missing entry, two matching entries, absent state or changed label fails; a historical-recording label on another entry cannot supply the sound entry's state. The underlying phrase predicate is the original one, not a broader replacement. The complete catalogue order and link set remain the shared suite's responsibility.

## Fault control and independent probes

`page-sound-label` matches the exact sound anchor/state fragment and changes only its served-page label from “available: historical recording” to “available: recording”. Zero or multiple matches exits 2 before browser work. Nothing is written to the real served page. The module is unmodified by the page fault.

The existing module BREAK definitions remain byte-identical to base. Their dispatch now runs only for a module BREAK, while the new page BREAK has its separate route. The prior unknown-name rejection remains.

GPT independently ran **13/13 native probes** using the exact submitted selector/predicate and dispatch code:

- Seven controlled DOM-like fixtures: normal entry, reordered entry, missing entry, duplicate entry, missing state, changed label, and an unrelated entry retaining the historical phrase. Each produces the intended acceptance/rejection.
- Six dispatch cases using the current unchanged HTML/module bytes: no fault; page label fault; missing page target; duplicated page target; an existing module fault; and unknown fault. The clean case changes neither input; page and module faults remain separate; invalid/unapplied cases exit 2.

The historical source HTML/module used by those probes was independently checked against the reviewed head's blob identities. These are isolated native probes with controlled DOM-like inputs, not a GPT browser-suite run. The module-fault dispatch probe establishes routing/edit application, not fresh functional coverage of the full existing mutation pack.

## Claude evidence, reused and attributed

The committed logs establish:

| Run | Result |
|---|---|
| Main sound suite | 86 passed, 1 failed: old 1c |
| Preview sound suite | 87 passed, 0 failed |
| Page-label fault | 86 passed, 1 failed: retained 1c only |
| Unknown BREAK | exit 2, no suite run |
| Shared Signals suite at preview | 66 passed, 0 failed |

The fault log identifies exactly one sound entry and the changed state “available: recording”; it fails the retained 1c rather than a fingerprint or unrelated check. The fresh shared-suite run supplies current evidence for catalogue ownership. The reported clean-export manifest check confirms the unchanged S12 served set; GPT independently checked the corresponding 162 Git blobs rather than repeating a full live verifier.

No broad mutation pack, independent full browser suite, private-input scan or production smoke was added for this review. Existing module controls beyond the probe above are not newly proven by the unknown-name check; their definitions are unchanged and their previous verification limits remain carried.

## Next boundary

Ready for Chad to approve merging **signals-sound-1c at 1cd4ea8fe11c391c0981fd038b9bd3dc182688e6**, preserving reviewed tests and every served blob. Recheck identities before integration, file this review/evidence unchanged, update the plan/checklist and sync the changed files preserve-first with hash checks. Record this as the separate sound 1c repair, not part of the already completed historical-gates integration.

No new release manifest, broad regression or feature work is required. The next remaining bounded item is the Animals preservation-pin/stale-mutation separation, on Chad's separate go. C2 and the handover remain held. Owner privacy decisions, older 320 px Sources findings, activation local-mode limits, and device/accessibility/bfcache/network/audio/transfer gaps remain carried.
