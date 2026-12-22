# Mother Earth: paused-thread handover (15 Dec 2026)

15 Dec 2026, about 06:40 SAST · Claude. **Nothing is active.** The Unified Workspace (UI) programme is **paused**, including the smaller Earth change. SIGNALS is **paused** with its full remainder tracked. **No next programme is selected.** Chad and Claude will reconsider priorities together. Do not continue Stage 2.d and do not restart SIGNALS.

- **Where this lives:**
  - on branch `uw-stage2d-earth` (Git path `reviews/2026-12-15-handover-paused.md`);
  - the Project copy is `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Main is not current.** Main (`3b0b531d`) still carries 14 Dec records that call Unified Workspace "the active programme, proposal stage". Main's `START-HERE.md`/`HANDOVER.md` are **stale on purpose**: no records commit to main was made, because Chad said no merge or deployment. Read this handover and the Project pointers first. Reading main alone must not restart anything.
- **Supersedes:** `reviews/2026-12-14-signals-handover-c6-to-next.md` (on main) and its 14 Dec addendum.
- **Pause record:** `docs/concepts/unified-workspace/UW-PAUSE-CHECKPOINT-2026-12-15.md` (Project copy `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`).

## 1. Roles and how Chad works
- **Chad** owns scope and priorities. **Production needs his own "Approve: …" line naming the exact candidate commit.** GPT's suggested lines are never his approval.
- **Claude** implements, tests and keeps records. **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/`.
- **Working with Chad:**
  - call him "bro"; give the bottom line first; give SAST times from a real clock reading;
  - warn before anything long; tell him before any download or when he is needed at the Mac;
  - name a standard or a warning only with its source.
- **Process:**
  - file GPT reviews unchanged (sha256 checked); record Chad's lines verbatim;
  - stage explicit paths only: the swelldir suite rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`;
  - no personal data in the public repo.
- **Rules and process docs:**
  - `docs/WORKING-RULES.md`;
  - `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3 with its templates.
- **Product direction agreed 15 Dec** (Chad; GPT agrees):
  - technical preservation was over-weighted relative to demonstrated usability;
  - "better" is to be judged by informal observation against the current control centre, which stays as the comparison;
  - what to observe: what people understand, where they get stuck, and any wrong beliefs;
  - experts must be no slower.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook. No hub, Pi or travel work.
- **OpenSky (aircraft layer, home ADS-B feeder) is an EXPECTED ABSENCE** while Chad is away from his home network. It is **not a repair task**. Raise it only if it persists after he is back on the home network.

## 2. Access (verbatim, standing)
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

**Limits:**
- Never print secrets, probe unrelated folders or empty Trash.
- Access setup authorises no production release.

**What this thread had:**
- **Mac bridge, four connected folders:**
  - `~/Documents/Mother Earth` (mount `Documents--Mother Earth`);
  - `~/Documents/ChatGPT/Mother Earth` (mount `ChatGPT--Mother Earth`);
  - `~/Downloads`;
  - `~/mother-earth` (mount `mother-earth`).
- `device_bash` is a Linux VM shell on UTC (use `TZ=Africa/Johannesburg date`). The VM network cannot reach `*.workers.dev`.
- **Built-in browser pane:** signed in to GitHub. It can emulate a viewport, e.g. 1280 × 800; reset it to the desktop preset afterwards. Live-page checks ran there.
- **Chrome extension:** available earlier (masks long hex in output; it ran the C6 192/192 receipt).
- **Repository attached with push.** The proxy refuses `git push --delete` and API ref deletes (403). Branch deletion is only ever on Chad's word, in the GitHub branches page.
- **Workspace (cloud container):** network allowlist; cannot reach `*.github.io` or `*.workers.dev` (hub calls 403).
- **Cloudflare:** not used this round; read-only checks only, unless Chad says otherwise.

