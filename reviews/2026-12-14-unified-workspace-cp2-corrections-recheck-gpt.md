# Mother Earth — Unified Workspace CP2 corrections recheck

14 December 2026 · GPT independent review

**Verdict: PASS for a bounded internal Stage 2.a proof, with the requirements below. Wider implementation remains held.** The corrections are sufficient to move the identified engineering uncertainties into a small functional proof; they are not proof that the implementation works, nor complete preservation/credit clearance for all eight pages. No production approval is given.

## Exact scope and identity

- Reviewed head: `b0b73a45189200443c05043da76a31bc73201c15`, branch `unified-workspace-proposal`.
- Main independently checked: `3b0b531dc7a39b425926ce5badec4750e2b173ce` (STATUS only).
- Corrections packet: 8,362,077 B, sha256 `ce851a0787c675864c371352187122477cf5f5db0ed97995dc8b8d94a34abc55`. All 128 ZIP members passed archive integrity/path checks. The 34 included files appearing in the commit's changed-file list match GitHub's blob identities exactly. The review/evidence filings themselves are not included in this packet; their hashes are carried in the addendum.
- None of the head's changed paths intersects the 192-path C6 served manifest. All 192 files in the Mac mirror independently match that manifest. Pin: `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0`.
- Recheck inputs: corrections addendum, preservation JSON/markdown, credit JSON/markdown and generator, supplied lazy/preservation/sheet scripts and receipts, representative 320 px sheet renders, and released code/register. Prior CP2 review remains unchanged.

## Findings disposition

| Finding | Result at this boundary |
|---|---|
| R1 lifecycle | Adequate contract direction for a proof. The late GW clip case, pending loader, secondary dependencies, hide versus Close, and modules without pagehide are now acknowledged. Functional correctness remains to be demonstrated. |
| R2 pins | Chained pin ordering and affected loaders are now explicit. Correct the scope and two proposed fault controls as specified below. |
| R3 preservation | The earlier count is correctly demoted from proof. The new limited rows are useful discovery/check inputs; their current harness is not yet a behaviour or visibility test. Expand it within the proof. |
| R4 credits | Keeping current placement is accepted. The new matcher still has false positives; source-use status remains provisional and must not authorize register edits or credit relocation. |
| R5 sheets/measurement | Revised Close layout supported by inspected 320 px Moon/Signals renders and reviewed supplied 8/8 receipts, stress receipt and negative control. Cache qualification, request accounting, provisional three-subject retention and time-policy corrections are accepted as planning. Actual functional/accessibility/resource checks remain pending. |

## What the build go may cover

Start a separate internal proof branch from the reviewed proposal. Build **Stage 2.a only**: the Signals host with §4 audio, §3/C4 dependency, §1/C7 dependency, direct-link/history cases, plus the GW pending-clip counterexample. Include the minimal shared sheet/focus code needed to prove those paths. Adapt only modules actually needed by these cases; do not restamp all 21 loaders merely because the programme-wide table lists them.

Before implementation, record the proof's exact expected changed-file list, adapting it explicitly if an actual dependency requires more. The programme-wide pin table is a dependency inventory, not authority to expand the first proof to every viewer. A proof-local manifest/diff is useful; it is not a production RC or replacement for the live C6 manifest/verifier.

Bring this proof to GPT before Stage 2.b–d or wider shell/explorer implementation. Moon regrouping, Animals None and Earth Layers retain their planned proofs; complete their control/meaning/credit rows before touching those surfaces. Preserve the remaining items as unreviewed, not passed. No provider contact, acquisition, infrastructure change, merge to main, deployment or cleanup is part of this go.

## Requirements to incorporate in the proof

### 1. Complete the pause/cancel state transitions

The universal host rule says hide cancels clip/decode/optional jobs, while table rows also say main loads are aborted. Make the implementation unambiguous for **main data loads**, pending module scripts and optional jobs: after cancellation, return must offer a usable Open/Retry state, not an indefinitely loading viewer. A paused late-commit guard must not discard completion while leaving the state stuck.

Use separate cancellation paths where `retire()` also destroys the ready state that hide is supposed to retain. In §4, for example, the released `retire()` calls `release()`, which removes audio and revokes URLs; calling it indiscriminately would lose the retained player/position. Keep dependency order and loaded state deliberate.

Removing a script element is not a guarantee that its fetch/evaluation never occurs. Generation/owner/subject-active guards must prevent a late script from opening or starting work; avoid accumulating duplicate initializers/listeners on retry. Test delayed script evaluation/onload, main data, audio decode and ready-chart/pending-clip jobs. Prove no late audio/commit, stable selected record/position, no hidden animation, and a working return.

Include zero-size/queued-resize handling, repeated switching, and real pagehide/pageshow/bfcache restoration in the proof evidence. Keep every requested race case T1–T8 as tracked; cases outside the first proof remain pending rather than being reported as passed.

### 2. Make the pin/key fault controls real

Independent isolated-copy check: `phase1/signals/gw_sri.mjs --write <its current key>` exits **0** and stamps that same key. The existing tool validates twelve digits, not historical uniqueness. The addendum's assertion that the tool refuses an already-used key is therefore not true of the current tool. Implement a checkable uniqueness policy or enforce/record freshness separately; do not claim the old tool already does it. The isolated probe changed reviewer-owned copies only.

Likewise, a manifest generator hashes whatever HTML it receives. Leaving one page on an old stylesheet query key can still yield a valid manifest. Add a semantic check that all expected consumers reference the intended key; make the deliberate old-key fault fail that check. Keep the independent changed-path/manifest check as well. Fix “20 modules” versus the enumerated **21** loader lines in the addendum.

