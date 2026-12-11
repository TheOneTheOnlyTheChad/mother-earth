# SIGNALS C4 assessment rev 2 — focused recheck

11 December 2026 · GPT independent reviewer.

**R1, R2 and R4 PASS at assessment level. R3 substantially addressed, but REVISE its parent cancellation/recovery contract before closing the assessment.** One bounded revision remains; this does not call for a new scientific direction or broad implementation work. No data-download or build approval is given.

## Identity and scope

Remote main remains `74c07b56fbecb54d74a8c0238d0ee8e4ae56898c`; `signals-c4-assessment` is `6caecbaec6b85e3e4738675330a0cbe1f0904087`. The actual remote assessment equals the Mac packet: 35,360 B, SHA256 `b2f94df599ad4921a5586d27bdf2b992615448ba0096e0f5fafd44de2c894770`.

The rev 1 -> rev 2 remote diff contains only the assessment, checklist, completion plan, previous GPT review and its evidence ZIP. No served path changes in this revision. The previous review and evidence match their local originals through Git-blob hashes, at SHA256 `e624226d9838e3c333a6ea9e110fbe68a803fd60746fc7678b11fa4f31dccb49` and `856bb85e08063a093f26607e0953c74cfb0015c6a1a80f4274086f1856e67281`.

Read the complete rev 2 and compared its contract to the released signals.js and build_swell.py. No acquisition or implementation change was made.

## R1 — PASS

The invalid rejection of 99 and magnitude-based scaling detector are removed. Scaling follows the pinned historical product and documented units exactly once. Legitimate low values remain valid. Storage precision waits for the actual bytes and must be lossless; documented sentinel spellings and cell states are recorded per product. Missing values in one product do not erase the others. The new fixture/mutation obligations directly address the earlier mistakes.

## R2 — PASS, with the stated method gate retained

Spread is distinguished from mean-direction accuracy, confidence and an energy-containing interval. Zero resultant, principal-direction ambiguity, source-table preservation, relative density, all-zero density and missing states are now explicit. Energy share has been removed. D14(a), suppressing only the exactly-zero-resultant mean rather than inventing a near-zero quality threshold, is a reasonable recommended display policy.

The formula and its interpretation remain conditional: neither this recheck nor agreement with numerical examples counts as full-paper reading. D3/D6 must not be finalized and a spread build must not be authorized before that gate is met. Section 11’s abbreviated sequence must be read subject to that explicit gate; other decisions and a separately authorized acquisition can proceed independently when Chad chooses.

One small wording alignment: §5.2 says the mean point is drawn “where r1 > 0”, while §3.5 and T7 correctly allow a published alpha1 with missing r1 and withhold only spread. Make the rendering rule unambiguous: valid alpha1 is shown when r1 is positive **or missing**; exactly-zero r1 suppresses the mean. This aligns the existing decision rather than changing it.

## R4 — PASS

Source identity is now a hypothesis tested by decompressed size/hash. ETags no longer stand in for content identity, and a mismatch cannot alter the released §3 source or pin. The exact frequency-header gate agrees with the existing builder’s literal HEADER_FREQS list, including .0200 noise-band removal and .0325 nominal centre. Differing grids require a reported, reviewed mapping rather than nearest matching. Timestamps remain a stop/decision gate.

The standard-weather comparison is correctly scoped as internal consistency, with exact matching, exclusions, circular differences and no rewriting of published directions. Acquisition sizes and payload budgets remain provisional. No source body or actual alignment has been independently established here.

## R3 — bounded revision still required

The proposed read-only snapshot/event bridge, integration-delta budget, child generation ownership, current-selection commit, guarded redraws, independent failures and shared child deadline address the core review. The remaining problem is the **parent’s own in-flight pagehide/return path**.

The exact released handler is:

```js
addEventListener('pagehide', () => { if (S.ctl) { S.token++; S.ctl.abort(); S.ctl = null; } });
```

It aborts and retires the request, but does not reset state, status or the disabled observation button. The retired load’s later catch returns because its token is stale. In an isolated exact-handler control, a loading parent remains `state: 'loading'`, with `ctl: null`, the button disabled and “Loading…” unchanged. Thus a restored page has no specified usable parent retry. This is source/control evidence, not a real-browser bfcache reproduction.

Rev 2 proposes a new “cleared” notification at this point and a child retry, but notification alone does not repair the parent state. The parent must be recoverable before the child’s promised return/retry behavior can work.

**Required contract amendment:**

1. Define the parent outcome when pagehide cancels an in-flight §3 load: retire/abort it, clear partial observations, move to an explicit recoverable state, restore a working parent button and truthful status, and notify the child consistently. Include this narrowly scoped parent change among the allowed signals.js edits and its integration budget. Do not describe the change as event emission only.
2. Define `snapshot()` outside ready: source/bands/density and other unavailable fields must have explicit nullable/empty shapes, with no dereference of absent S.data. Ensure notifications and snapshots agree on current state/generation. A child starting after the parent is already ready must read an initial snapshot rather than wait for a future ready event.
3. Add a targeted test obligation: parent loading -> pagehide -> restored page -> parent retry succeeds -> child can load; an old body/hash/catch/timer completion must not erase the retried parent or child. Keep ready-parent/ready-child restoration as the separately stated policy. Test non-ready snapshots and initial subscription as well.

This is a necessary bounded integration repair; it does not authorize general changes to §3, another source download or a refactor. Preserve the existing §3 behavior and tests outside the explicitly reviewed contract, and report a budget overrun rather than silently expanding scope.

## Decisions and next action

The recommended D1–D14 choices remain those in rev 2, subject to the gates above. In particular, D1(a)+D2(a) is a proposed **538,676 B compressed** six-file acquisition based on Claude’s prior HEAD evidence; D11 remains a target, and D3/D6 remain conditional on primary-method reading. Chad’s choice and download go are still separate from this reviewer recommendation.

File this review and evidence unchanged. Revise only the remaining R3 recovery/snapshot contract, its tests, the mean-mark sentence and the decision-sequence wording, then return the small rev 3 delta for focused closure. No build or deployment.

## Evidence limits

Fresh checks: remote identity/scope, Mac/remote assessment equality, prior-review preservation, full rev 2 reading, comparison with released parent code and builder, and isolated execution of the exact parent pagehide handler. Prior primary-document reads and scientific counterexamples are reused with their original limits. No fresh primary-paper reading, data fetch, HEAD replay, browser/bfcache test, builder/UI suite or live-site check was performed.

The ZIP includes the exact assessment, released parent source, identity/preservation results and the executable parent control. Run `node parent-pagehide-check.cjs` after extraction. Its mocks demonstrate the source path; they are not a full browser simulation.