## 3. Protected and private (never commit, publish, probe or delete)
- **`~/mother-earth`** (KEYS.md, collector runtime): **never probe**; it is mounted only because the role needs it.
- **GPT's folder:** originals untouched.
- **Container:** never delete `/tmp/code-sign`.
- **Mac `_to_delete/`:** Chad's to empty.
- **Private Mac inputs (never in Git):**
  - `_source-data/` (SIGNALS C5/C6/C7 originals, the C1 SUVI set, and `moon-lro-science-12a` LOLA inputs);
  - `research/` (C1, C6 papers, animals correspondence, the lockdown assessment);
  - `_private-history/` (C8 originals);
  - `_review/_retained-*`.
- **C1 protected private preview:** `504a4ded` on `signals-c1-build`. Worker `mother-earth-c1-preview` `89de899b` behind Cloudflare Access; private R2. **Keep protected; no public activation.**

## 4. Branch heads (all pushed; 18 refs; nothing deleted)
| Ref | Head | What |
|---|---|---|
| `main` | `3b0b531d` | live site (last page release SIGNALS C6, merge `bf914a9`); UW records of 14 Dec; **stale for current state** |
| `unified-workspace-proposal` | `b0b73a45` | UW proposal, Checkpoints 1–2 (+ corrections) |
| `uw-stage2a-proof` | `8108fe39` | Stage 2.a Signals host proof: gate disposition accepted by GPT |
| `uw-stage2b-moon` | `739f456c` | Stage 2.b Moon proof + follow-through: bounded proof accepted (not a clean full-suite or release approval) |
| `uw-stage2c-animals` | `6db20a99` | Stage 2.c Animals proof + R1/R2 recheck: GPT PASS, bounded scope |
| `uw-stage2d-earth` | `9b71059e` + this handover | records corrections; 2.d preparation; pause checkpoint; this handover |
| `uw-stage2d-earth-draft` | `b31991b2` | the larger Earth draft, preserved, **not for review** |
| O3 (kept, Chad's decision) | `animals-prep` `3760549f`, `cape-town-public-proposal` `3608a5c6`, `cape-town-station-rc` `8012a0fb`, `earth-from-space-fixtures-rc` `94576229`, `earth-from-space-rc` `e9242a4a` (must not be deleted), `sun-isois-proto` `95115389`, `widths-preview-rc` `2b20b0ae` | as START-HERE §6.1 O3 |
| O8 | `signals-c13-assessment` `45bc9f0a`, `signals-c13-ui` `4ede7af4` | retained |
| O9 | `signals-c1-assessment` `c20defa8`, `signals-c1-build` `b1201089` | protected C1 |

Live site: unchanged since the C6 release. C6 manifest `8b74855d…fcb0`, verifier `7871219b…3334`. Hub 0.6.25. Mac collector mac-0.3.5.

## 5. Unified Workspace: what was done, accepted and left (all preserved)
- **Spec rev 3 governs** (`docs/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`); rev 1/rev 2 are history.
- **Inputs (`docs/concepts/unified-workspace/INPUTS.md`):**
  - UX review = owner-supplied Gemini review text received 15 Dec 2026, filed unchanged at `docs/concepts/MOTHER-EARTH-GEMINI-UX-REVIEW-AS-SUPPLIED-2026-12-15.txt`; its original file, date and site commit are unverified;
  - GPT's reconciliation: `reviews/2026-12-15-gemini-ux-review-reconciliation-gpt.md`.
- **Accepted proofs** (bounded; none is a release):
  - **2.a:** Signals host; gate disposition accepted.
  - **2.b:** Moon. Phone chooser, LRO drag after scrolling, Apollo placement.
    - Follow-through raw receipts by batch: `reviews/evidence/2026-12-14-unified-workspace-stage2b-moon-follow-through/runs/BATCHES.md`.
    - The limb row checks the **drawn path** (≥ 75 % of 3×3 footprints). The marker is checked separately.
  - **2.c:** Animals. Section bar, explicit None, three columns from 1280 px.
    - Expected-mode **rev 2** (every page document confirmed; 12 controls), GPT PASS.
    - Recheck: `docs/concepts/unified-workspace/STAGE-2C-RECHECK.md`; GPT `reviews/2026-12-15-unified-workspace-stage2c-recheck-review-gpt.md` (+ evidence zip).
- **Records corrections (15 Dec, records only, `8b76e6af`):**
  - REGISTER GIBS heading: "NOAA-21 since 8 Nov 2026, NOAA-20 before", plus the image-date policy (now − 36 h, UTC date); C05 credit map (md + json);
  - NSIDC: the dated 4 Nov gap kept; correction added with GPT's deployed `/snapshot/seaice` read (05:23 SAST 15 Dec); status reconciled;
  - attribution placement still open.
- **Stage 2.d preparation (`717df1e4`):**
  - desktop readiness check: 1280 px, live page, 03:53 UTC;
  - runtime contract `PRESERVATION-CONTRACT-EARTH.md/.json`: 175 controls, 335 text blocks, 11 states at 1280/1000/390 + `/`;
  - `STAGE-2D-EARTH-PROOF-PREP.md`: expected changes and test matrix;
  - censuses in `reviews/evidence/2026-12-15-unified-workspace-stage2d-earth/census-released/`.
- **Unfinished (preserved; do not resume without Chad):**
  1. **Trimmed Earth proposal** ("on, but nothing drawn", shown only when relevant): proposal doc not written.
     - Evidence in `…stage2d-earth/trimmed-proposal-draft/`: current behaviour for 10 fixture cases, and mock-ups now vs proposed (legend on desktop/tablet; persistent strip on phone).
     - Main finding: the reason is already on the card, but the card can be far from the globe while the globe says "No layer data is drawn" next to "Layers · 1 on".
     - Withheld-with-outlines is already explained. A valid empty must not read as a failure. 404 and HTTP 500 read the same today.
     - Tools: `phase1/uw/proof/earth-cases.cjs`, `earth-fixtures.cjs`.
  2. **Baseline observation task sheet:** not written. Chad's brief:
     - what people understand, where they get stuck, wrong beliefs;
     - "recent earthquakes" with "what interval is covered?", not "today";
     - no outreach without his instruction; no fixed number of participants.
  3. **Larger draft defects** (`uw-stage2d-earth-draft`):
     - the fault run is partial; `stale-line` was **MISSED** by `earth-proof.test.cjs`;
     - the draft's expect-mode **rev 3** (Earth on `/` and `/index.html`, per-page hosts, `UW_EXPECT_PAGES`, forced suite-served bodies; 27 self-test controls) lives only on that branch.
  4. **Released Earth baseline, partial:** 14 of 36 suites ran under rev 3 (`…stage2d-earth/released-baseline-partial/`). Pre-existing failures on the released page:
     - `ux-round1` "core layers still on by default";
     - `drifters-ui` "1 always-on layers rendered";
     - `quakes-ships-status-ui` "Sources page, ships down…".
  5. **Animals Stage 3 items** (`ANIMALS-OPEN-WORK.md`): inspector, study-card hierarchy, counts/assessment regrouping.
- **Carried UW qualifications:**
  - G10/G15 tolerances and history;
  - Mini-RF Sources wording;
  - old fault patterns (Apollo inctl, Landsat loader-no-pagehide);
  - Safari/iPhone/VoiceOver untested;
  - **foreground bfcache verification is required before the Signals host spreads.**

## 6. SIGNALS (paused; full remainder tracked, unchanged)
Plan `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 2.05 §9; checklist `SIGNALS-CHECKLIST.md` rev 202; START-HERE (main) §6.2–§6.3 for every limit.
- **C1 public:** gated on D4 (NOAA/NCEI answer), the **XRS byte-identity check on or after 18 Dec 2026** (raise, don't act), a public RC, GPT, and Chad's line. No more SUVI downloads; no duplicate email.
- **C7 radar (Sentinel-1):** paused, not started.
- **C9** optional; **C11, C12, C14** source searches paused.
- **Blocked:** C10 (Watkins; external response), the C11 route (Xeno-canto; access), the C14 route (MALS; access), C15 (e-CALLISTO), C16 (evidence).
- **C3b** optional only; **D6** deferred.
- Released and closed: C0, C2–C8, C13, C17, F1, S12.

## 7. Other specs, backlog and owner decisions (pointers)
- **Features, specs and handovers:** `docs/PROJECT-INDEX.md` §3. Open items across features: main `START-HERE.md` §6.4:
  - Animals standby (IWC whale card queued on `animals-prep`; IUCN source check due 3 Jun 2027);
  - Sun close-out held for B;
  - Moon findings;
  - Earth from Space Stage D/E waiting;
  - Nature context;
  - Timeline;
  - Cape Town station;
  - widths preview;
  - live-site watch items;
  - the research backlog `docs/RESEARCH-BACKLOG.md`.
- **Owner decisions (START-HERE §6.1):**
  - O1/O2 privacy items;
  - O3 kept branches;
  - O5 external routes;
  - **O6 ATAP:** follow-up only after 15 Jan 2027, drafted to Chad first;
  - O7 GitHub cached C8 commits (Support decision);
  - O8/O9 branches.
- **External blockers:**
  - NOAA/NCEI D4 answer (C1);
  - ATAP (SAIAB/NRF);
  - Watkins (C10);
  - Xeno-canto and MALS access;
  - e-CALLISTO;
  - NOAA dolphins → DIVER (filed, no action).
- **Dated follow-ups:**
  - **XRS on or after 18 Dec 2026** (raise only);
  - **ATAP after 15 Jan 2027** (draft to Chad first);
  - IUCN check 3 Jun 2027;
  - yearly source rechecks (START-HERE §6.3).
- **Attribution placement:** still the open question (REGISTER line 6).

## 8. Test setup (for whenever tests are next wanted; none are wanted now)
- **Clone:** full history. Use the author of `main` for commits.
- **Browser-test dependencies:**
  - `phase1/test-env/package.json` + lockfile (on the UW branches), `npm ci` into `/home/claude/spike`;
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
- **Servers:**
  - `python3 -m http.server 8899 --bind 127.0.0.1` from the tree under test. It stops between turns.
  - Pre-Bare-Earth suites (`smoke-fixes`) use `phase1/serve-core-on.py`.
  - UW proof runs use `phase1/uw/proof/forced-proof-server.py PORT`, or expect-mode `UW_FORCE_PROOF=1`.
- **Expected mode:** `UW_EXPECT=proof|released NODE_OPTIONS="--require <tree>/phase1/uw/proof/expect-mode.cjs"`. Rev 2 is on 2.c; rev 3 is on the draft branch.
- **Fixtures:** `/home/claude/fixtures/orbital.csv` + `orbital-meta.json` from `phase1/orbital-fixture.build.mjs` (orbital, status-notes, mobile suites).
- **Private inputs:**
  - the Moon suites need `LOLA_SRC="/mnt/user-data/uploads/Documents--Mother Earth/_source-data/moon-lro-science-12a"` (staged from the Mac);
  - the C6 builder needs the private C6 inputs and the ObsPy env;
  - `signals-magnetic-ui` needs a private file;
  - `kept-ui` needs the live hub (fails identically on main).
- **Container network** cannot reach the hub: Earth suites use fixtures.
- **Expected SIGNALS results on main:** as in the C6 handover §7.

## 9. Next agreed action
**Orient, report, HOLD.** The new thread:
1. Discovers its tools and the signed-in GitHub, Cloudflare and browser sessions.
2. Requests the genuinely missing Mac read/write and other session permissions **together, once**.
3. Attaches the repo and verifies it with `ls-remote` and an up-to-date push dry run.
4. Reads this handover, the pause checkpoint, memory and preferences.
5. Checks the branch heads against §4.
6. Reports its actual access and limits in a few lines, then **HOLDS**.

**Not authorised:**
- no tests run solely for orientation;
- no cleanup or branch deletion;
- no merge, deployment, acquisition, contact or implementation;
- no continuing Stage 2.d, writing the trimmed proposal or the task sheet, or restarting SIGNALS, until Chad and Claude have reconsidered priorities together.
