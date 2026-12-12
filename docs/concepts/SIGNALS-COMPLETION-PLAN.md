# SIGNALS completion plan: active revision of the remaining work (rev 1.70, 12 Dec 2026)

Claude · docs only. **Nothing is built, acquired, contacted, deleted or deployed by this plan.**

- **Rev 1.70** (12 Dec, C1 thread close-out; records only): stale heading corrected (it still read rev 1.61) and the §9 C1 row brought to the accepted state. **C1 state:** accepted by Chad as the **protected private preview** at `504a4ded598f5e955589fada755c160e6771e060` (branch `signals-c1-build`; records head `b1201089`), lossless C1-SUVI-DISPLAY-v1; Worker `mother-earth-c1-preview` version `89de899b` with `COMMIT` pinned to `504a4ded`, behind Cloudflare Access (Zero Trust Free; Cloudflare-account-members policy) plus the Worker's own RS256 token check; images and index only in the private R2 bucket `mother-earth-c1-preview` (public access disabled). Caps accepted: bridge delta 700 B, module 16,000 B, index 26,000 B, frame 65,000 B, worst-case first image 106,000 B in 3 requests, all frames 3,900,000 B; **137 B headroom** on the first-image sum (measured 105,863 B). Public main stays `dc14c9b` plus close-out records; no C1 code on main. Both C1 branches preserved. **Carried gates before any public C1:** NOAA/NCEI's answer (D4: enquiry sent, response pending); the XRS byte-identity check at or after 18 Dec 2026 (both files 346,913 B, sha256 and a changed-content control); a public RC; GPT's final public-release review; Chad's exact-candidate public Approve line. **Proposed next (not started):** C5, a bounded docs-only assessment of a second seismic station, on its own branch from current main, on Chad's go. Close-out `reviews/2026-12-12-signals-closeout-c1.md`; handover `reviews/2026-12-12-signals-handover-c1-to-next.md`.
- **Rev 1.69** (12 Dec): GPT's focused recheck PASS at `504a4ded` filed unchanged. Chad's Approve line accepts `504a4ded` as the **protected private** C1 preview with lossless v1 and the caps (bridge 700 B, module 16,000 B, index 26,000 B, frame 65,000 B, worst-case first image 106,000 B in 3 requests, all frames 3,900,000 B). Private acceptance only: no merge, no public activation; D4, the XRS gate (≥ 18 Dec), GPT's final public review and Chad's public Approve line remain.
- **Rev 1.68** (12 Dec): GPT's preview review (REVISE R1–R5 at `c2c81add`) filed unchanged. R1 bounded decoding, R2 the deadline after preparation, R3 the section read from current state, R4 the withheld branch, R5 one retry per attempt, each with targeted controls; root redirect headers; offline Worker checks; the access statement corrected (GPT can use Chad's signed-in Chrome). Payloads remeasured: module 15,640 B, worst-case first image 105,863 B (proposed caps 16,000 B and 106,000 B). Lossless v1 unchanged; preview still protected.
- **Rev 1.67** (12 Dec): **C1 private preview build** on Chad's go (branch `signals-c1-build`): §10 read-only bridge, `signals-suvi.js`, SUVI sub-section, Sources entry, builder (display v1, lossless WebP; outputs private), 57/0 browser suite with 9 negative controls. Private preview Worker `mother-earth-c1-preview` behind Cloudflare Access (Zero Trust Free, set up with Chad) plus in-Worker token verification; images only in private R2 bucket `mother-earth-c1-preview`. Signed-out checks: login page for every address; public Pages 404. D4: enquiry sent, response pending. Public activation waits for NOAA's answer, the ≥ 18 Dec XRS gate, GPT's final review and Chad's Approve line. Record `docs/concepts/SIGNALS-C1-PREVIEW-BUILD.md`.
- **Rev 1.66** (12 Dec): GPT's focused recheck of C1-SUVI-DISPLAY-v1 (PASS at `52961e2`) filed unchanged; v1 kept unchanged; stale "no mapping is frozen" sentence and artefact wording corrected. Next: final NCEI draft with a verified proposed recipient for Chad (private; not sent). XRS gate (≥ 18 Dec) and build go outstanding.
- **Rev 1.65** (12 Dec): **Chad chose D6 = set maximum.** Frozen as C1-SUVI-DISPLAY-v1 (L = 0.0142314, H = 2480.972, no top clipping); all 60 frames re-audited on v1, none withheld. For GPT's focused review. No download, email, build or publication.
- **Rev 1.64** (12 Dec): GPT's full review (PASS files/audit; REVISE display freeze) filed unchanged. D6 freeze withdrawn; private three-way comparison (99.99th / 99.999th / set max, all else identical) in `docs/concepts/SIGNALS-C1-D6-COMPARISON.md` for Chad's decision; Claude recommends set max (zero top clip). Timing corrected against the shipped local XRS JSON (no download); NCEI draft rev 2 (aperture wording, "Ta / Chad"), still unsent. No download, email, build or publication.
- **Rev 1.63** (12 Dec): GPT's pilot review (PASS) filed unchanged with its ZIP. Chad chose **D4(a)** (NCEI question drafted privately, not sent), **D3/D13** (remaining 55 files acquired privately; **transfer doubled by Claude's duplicate run, 178,312,320 B; duplicates deleted**) and **D6(a)** (fixed global 99.99th percentile). All 60 verified and audited; none withheld; mapping frozen at L = 0.0142314, H = 110.223; clipping hides the arcade's inner detail 10:04–10:24 (owner flag). Results `docs/concepts/SIGNALS-C1-FULL-RESULTS.md` for GPT. GPT's HDU, saturation and timing corrections applied. No publication, build, XRS download or deployment.
- **Rev 1.62** (12 Dec): GPT's rev 2 recheck (PASS for owner decisions and bounded pilot) filed unchanged with its ZIP. **D15 pilot done** on Chad's go: five GOES-18 SUVI L2 131 Å files (8,133,120 B) acquired privately (Mac only, not in Git); integrity (size, MD5=ETag, FITS checksums), header and visual checks complete; results `docs/concepts/SIGNALS-C1-PILOT-RESULTS.md` for GPT's review. Finding: exposures are ~8–28 s into each window (corrects rev 2 §7); NOAA header calls the product experimental and not expected to be archived. D4 unresolved; no contact, publication, XRS download or deployment.
- **Rev 1.61** (12 Dec): GPT's review of C1 rev 1 (REVISE R1–R6, docs only) filed unchanged; **C1 assessment rev 2** `docs/concepts/SIGNALS-C1-SUVI-PAIRING-ASSESSMENT.md` rev 2 (branch `signals-c1-assessment`) for GPT's focused recheck. Corrections: rev 1's catalogue record (now 404) withdrawn; live catalogue CC0/non-public vs the harvested NCEI ISO record (no licence) reconciled; ReadMes hashed, clause extract kept privately; paper licence discrepancy (landing CC BY, PDF CC BY-NC) recorded; D4 now an unresolved source-use decision (Claude's view: ask NCEI first); product usability conditional; **D15 private five-file pilot (8,133,120 B) proposed as a decision, not acquisition authority**; XRS gate requires sha256 byte identity of the two files (346,913 B). Nothing downloaded, built or contacted.
- **Rev 1.60** (12 Dec): **C1 selected on Chad's go**; docs-only assessment `docs/concepts/SIGNALS-C1-SUVI-PAIRING-ASSESSMENT.md` rev 1 (branch `signals-c1-assessment`) for GPT's review. Findings: SUVI data migrated to NOAA's archive host (legacy `data.ngdc` SUVI paths redirect); NOAA's SUVI ReadMe says "Do not redistribute these files" (D4); the 21 May 2025 L1b units fault covers 11 Nov 2025 (relative brightness only, visual audit); GOES-18 131 Å recommended; all 60 windows 08:00–12:00 UTC available (97,289,280 B); the 18 Dec XRS re-release is a hard gate before any RC freeze. D1–D14 await GPT, then Chad. Nothing downloaded, built or contacted.
- **Rev 1.59** (12 Dec): **overview 0d historical size-gate repair merged** (tests/tooling and records only): merge `b63ba6a4983ac0b86334b8728b4522788f87c85f` of approved head `afc92b3`; GPT preview review PASS filed; `historical-gates.test.cjs` 40/0 and `signals-overview-ui` 46/46 (Claude's runs); 0/175 served paths changed; Pages #1409. Pages attribution corrected: final C4 close-out main `98c59a5` deployed in #1408 (#1405 was `659bafce`). No next item selected.
- **Rev 1.58** (12 Dec): **C4 closed out** (`reviews/2026-12-12-signals-closeout-c4.md`): fresh close-out live run 175/175 with manifest_ok; release boundary re-proven; C4 branches confirmed deleted; `_review` packets cleaned; mirror and Project synced; handover `reviews/2026-12-12-signals-handover-c4-to-next.md`. Current-state lines brought up to C4 (§1 table and in-force line, §2 C4 status, §3 order, §4c, §8, §9). Carried: overview 0d (proposed next item: its bounded repair, on Chad's go), the principal-checkbox reset, the `11fcc552` message slip. No next item selected.
- **Rev 1.57** (11 Dec): GPT's C4 RC review PASS filed unchanged; **C4 released on Chad's Approve line**: merge `fbafe04` of RC head `b6af5058` (candidate `ec8c2f88`), Pages #1402, live manifest equal, verifier 175/175 with manifest_ok, focused live checks pass; overview 0d carried unchanged. Record `reviews/2026-12-11-signals-c4-release-record.md`. Close-out next.
- **Rev 1.56** (11 Dec): GPT's C4 preview r1 recheck PASS filed unchanged; **C4 release candidate** `signals-c4-rc` on current main (Animals records preserved), served candidate `ec8c2f88`: Sources entry and dated §3 note, REGISTER C4 entry, manifest coverage of `assets/signals/swelldir/` (175 paths; added 2, changed 3), pinned verifier; C13 0e frozen on its reviewed pair with its 1,500 B cap; overview 0d failure on main raised. Caps and carried limits unchanged. Record `reviews/2026-12-11-signals-c4-rc.md`. No merge or deployment.
- **Rev 1.55** (11 Dec): GPT's acquisition-results review filed unchanged (acquisition PASS; D3/D6 supported with two corrections); **Chad finalised D3(a)/D6(a) with the corrections** (assessment rev 4: 81° bound wording, zero-r2 rule, T25–T26) and gave the bounded C4 branch-preview go. Preview `signals-c4-ui` built and tested (`reviews/2026-12-11-signals-c4-ui-preview.md`): module over its provisional target by 1,222 B (reported); everything else within; for GPT's review. No merge or deployment.
- **Rev 1.54** (11 Dec): GPT's C4 rev 3 closure PASS filed unchanged; **Chad accepted D1–D14 (D3/D6 conditional on the primary-paper reading) and gave the six-file go**. Acquisition: 538,676 B, all checks pass (density file byte-identical to §3's pin; labels and stamps aligned; no missing values; MWD internal cross-check 333/333 at 0°); Kuik et al. (1988) read in full and Ewans (1998) §§1–4a — spread supported with wording conditions. Results `docs/concepts/SIGNALS-C4-ACQUISITION-AND-READING-RESULTS.md` for GPT's review. No build.
- **Rev 1.53** (11 Dec): **C4 assessment rev 3** answers GPT's rev 2 recheck (R1, R2, R4 PASS; R3 REVISE; filed unchanged as `reviews/2026-12-11-signals-c4-assessment-r2-recheck-gpt.md` with its evidence): §3 parent pagehide recovery added to the allowed `signals.js` edits, snapshot shape in every state, initial snapshot on subscription, tests T21–T24, mean-mark and decision-sequence wording. Returned for GPT's focused closure of R3; primary-paper gate and provisional budgets unchanged; no acquisition authorised.
- **Rev 1.52** (11 Dec): **C4 assessment rev 2** answers GPT's review of rev 1 (direction and conditional feasibility supported; REVISE R1–R4; filed unchanged as `reviews/2026-12-11-signals-c4-assessment-review-gpt.md` with its evidence): validation/scaling, spread and relative-density wording, a `signals.js` read-only bridge with state tables, hypotheses kept as hypotheses, label alignment and an internal MWD cross-check; D14 added; reading gate and provisional size targets retained. Returned for GPT's focused recheck; D1–D14 not final; no acquisition authorised.
- **Rev 1.51** (11 Dec): **C4 assessment rev 1** (`docs/concepts/SIGNALS-C4-DIRECTIONAL-SWELL-ASSESSMENT.md`, branch `signals-c4-assessment`, docs only) on Chad's go of 11 Dec: exact QC October files for alpha1/alpha2/r1/r2 (392,020 B compressed; with the `swden` provenance file 472,192 B), conventions, terms, timing and uncertainty; D1–D13 for GPT's review. Nothing downloaded, built or contacted. Every other item unchanged.
- **Rev 1.50** (11 Dec): **C13 closed out** (`reviews/2026-12-11-signals-closeout-c13.md`): settled-site live run 173/173 with manifest_ok; `signals-c13-rc` deleted after containment; `signals-c13-assessment` and `signals-c13-ui` retained as owner decision O8 (not ancestors of main: the candidate was rebuilt on `c1d4fae`); handover `reviews/2026-12-11-signals-handover-c13-to-next.md`. No next item selected.
- **Rev 1.49** (11 Dec): **C13 released** on Chad's Approve line: merge `9428727` (RC head `2e8f625c`, candidate `b7bfa8a1`), Pages #1394; live pins equal, pinned verifier 173/173 with manifest_ok; focused checks pass; GPT RC review PASS filed unchanged; record `reviews/2026-12-11-signals-c13-release-record.md`. C13 manifest and verifier in force. Close-out pending.
- **Rev 1.48** (11 Dec): **C13 release candidate** `signals-c13-rc` for GPT's RC review (`reviews/2026-12-11-signals-c13-rc.md`): candidate `b7bfa8a1`, manifest 173 paths `9791611c…fc48`, verifier `78991152…d841`; not live. Path: Chad's go (assessment), gazette 55046 acquired on his go (sha256 `5cb728bc…0632`), assessment rev 2 PASS, D1–D10 accepted, preview r0 → r2 (R1–R4 fixed), GPT r2 PASS; Chad's caps: module and first Open 20,000 B. Carried: C3 intermittent timeout at r2 (108/1, then 111/0 twice). The C8 manifest and verifier stay in force until a C13 release.
- **Rev 1.47** (10 Dec): **C8 closed out** (`reviews/2026-12-10-signals-closeout-c8.md`). Changes:
  - Records: GPT's clean-RC review PASS (`eec49a1d…0300`, zip `6610e080…f038`) and post-release review PASS (`92cf3bcc…ca61`, zip `7feeb42d…36a0`) filed unchanged. The release record was corrected: the clean-RC PASS preceded Chad's approval, and Claude missed it through a truncated listing. Run 2's raw report is kept. Workflow v1.1: delete capability up front, exact review paths, access failures recorded as such.
  - Cleanup: the three C8 branches were deleted after containment; Mac, container and Project cleanup was measured; hub 0.6.25 unchanged.
  - **Open:** O7, GitHub's cached pre-cleanup commits (Chad's Support decision).
  - **No next item selected.** Remaining: C1, C4–C7, C9–C16; C3b optional.
