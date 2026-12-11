# Mother Earth: START HERE (current view)

Rev 2 (compact), 10 Dec 2026 · Claude. **Read this first in a new thread.** This is a condensed current view. The full previous START-HERE (905 lines, every operating fact by thread, §1–§9) is preserved byte-for-byte in **`docs/archive/boot/START-HERE-FULL-2026-12-10.md`** (sha256 `ad669bef…d5a5`) and in Git history. Section references such as "START-HERE §4ab" in older records point into that full copy.

## 0. Reading order (a new thread)
1. Memory, then the Project's `preferences.md` memory file.
2. This file.
3. **`docs/WORKING-RULES.md`** (roles, access verbatim, testing, records, privacy, lean-Project rule) and **`docs/workflow/MOTHER-EARTH-WORKFLOW.md`** v1.2 (the stage sequence, docs-only adaptation and practices; templates beside it).
4. **The current handover**: `reviews/2026-12-10-signals-handover-c8-to-next.md` (Project copy `claude/HANDOVER-CURRENT.md`).
5. **`docs/PROJECT-INDEX.md`**: architecture, every feature with its governing spec and latest handover or close-out, the roadmap inputs, and how to reach archived material.
6. `STATUS.md`, newest first (it is the full dated log; read only the top entries for orientation).
7. For the active programme (SIGNALS completion): `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1.48 (§1, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` (compact current view), and the master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
8. Anything older: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md` maps every former Project document to its exact Git path, Git commit or private Mac location.

## 1. What this is
One browser globe showing the latest observations of the planet from open feeds, plus dedicated pages (Moon, Sun, Timeline, Tides, Animals, Signals). The promise, on the page: **"See what was observed, what differs from its own comparison period, and what remains unknown — including unknown coverage."** It is Chad's personal control centre and a foundation for other things: non-commercial, no advertising, no charge, currently reachable online during development, with access to be restricted later.
- **Page:** https://theonetheonlythechad.github.io/mother-earth/ (GitHub Pages serves `main`; pushing main publishes).
- **Repo:** https://github.com/TheOneTheOnlyTheChad/mother-earth (AGPL-3.0).
- **Hub (collector and API):** https://mother-earth.chadoberholzer.workers.dev (Cloudflare Worker, D1, R2). Deploy rule: `docs/HUB-DEPLOY-RULE.md`.
- **Mac collector:** runtime copy in `~/mother-earth` (launchd `earth.mother.ships`; KEYS.md there). Repo copy `phase1/collector-mac.mjs`, `phase1/run.sh`.
- Architecture and the full feature list: `docs/PROJECT-INDEX.md` §2–§3.

## 2. Live state now (checked 10 Dec 2026)
| What | Value |
|---|---|
| Main | The 11 Dec records-only access update (workflow v1.2) after the C8 close-out records commit `140d4dfd920f1ec21cbd5d83427a016b18958cff` (a file cannot hold its own commit sha: the full sha is in the reply and the next STATUS entry). Recheck with `git ls-remote` before work. |
| Last page release | **SIGNALS C8** (§4 soundscape context, the whole-day NOAA levels view): merge **`0154dae`** of RC head **`bba73d2`** (candidate `7a0bd17`, clean history), 10 Dec, Pages #1388, on Chad's Approve line after GPT's clean-RC PASS. Record `reviews/2026-12-10-signals-c8-release-record.md` (with its §7 correction addendum). (Before: C3, merge `ca35c40`, 10 Dec.) |
| Served comparison in force | manifest `reviews/evidence/2026-12-10-signals-c8-rc-manifest.json` (172 paths, sha256 `a896f022…3213`); verifier `reviews/evidence/2026-12-10-signals-c8-rc-live-verify.js` (sha256 `1aa08b85…668e`). Live 172/172: Claude 18:47:16–18:48:12 and 18:52:21–18:53:17 SAST (both raw reports kept); GPT independently 18:59:59–19:01:23. No `.md` file is a served path. |
| Rollback of C8 | `git revert -m 1 0154dae`, on Chad's authority (C3's manifest `859f77e9…6816` and verifier `66d6acfd…3099` then apply). |
| Hub | **0.6.25** since 24 Nov 2026 (`d5432318…e24d`); untouched since (read back 10 Dec 18:16:31 UTC at the C8 close-out). Rollback 0.6.24 only with the Timeline thread's knowledge (it pins R4). |
| Mac collector | mac-0.3.5 since 18 Nov 2026. |
| GitHub branches | `main` plus the seven kept for Chad's decision (see §6, O3). The three C8 branches were deleted at the C8 close-out (10 Dec, contained in main first). |
| Chad's travel | Durban 7–27 Dec with the MacBook; the Pi stays home; OpenSky pause accepted; no hub, Pi or travel work. |

The live-line history of every release since 1 Nov is in the full copy §1 and in `STATUS.md`.

## 3. Where things are
- **Clone:** `/home/claude/mother-earth`, full history (`git fetch --unshallow` if shallow). Setup and expected suite results: current handover §7.
- **Mac mirror:** `~/Documents/Mother Earth` (preserve-first sync; review packets in `_review/`; retained unique packets in `_review/_retained-*`; earlier differing copies in `_sync-preserved/`; `_to_delete/` for Chad to empty).
- **GPT's folder:** `~/Documents/ChatGPT/Mother Earth/` (originals untouched).
- **Private, Mac only (never commit or publish):** see `docs/WORKING-RULES.md` §8.
- **claude.ai Project (lean, from 10 Dec 2026):** `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, and the active programme's `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md` and `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`. Nothing else belongs there (rule: `docs/WORKING-RULES.md` §9.5).

