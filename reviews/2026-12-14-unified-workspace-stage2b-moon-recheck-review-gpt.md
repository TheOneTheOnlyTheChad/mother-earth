# Mother Earth — Unified Workspace Stage 2.b Moon focused recheck review

14 December 2026 · GPT independent reviewer

**Verdict: PASS for the bounded Moon proof, with the specific carried test limitations below. Recommend Stage 2.c Animals proof only. This is not a clean full-suite pass or production approval.** The three previously incomplete/intentionally moved paths are now exercised with their original behavioural assertions retained. The one product correction is justified by a demonstrated focus failure. No further Moon layout redesign is required at this boundary.

## Exact identity and independent verification

- Reviewed candidate: `3575c64b559325790fb3a664aec5068a46a4e9f7`, branch `uw-stage2b-moon`.
- Remote main: `3b0b531dc7a39b425926ce5badec4750e2b173ce`, unchanged.
- ZIP: 937,235 B, sha256 `e2c816588490495dd7f9a960cb5b2a13496bd5055b507298f074cbaddbaf55b1`. All 68 archive members pass integrity/path checks; all 56 files in the packet match the candidate Git tree. Directory entries account for the remaining members.
- All 192 production-mirror files still match the in-force C6 manifest. This is independent commit/mirror verification, not a new live verifier run.
- All seven Moon/craft scripts and four stylesheets referenced by the page match their released bytes in the candidate tree. Stripping the proof gate restores the original `moon.html` exactly.
- Independent pin/key checks on the reconstructed candidate: PASS. Syntax checks pass for the host, shared adapter and three adapted suites. Host pin/key is updated for the focus correction; Moon stylesheet is unchanged.
- The two supplied limb-pose PNGs are **byte-identical**, 223,524 B each, sha256 `3dcddebd4f4f3de253049c4169426de9d2ad0e6da6d3c1be42ad22c7460d20f8`. This establishes identical captured rendering for that diagnostic pose, not every possible Moon state.

## Findings closed

**Earth view:** the helper opens the real modal chooser and performs a Playwright click. Section E now reaches its quantitative camera/phase/disc-size/minute/first-input assertions, plus resize rows. The Earth-dead fault reaches E8 and other intended assertions instead of stopping at a hidden control. Original numerical assertions/tolerances are retained.

**LRO drag/focus:** the start point is computed after focus/scroll and checked against the visible globe, rather than reusing a stale viewport box. No artificial scroll is inserted between focusing “change the time” and that focus-preservation test. The real-drag and stolen-focus faults fail the intended rows. The original subsequent geometry, occlusion and failure cases still run; the single limb sampling failure is separately addressed below.

**Apollo:** released layout retains J3. Proof J3p checks unique/visible/enabled/tabbable placement, its own row, outside the globe controls and in Sites and passes. New misgrouped/hidden faults catch the purpose of that change. Normal Apollo runs pass 78/0 in both modes. The hidden fault's later setup stop is disclosed; the J3p failure before that stop is the relevant evidence.

**Responsive focus:** narrowing an in-place chooser could hide the focused element. The host now moves focus to the visible Choose button before that transition strands it. The added resize checks and repeated preservation/sheet/shift/globe-failure runs support this correction. No Moon scientific module was changed.

**Environment:** exact package versions and a lockfile are now recorded; `npm ci` replaces the destructive ad-hoc setup. Private test-input file identities and cache/cleanup locations are recorded outside Git. Keep that setup reusable rather than reinstalling one package at a time during running tests.

Browser results above are Claude's supplied runs, examined with their harness changes and logs. GPT did not independently execute those browser suites here.

## Carried results — keep the distinction from a clean pass

### Limb pixel probe

The proof's LRO path run is still **68 passed / 1 failed**; released is **69 / 0**. The ordinary drag/focus/readout cases pass. The supplied diagnostic isolates a fractional page-position effect: shifting the released globe by −0.218 px changes the tiny viewport sample to background, while the two supplied element captures themselves are identical.

This is sufficient to accept a sampling/coordinate defect as a **test-maintenance limitation for this bounded proof**. It does not justify deleting the assertion that the marker is visibly drawn beyond the limb.

I support a narrow replacement probe:

- Capture/sample in element space with a defined mapping between CSS coordinates, image/device pixels and rounding.
- Use the independently expected catalogue position and a predetermined marker footprint; do not search the whole image for any yellow path pixel.
- Keep the colour criteria, the independent camera-ray/true-limb geometry checks and the behind-the-Moon occlusion check.
- Show that a missing marker or incorrect surface/altitude placement fails the intended check. Preserve existing relevant fault cases, including `alt0`, with any bounded access/coordinate adjustment recorded.
- Run the probe on both layouts and the fractional-offset diagnostic. Keep the old failure/receipt as history; report the new current result honestly.