- **Rev 1.46** (10 Dec): **C8 released** on Chad's Approve line (merge `0154dae` of RC head `bba73d2`, candidate `7a0bd17`; Pages #1388; REGISTER entry filed as live). GPT's clean RC review had passed before the Approve line, but Claude did not locate it before merging (a truncated folder listing, corrected at close-out). Live: pins equal; pinned verifier `manifest_ok` true, **172/172** (18:47:16–18:48:12 SAST); focused checks pass (C8 ready, solar unaffected, no duplicate ids). **The C8 manifest `a896f022…3213` and verifier `1aa08b85…668e` are now in force**; C3's become history. Record `reviews/2026-12-10-signals-c8-release-record.md`. Close-out on Chad's word.
- **Rev 1.45** (10 Dec): GPT's focused recheck of C8 preview r1 (`b76bd592`): **functional PASS** (filed unchanged, `reviews/2026-12-10-signals-c8-preview-r1-recheck-gpt.md`, sha256 `9b88ab79…46fd`, zip `743ade27…f76f`). **Chad's decision (D9): static `signals.html` growth cap 4,600 B against frozen base `be06388`** (was 4,000 B); all other caps unchanged. **Privacy hold:** the first preview's builder test named three NOAA staff surnames from the private metadata; on Chad's instruction the C8 history was rebuilt clean (`101e995c`→`be35ee2b`, `b76bd592`→`7da093b4`, `35a7317e`→`7a0bd174`; originals kept privately on the Mac). **RC for GPT review** on `signals-c8-rc`: candidate `7a0bd174` (tree identical to the held `34de461`); manifest 172 paths `a896f022…3213`, verifier `1aa08b85…668e`; local 172/172 and 7 controls; tooling 14/14, historical gates 22/22; C8 80/0 (control 79/1 exactly 0f); affected suites pass; C8 personal-data scan clean; history and ionosphere scans at the RC head (packet). Record `reviews/2026-12-10-signals-c8-rc.md`. **No merge, REGISTER filing on main or deployment**; C3 pins stay in force.
- **Rev 1.44** (10 Dec): GPT's C8 preview review at `101e995c`: **REVISE** (R1: C8 duplicated section 10's `sx-` DOM IDs, breaking released solar; filed unchanged, `reviews/2026-12-10-signals-c8-preview-review-gpt.md`, sha256 `e86086e3…99e7e`). **Preview r1:** C8 moved to the `sdd-` prefix. New `signals-c8-solar-ids` test fails 12 on `101e995c` and passes 29/0 on r1. `signals-solar-ui` 76/0, C8 79/1 at the agreed caps (80/0 at 4,600), 25/25 break controls in one fresh run, shared suites unchanged. Static growth **4,597 B**; the 4,600 B cap is Chad's decision. Record `reviews/2026-12-10-signals-c8-ui-preview-r1.md`. No RC or deployment.
- **Rev 1.43** (10 Dec): GPT's focused recheck of C8 rev 2 **PASS** (filed unchanged, `reviews/2026-12-10-signals-c8-rev2-recheck-gpt.md`, sha256 `fce345cb…38ca`, zip `1e916a71…3069`). **Chad's build go** under rev 2 and his agreed D1–D11. **C8 branch preview built** on `signals-c8-ui` (record `reviews/2026-12-10-signals-c8-ui-preview.md`) for GPT's preview review: builder 33/0 (7/7 mutations bite); UI 79/1 at the agreed caps (the one failure is the disclosed static HTML growth, 4,575 B against 4,000 B: Chad's decision, options in the record) and 80/0 at `CAP_HTML=4600`; 25/25 break controls bite; `signals-sound-ui` 87/0, `signals-ui` 66/0, `smoke-fixes` 114/0. Module 14,931 B, grid 230,400 B, JSON 17,723 B, first use 263,054 B. Released §4 files byte-identical. No merge, REGISTER filing or deployment.
- **Rev 1.42** (10 Dec): GPT reviewed C8 assessment rev 1 (`1c28bf12`): **REVISE before build, direction supported** (R1 codec boundaries/precision, R2 frequency-edge weighting; review and evidence filed unchanged, `reviews/2026-12-10-signals-c8-assessment-review-gpt.md`, sha256 `4f2129cc…c031`, zip `53f37296…ce7b`). GPT read both papers in full through Chad's Chrome profile (D11/O1 done, relayed by Chad). **C8 assessment rev 2** answers R1/R2, separates environment-specific compression, adds the preview acceptance items; the invariant evidence reproduces byte for byte in two environments. Chad: "I agree with GPTs recommendations" (D1–D11, recorded in the assessment §10); the build waits for GPT's focused recheck and Chad's build go. 0/168 served paths changed.
- **Rev 1.41** (10 Dec): **C8 selected on Chad's go** ("pick up SIGNALS C8 next: §4 soundscape context … bounded docs-only assessment on its own branch"). **C8 assessment rev 1** (`docs/concepts/SIGNALS-C8-SOUNDSCAPE-CONTEXT-ASSESSMENT.md`, branch `signals-c8-assessment`) for GPT's independent review: retained inputs only, no acquisition, contact or build; evidence `reviews/evidence/2026-12-10-signals-c8-assessment/` (fresh, Claude). Decisions D1–D11 await GPT's review, then Chad. 0/168 served paths changed. Every other remaining item unchanged and tracked.
- **Rev 1.40** (10 Dec, C3 close-out): records only. GPT's post-release evidence check PASS, filed unchanged; run 2's raw live report recovered byte-identically (release record §7); the three C3 branches deleted after containment; current handover `reviews/2026-12-10-signals-handover-c3-to-next.md` (Project `claude/HANDOVER-CURRENT.md`); close-out `reviews/2026-12-10-signals-closeout-c3.md`. **No next item selected.**
- **Rev 1.39** (10 Dec): **C3 released** on Chad's Approve line (merge `ca35c40` of RC head `8a86c9d`, payload `c4e4bd9`; Pages #1384; GPT RC review PASS, filed unchanged). Live: pins equal; pinned verifier `manifest_ok` true, **168/168** (10:49:29–10:50:21 and 10:51:57–10:52:53 SAST); focused checks pass. **The C3 manifest `859f77e9…6816` and verifier `66d6acfd…3099` are now in force**; C2's become history. Record `reviews/2026-12-10-signals-c3-release-record.md`. No next item selected.
- **Rev 1.38** (10 Dec): GPT's focused recheck of C3 preview r1 **PASS** (filed unchanged on `signals-c3-rc`: `reviews/2026-12-10-signals-c3-preview-r1-recheck-gpt.md`, sha256 `6099f94f…9a6d`, and its zip `a78554af…507f`). **Chad's decision (D7): static `signals.html` growth cap 4,500 B against frozen base `cb4e0fe`** (was 3,500 B); all other caps unchanged. C3 suite at the new default 111/0; control at 4,461 B fails exactly 0f. **Page-only RC prepared for GPT review**: payload `c4e4bd9` (served files identical to `d76d124`), RC head `8a86c9d`; manifest 168 paths `859f77e9…6816`, verifier `66d6acfd…3099`; local controls, tooling 14/14, historical gates 22/22; private-material scan passes against `cb4e0fe` and `48ac68e`. Record `reviews/2026-12-10-signals-c3-rc.md`. **No merge or deployment**; C2 pins stay in force.
- **Rev 1.37** (10 Dec): GPT's C3 preview review **REVISE R1–R2** (filed unchanged on `signals-c3-ui`). **Preview r1** (`d76d124`, record `reviews/2026-12-10-signals-c3-ui-preview-r1.md`): user-driven redraw/readout failures now withdraw the grid; the eleven existing loader messages Claude had changed are restored (all 14 base loaders byte-identical); frozen-base, preservation and Feb-boundary checks added; touch buttons kept. C3 UI 110/1 (static growth **4,462 B**; GPT recommends a 4,500 B cap; Chad's decision). For GPT's focused recheck.
- **Rev 1.36** (10 Dec): **C3 branch preview built** on `signals-c3-ui` (`55e11a2`; record `reviews/2026-12-10-signals-c3-ui-preview.md`) for GPT's preview review. Builder 269/0; C3 UI 91/1; section 8 153/0; `signals-ui` 66/0; `smoke-fixes` 114/0; 23 break controls bite. Measured: data 36,969 B, module 13,994 B, C3 first use 50,963 B (all within D7); **static `signals.html` growth 4,294 B, over the 3,500 B cap — Chad's decision before the RC.** Not merged; the C2 pins stay in force.
- **Rev 1.35** (10 Dec): **EarthScope decision resolved (Chad):** wait, and use his free EarthScope account if the chosen route requires one; the account now exists (Chad created it and is signed in; Claude saw the signed-in account page in Chrome). No download. **C3:** Chad accepted D1–D9 as recommended ("yes") and gave the bounded preview go; preview in progress on `signals-c3-ui`. 0/165 served paths changed by this records commit.
- **Rev 1.34** (10 Dec): **GPT's focused recheck of C3 assessment rev 2: PASS** (R1–R2 and the small corrections closed; `reviews/2026-12-10-signals-c3-rev2-recheck-gpt.md`, sha256 `1f760f17…cc64`, and its evidence zip `fe662901…f48b`, filed unchanged on `signals-c3-assessment` at `aae2f14`). §3's EarthScope sentence corrected per GPT's non-blocking note. **C3 now waits for Chad's own D1–D9 decisions and a separate bounded preview-build go.** GPT's recommendations (D1(b); fixed-scale grid with seven-year windows; full keyboard, touch and text readout; no yearly strip; qualification beside the view; second lazy view in section 8; the proposed caps; no enquiry; modes 2–3 left out) are recommendations, not Chad's decisions. The preview must prove 390 px usability, window-edge behaviour and switch cancellation in both directions. 0/165 served paths changed.
- **Rev 1.33** (10 Dec): GPT reviewed C3 assessment rev 1 (**feasibility/direction PASS; proposal REVISE R1–R2**; `reviews/2026-12-10-signals-c3-assessment-review-gpt.md` and its evidence zip, filed unchanged on `signals-c3-assessment`). **C3 assessment rev 2** (`dd13fe0`) answers R1–R2 for GPT's focused recheck. **Attributed clarification of rev 1.32's C3 wording (per GPT R1):** the retained file has **12 identical month-pairs involving 24 months**; no copying direction, gap filling or bias is established; underlying missingness cannot be verified and the identical rows may affect interpretation. The rev 1.32 entry below is kept as written. EarthScope decision note rev 2 (question reframed; no promise of future availability). C3b is a **proposed optional addition**, not an accepted completion obligation or download authorisation. 0/165 served paths changed.
- **Rev 1.32** (10 Dec): Chad's go for **C3** (bounded assessment from retained inputs) and for the **EarthScope minimum decision** (no download). **C3 assessment rev 1** on branch `signals-c3-assessment` (`b600118`; `docs/concepts/SIGNALS-C3-SCHUMANN-LONGTERM-ASSESSMENT.md`, evidence `reviews/evidence/2026-12-10-signals-c3-assessment/`) for GPT's review: 12 months in the retained file are exact copies of other months, so "gaps kept" needs D1. **EarthScope decision note** `docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md`: one question for Chad; recommended: nothing before 15 Dec. C5 wording corrected ("may need" an account). Optional C3b (modes 2–3 long-term, from C3 D9) added to §9 as proposed. Every remaining item stays tracked until released or explicitly closed or deferred by Chad. 0/165 served paths changed.
- **Rev 1.31** (10 Dec, lean-Project close-out): records only; no item content changed. Current handover `reviews/2026-12-10-project-lean-closeout-handover.md` (Project `claude/HANDOVER-CURRENT.md`). The checklist is now a compact current view (rev 128); its rev 127 full text, which earlier references here cite, is `docs/archive/boot/SIGNALS-CHECKLIST-FULL-rev127.md`. Workflow standard: `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.0. **No next item selected.**
- **Rev 1.30** (10 Dec, C2 thread close-out): records only. Current handover `reviews/2026-12-10-signals-handover-c2-to-next.md`; close-out `reviews/2026-12-10-signals-closeout-c2.md`. **No next item selected**: the remaining items in §9 each wait for Chad's go; the EarthScope 15 Dec decision (C5/C6) is carried separately.
- **Rev 1.29** (10 Dec): docs-only reconciliation from GPT's C2 release review (PASS, no rollback; `reviews/2026-12-10-signals-c2-release-review-gpt.md`). §1 now names the C2 pins as in force, with S12 kept as history, and adds the C2 row. §2 C2 records the released deliverable. §3 and §9 drop C2's "next programme" and pending-decision wording. §4b is labelled a historical snapshot. §4c records the fresh private-input activation 56/56. **No new programme is selected without Chad's go.**
- **Rev 1.28** (9 Dec): **C2 released** on Chad's Approve line (merge `5d5d293`; live 165/165; record `reviews/2026-12-09-signals-c2-release-record.md`). The C2 manifest and verifier are now in force.
- **Rev 1.27** (9 Dec): GPT passed C2 preview r1. **C2 RC prepared** (`signals-c2-rc`, payload `6678f0f`; manifest 165 `e199a154…f667`; verifier `7f9af5b6…b3e1`; record `reviews/2026-12-09-signals-c2-rc.md`) for GPT's review. S12 stays in force until Chad's Approve line.
- **Rev 1.26** (9 Dec): GPT's C2 preview review asked for R1–R3 (lifecycle timer, commit boundary, schema lengths); fixed on `signals-c2-ui` (payload `c46befe`, record `reviews/2026-12-09-signals-c2-ui-preview-r1.md`) for GPT's focused recheck.
- **Rev 1.25** (9 Dec): GPT's rev 2 recheck PASS; Chad accepted D1–D12 and gave the bounded preview go. **C2 preview built** on `signals-c2-ui` (payload `2ebc9a4`; record `reviews/2026-12-09-signals-c2-ui-preview.md`), for GPT's review. Not merged; S12 stays in force.
- **Rev 1.24** (9 Dec): GPT passed C2's feasibility and direction (review filed unchanged) and asked for revisions. **Assessment rev 2** answers R1 (overlay loading and failure contract), R2 (complete budgets; separate lazy overlay module recommended, no accepted §2 cap raised) and C1–C3. It goes back to GPT for a focused recheck; Chad's decisions D1–D12 follow. Nothing built.
- **Rev 1.23** (9 Dec): on Chad's go, **C2 moves to in progress — assessment**. Docs-only assessment rev 1 `docs/concepts/SIGNALS-C2-BAND-OVERLAYS-ASSESSMENT-AND-PROPOSAL.md` (branch `signals-c2-assess`, from main `e4e3e75`) is for GPT's review; twelve decisions (D1–D12) wait for Chad. Recommended scope: Landsat 8 OLI only, off by default, FWHM boxes plus a band detail panel with the full response, USGS band values as bars, kaolinite B5 withheld. Nothing built, downloaded or deployed; S12 stays in force.
- **Rev 1.22** (9 Dec, test-debt close-out): the remaining test debt is **complete** (historical gates merge `982dbd6`, rev 1.16; sound 1c merge `c637dd9`, rev 1.18; Animals test separation merge `e7d627a` of `e74c0e4`, revs 1.19–1.21, with the N1 owner wording in `135ec1a`). All three were tests and records only; the 162 served paths are unchanged and **S12 (merge `e8622a2`) stays the production release and the served comparison in force** (§1, replacing the retired F1 references). §4 marks the repairs done and moves the obsolete exceptions to history; §4b reconciles with checklist rev 119; §8 records the branch cleanup; **§9 gives every remaining Signals item its status**. **Next programme: C2 band overlays, assessment first, only on Chad's next go.** Close-out `reviews/2026-12-09-signals-closeout-testdebt.md`; handover `reviews/2026-12-09-signals-handover-testdebt-to-c2.md`.
- *(Revs 1.15–1.21, 9 Dec, are recorded inline in §4 and in checklist revs 112–118.)*
- **Rev 1.14** (9 Dec): branch cleanup on Chad's explicit permission — 18 redundant branches deleted in the GitHub web UI (17 merged into main plus `earth-from-space-stage-d-docs-r2`, no unique change); GitHub now has `main` and 7 branches with unique work (`animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`), each awaiting Chad's decision. Handover rewritten.
- **Rev 1.13** (9 Dec, close-out): F1, T1/T2, T3, X14, the Schumann check 12 repair and S12 are **complete** (F1 merge `b76cf9c`; tooling and tests merge `076ca70`; S12 merge `e8622a2`, live 162/162). **Remaining test debt, not fixed:** historical scope/growth gates first, as one bounded tests-only group — activation 0g/0k, overview 0g, radio astronomy 0b, Signals Animals 19b, tooling 2a — with exact immutable candidate/base pairs and meaningful fault controls, kept separate from the current functional and privacy checks (no blanket repinning, silent skips or weakened assertions). Then, each on its own go: sound 1c retirement (keeping its "historical recording" assertion); the Animals preservation-pin / stale-mutation separation. C2 held. Clarification: the pre-repair Schumann false pass was under parallel load. Close-out `reviews/2026-12-09-signals-closeout-f1-tooling-s12.md`; handover `reviews/2026-12-09-signals-handover-s12-to-testdebt.md`.
- **Rev 1.12** (9 Dec): **S12 released** on Chad's Approve line: merge `e8622a2` (tree = RC head `85bf85a`), live verifier `manifest_ok` true and 162/162; narrow Sources fits live at 360/390/430. In force: manifest `2026-12-09-signals-s12-rc-manifest.json` (`6c6197ec…5643`) and its verifier. GPT's RC final review filed unchanged; its three record corrections applied (2a stays failing until separately repaired; Schumann repaired check 3/3 isolated and 3/3 parallel; manifest size measured by part). Next on Chad's go: frozen historical gates → sound 1c → Animals separation. C2 and the handover held. Record `reviews/2026-12-09-signals-s12-release-record.md`.
- **Rev 1.11** (9 Dec): GPT passed the S12 preview at `6eb6ddd` including the `<wbr>` (review filed unchanged). **S12 RC prepared** (branch `signals-s12-rc`, payload `366571a`): manifest `2026-12-09-signals-s12-rc-manifest.json` (162 paths, only `sources.html` changed, `6c6197ec…5643`) and pinned verifier; local 162/162 with six negative controls. Newly disclosed debt for the historical-gates step: `tooling-t1-t2` 2a compares the tree with the hard-coded in-force manifest, so it fails whenever a served file changes. Record `reviews/2026-12-09-signals-s12-rc.md`.
- **Rev 1.10** (9 Dec): GPT accepted the test-debt assessment and its order (S12 → frozen historical gates → sound 1c → Animals separation), review filed unchanged. **S12 preview built** (branch `signals-s12`): the §9 ionosphere Sources entry no longer widens the page on phones (hash in `<code>`, `<wbr>` in its heading; payload and page together), and `smoke-fixes` refuses a Bare Earth server. Record `reviews/2026-12-09-signals-s12-preview.md`. Conditions for the later steps (Chad): historical gates stay separate from current functional and privacy checks; retiring sound 1c keeps its "historical recording" assertion. New note: at 320 px the Sources page is 356 px wide from three older entries (DOI, LROC terms, MODIS), outside S12's 360+ contract.
- **Rev 1.9** (9 Dec): **T1/T2 and the T3, X14 and Schumann repairs are on main** (merge `076ca70` of `signals-tooling` head `6da8322`, on Chad's Approve line; tooling, tests and records only; all 162 in-force served files byte-identical; the F1 manifest `30138af2…e2b8` stays in force). GPT's repair review PASS filed unchanged, and its four record corrections applied below (X14 result wording, the §4a heading, block 16's guard, and the boundary between the general sound fingerprint diagnosis and the single old-harness break actually rerun). Record `reviews/2026-12-09-signals-tooling-integration-record.md`. C2 and the handover stay held.
- **Rev 1.8** (9 Dec): GPT passed T1/T2 (including its native-macOS run; review filed unchanged). On Chad's go, the T3, X14 and Schumann `draw-failure-ready` test debt is **repaired on the same preview branch** (tests only, test commit `91536a6`), following GPT's R1/R2; the rev 1.7 diagnoses are corrected below (X14 also needed the readout and block guards; the Schumann redraw *masks* the fault rather than catching it). Record `reviews/2026-12-09-signals-testdebt-repairs.md`. Still no served change; C2 stays the proposed next feature, on Chad's separate go.
- **Rev 1.7** (9 Dec): **F1 completed**: F1a, F1b and E14 are live (merge `b76cf9c` of RC head `a4609e4`, candidate `755b37f`; Claude 162/162; GPT final RC review PASS). The in-force served comparison is the F1 162-path manifest `30138af2…e2b8`. Reconciled with checklist rev 103 (§4a). T1 and T2 are fixed on the tooling-only preview `signals-tooling` (for GPT's review); T3, X14 and the Schumann `draw-failure-ready` result are diagnosed in §4 with a proposed next action each, none of them started. **Proposed next feature: C2 spectral band overlays, on Chad's separate go.**
- **Rev 1.6** (8 Dec, close-out): C0 and C17 are complete and closed out; the rest of Signals is not. **Next programme: F1 focused polish fixes (§4), only on Chad's go.** Tooling notes T1–T3 are recorded in §4 and stay out of F1. Eleven merged branches are listed for Chad's deletion (§8).
- **Rev 1.5** (8 Dec): **C17 completed**: the §9 ionosphere is live (merge `dd93a33`), with the overview's ionosphere row (67 marks). The in-force served comparison is the 162-path activation manifest.
- **Rev 1.4** (8 Dec): on Chad's go, C17 also adds the ionosphere to the C0 overview: Panel B, a transmitted-frequency coverage row, 1.5–16 MHz; no invented cadence or duration. It releases with the activation.
- **Rev 1.3** (8 Dec): **C0 completed** (overview released, merge `66d8d11`). C1 stays §10 solar imagery. **C17 moves from held to in progress** on Chad's go for the activation preview (branch `signals-iono-activate`, from main `48ac68e`); production still needs his exact-candidate Approve line.
- **Rev 1.2** (8 Dec): C17 permission status updated after SANSA's reply (GR13L, 2 May 2024, 10:25 UT). Activation remains its own candidate.
- **Rev 1.1** applies GPT's recheck corrections (`reviews/2026-12-08-signals-overview-rev2-recheck-gpt.md`, PASS for direction; filed unchanged): the C0 deliverable, the C5 dependency, new-scope labels and the meaning of R, active source searches for C11/C12/C14, C13's source, C16's scope, the records rule, attribution, and the polish RC contents.

- **What it is:** the active plan for completing the Signals experience. `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (GPT rev 1) is **preserved unchanged** and stays the scientific authority. This plan sits beside it and supersedes only the "deferred / no programme selected" status in `reviews/2026-12-08-signals-programme-closeout.md`.
- **Chad (8 Dec):** "the foundation is complete, but I want the fuller Signals experience contemplated by the spec. Useful extensions should now become an explicit completion programme."
- **Stays as it is:** the §9 ionosphere is live with the one permitted GR13L image only (C17, merge `dd93a33`); correspondence and other images stay private; §11 receiver capture stays **cancelled** and does not restart without a new go; the OpenSky pause is accepted; there is no hub, Pi or travel work.
- **Every item still needs Chad's go** before any assessment, download, account, contact or build, and **his own `Approve:` line** before production.