## 4. Rules
All standing rules are in **`docs/WORKING-RULES.md`**; the process is **`docs/workflow/MOTHER-EARTH-WORKFLOW.md`**. The two that stop work most often: **production needs Chad's own "Approve: …" line naming the exact commit** (GPT's suggested lines are never his approval), and **secrets in KEYS.md are never typed, printed or pasted.**

## 5. Active programme and next action
- **Programme:** SIGNALS completion (plan rev 1.48).
- **C13 (11 Dec): release candidate `signals-c13-rc`** (candidate `b7bfa8a1`; manifest 173 `9791611c…fc48`; verifier `78991152…d841`; record `reviews/2026-12-11-signals-c13-rc.md`), for GPT's RC review. **Not live; the C8 manifest and verifier stay in force.** Production needs Chad's Approve line naming the RC head. C0, C2, C3, C8 and C17 are released; F1, tooling and test debt are closed.
- **C8 released 10 Dec and closed out** (merge `0154dae`; live 172/172; release record `reviews/2026-12-10-signals-c8-release-record.md`; close-out `reviews/2026-12-10-signals-closeout-c8.md`). **No next item selected; the next thread orients and HOLDS.**
- **EarthScope 15 Dec (C5/C6, O4): resolved 10 Dec.** Chad chose to wait and created his free EarthScope account (signed in; confirmed). Nothing downloaded. C5/C6 remain tracked, each on his go after the normal assessment.
- **Tracking rule (Chad, 10 Dec):** every remaining completion item stays tracked here and in plan §9 until released or explicitly closed or deferred by Chad.

## 6. Open items register (everything unresolved, with stable IDs and sources)
Nothing listed here is started or authorised by being listed. IDs are the ones already used in the source records; "O" numbers are local to this section. Where a status is marked **as recorded**, it is carried from the cited record and was not re-verified in this pass.