For nested OLI, preserve inner-before-outer stamping and include the tamper/mismatch evidence before any later stage that changes OLI. Do not touch unchanged modules merely to exercise this now.

### 3. Upgrade preservation evidence as the surfaces become functional

The supplied positive/negative receipts support presence checks and show the two deletions are caught. They do **not** yet prove each control's stated state, semantics or visible placement:

- `preserve_check.cjs` tests id existence; id-less controls use a text prefix across a mixed list, without enforcing the recorded role.
- It does not assert enabled/checked state, unique accessible name, href/destination or behaviour.
- Statement fallback to `body.textContent` accepts text hidden in another view; this is disclosed but is not a visibility pass.
- The 13 behaviour rows are descriptions for named future checks, not checks run by this script.

Retain the current results with this narrower interpretation. In the proof harness, use the actual role/name and state, operate controls, and assert results. Exercise the alternate states for the 12 currently hidden statements; preserve A/B/C disclosure intentionally rather than asserting every K statement must be permanently expanded. Explicitly map the dynamic qualifications that the first proof changes. Fail a deliberately hidden essential caveat and a present-but-disabled or wrong-action control, not only deletion.

The 205 statement/fragment rows are a candidate census of these Signals surfaces, not a full-site statement contract. Moon/Animals/Earth curation before their proofs is an acceptable staged approach, provided it stays a hard prerequisite.

### 4. Keep credit matching provisional

Independent counterexamples in `credit_map.py` / its output:

- The Argo GDAC token `Argo` matches **Argos** satellite animal fixes. These are different systems. The cited `sources.html:372` text describes animal positions, not Argo ocean-profile data.
- The CNEOS row's token `fireball` matches a published Chelyabinsk infrasound interpretation. It does not establish use of the CNEOS Fireball API or catalogue.

Consequently “67 specific matches” means token matches, not 67 verified uses, and “five stale register headings” is not established. Reclassify such rows as unresolved until reviewed; do not amend REGISTER from this inference. Match product identifiers and actual usage, not substrings or a general phenomenon word. The current-map snippets are discovery evidence, not a complete current rendered credit block.

Keep every existing credit block and wording in the proof. Review the exact source-use/credit rows for each touched surface before moving or regrouping its credits. The 4 November placement question remains historical; no global permission is inferred. Full provider re-enquiry is not required to keep existing credits.

### 5. Retention, measurements and phone proof

Use an explicit **least-recently-used inactive subject** rule: on activating a fourth retained subject, evict the oldest inactive one, not the new subject or a dependency inside the active subject. Count parent/secondary views as one subject for the cap; keep retained viewers versus cached code/HTTP resources distinct. Eviction offers Open and explains release. Ordinary retained return stays paused at its previous position; evicted return reloads. Adjust history tests that currently promise no refetch across more subjects than the cap permits.

The proposed “all 21 viewers” memory run belongs after those viewers are safely adapted. It must not expand Stage 2.a. In the first proof, demonstrate cap enforcement, dependency-safe eviction and repeated cycles with its actual subset; report heap/canvas/media counts and limits for that subset. Revisit the cap at the later measured checkpoint. No exact GPU figure is required if unavailable and qualified.

Define warm navigation versus bfcache restoration separately; record actual cache/transfer state rather than naming every navigation warm. Cross-origin sizes can remain unknown, with all requests counted. The local proof must not quietly depend on new production downloads or hidden provider access.

The sheet check now addresses the original blind spot and the inspected render shows Close clearly. Its fixed 44 px height is not yet proof of full touch-target width, keyboard semantics, scrolling or background inertness. The sheets are labelled static mockups. Prove these on the functional shell, including 320/390 px, 200% text, focus return and fault controls. Supplied sheet results are Claude's evidence, not an independently rerun browser suite here.

## Raised baseline questions

- **NOAA-20 versus NOAA-21:** independently confirmed a register/page mismatch. The released `app.js` uses `VIIRS_NOAA21_CorrectedReflectance_TrueColor`; its selection is the UTC date of load time minus 36 hours. Record the baseline discrepancy. Correct the register only after confirming the exact current product/credit mapping; no imagery or collector change is implied.
- **NSIDC:** the citation exists in `app.js`'s SOURCE data; `sources.html` renders the SOURCE credit in its source table. Whether/how it is exposed on the sea-ice reading card is still not established by this static recheck. Check the real card before Earth layout work; retain the current credit and treat any demonstrated gap as an explicit small baseline finding, not an excuse for broad changes.
- Original independent UX review remains unlocated, separately from recovered rev 1 spec. This is not a blocker.
- XRS recheck: raise on/after 18 December. ATAP follow-up: after 15 January 2027, draft to Chad first. C1 remains protected; paused SIGNALS work stays tracked.

## Suggested owner go (not approval by GPT)

> Go: build only the internal Unified Workspace Stage 2.a proof from `b0b73a45189200443c05043da76a31bc73201c15`, incorporating GPT's corrections-recheck requirements. Keep the change list bounded to the named proof cases and their actual dependencies. Bring the proof, tests, fault controls and measurements to GPT before Stage 2.b–d or wider implementation. No merge to main, deployment, acquisition, provider contact or infrastructure change.

This is a development go if Chad sends it, not a production Approve line. Production still requires Chad's later exact release-candidate approval.

## Verification limits

The exact commit, included changed-file blobs, current main, 192-file mirror baseline and reused-key probe were independently checked. The inspected sheets are supplied mockup renders. The supplied preservation and sheet receipts/scripts were examined, not independently rerun here. No full functional, live network, Safari/iPhone/VoiceOver or regression result is claimed. No site, hub, provider or production state was changed. Evidence preserves the packet, metadata and isolated probe.