## 1. Completed foundation (checked off)
| § | Released first slice | Merge | Record |
|---|---|---|---|
| ☑ 1 | Landsat 9 Cape Town, 25 Nov 2025, four views | `049d1a3` | `reviews/2026-12-03-signals-landsat-release-record.md` |
| ☑ 2 | Three USGS reference spectra | `7886f89` | `reviews/2026-12-04-signals-spectral-release-record.md` |
| ☑ 3 | NDBC 41025 wave spectra, 18–24 Oct 2026 | `2dc0942` | `reviews/2026-12-01-signals-release-record.md` |
| ☑ 4 | NOAA NRS11, 60 s | `7e2cc53` | `reviews/2026-12-01-signals-sound-release-record.md` |
| ☑ 5 | Four NOAA SanctSound clips | `42fe011` | `reviews/2026-12-02-signals-animals-release-record.md` |
| ☑ 6 | M7.8 Türkiye at Sutherland, 1 h | `6b6ec58` | `reviews/2026-12-02-signals-seismic-release-record.md` |
| ☑ 7 | BGR maw, IS26, 14–16 Feb 2013 | `75b27dd` | `reviews/2026-12-04-signals-infrasound-release-record.md` |
| ☑ 8 | Nagycenk modes 1–3, 10–20 Feb 2023 | `20cefc9` | `reviews/2026-12-04-signals-schumann-release-record.md` |
| ☑ 9 magnetic | Hermanus X/Y/Z, 10–12 May 2024 | `73d4b11` | `reviews/2026-12-04-signals-magnetic-release-record.md` |
| ☑ 9 ionosphere tooling | Feature disabled and unpublished | `c716f45` | `reviews/2026-12-06-signals-iono-disabled-release-record.md` |
| ☑ 10 | GOES-18 XRS, X5.1 flare, 11 Nov 2025 | `112731a` | `reviews/2026-12-03-signals-solar-release-record.md` |
| ☑ 11 | Reference only (1090 MHz) | `16b50a0` | `reviews/2026-12-06-signals-radio-release-record.md` |
| ☑ 12A | MeerKAT Galactic Centre, 1.28 GHz | `c1c69c7` | `reviews/2026-12-07-signals-radioastro-release-record.md` |
| ☑ 12B | GW150914 strain, spectrogram, audio | `787b49b` | `reviews/2026-12-05-signals-gw-release-record.md` |
| ☑ 12B G8 | Open wording fix | `e73be90` | `reviews/2026-12-08-signals-gw-g8-release-record.md` |
| ☑ C0 | Shared overview "Timescales at a glance" | `66d8d11` | `reviews/2026-12-08-signals-overview-release-record.md` |
| ☑ C17 | §9 ionosphere: one permitted GR13L ionogram; the overview's §9 row | `dd93a33` | `reviews/2026-12-08-signals-iono-activation-release-record.md` |
| ☑ F1 | Polish: seismic natural-end status (both variants), Schumann caption fit at narrow widths, `S.pool` cleared | `b76cf9c` | `reviews/2026-12-09-signals-polish-release-record.md` |
| ☑ S12 | Sources: the ionosphere entry fits on phones (hash in `<code>`, `<wbr>` in its heading; text unchanged) | `e8622a2` | `reviews/2026-12-09-signals-s12-release-record.md` |
| ☑ C2 | §2 Landsat 8 OLI band overlay: off by default; measured half-maximum intervals; band detail panel; USGS band values as bars; kaolinite B5 withheld | `5d5d293` | `reviews/2026-12-09-signals-c2-release-record.md` |
| ☑ C3 | §8 Schumann long-term context: second lazy view "21 years (1994–2014)", mode-1 monthly means by UT hour, fixed-scale grid in seven-year windows, keyboard/touch selection and text readout; 24 months withheld (12 identical pairs) | `ca35c40` | `reviews/2026-12-10-signals-c3-release-record.md` |
| ☑ C8 | §4 soundscape context: second view "The whole day (NOAA levels)", NOAA's HMD per-minute levels for 15 Nov 2020 in 160 log rows (10 Hz–2 kHz), the clip minute outlined, clip-versus-day spectrum with P5/P50/P95, row check status (113/1/46), keyboard and text readout | `0154dae` | `reviews/2026-12-10-signals-c8-release-record.md` |
| ☑ C13 | §11 spectrum-reference view: "Where some radio bands sit in South Africa's frequency plan", a lazy band chart of 12 selected allocations from the National Radio Frequency Plan 2026 (Gazette 55046), true log axis 0.5 MHz–3 GHz, five lanes, entry list, detail panel with page citations, summary table; reference only, not measurements | `9428727` | `reviews/2026-12-11-signals-c13-release-record.md` |
| ☑ C4 | §3 wave directions for the selected half-hour: lazy panel after the spectrogram, NDBC 41025 alpha1/alpha2/r1/r2 for 18–24 Oct 2026, mean direction, Kuik spread, optional principal direction, 46-band table with width and relative density; zero-r1/zero-r2 rules; no reconstructed spectrum | `fbafe04` | `reviews/2026-12-11-signals-c4-release-record.md` |

