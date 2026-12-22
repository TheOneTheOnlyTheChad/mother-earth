# Mother Earth — live UX/UI audit reconciliation
21 December 2026 · GPT independent reviewer · discussion/proposal only

## Outcome

The supplied live audit is useful and compatible with the released viewer programme. Accept its four findings at different levels: one factual correction, one bounded layout opportunity, and two optional presentation/naming choices. It does not justify reopening the closed viewer releases or a cross-site rewrite.

Recommend Animals wording as the smallest first candidate; assess Moon narrow ordering separately; leave SIGNALS disclosure and return-link names as choices until Chad selects them. This review is not implementation, merge or production approval.

## Baseline and evidence

Fresh git ls-remote shows main fca4195cb14ee7fb1640315881c1dff22557fd83 and the same 13 remote heads. No new implementation branch is visible. START-HERE and the top records retain none/HOLD; private unpushed work cannot be ruled out by that check.

The following implementation mirror files match that exact main byte for byte: animals.html, animals-viewer.js, moon-tiles.js, moon-tiles.css, signals.html, signals-tiles.js, style.css, START-HERE.md, docs/BACKLOG.md and both in-force Animals pin files.

In force: 214 paths; manifest SHA-256 3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68; verifier SHA-256 5da628ca4b2399bc9d39aa14cd69ef212f2eff93ca025a02b98d0998b6a87f2d. No full manifest/live verification or test suite was rerun for this discussion.

Read the complete saved independent report, 13,186 B:
- MOTHER-EARTH-LIVE-UX-UI-AUDIT-2026-12-21.md
- Library ID libfile_04bb4fad52f08191a05e6caede402da6
- backing file file_0000000018e08211834c7a474616aefa

Resolved its evidence archive, 1,431,906 B:
- MOTHER-EARTH-LIVE-UX-UI-AUDIT-EVIDENCE-2026-12-21.zip
- Library ID libfile_5b16fd2240188191b88fbea588c2d3ad
- backing file file_0000000050b0821193cf023054178275

The Library download helper failed before materialization with “Library prepare_materialize is not available”. The screenshot archive and its internal fingerprint manifest were therefore NOT independently inspected here. The report's browser results, widths, console checks and screenshots remain attributed to that reviewer. In this thread's earlier live check, GPT independently saw the default Moon, Animals, SIGNALS, Timeline and Tides viewers activate; that was a separate bounded desktop observation, not a new 390 px test or a substitute for the archive.

The independent report does not bind its live capture to an exact served-file fingerprint. The current-code comparison supports the named findings; it does not establish exact byte identity of every page during that audit.

## 1. Animals — agree, factual correction

Current animals.html:151 states “Every other layer on Mother Earth shows live or regularly updated data.” It is categorical and inaccurate given the delivered dated/reference/model features. animals-viewer.js uses the same released explanation nodes; fixing the original paragraph should apply to the default reading view and full/fallback page together.

Recommended complete paragraph text:

**An archive feature.** Mother Earth includes current observations, dated records, reference material and models. These journeys are finished studies, replayed against their recorded dates. If regularly updated tracking is added later it will carry its own dates and freshness labels.

Keep #an-archive, the nearby fix/path paragraph, individual journey dates, sea-position qualifications, sources and future-freshness sentence. No animal data, source interpretation or playback logic changes are needed.

Smallest candidate:
- animals.html: that paragraph only;
- proportionate records/check expectation adjustments only if actually affected;
- normal release manifest/verifier and release records, later, on the exact candidate.

Acceptance: replacement appears in default and ?design=full/fallback states; no duplicate original claim remains in the paragraph; all other served bytes are unchanged; original controls, date qualifications and off-by-default/loading behaviour remain. Use focused Animals checks according to touched dependencies; do not invent a broad test requirement for a text edit. Any old exact-copy preservation expectation must explicitly account for the reviewed paragraph delta rather than deleting a meaningful guard.

No new data acquisition, collector, hub change, source enquiry or recurring cost.

## 2. Moon — agree as a bounded layout opportunity, not a defect in rendering

Current moon-tiles.css:25 orders single-column areas “a”, “g”, “i”: About, globe, inspector. moon-tiles.js:136 builds the short heading, evidence chip/date and longer explanation inside one About node. The report's narrow first-screen observation is consistent with that structure.