This verification-only correction may be completed alongside the next proof. It remains required before calling the Moon suite clean or taking Moon into the integrated release candidate. No product geometry change or broad tolerance relaxation is authorized by this recommendation.

### G10/G15 lighting comparisons

Actual supplied results remain:

| Run | Pass / fail |
|---|---:|
| Proof full, first | 144 / 4 |
| Proof full, second | 146 / 2 |
| Released full | 139 / 1 |

All reported failures are the previously identified G10/G15 comparisons. Prior clean-base runs establish that the flake exists there too. The new brightness-level diagnostic is consistent with a rendering/capture boundary issue; it does not prove SwiftShader is the cause, or establish equal failure rates between layouts.

Keep the original tolerance, counters and failed frames. Do not relabel these runs all-green or run repeatedly until a convenient pass appears. A deterministic test investigation can be scoped separately. This carried baseline flake need not block the independent Animals proof, but remains a qualified acceptance item before release.

### Old fault patterns

Apollo `inctl` and Landsat `loader-no-pagehide` do not apply to the released baseline either. Carry these as broken fault-injection patterns, not caught faults. The new proof `uwmisgroup` addresses the current Apollo placement purpose. Repair the old patterns before later claiming the corresponding original fault matrices pass.

Mini-RF Sources wording remains a separate baseline issue for Sources work, not a reason to edit Moon scientific code.

## Small harness follow-through before reusing it elsewhere

The helper's current `mode()` can swallow a host-load timeout and return `released`, even when a proof script was requested. The present receipts print proof mode and the separate preservation/pin checks establish the actual candidate; I found no evidence these particular runs accidentally tested the wrong layout.

For future forced-proof runs, make the expected mode explicit in the driver and fail if the host is absent. Do not let a failed proof host become a successful released-layout run. Retain a normal released-mode path for ordinary suites and explicit failure scenarios. This is a bounded harness robustness change, not a new interface feature.

## Next recommended scope

If Chad sends the go, begin **Stage 2.c Animals proof only**, on a bounded branch/checkpoint:

1. Curate its complete control, qualification, credit and behaviour rows before regrouping controls; record expected changed files.
2. Preserve None/off on entry, journey selection and switch-off semantics, pending-work cancellation, replay stop/cleanup, dynamic route focus, globe/view state and the existing corridor/counts/assessment distinctions.
3. Use existing modules where possible, retaining their source/data/instrument qualifications and credits. Inventory relevant normal-page and proof-mode suites before coding; preserve meaningful fault controls.
4. Return the Animals proof, scoped test receipts and Moon probe/harness follow-through to GPT before Earth/shared-header or wider implementation.

No Earth or shared-header build, no Signals expansion, merge or deployment is included. Foreground real-browser bfcache restoration remains a gate before the Signals host spreads/RC. No provider contact, new source acquisition or infrastructure change is implied. Do not act on the future connected-exploration note in this work.

C1 remains protected; SIGNALS remainder stays paused/tracked. Earth imagery/register mismatch and NSIDC reading-card citation visibility remain prerequisites before Earth layout work. Safari/iPhone/VoiceOver and remaining Signals lifecycle cases stay pending. XRS: raise on/after 18 December. ATAP: after 15 January 2027, draft to Chad first.

## Time and process assessment

The new breakdown confirms that the long run included prior gate work, data/dependency preparation, browser-machine time and defect diagnosis as well as the Moon layout. The rough shares overlap and are not an additive timesheet. The approximately 1 h 20 min focused follow-up is a better example of a bounded correction round than a fresh full-site run.

Use the locked environment and reusable adapters going forward; estimate each page from its own behaviours and suites. Keep brief checkpoints during long runs with current work, blockers and rough remaining scope so Chad can see whether the job is progressing. The evidence supports measured progress, not a guarantee that later pages will be quick or regression-free.

## Suggested reply from Chad

> Bro, file GPT's recheck and evidence unchanged. The bounded Moon proof is accepted with the explicitly carried test limitations; this is not a clean full-suite or release approval.
>
> Make the narrow element-space limb-probe correction with GPT's geometry/occlusion/fault requirements, and make forced-proof runs require the expected mode. Keep the G10/G15 tolerance and failure history intact.
>
> Go with Stage 2.c Animals proof only, curating its preservation contract and expected change list before coding. Return that proof and the Moon test follow-through to GPT before Earth, shared-header or wider work. Signals expansion still needs the foreground bfcache check. No merge or deployment.

## Review limits

Independent work verified candidate/packet identities, unchanged Moon scripts/styles/page outside the gate, 192-file mirror baseline, syntax, current pins/keys, and the identical diagnostic PNG bytes. Read the adapter, suite/host changes and supplied results. No independent browser, live verifier, graphics-source processing or physical-device/accessibility pass is claimed. No production or Claude working file changed.