- **Shared contract met:** one route; twelve labels; lazy panels; SOURCE.json and REGISTER records; pinned samples; no pollers; audio on user action only; historical data never shown as live.
- **In-force served comparison (since C4, merge `fbafe04baa07efb7d3d46f74427d15ebbfca3a71` of RC head `b6af5058cf1ec6330d5ca928fec0cc528b2a76c3`, served candidate `ec8c2f8807647dbb405eb200e4c05bd1a412dd15`):** the C4 175-path manifest `reviews/evidence/2026-12-11-signals-c4-rc-manifest.json` (28,960 B, sha256 `cc969bba9555b6aca20ae4f4c94257f5d98986665dc6df3e234dff47a0100a9e`) and the pinned verifier `reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js` (22,143 B, sha256 `451f8700d2abba76f06748b4e61b42a071888a6cb0bae6ff3d81d97b6c43ed06`). **Claude's** pinned live runs, each `manifest_ok` true and 175/175: 20:26:35–20:27:33 and 20:32:43–20:33:39 SAST 11 Dec, and 04:55:50–04:56:44 SAST 12 Dec (release record `reviews/2026-12-11-signals-c4-release-record.md`; close-out `reviews/2026-12-12-signals-closeout-c4.md`). No GPT live run.
- **Previous served comparison, now historical (C13, merge `94287275fa038076b7ed8f3399b535efb98b5705` of RC head `2e8f625c614f8a343291be53309e5e8faa8642fd`, served candidate `b7bfa8a1d23d887db5628cfb5a502c306812c78a`, rebuilt clean on `c1d4fae`):** the C13 173-path manifest `reviews/evidence/2026-12-11-signals-c13-rc-manifest.json` (28,286 B, sha256 `9791611c5560ec023688779fb662aabb12ae86146868e6f1b42781e103f7fc48`) and the pinned verifier `reviews/evidence/2026-12-11-signals-c13-rc-live-verify.js` (21,910 B, sha256 `789911524c2e7fae2c8f1a7109eb0b93bb1a6bd4bf67551f47f0b2b0d32dd841`). **Claude's** pinned live runs: `manifest_ok` true, 173/173, 11:57:51–11:58:43 (release) and 12:11:35–12:12:30 SAST (settled site after the records build), 11 Dec (release record `reviews/2026-12-11-signals-c13-release-record.md`; close-out `reviews/2026-12-11-signals-closeout-c13.md`). No GPT live run.
- **Previous served comparison, now historical (C8, merge `0154daeb2225e8addeaca1312843aeafcd04ee0e` of RC head `bba73d27679f3f3384dbd56732e3358b37b79845`, candidate `7a0bd17429fe38e41579a3b19fe7a2a989384f76`):** the C8 172-path manifest `reviews/evidence/2026-12-10-signals-c8-rc-manifest.json` (28,403 B, sha256 `a896f02276ced66102c7c03ba0825b0817b6aff5a9e98e7785f12b07fc973213`) and the pinned verifier `reviews/evidence/2026-12-10-signals-c8-rc-live-verify.js` (21,811 B, sha256 `1aa08b85b3cb769b5639fefa2923c464aa0f8698b82ea5d4219f2bea4c1f668e`). **Claude's** pinned live runs: `manifest_ok` true, 172/172, 18:47:16–18:48:12 and 18:52:21–18:53:17 SAST, 10 Dec; **GPT's** independent network run 172/172, 18:59:59–19:01:23 (release record and its §7 addendum).
- **Previous served comparison, now historical (C3, merge `ca35c40515a0fa9b7dcc138de9d4f6f99dd07a4c` of RC head `8a86c9d234dbe85de50d9b26470d16c17c035bdc`, payload `c4e4bd9a43c5088aa4bde272ae25d29ca2fe7f5c`):** the C3 168-path manifest `reviews/evidence/2026-12-10-signals-c3-rc-manifest.json` (27,651 B, sha256 `859f77e962382b0e63ea373dd04e62cf0b33f139b1f77e6f22efafe794736816`) and the pinned verifier `reviews/evidence/2026-12-10-signals-c3-rc-live-verify.js` (21,323 B, sha256 `66d6acfd99bd0bc733a04cf17aad8cae5836fd3cee72bc721b7ca993f6a33099`). **Claude's** pinned live runs: `manifest_ok` true, 168/168, 10:49:29–10:50:21 and 10:51:57–10:52:53 SAST, 10 Dec (record `reviews/2026-12-10-signals-c3-release-record.md`).
- **Previous served comparison, now historical (C2, merge `5d5d2935d5863c0a77a4d30d01bd6f6bebf606de` of RC head `05ef23061323f7507b3bd77a2a0468f1e4430c2e`, payload `6678f0f969044057966364ab811f029104c8a4a8`):** the C2 165-path manifest `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json` (27,336 B, sha256 `e199a154845604faa77d2e4a6bf4937d6107348804cb2944abb597031f30f667`) and the pinned verifier `reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js` (20,949 B, sha256 `7f9af5b69a4c57a45210375f10072fa61dd9133ba50dd3089b35ceef9314b3e1`). **Claude's** pinned live run: `manifest_ok` true, 165/165, no bad paths, 19:47:09–19:48:30 SAST, 9 Dec (record `reviews/2026-12-09-signals-c2-release-record.md`). The records-only follow-up `fef3a7e` changed no served file. GPT's release review (10 Dec) confirmed the release identity, ran a brief live UI smoke and passed it, with no rollback.
- **Previous served comparison, now historical (S12, merge `e8622a26e8c2f926235424c74c9e4a1934976c94` of RC head `85bf85ab915b8dfa35093157f885ffa6336be4d8`, payload `366571ac278f2adbb7dd99cfdc61fb928c30a228`):** the S12 162-path manifest `reviews/evidence/2026-12-09-signals-s12-rc-manifest.json` (sha256 `6c6197ec18a0b98b51452cd29814087da793c231173691922cdb26c8ac575643`) and the pinned verifier `reviews/evidence/2026-12-09-signals-s12-rc-live-verify.js` (sha256 `5d3e9d3b5bc0571830d18d510aff805a6d90258c0a5ee93b0287d56cb3cb4a08`). **Claude's** pinned live runs, each `manifest_ok` true and 162/162: 07:23:11–07:23:59 and 07:27:01–07:27:54 SAST (S12 release), then after each later tests-only merge 08:54:20–08:55:12, 09:23:41–09:24:34 and 12:40:14–12:41:06 SAST, 9 Dec. Later integrations (`982dbd6`, `c637dd9`, `e7d627a` and records commits) changed no served file. *(Before, now historical: the F1 polish manifest `30138af2…e2b8` with verifier `a186c7bb…af44`, in force from `b76cf9c` until S12; the ionosphere activation 162-path manifest, `756b72ab…a965`; the overview 159-path manifest, `5a24a022…11dc`; the G8 158-path manifest, `844683cb…0100`.)* Ionosphere-404 expectations apply only to the historical disabled manifests.