Recommend a docs/measurement pass for a narrow-only arrangement:
1. Compact selected title, evidence label and applicable date.
2. The selected visual, essential key and its controls.
3. The longer About explanation and relevant inspector detail.

Keep desktop layout and full/fallback page unchanged unless a measured reason warrants a separately reviewed departure. Preserve all 11 subject routes, selection versus loading, history, keyboard/focus behaviour and teardown. A global CSS move of the whole About block is insufficient if it also moves the necessary title/date or makes focus order confusing.

Before a build, Claude should compare current/proposed 360/390/600/768 px and a desktop boundary, state which selected stages are affected (globe, LRO, Apollo site, CRaTER), and propose actual file scope/budgets. No promise that every control will fit the first phone screen. Emulated checks do not close ME-014's real-device deferral.

Likely scope: moon-tiles.js/.css plus moon.html loader/cache/integrity wiring if those resources change. No moonglobe, craft, source asset or scientific calculation change by implication.

## 3. SIGNALS — reasonable optional preference; existing disclosure already available

signals.html:690 already uses <details id="gw-summary" open>. The interaction exists; the question is its initial open state. It does not require a new drawer or a new disclosure system.

The smallest option is to default that one event summary closed while retaining its full contents and keyboard-operable summary. Specify whether this applies to default viewer AND full/no-JavaScript page before implementation: removing the static open attribute affects both. A viewer-only change needs owned restoration on host retirement and should not be chosen merely to add complexity.

Keep visible event identity/date, detector names/locations, evidence type and load-size/status notice. If essential context is available only inside the table today, retain a concise visible version before collapsing it. No new explanatory rewrite is automatically needed.

The released GW suite has a static-table control keyed to the exact open markup; any accepted change must update that mutation so it still applies, and demonstrate the table is accessible before loading and without script. Keep all eight table rows, processing labels/uncertainty and optional data/audio gates. This review does not authorize hiding every scientific table.

## 4. Return-link names — agree on consistency, low priority

The shared destination has an existing active-page indicator and working links. Standardizing local return labels to “Back to Earth now” is reasonable when navigation is next touched. No responsive navigation replacement, header redesign or new back links on every page is required.

A proposed label change should cover the actual Moon/Sun/Animals return links consistently and preserve target URLs, fragments, keyboard names and any state-carrying links. It is independent of history Back controls.

## 5. Operational observations — keep separate

The Fire card's unavailable/unknown handling is a correct state, not a demonstrated UI regression. A single unavailable observation does not establish current collector health or cause. Investigate only as a selected read-only health check; this review did not query production collectors or rerun jobs.

Retain dated Earth imagery and Sun file/retrieval/observation-time distinctions. No data replacement or timestamp reinterpretation is recommended.

## Existing work and backlog fit

No implementation is selected by this note, and no backlog rows were edited. Use the same master, not a parallel audit queue:
- ME-013: bounded UX follow-up, with the Animals correction as the proposed first candidate; Moon order, GW disclosure and naming choices kept separate.
- ME-014: real-device/accessibility verification remains deferred and untested.
- ME-015/ME-016: any separately selected feed-health follow-up, reusing existing FIRMS recovery/watch items.
- ME-004: due NOAA XRS gate unchanged; organic-soil maintenance around 25 December and ATAP after 15 January remain unchanged.

Closed viewer releases stay closed within their accepted scopes. Keep Unified Workspace paused, C1 and Sun B blocked, hub 0.6.26 recorded unchanged, and all retained unique branches intact. Proposed work needs Chad's go; any production release requires his own Approve line naming the exact reviewed candidate.

## Suggested relay

Claude — the independent 21 December live UX audit is accepted as useful review input, not a wholesale redesign. GPT confirms the Animals wording in current main and recommends correcting #an-archive first, retaining the future-freshness sentence and every date/fix/path qualification. Moon narrow ordering is a separate measured layout proposal; GW's existing details may optionally start closed after deciding its full/fallback behaviour; return-link names can wait for navigation work. Keep everything in existing ME-013/ME-014, not a new backlog. Read this reconciliation and the original audit before proposing the bounded branch scope. No implementation, merge, deployment, collector action or next-feature selection is authorized by this relay alone.