### 6.1 Owner decisions (Chad)
| ID | Decision | Source |
|---|---|---|
| O1 · Privacy 1 | GPT's 6 Dec ionosphere review and its zip contain the enquiry text and two provider addresses. Nothing redacted, history not rewritten. | C2 handover §10 |
| O2 · Privacy 2 | Chad's Gmail appears in REGISTER's GFW line and in three evidence archives. (Chad, 10 Nov: the REGISTER line stays for now and isn't to be raised again; the archives remain part of the open item.) Nothing redacted. | C2 handover §10; WORKING-RULES §8 |
| O3 | The seven kept branches, each with unique work: `animals-prep` `3760549` (queued IWC whale-summary brief and choices), `cape-town-public-proposal` `3608a5c` (parked public-aircraft proposal rev 1), `cape-town-station-rc` `8012a0f` (parked private station preview rev 5, GPT PASS), `earth-from-space-fixtures-rc` `9457622` (D1 measurement docs), `earth-from-space-rc` `e9242a4` (unreleased Earth from Space tab; must not be deleted), `sun-isois-proto` `9511538` (private Sun B prototype), `widths-preview-rc` `2b20b0a` (intermediate-width layout preview, awaiting Chad's look). | C2 handover §11; full HANDOVER §1 (19 Nov block) |
| O4 · C5/C6 | **Resolved 10 Dec (Chad):** wait, and use his free EarthScope account if the chosen route requires one. The account exists (Chad created it and is signed in; Claude confirmed the signed-in account page in Chrome, 10 Dec). No download; C5/C6 stay tracked and start only on his go after the normal assessment. | `docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md`; plan §2 C5/C6 |
| O5 | External routes C10 (Watkins), C11 (Xeno-canto), C14 (MALS), C15 (e-CALLISTO): no automatic chase or acquisition. | plan §9 |
| O7 · C8 history | **Open privacy item, unresolved pending Chad's GitHub Support decision.** The C8 history was rebuilt clean on 10 Dec (no branch holds the pre-cleanup commits `101e995c`, `b76bd592`, `35a7317e`, `34de4619`, `7c0c07e4`, one of which named provider staff from private metadata). GitHub still serves those commits to anyone with the SHA (cached views). Clean reachable history is not proof of erasure. A Support request (cached views) would be Chad's, from his account; nothing has been sent. Originals kept privately in `_private-history/2026-12-10-c8-original/`. | C8 release record §7; `reviews/2026-12-10-signals-closeout-c8.md` |
| O6 · ATAP | SAIAB/NRF permission and terms awaited. Chad replied 10 Dec 04:42:15 SAST. Latest reply (relayed by Chad, 10 Dec): she resumes in the new year and invited a follow-up if nothing arrives by mid-January (exact date in the private Mac note). No festive chase, no email; any follow-up is Chad's decision, drafted to him first. No data-use or build clearance. | `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 11; private `research/animals-correspondence/2026-12-10-atap/` |

### 6.2 SIGNALS remaining work (plan §2 and §9; each on Chad's go)
| ID | Item | State |
|---|---|---|
| C1 | §10 solar imagery (GOES-18 SUVI) paired with the X-ray curve (X17) | assessment and announced acquisition |
| C3 | §8 Schumann long-term context | **released 10 Dec and closed out** (merge `ca35c40`; live 168/168) |
| C3b | §8 modes 2–3 long-term | **proposed optional addition only** (from C3 D9): not an accepted obligation, not a download authorisation |
| C4 | §3 directional wave spectra, buoy 41025 | assessment and acquisition |
| C5 / C6 | §6 second seismic station; Earth's normal modes | O4 resolved (wait; account ready); each on Chad's go after assessment |
| C7 | §1 Sentinel-2 pairing, then radar or microwave | larger scope |
| C8 | §4 soundscape context from NOAA processed levels | **released 10 Dec and closed out** (merge `0154dae`; live 172/172) |
| C9 | §7 microbarom companion product | optional |
| C10 | §5 Watkins marine expansion | blocked by external response (application sent 3 Dec) |
| C11 | §5 terrestrial animal calls | source search; Xeno-canto blocked by access |
| C12 | §3 South African ocean data | source search |
| C13 | §11 spectrum-reference view | **release candidate** `signals-c13-rc` (candidate `b7bfa8a1`), GPT RC review pending; not live |
| C14 | §12A resolved radio spectrum | source search; MALS blocked by access |
| C15 | §10 solar radio, e-CALLISTO | blocked by access or external response |
| C16 | §8 Schumann amplitude | blocked by evidence |
| §11 receiver capture | cancelled; does not restart | plan §9 |

Remaining items to present when Chad asks (a list, not a selection): C1, C4, C5/C6, C7, C9–C16, C3b optional.

### 6.3 SIGNALS carried limits, investigations and rechecks (plan §4c; compact checklist §3)
- **V1–V4 untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing, compressed transfer sizes (per-section IDs G10, S10, A10, E18, L10, F10, R12, I10, X12, G11(12B) keep their own scopes).
- **Investigations, not defects:** G11 (old cached mixed stylesheet), F11 (real leave/reopen and bfcache).
- **Disclosures, not defects:** L13 (reconstructed live report), A12 (subjective listening).
- **Not freshly re-proven:** the full sound BREAK set after T3 (5 selected re-proven); the Animals non-13 mutation controls.
- **Sources at 320 px:** 36 px overflow (DOI, LROC terms, MODIS). C2 headroom 19 B / 11 B.
- **C3 (released 10 Dec):** headroom module 5 B, static `signals.html` growth 38 B (cap 4,500 B against `cb4e0fe`, Chad D7), data 1,031 B, first use 1,036 B; comfort of the small grid cells at 390 px unproved; switching from the February view can leave its started request finishing hidden (cancellation not symmetric); the 24 fault controls are a composed set; the 615 ms open time is one sample; run 1's raw live report not kept (run 2's recovered). Accepted science limits as in the release record §6.
- **C8 (released 10 Dec):** headroom static `signals.html` growth 3 B (cap 4,600 B against `be06388`, Chad D9) and module 36 B, so any later edit needs remeasuring. The released recording module's display:none redraw fragility is contained (Stop-and-rewind, collapsed wrapper), not fixed. Source freshness: built from the retained 1 Dec copies; the metadata recheck was refused by the session's controls and not retried. Accepted science limits as in the RC record (`reviews/2026-12-10-signals-c8-rc.md`) §10. `analyse_c8.py` `timestamp_format` label nit.
- **Optional independent GPT live checks not done:** A8, E17, L9, F9, I9, M13, X11, G10 (12B), O-g. Optional tidy: unused legacy helpers in `phase1/animals-tab-ui.test.cjs`.
- **Source rechecks due:** EarthScope 15 Dec (O4); NOAA GOES v2-2-2 re-release 18 Dec (X15); ScienceBase (F14), ICASA and Zenodo yearly; SARAO before any rebuild; NOAA NRS/HMD (section 4 and C8) yearly and before any rebuild.

### 6.4 Other features: queued, parked or held (as recorded)
| Feature | Open items | Source |
|---|---|---|
| Animals (standby since 3 Dec) | Queued: IWC whale-summary card (`animals-prep`; W-D1–W-D4 = A); C1b East Walker journey context (needs Chad's go for its budget). Enquiries: ATAP (O6); NOAA dolphins (Litz, fuller answer awaited); African penguins (Sherley, no reply recorded); Cape Vidal (Wilkinson) parked independently. Next IUCN source check due **3 Jun 2027** (the card shows overdue state; no reminder exists). Accepted limits: real phones, Safari, screen readers, print, true 200 % zoom; the satellite picture's 562 ms deviation stays accepted; slow following-page load parked unless it recurs. | `reviews/2026-12-03-animals-handover-after-assessment-card.md` §5–§7; ENQUIRIES-ANIMALS rev 10 |
| Sun | Overall Sun close-out **held** for B (IS☉IS, private prototype on `sun-isois-proto`; use question unanswered; B release-brief work outstanding). Carried findings for A and C, the ~0.85° longitude offset, `SunGlobe._probe()` in page code, idle render pausing deferred. | `reviews/2026-12-01-sun-handover-after-additions.md` §5–§6; `docs/concepts/SUN-CHECKLIST.md` |
| Moon (closed 30 Nov) | Unresolved findings carried: startup picking during the intro spin; intermittent moon-lit and sky-texture checks; 12b label-end convention; 12a label extremes; Mini-RF archive observations; 12c harness texture count; idle render loop; baseline exception suites; 12a memory not measured; per-product caveats. Revisit conditions in §3. | `docs/concepts/MOON-LRO-SCIENCE-CLOSEOUT.md` §3, §6 |
| Earth from Space (unreleased) | Stage D (48-hour trial) not cleared; Stage E (page release) not started. Waiting, in order: GPT review of the three Stage D documents; UptimeRobot monitors (Chad's line); alert-test Worker build, review and run (T1–T4); Chad's look at the pause (P6) and the EUMETSAT note question (D3); Stage D, close-out, Stage E. Also: `phase1/health-breaks.mjs` catches 14 of 19 breaks; worker.js header comment lacks the two health addresses. Failed and closed (don't reopen unasked): the Cloudflare email alarm, the hourly heartbeat rehearsal. | `reviews/2026-11-23-earth-from-space-handover-2.md` |
| Nature context | Open from the spec, each on Chad's go: soil carbon stock and stock change; live-layer additions; the hub's forest "quantity" string still says "published" (next reviewed hub release, coordinated with Earth from Space); global integrated disturbance alerts (parked 24 Nov); GNW fire alerts against FIRMS; alert completeness; reading-only items. | `reviews/2026-11-25-nature-context-handover.md` |
| Timeline | Not checked: real phone, Safari, screen reader, 200 % zoom, physical wheel. Drimolen needs a source-check revision, GPT, Chad's go and a new catalogue revision; Ngandong and Liang Bua stay excluded. `/status` ships degraded and firms:recovery down noted after the hub deploy (hub owner's). Backlog §T: T2, T3 release rule and T5 not started. Optional wording "extinction horizon". GPT's suggested permanent break `unpinned-is-pinned` not commissioned. | `reviews/2026-11-25-timeline-r4-close-out.md` §5; full HANDOVER §1 |
| Tides | Released 25 Nov; dedication live. | `docs/archive/project-2026-12-10/reviews/2026-11-25-tides-close-out.md` |
| Cape Town station | `cape-town-station-rc` resume points, each Chad's decision: install rev 5 into `~/mother-earth/cape-town/` (private); phone and screen reader; next station step as its own proposal; any public use a separate proposal. `cape-town-public-proposal`: apply GPT's four review points first on resume (rev 2); no Pi or capture work. | full HANDOVER §1, "OTHER PARKED WORK" |
| Layout and control centre | `widths-preview-rc` awaiting Chad's look on a real screen. Bare Earth stage C parked, stage D deferred. Control-centre review and tidy (30 Nov work order: after Animals, before the next major feature; not started, as recorded). | full HANDOVER §1; `docs/concepts/CONTROL-CENTRE-USABILITY-BRIEF.md` |
| Live-site watch items | Kp false "degraded"; sea-ice last-good fallback (on watch); GIBS measured selection (proposal rev 3); Wind colour scale provisional and stale threshold unset; aircraft counts colour bands; Ships: the read-only check for a Mac failure after an eligible sample, the Mac's aisstream connect timeouts (cause not established), fallback samples a second or two over the 75 s limit. | full HANDOVER §1 (19 Nov block) |
| Left open by decision (Nov) | FIRMS empty-input retry; raising the 8 MiB guard; R11; open-page imagery date until reload; browser HTTP status codes; week-one FIRMS CPU review; R2 48 h retention job (D12); NSIDC citation paste; polar-cap imagery decision. | full HANDOVER §1 (9 Nov list, items 4–5); full START-HERE §8 |
| Research backlog | R2 fireballs, R3 Earth rotation, R4 Argo, R6 ozone parked after their gates; R1 Schumann, R5 coral heat stress, R7 water level, R8 ionosphere, R10 solar flares not started; R9 neutron monitors blocked (several later overlap SIGNALS). | `docs/RESEARCH-BACKLOG.md`; `docs/BACKLOG-VIEW-2026-11-08.md` |
| Ideas, no source work yet | Follow the Swell; the 50/100-year model; Arts and the other domains; a domain name; restricting access (private-access assessment, kept privately on the Mac; parked, raised only by Chad). | full HANDOVER §1; memory |
| Cross-site | Real phone, Safari and screen reader for the whole site: after features (Chad: desktop first). | WORKING-RULES §5 |

## 7. Historical operating reference (in the full copy)
The full START-HERE keeps subsystem procedures and lessons by thread: collector deploys and Cloudflare (§4, §4a, §4e), monitoring (§4f), D1 schema history (§4d), browser-pane facts (§5), page testing (§5a), ships duration contract (§5b), collector conventions (§6), register discipline (§7), and thread facts §4b–§4aj (FIRMS, Kp, Arts and Timeline, Sky, Ocean Heat, globe performance, Fires and OSMC, `/status`, Dust, Moon and Sun, Control Centre usability, Night lights, aircraft and Bare Earth, Animals, Timeline story and finds, ships, lockdown). Read the relevant section there before touching that subsystem.