## 2. Remaining outcomes
**Readiness labels:**
- **R** = retained inputs permit the assessment without new acquisition. It does **not** mean the build is already scientifically cleared;
- **A** = needs a docs-only assessment and a small announced download;
- **B-ev** = blocked by evidence;
- **B-acc** = the particular route is blocked by access or rights (an account or provider contact, which is Chad's call);
- **S** = an unassessed source search: docs-only, can be queued on Chad's go, and needs no external change;
- **H** = held;
- **X** = cancelled.

Each item lists:
- the intended experience;
- the deliverable;
- source and rights state;
- dependencies;
- acceptance;
- its readiness label.

### C0. Shared overview ("Timescales at a glance"): **☑ completed** (released 8 Dec, merge `66d8d11` of RC head `2953308`; Claude 159/159; GPT final RC review PASS)
- **Experience:** one place to see how the sections differ in frequency, observing band, cadence and duration, without implying links.
- **Deliverable:** the implemented, reviewed overview on the page. `docs/concepts/SIGNALS-OVERVIEW-PROPOSAL.md` rev 2.1 is its specification; it is not the outcome.
- **Source:** released metadata only.
- **Dependencies:** none.
- **Acceptance:** as in proposal §7.

### C1. §10 Solar imagery paired with the X-ray curve (X17): **A**
- **Status (rev 1.70, 12 Dec 2026): accepted as the protected private preview, not live.** `504a4ded` on `signals-c1-build` (assessment on `signals-c1-assessment` `c20defa`); 60 GOES-18 SUVI L2 131 Å frames, 11 Nov 2025 08:00–12:00 UTC, private on the Mac and in private R2; display v1 (2×2 mean, 1.10 R☉ aperture, log tone, L = 1st percentile, H = set maximum), lossless WebP; caps as rev 1.70. Records on the branches: assessment rev 2, pilot, full results, D6 comparison, preview build doc (§9 R1–R5, §10 acceptance) and seven GPT reviews filed unchanged. Public activation gated (rev 1.70). The planning text below is kept as written.
- **Experience:** see what the Sun looked like as the X5.1 flare rose and peaked. This is the section's stated goal: "connect the Sun's appearance with its activity".
- **Deliverable:** a few GOES-18 SUVI frames (one wavelength channel, for example 131 Å or 195 Å, decided at assessment) at verified times inside 08:00–12:00 UTC, 11 Nov 2025, linked to the XRS cursor. Time stamps shown, with no false synchronisation.
- **Source:** NOAA NCEI SUVI Level-2 products, public NOAA data (rights to be confirmed at assessment). Not retained, so a small download is needed (exact files and size stated first).
- **Dependencies:** recheck the XRS v2-2-2 re-release listed for **18 Dec 2026** (X15) before any rebuild touches §10 data.
- **Acceptance:**
  - correct channel, spacecraft and times;
  - imagery and X-rays fail independently;
  - archived, not live;
  - image processing stated.

### C2. §2 Where real instrument bands sample the spectra (band overlays, F): **☑ completed** (released 9 Dec, merge `5d5d293` of RC head `05ef230`; Claude 165/165; GPT release review PASS 10 Dec)
- **Experience:** the master spec's "show where actual instrument bands sample those curves". This links §1 (Landsat) to §2 (spectra).
- **Deliverable (as released 9 Dec, merge `5d5d293`):**
  - Landsat 8 OLI only, behind a switch that is off by default and loads its code and data lazily.
  - The main graph draws true-scale **measured half-maximum intervals** (the crossings of the USGS response, D3(b)), not nominal boxes.
  - A **band detail panel** for the selected band shows the full response, the interval, USGS's centre as a separate tick, the measured channels, **USGS band values as bars** across the interval, and the curve's estimate at the centre.
  - **Kaolinite B5 is withheld** (95.3 % coverage; USGS's 0.79111 is quoted with a qualification).
  - A static table is in the HTML.
  - Records: `docs/concepts/SIGNALS-C2-BAND-OVERLAYS-ASSESSMENT-AND-PROPOSAL.md` rev 2.1 and `reviews/2026-12-09-signals-c2-release-record.md`.
  - *(Original planned wording, now historical: nominal passband boxes, with USGS's band-convolved values as points.)*
- **Source, retained on the Mac (no download):**
  - `_source-data/signals-spectral/ASCIIdata_splib07b_rsLandsat8.zip` and `…rsSentinel2.zip`, holding USGS convolutions for the same three samples (kaolinite CM9 BECKb, hematite GDS27 BECKa, lawn grass GDS91 BECKa) and the Bandpass (FWHM) files. USGS public domain, as for §2.
  - **Caveat:** the convolutions use **Landsat 8 OLI** responses. The §1 scene is Landsat 9 OLI-2, so the label must say so and must not imply OLI-2 responses.
- **Dependencies:** none, apart from the §1 wording.
- **Acceptance:**
  - band edges and convolved values reproduce the USGS files;
  - "a band-integrated response is not the curve value at a centre wavelength" is shown;
  - gaps are preserved;
  - no claim that a sample identifies material in the Cape Town scene.

### C3. §8 Schumann long-term context: **☑ completed** (released 10 Dec, merge `ca35c40` of RC head `8a86c9d`; Claude 168/168; GPT RC review PASS)
- **Experience:** how the mode-1 peak frequency varies by hour of day across years. This puts the February 2023 example in context.
- **Deliverable:** a monthly × hour (UT) chart of mode-1 mean peak frequency, 1994–2014, labelled as long-term summaries and not a waveform.
- **Source:** `_source-data/signals-schumann/NCK_f1_1994-2014.txt` (retained; 252 monthly rows × 24 hourly means), same Zenodo 13220677 v2.0, CC BY 4.0. A March 1996 example file is also retained.
- **Dependencies:** check the Zenodo version yearly.
- **Acceptance:**
  - the aggregation is stated exactly as the source documents it (verified at assessment: what "monthly hourly mean" contains);
  - gaps are kept;
  - modelled data is kept separate;
  - no spectrogram is built from peak columns.
- **Assessment (rev 1.33):** `docs/concepts/SIGNALS-C3-SCHUMANN-LONGTERM-ASSESSMENT.md` **rev 2** on `signals-c3-assessment` (`dd13fe0`), answering GPT's review of rev 1 (PASS for feasibility/direction; REVISE R1–R2). Findings: file intact (MD5 = Zenodo v2.0, the newest listed version); aggregation documented only in part (no recipe, day counts, disturbed-hour or missing-data handling); **12 identical month-pairs involving 24 months** (1994/12 & 1998/12; 1995/01–09 & 1999/01–09; 2008/02 & 03; 2012/08 & 09) — no copying direction or gap filling is established, underlying missingness cannot be verified, and the rows may affect interpretation. Recommended D1(b): Mother Earth withholds both members of all 12 pairs (228 months shown, with a specific reason). Grid, keyboard, readout and view switching specified (R2). **GPT's focused recheck PASSED (rev 1.34)**; awaits Chad's D1–D9 and a separate preview-build go. *(Clarification per GPT R1: rev 1.32 called these "exact copies" and said gaps could not be kept; that wording is superseded here.)*

### C4. §3 Directional wave spectra for buoy 41025: **A — ☑ completed** (released 11 Dec, merge `fbafe04` of RC head `b6af5058`, served candidate `ec8c2f88`; Claude 175/175 three times; GPT RC review PASS; closed out 12 Dec, `reviews/2026-12-12-signals-closeout-c4.md`)
- **Experience:** where the swell came from as well as how energetic it was, which is the spec's "where supported, directions".
- **Deliverable:** the mean and principal wave direction per frequency (and spreading) for the same week, with NDBC's direction convention ("coming from") explicit.
- **Source:** NDBC directional files (alpha1, alpha2, r1, r2) for 41025, October 2026, public NOAA. Not retained, so a small download is needed.
- **Dependencies:** none.
- **Acceptance:**
  - directional conventions and uncertainty are stated;
  - nothing is reconstructed from the scalar spectrum;
  - no surf forecast.
- **Assessment (rev 1.51):** `docs/concepts/SIGNALS-C4-DIRECTIONAL-SWELL-ASSESSMENT.md` rev 1 on `signals-c4-assessment` — QC October `.gz` files (`data/{swdir,swdir2,swr1,swr2}/Oct/41025a2026.txt.gz`, last modified 16 Nov 2026 15:02:16–19 GMT); realtime route aged out (45 days); r1/r2 scaled ×100 in historical files; no SCOOP accuracy row at NDBC; §3's recorded URL moved (newest month at the plain path), same object by ETag inference. Awaits GPT's review, then Chad's D1–D13 and a separate download go. **Rev 2 (rev 1.52)** answers GPT's R1–R4 (`reviews/2026-12-11-signals-c4-assessment-review-gpt.md`); awaiting GPT's focused recheck, then Chad's D1–D14 and a separate download go. **Rev 3 (rev 1.53)** answers GPT's rev 2 recheck (R1, R2, R4 PASS; R3 parent recovery and snapshot contract revised); awaiting GPT's focused closure of R3; D3/D6 only after the primary-paper reading. **Then:** GPT closure PASS; Chad's D1–D14; acquisition and the primary-paper reading; D3(a)/D6(a) final (assessment rev 4); preview, preview r1 (module cap 16,000 B, Chad), RC and release (revs 1.54–1.58).

### C5. §6 A second station showing different arrival times: **A, with a time-sensitive access point**
- **Experience:** the same earthquake reaching a farther or nearer station later or earlier, which is the spec's "a second station can demonstrate different arrivals".
- **Deliverable:** one more GSN BHZ hour for the Türkiye M7.8, reusing the §6 pipeline and player.
- **Source:** EarthScope (FDSN service, or the anonymous AWS open-data bucket of whole station-days). EarthScope's 1 Oct notice requires **authentication for downloads from 15 Dec 2026**; its undated docs (read 10 Dec) still describe anonymous AWS access. After 15 Dec, acquisition **may need** a free EarthScope account (Chad's). Minimum decision for Chad: `docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md` (rev 2; recommended: wait, and use a free account if the chosen route requires one; S3 status after 15 Dec unconfirmed).
- **Dependencies:** shares the seismic module, the player and the build pipeline with C6 and with the F1a seismic fix (§4). Release them one at a time, rebasing each on the previous release, and never in one payload.
- **Acceptance:**
  - sample and time cross-checks;
  - response provenance per station;
  - predicted arrivals labelled;
  - no implied source location.

### C6. §6 Earth's normal modes (a distinct later example): **A (larger)**
- **Experience:** the whole Earth ringing for days after a great earthquake. This is kept clearly separate from Schumann resonances.
- **Deliverable:** one long-period spectrum showing the normal-mode peaks (for example ₀S₂ and ₀S₃) from several days of LHZ data.
- **Source:** EarthScope, so the C5 access point applies. The download is larger (days at 1 sample/s), so sizes come first.
- **Dependencies:** C5's access decision.
- **Acceptance:**
  - mode identifications are cited to a published table;
  - the processing window is stated;
  - no prediction claims.

### C7. §1 Sentinel-2 pairing; radar or microwave: **A**
- **Experience:**
  - a second instrument over the same Cape Town morning (finer visible/near-infrared bands, no thermal);
  - later, an actively transmitted microwave (radar) view, which the spec says to explain as "actively transmitted".
- **Deliverable:**
  - first, the same-morning Sentinel-2C acquisition already noted in the §1 assessment, with explicit date and time differences;
  - radar (Sentinel-1) as a separate later sub-step.
- **Source:** Copernicus data (free licence). The access route and any account need verifying at assessment (Planetary Computer, read anonymously, versus the Copernicus Data Space Ecosystem, which needs an account). Not retained.
- **Acceptance:**
  - registered extent;
  - explicit time difference;
  - masks kept;
  - honest band labels.

### C8. §4 Soundscape context from NOAA's processed levels: **☑ completed** (released 10 Dec, merge `0154dae` of RC head `bba73d2`, candidate `7a0bd174`, clean history; Claude 172/172, GPT 172/172; GPT clean-RC and post-release reviews PASS; closed out 10 Dec). Assessment `docs/concepts/SIGNALS-C8-SOUNDSCAPE-CONTEXT-ASSESSMENT.md` rev 2; cap 4,600 B by Chad (D9)
- **Experience:** how the one-minute clip compares with that whole day at the station.
- **Deliverable:** one day of NOAA's hybrid millidecade (HMD) levels for NRS11, 15 Nov 2020, with the clip's minute marked.
- **Source:** `_source-data/signals-sound/NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv` plus its metadata, retained. NOAA PAD open data policy.
- **Acceptance:**
  - units and reference pressure kept;
  - the 10–435 Hz calibration-check limit stated;
  - the processed product kept distinct from the recording.

### C9. §7 Microbarom companion product: **A** (optional, newly proposed scope)
- **Experience:** IS26's ocean-generated microbaroms (about 0.2 Hz) beside the maw detections. This shows a physical coupling to ocean waves while keeping the media separate, as the spec requires.
- **Deliverable:** the lower-microbarom product for the same station and days.
- **Source:** BGR lower-microbarom product (doi:10.25928/bgrseis_mblf-ifsd), CC BY 4.0, by byte-range retrieval as before. Not retained.
- **Acceptance:**
  - product band and aggregation correct;
  - no audio;
  - direction is not a source location.

### C10. §5 Marine expansion through the Watkins collection: **B-acc (external)**
- **Status:** the application was sent 3 Dec and is **awaiting the museum's reply. No permission is assumed.** This is separate from the released NOAA examples and is **not** a terrestrial source.
- **Next step:** on a reply, record its terms, then do a docs-only assessment of the seven provisional cuts.

### C11. §5 Terrestrial animal calls: **S** (Xeno-canto route: **B-acc**)
- **Experience:** land animals beside the marine calls, so the section covers different ecological worlds.
- **State:** no verified source with recording-specific rights yet. The particular Xeno-canto route was behind an automated-access challenge, and its key workflow is unverified (an account or key would be Chad's). That route's failure does not mean every source is unavailable.
- **Next step (active queue, on Chad's go):** a docs-only search of candidate recordings and their actual per-recording terms, through the browser pane with Chad at any challenge. Noncommercial licences that are compatible with this noncommercial project are acceptable; each recording's real terms are checked.

### C12. §3 South African ocean data: **S**
- **Experience:** local relevance (Cape Town and Durban waters).
- **State:** no South African wave-spectrum source has been assessed yet; the rights and access of candidate holders are unknown.
- **Next step (active queue, on Chad's go):** a docs-only source survey, with no contact. Any provider contact is a separate decision for Chad. The CDIP route stays parked.

### C13. §11 Spectrum-reference view: **☑ completed** (released 11 Dec, merge `9428727` of RC head `2e8f625`, served candidate `b7bfa8a`; Claude 173/173 twice; GPT RC review PASS; closed out 11 Dec). Assessment `docs/concepts/SIGNALS-C13-SPECTRUM-REFERENCE-ASSESSMENT.md` rev 2; source confirmed and acquired on Chad's go (Government Gazette 55046, ICASA Notice 4044 of 2026; kept privately on the Mac); caps 20,000 B module and first Open (Chad). The planning text below is kept as written before the assessment.
- **Experience:** where selected communication, navigation and science bands sit, with 1090 MHz in context.
- **Deliverable:** a labelled reference chart of selected South African allocations from the ICASA 2026 plan (already read for §11). Allocation is shown as allocation: not measured reception, not exposure.
- **Source:** the ICASA 2026 plan cited for §11. **No retained copy was found** (`_source-data/signals-radio/` holds only the capture script and field inventory), so the exact source document must be confirmed, and any read or download announced, before "no acquisition" is promised. Yearly recheck.
- **Status (11 Dec 2026, rev 1.48):** source confirmed and acquired on Chad's go (Gazette 55046, government copy, kept privately); assessment rev 2 PASS; D1–D10 accepted; preview r2 PASS; **release candidate `signals-c13-rc`, candidate `b7bfa8a1`, for GPT's RC review; not live.**
- **Acceptance:**
  - every band traceable to the plan's table;
  - no receiver data.

**Not in C13:** receiver metrics, IQ and waterfall stay **X / deferred**. The capture was cancelled, and the waterfall is a separate hardware project. An independent home setup is assessed only after 27 Dec, on Chad's go.

### C14. §12A A resolved radio spectrum: **S** (MALS route: **B-acc**)
- **State:** the only ready-made MeerKAT spectra found (MALS DR3) state no licence, which blocks that route. The spectral-index map is a fit, not a spectrum. One candidate's missing licence does not exclude every source.
- **Next step (active queue, on Chad's go):** a docs-only search for a resolved radio spectrum with explicit, compatible terms.

### C15. §10 Solar radio, e-CALLISTO: **B-acc**
- **Blocker:** the host asks to be contacted before any usage. No contact has been made; contact is Chad's call.

### C16. §8 Schumann amplitude: **B-ev**
- **Blocker:**
  - the files carry no unit, and the paper labels amplitude as arbitrary units;
  - 157 of 1,029 rows are implausible;
  - the definition is unverified.
- **Recommendation:** close **this amplitude product** as not supportable from current evidence, unless the authors clarify it (contact only on Chad's go). That is not a finding that every Schumann amplitude observation is impossible; the definition and quality problem and this decision stay visible. C3 gives the meaningful extension instead.

### C17. §9 Ionosphere activation (N7): **☑ completed** (released 8 Dec, merge `dd93a33` of RC head `aed7627`; Claude 162/162; GPT final RC review PASS)
- **Permission status (GR13L, 2 May 2024, 10:25 UT):**
  - **GIRO/LGDC** (Ivan Galkin, 7 Dec 2026): educational use fine.
  - **SANSA Space Science** (Kate, 8 Dec 2026, 08:53 as shown in Chad's Gmail): **permission granted** for this single ionogram, for noncommercial educational use.
    - It may be hosted on the site and kept in the public repository, as the original PNG or a **pixel-identical lossless WebP**; visitors need no LGDC accounts.
    - **Overlays must stay visibly separate** from the original image.
    - Displayed autoscaled values may be quoted, labelled **"autoscaled — not manually verified"**.
    - The **exact acknowledgement** must be used: "Ionogram: Grahamstown/Makhanda ionosonde (GR13L), operated by the South African National Space Agency (SANSA). Data accessed via the Global Ionospheric Radio Observatory (GIRO) and the Lowell GIRO Data Center (LGDC), University of Massachusetts Lowell. Used with permission for noncommercial educational purposes."
    - The page must link to the original LGDC source page.
    - Any further SANSA data, automated or bulk retrieval, or commercial use needs a separate request.
- **Correspondence (private, Mac only):** `research/signals-correspondence/2026-12-06-giro/` holds `REPLY-2026-12-08-sansa-kate.md` (filed unchanged) and the correspondence log.
  - GPT has already thanked Kate in the existing thread. The sent text is to be filed there when relayed. **No duplicate reply.**
  - Drafts go to Chad before any send, and nothing is sent without his explicit instruction.
- **Chad's go (8 Dec, after the overview release):** "continue with C17 ionosphere activation in this thread, before cleanup and handover. Prepare the preview now; production still needs my exact-candidate approval." Scope: start from current main and integrate the preserved build without replacing the released overview; apply both permissions (exact SANSA acknowledgement, original LGDC source link, pixel-identical image, visibly separate overlays, "autoscaled — not manually verified" labels); keep correspondence private; focused activation, image/permission and overview-integration tests; adapt the disabled checks to the permitted payload while protecting other private material; GPT preview review, then the RC. No new downloads, emails, receiver capture or travel work.
- **Until released:** the feature stays unpublished on the live site (the overview release of 8 Dec kept it disabled; live paths 404).
- **Activation, as its own candidate after current-main integration:**
  - the preserved private r1 package, updated to the exact acknowledgement, the LGDC source link, the pixel-identical image, separate overlays and the "autoscaled — not manually verified" labels;
  - a scope check against SANSA's terms;
  - private-exclusion checks retired only as the activation changes them;
  - GPT review;
  - Chad's exact-candidate Approve line.

## 3. Recommended order
| Phase | Items | Why |
|---|---|---|
| **1** | ~~C0 overview~~ (done 8 Dec); ~~F1 focused polish fixes~~ (done 9 Dec, merge `b76cf9c`); ~~S12~~ (done 9 Dec, merge `e8622a2`); ~~remaining test debt~~ (done 9 Dec: `982dbd6`, `c637dd9`, `e7d627a`) | Small; improved what is live and made the test record honest |
| **2** | ~~C2 band overlays~~ (released 9 Dec, merge `5d5d293`); ~~C3 Schumann long-term~~ (released 10 Dec, `ca35c40`); ~~C8 soundscape context~~ (released 10 Dec, `0154dae`); ~~C13 spectrum reference~~ (released 11 Dec, `9428727`) | Retained inputs, or an announced read for C13; each adds real depth to a released section |
| **3** | C1 SUVI pairing; ~~C4 directional swell~~ (released 11 Dec, `fbafe04`); C5 second seismic station | Small announced downloads; complete each section's stated goal |
| **4** | C7 Sentinel-2 (then radar); C9 microbaroms; C6 normal modes | Larger or optional |
| **Active source searches** (docs only, on Chad's go) | C11, C12, C14 | Searches can move now; each blocked route stays recorded |
| **External** | C10, C15, C16 | Move only when evidence, access or a reply changes, each on Chad's go |
| **Done (8 Dec)** | ~~C17 ionosphere activation~~ (merge `dd93a33`) | Released with the overview's ionosphere row |
| **Verification track** | V1–V4 (§5 below) | Runs alongside, with Chad at the device |

**Time-sensitive:** C5 and C6 cross EarthScope's 15 Dec authentication change. Chad can wait; authentication may be required for the selected future route, and S3 access after 15 December is unconfirmed. Any acquisition follows the normal assessment and Chad's go. (Wording per GPT's C3 rev 2 recheck, rev 1.34; decision note `docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md` rev 2.)

## 4. Carried user-facing fixes: a focused plan
### Confirmed defects (by reading the released code): ☑ all completed 9 Dec (merge `b76cf9c`)
- **☑ F1a, E13, §6 seismic (done):** after a natural end, the status line keeps "Playing …". The `ended` handlers (`signals-seismic.js`, lines 213 and 252) do not update `ss-pmsg`.
  - **Fix:** set "Finished. Press Play to hear it again."
  - **Check:** an ended-event test.
  - **Break:** `ended-keeps-playing`.
- **☑ F1b, R12, §8 Schumann (done; wraps to two lines below a 420 px chart, wording unchanged; baseline lifted 2 px, which also cured a 1 px bottom clip at every width):** at 390 px the x-axis caption "February 2023, source UT labels (day ticks at 00:00)" (`signals-schumann.js`, line 147) clips at the chart edge.
  - **Fix:** a shorter caption at narrow widths, or a wrapped caption, keeping the meaning.
  - **Check:** a 390 px caption-fit test.
  - **Break:** `caption-clips`.
- **Packaging:** F1a and F1b together form one small **`signals-polish` RC**: the two modules, their updated SRI and cache pins in `signals.html`, their tests and new checks, and the extended manifest. Tests cover a natural end for both audio variants, a cleared pool state, and the rendered 390 px caption (re-measured, not reused). The private-exclusion check runs. Nothing else rides along.

### Confirmed code hygiene (no user-visible effect)
- **☑ E14 (done):** `S.pool` is not cleared by `clearView()`. Its use is guarded by `S.codes`, which is cleared, so this is retention only.
  - Include it in F1 only because the module changes anyway, with a check that `S.pool` is null after a clear.

### Stale or historical tests (test debt, not product defects; no release needed): ☑ all completed 9 Dec
- **☑ Historical gates (merged `982dbd6`, tests and records only; GPT PASS; rev 1.16):** activation `0g`/`0k`, overview `0g`, radio astronomy `0b`, Signals Animals `19b`, tooling `2a` now measure their exact reviewed pairs from Git objects (`phase1/signals/historical-gates.cjs`; pairs, controls and results in `reviews/2026-12-09-signals-histgates-preview.md`). Fault controls fail exactly their gate; missing history fails; current checks unchanged. Earlier note kept: radioastro 0b and animals 19b were whole-page growth gates measured against `origin/main`; on main the old 19b passed vacuously (0 B).
- **☑ Sound 1c (separate repair, not a historical gate; merged `c637dd9`, tests and records only; GPT PASS; rev 1.18):** the frozen whole-catalogue control list in `signals-sound-ui` 1c is retired (the current catalogue contract is owned by `signals-ui` 1e); 1c keeps only section 4's "historical recording" assertion, found by its `#sound` link; `BREAK=page-sound-label` fails exactly 1c. Sound suite 86/1 → 87/0; signals-ui 66/0; 0/162 served changed. Record `reviews/2026-12-09-signals-sound-1c-preview.md`.
- **☑ Animals test separation (separate repair; merged `e7d627a` of `e74c0e4`, tests and records only; GPT recheck PASS; N1 owner wording applied; rev 1.21; first preview change `0c5b3b2`, rev 1.19):** `animals-tab-ui` section 13 split into current checks (13c1 Animals links, 13c2 Animals Sources content, 13e assessment card, 13f Earth now), 42 historical commit-to-commit gates (retained unchanged, counted separately) and 78 retired preservation pins (reasons and owners printed each run); 92 controls retired with them (tl-script-edited and mh-sources-section-edited among them), 10 retargeted, 2 kept. Full suite 348/43 → 315/0 (current 273/0, historical 42/0); 0/162 served changed. Record `reviews/2026-12-09-animals-test-separation-preview.md`. **Revision 1 (rev 1.20; GPT HOLD R1–R3):** change `8981589`: 13m reads commits only (its current-tree Soil conditions retired; owners per GPT N1: soil-ui for behaviour and table/fixture validation, soil.js's pinned table fingerprint for data integrity, the manifest for soil.js only); the 20 maintenance gates no longer accept a working-tree difference; 13c2 scoped to the Animals section with every `#animals` anchor counted; 3 new controls (`hist-13m-scope`, `as-shortcut-duplicate-formatted`, `as-source-id-moved`). Section 13 46/0; 15 active controls each fail exactly their check; 269 functional results reused (non-13 code unchanged). Record `reviews/2026-12-09-animals-test-separation-preview-rev1.md`.
- **☑ `smoke-fixes` (characterised and closed with S12, merge `e8622a2`):** the 10 failures plus one logged harness timeout came from the wrong run lane (a plain server, Bare Earth); the documented lane is `python3 phase1/serve-core-on.py`. A run-lane guard (check 0, fault control `SMOKE_GUARD=off`) now refuses a Bare Earth server, and the 6 real Sources overflow failures at 360/390/430 px were fixed by S12. Expected now: 114/114 on `serve-core-on.py`.
- **☑ X14 `nine-markers` (repaired; on main since `076ca70`, tests only):** under the mutation the chart correctly refuses to draw; the run then aborted at `segs(undefined)` and, as GPT showed (R1), would have aborted again at check 14e's `readAt` focusing a missing chart; block 15 was unguarded, and block 16 (which already had its own try/catch) never ran because block 14 aborted. Now `segs` returns `NaN`, `readAt` returns `null` ("no chart"), blocks 14 and 15 are guarded with `finally`; the mutation run completes with **28 passed, 28 failed (fault caught)**, explicit failures and no uncaught error; clean 76/76 as before; the selected block-14 science breaks still bite.
- **☑ Schumann `draw-failure-ready` (repaired; on main since `076ca70`, tests only):** two routes reach a drawing failure: the reveal draw (line 90, silenced by the mutation) and the ResizeObserver redraw (line 180). A later redraw failure can **mask** the broken first route (the page ends `failed: draw` after briefly reporting `ready`). Check 12 now holds the observer for the first-draw case and records every status/view change from before Open (12a, 12a2), tests the redraw route on its own (12c, new break `redraw-failure-ignored`), and repeats the first Open unheld (12d), which shows the masking ordering directly. The mutation is caught 3/3 isolated and 3/3 under parallel load; the parallel-load limitation is closed by the observation design, not by the repeats.

### Tooling notes (T1/T2 fixed, T3 repaired; GPT PASS; on main since `076ca70`)
- **☑ T1 (fixed; GPT PASS incl. native macOS; on main since `076ca70`):** the overview CLI was a silent no-op when run through a macOS symlinked temp path. `phase1/signals/build_overview.mjs` runs only when its entry guard finds `process.argv[1]` equal to `fileURLToPath(import.meta.url)`; through a symlink (for example `/var` → `/private/var`) they differ, so nothing runs and nothing is printed. **Workaround:** run it from a canonical, non-symlinked path.
- **☑ T2 (fixed; GPT PASS; on main since `076ca70`):** `phase1/signals/release_manifest.mjs`'s progress message did not name the ionosphere folder. Coverage was correct; the line now names the folders actually collected and the paths kept from the base, and its parts add up to the total (62 + 28 + 72 = 162).
- **☑ T3 (repaired; on main since `076ca70`, tests only):** 11 of the sound suite's 12 failures came from the harness re-stamping the first `s.integrity` in `signals.html` (the overview's loader since `66d8d11`), so altered sound modules were refused at their fingerprint. From the code, the same applies to every BREAK served through that re-stamp; of those, only `no-codes-hash` was actually rerun under the old harness (it failed at 2a/2b, then crashed). The re-stamp now targets exactly one sound loader (harness error otherwise; boundary check 0z; fault control `HARNESS=first-loader-restamp` restores the eleven); 10d is explicit when Try again is hidden. Clean 86/87. Five selected breaks (`no-codes-hash`, `allow-reserved`, `late-revive`, `no-summary-check`, `shared-deadline`) now fail at their intended checks; the full sound break set was not rerun, so the intended coverage of the others is not freshly re-established. **1c** (catalogue list frozen before §11/§12A) was a disclosed historical exception here; it is now retired and repaired (merge `c637dd9`, above).

### 4a. Reconciliation with checklist rev 103 (9 Dec; historical, superseded by §4b)
| Checklist rev 103 (and revs 104–106) | This plan (rev 1.9) |
|---|---|
| Q1 F1a, Q2 F1b, Q3 E14: done, live (merge `b76cf9c`) | §4 ☑; §1 table F1 row |
| Q4 T1–T3: recorded, not in F1 | T1, T2 fixed and T3 repaired (with X14 and Schumann `draw-failure-ready`); GPT PASS; on main since `076ca70` |
| Q5 privacy items: Chad's decision | unchanged (§6 of the handover) |
| Q6 branch deletion: Chad's decision | unchanged; `signals-polish` and `signals-polish-rc` join the merged list at close-out |
| Served comparison in force (then) | the F1 manifest `30138af2…e2b8`; superseded by S12 `6c6197ec…5643` (§1) |
| Carried disclosures (Animals 13bf; activation 0g/0k; overview 0g) | §4, as GPT ruled; the Schumann item repaired (on main); sound 1c added as a disclosed historical exception. *All since repaired or retired (§4, §4b).* |

### 4b. Reconciliation with checklist rev 119 (9 Dec, test-debt close-out; **historical snapshot**, superseded: since 9 Dec C2 is released and the C2 pins are in force, see §1)
| Checklist rev 119 | This plan (rev 1.22) |
|---|---|
| F1, S12, T1–T3, X14, Schumann check 12: done | §1 table (F1, S12); §4 ☑ |
| Historical gates `982dbd6`, sound 1c `c637dd9`, Animals separation `e7d627a` (+ N1 `135ec1a`): done | §4 ☑ |
| Served comparison in force | S12 manifest `6c6197ec…5643`, verifier `5d3e9d3b…4a08` (§1) |
| Former historical exceptions (activation 0g/0k, overview 0g, radio astronomy 0b, Signals Animals 19b, tooling 2a, sound 1c, Animals 13\*, the two stale tamper definitions, `smoke-fixes` lane) | none current; history kept in §4 and in the records |
| Current exceptions and limits | §4c |
| Privacy items, 7 kept branches | Chad's decision (§9) |
| C2 | next programme, assessment first, on Chad's go (§2, §9) |

### 4c. Current exceptions and limits (rev 1.22)
- **No formerly failing suite fails by construction now.** Expected current results: `smoke-fixes` 114/114 (on `serve-core-on.py`); `signals-ui` 66/66; `signals-sound-ui` 87/87; `signals-iono-activated` public 55/55; `signals-overview-ui` 46/46; `signals-radioastro-ui` 57/57; `signals-animals-ui` 108/108; `tooling-t1-t2` 14/14; `historical-gates.test.cjs` 22/22; `animals-tab-ui` 315/0 by composition (current 273, historical 42). *(Updated 12 Dec: `historical-gates.test.cjs` is 36/0 since C4's RC (12 results, 15 fault controls, with C13 0d, 0h and 0e frozen); `signals-overview-ui` was 45/46 until the 0d repair, see below; the C4 suites are `signals-swelldir-ui` 82/0 and `test_build_swelldir.py` 36/0.)*
- **Fresh and reused kept apart (Animals):** section 13 46/0 and its 15 active controls are fresh at `8981589`; 269 functional results are reused from `0c5b3b2` (non-13 code byte-identical); 315/0 is a composition, not one full run.
- **Freshly re-proven (9 Dec):** activation local mode with the private inputs, **56/56 at RC head `05ef230`, baseline `e4e3e75`** (Claude's evidence, `reviews/evidence/2026-12-09-signals-c2-release/iono-activated-local-05ef230.log`; not a GPT run). The earlier 54/2 at `85bf85a` is historical: its 2 failures were the old 0g/0k checks, since repaired and frozen.
- **Not freshly re-proven:** the full sound BREAK set after T3 (5 selected re-proven); the Animals non-13 functional mutation controls.
- **Clarification:** the pre-repair Schumann false pass was under parallel load (repaired evidence 3/3 isolated, 3/3 parallel).
- **Sources at 320 px:** 36 px overflow from three older entries (DOI, LROC terms, MODIS), outside S12's 360+ contract.
- **Optional tidy, not done:** unused legacy helpers in `phase1/animals-tab-ui.test.cjs`. The RETIRED_13 owner text prints a harmless double full stop; left as is.
- **Investigations:** G11, F11 (below). **Disclosures:** L13, A12. **Untested:** V1–V4 (§5).
- **Overview 0d (12 Dec, rev 1.59):** **resolved 12 Dec (tests/tooling and records only):** frozen as historical 0d on its reviewed pair `bdcea3b` → `aed7627` (16,255 B ≤ 16,500 B, limit unchanged; three fault controls); merge `b63ba6a` of `afc92b3` on Chad's Approve line after GPT's preview PASS; Pages #1409; 0/175 served paths changed. First crossing on main was C2 (`05ef230`, 18,427 B). Record `reviews/2026-12-12-signals-overview-histgate-preview.md`. Expected now: `signals-overview-ui` **46/46**; `historical-gates.test.cjs` **40/0** (13 results, 18 fault controls). The aggregate HEAD growth (31,139 B) is printed as information only; the historical 0d is not a budget for future page growth (GPT), so later changes keep their own reviewed budgets.
- **C4 (released 11 Dec):** the principal-direction checkbox clears when the selection passes through the missing half-hour (observation, not changed); module headroom 304 B; spread uncertainty not quantified; NDBC's sensor-accuracy page lists no SCOOP direction accuracy (page-scoped); commit `11fcc552` message slip disclosed, history not rewritten.

### Findings needing investigation (not yet defects)
- **G11:** a forced mixed-stylesheet case (an old cached `style.css`). Characterise whether a real visitor can hit it.
- **F11:** the live leave/reopen check used synthetic pagehide/pageshow. A real bfcache check belongs in V3.
- **L13** (the live report is a reconstruction) and **A12** (subjective listening) are disclosures, not defects. Keep them as notes.

## 5. Verification track
| ID | What | Needs |
|---|---|---|
| **V1** | Safari on Mac, plus iPhone Safari, over the Signals sections in turn | Chad at the device |
| **V2** | Screen reader (VoiceOver) over tables, readouts and controls | Chad at the device |
| **V3** | Real bfcache, slow network (throttled), and hardware audio timing | Chad at the device, or the browser pane where possible |
| **V4** | Compressed transfer sizes measured from the live site | Browser |

Results become disclosed scope. Nothing is claimed beyond what was run.

## 6. Testing per change
- **Select from what changed:** each change runs its own module's suite, its new checks with proven breaks, and the shared dependencies it actually touches.
  - Shared loader or catalogue changes add `signals-ui` and a scoped `signals-nav`.
  - The full 3,886-case suite runs only if shared navigation code changes.
- **Reuse unchanged evidence:**
  - unchanged builders, sources and modules keep their filed results;
  - the live 162/162 is reused until a release changes served files.
- **No automatic broad reruns.** A broader pack needs a stated reason: a concrete change, a failure or a shared-system risk.
- **Release boundary, always:**
  - the private ionosphere boundary: `build_iono.py check-activated` (the permitted WebP once at its path; eight forbidden hashes; `--forbid-pixels` A2/A3, `--permit-pixels` A1; correspondence markers read at check time; `--baseline-tree` marker sets), with its negative control;
  - a manifest extended from the in-force base;
  - the pinned verifier;
  - Claude's live run after deployment.
- **Disclose:** carried failures, untested devices and the baseline exceptions listed in §4.
- **Byte gates:** measured against each change's frozen integration base, never against the historical gates.

## 7. Release isolation
- Each candidate branches from **current main** and carries **only its own payload**. No parked branch is merged into it: `animals-prep`, `sun-isois-proto`, `earth-from-space-*` and `cape-town-*` (see `reviews/2026-12-08-github-branch-inventory.md`).
- **One public RC in flight at a time,** so the manifest chain stays linear. Docs-only assessments can run in parallel.
- **Records:** necessary pre-release provenance, REGISTER, the manifest, reviewed RC records and tests accompany the candidate. Post-release observations follow the release. Unrelated records and work stay out.

## 8. Branches (summary; detail in the inventory and the close-out)
- **Deleted on Chad's explicit permission (signed-in GitHub web UI; the session proxy refuses `git push --delete`):** 18 on 9 Dec before 07:58 SAST (rev 1.14), then at the test-debt close-out `signals-histgates` (tip `d411e77`), `signals-sound-1c` (tip `1cd4ea8`) and `animals-test-separation` (tip `e74c0e4`), each proven contained in main first. At the C2 close-out (10 Dec, about 04:50 SAST) `signals-c2-assess` (tip `0fe8f44`), `signals-c2-ui` (tip `f59928d`) and `signals-c2-rc` (tip `05ef230`) were deleted, each first proven contained in main `2e66d87` with 0 commits outside it (`reviews/evidence/2026-12-10-signals-c2-closeout/containment.txt`). The three C3 branches were deleted at the C3 close-out, and at the C8 close-out (10 Dec) `signals-c8-assessment` (tip `0d319d3`), `signals-c8-ui` (tip `7da093b`) and `signals-c8-rc` (tip `bba73d2`), each first proven contained in main `e63c83d` (`reviews/evidence/2026-12-10-signals-c8-closeout/containment.txt`). GitHub keeps a Restore button for each.
- **Kept, unique work, Chad's decision (keep, archive as a tag or bundle, or drop):** `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`.
- **C13 (11 Dec close-out):** `signals-c13-rc` (tip `2e8f625`, an ancestor of main) deleted in the GitHub branches page. **Retained, owner decision O8:** `signals-c13-assessment` (`45bc9f0`) and `signals-c13-ui` (`4ede7af`), whose tips are not ancestors of main because the candidate was rebuilt on `c1d4fae` (matching files do not prove containment). Evidence `reviews/evidence/2026-12-11-signals-c13-closeout/containment.txt`.
- **C4 (11 Dec, after the release; confirmed 12 Dec at the close-out):** `signals-c4-assessment` (`85adabbf`), `signals-c4-ui` (`c9302ae7`) and `signals-c4-rc` (`b6af5058`), each an ancestor of main (0 ahead), deleted in the GitHub branches page. Nothing retained.
- **C1 (12 Dec close-out): both kept, not merged.** `signals-c1-assessment` (`c20defa8`, the assessment records) and `signals-c1-build` (`b1201089`; accepted preview commit `504a4ded`), neither an ancestor of main. They hold C1 code and records until a public release or Chad's decision.
- **Preserve:** Animals, Sun, Earth from Space, Cape Town and the widths preview.

## 9. Status of every remaining Signals item (rev 1.70)
| Item | Status | What it waits for |
|---|---|---|
| C0, C17, F1, S12; T1–T3, X14, Schumann check 12; historical gates, sound 1c, Animals separation, `smoke-fixes` lane | **done** | — |
| **C2** §2 band overlays (R) | **done (released 9 Dec, merge `5d5d293`; GPT release review PASS 10 Dec)** (`reviews/2026-12-09-signals-c2-release-record.md`) | — |
| C3 §8 Schumann long-term (R) | **done (released 10 Dec, merge `ca35c40`; live 168/168)** (`reviews/2026-12-10-signals-c3-release-record.md`) | — (closed out 10 Dec; branches deleted) |
| C3b §8 modes 2–3 long-term | **proposed optional addition only** (from C3 D9): not an accepted completion obligation, not a download authorisation | only if Chad chooses it; then an announced ~78 KB download |
| C8 §4 soundscape context (R) | **released 10 Dec and closed out** (merge `0154dae`, live 172/172; manifest 172 `a896f022…3213`, verifier `1aa08b85…668e`; release record `reviews/2026-12-10-signals-c8-release-record.md`; close-out `reviews/2026-12-10-signals-closeout-c8.md`) | none (O7, GitHub's cached pre-cleanup commits, is Chad's Support decision) |
| C13 §11 spectrum reference (A, reference only) | **released 11 Dec** (merge `9428727`; live 173/173; record `reviews/2026-12-11-signals-c13-release-record.md`); closed out 11 Dec | none; O8 (two retained branches) is Chad's |
| C1 §10 SUVI pairing (A) | **accepted as the protected private preview (12 Dec), not live**: `504a4ded` on `signals-c1-build`, Worker `89de899b` pinned to it behind Cloudflare Access, private R2; lossless v1; six caps accepted (137 B headroom on the first-image sum); records on the C1 branches | NOAA/NCEI answer (D4, enquiry sent); XRS byte-identity check at or after 18 Dec; public RC; GPT final public review; Chad's public Approve line |
| C4 §3 directional swell (A) | **released 11 Dec and closed out 12 Dec** (merge `fbafe04`; live 175/175; record `reviews/2026-12-11-signals-c4-release-record.md`; close-out `reviews/2026-12-12-signals-closeout-c4.md`) | none |
| Overview 0d historical size gate (test debt) | **done** — **resolved 12 Dec (tests/tooling and records only):** frozen as historical 0d on its reviewed pair `bdcea3b` → `aed7627` (16,255 B ≤ 16,500 B, limit unchanged; three fault controls); merge `b63ba6a` of `afc92b3` on Chad's Approve line after GPT's preview PASS; Pages #1409; 0/175 served paths changed. First crossing on main was C2 (`05ef230`, 18,427 B). Record `reviews/2026-12-12-signals-overview-histgate-preview.md` | none |
| C5 §6 second station (A) | remaining; **proposed next (12 Dec): a bounded docs-only assessment on its own branch from current main**, not started; EarthScope decision resolved 10 Dec (wait; Chad's free account ready) | Chad's go |
| C6 §6 normal modes (A, larger) | remaining; account ready | as C5 |
| C7 §1 Sentinel-2, then radar (A) | remaining | as C1 |
| C9 §7 microbaroms (A, optional) | remaining | as C1 |
| C11 §5 terrestrial calls (S) | remaining source search; Xeno-canto route **blocked** (B-acc) | Chad's go (search); access (route) |
| C12 §3 South African ocean data (S) | remaining source search | Chad's go |
| C14 §12A resolved radio spectrum (S) | remaining source search; MALS route **blocked** (B-acc) | Chad's go (search); access (route) |
| C10 §5 Watkins collection | **blocked** (B-acc, external) | access or a reply; Chad's go |
| C15 §10 e-CALLISTO | **blocked** (B-acc) | access; Chad's go |
| C16 §8 Schumann amplitude | **blocked** (B-ev) | evidence |
| V1–V4 verification | **deferred** | Chad at the device (V1–V3); a browser (V4) |
| G11, F11 | remaining investigations | characterisation, on Chad's go |
| §11 receiver capture | **cancelled** (X) | — |
| Privacy decision 1: GPT's 6 Dec ionosphere review and zip hold the enquiry text and two provider addresses | **open** | Chad's decision (nothing redacted; history not rewritten) |
| Privacy decision 2: Chad's Gmail in REGISTER's GFW line and three evidence archives | **open** | Chad's decision |
| 7 kept branches | **open** | Chad's decision |
| O8: the two retained C13 branches `signals-c13-assessment` `45bc9f0` and `signals-c13-ui` `4ede7af` (not ancestors of main; the candidate was rebuilt on `c1d4fae`) | **open** | Chad's decision (keep or delete) |
| O7: GitHub's cached pre-cleanup C8 commits (reachable by SHA only; see `START-HERE.md` §6.1 O7) | **open, unresolved** | Chad's GitHub Support decision (nothing sent; clean reachable history is not proof of erasure) |
