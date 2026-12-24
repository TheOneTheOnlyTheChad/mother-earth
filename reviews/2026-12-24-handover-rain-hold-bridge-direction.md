# Mother Earth: handover — rain on CHRISTMAS HOLD, Bridge Programme direction agreed (24 Dec 2026)

24 Dec 2026, 08:50 SAST (clock reading) · Claude. Times are SAST.

**Nothing is running and nothing is selected to start.** Two pieces of work are ready for Chad to choose from:

| | State | Starts only on |
|---|---|---|
| **Rain alert test** (ME-002) | Plan reviewed (GPT PASS), code tested offline, **not armed** (`T0 = null`) | Chad's return, the return checks in §4, and his fresh explicit go |
| **Night-sky investigation** (under ME-052 / SPEC-026) | Agreed as the *proposed* first Bridge Programme investigation, **unselected** | Chad selecting a bounded first step |

- **Supersedes** `reviews/2026-12-23-handover-me015-fixes-closed-hold.md`, which **stays the reference** for roles, fresh-container setup, expected suite results, ME-015 limits and the access paragraphs in full. The feature handovers listed in `START-HERE.md` §0 still apply.
- **Project copy:** `claude/HANDOVER-CURRENT.md`.

> **Read this branch, not main, for current records.** The rain work, master v83 and this handover are on `precip-unattended-assessment`. Main still holds the 23 Dec records and says rain is "not started". That is expected: nothing from the rain branches is merged.

## 1. State and pins (read 24 Dec, 08:50)

| | |
|---|---|
| **Main** | `b43b68b6e263af92e5fab780c62064044bb652f4`, unchanged since 23 Dec |
| **Working branch** | `precip-unattended-assessment`. The rain candidate and v83 are at `3f69219ec91902d92d3604641907b97b56696579`; this handover is the records commit after it (full sha in the reply and opener) |
| **Live page** | ME-015 fixes A–D, merge `233523aa`. Clean export of main: "equal: 214 paths; added 0, changed 3, removed 0". The live site itself was not re-read today |
| **Manifest in force** | `reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json`, `100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842` |
| **Verifier in force** | `reviews/evidence/2026-12-23-me015-fixes-rc-live-verify.js`, `976b17d14d01cb91567b11503dc4e204a0a5f499b17b2e71427eb214d6409845` |
| **Hub** | 0.6.26, `a9f1529e…b616`, unchanged |
| **Backlog** | **Master v83**, 130,170 B, `d22c00e5e342eb7a10120cb8ac84fe49c51bbe4c128715c52e3017790660b992`. Identical in GPT's folder and on this branch. Its "adoption pending" wording has been met (`3f69219e`) |
| **Branches: 13 heads** | The ten from 23 Dec, plus three rain branches: `precip-source-assessment` `65daa6c3`, `precip-dated-preview` `fb345302`, `precip-unattended-assessment`. None merged; none to be deleted |
| **Mac mirror** | Nine key files compared with main: all identical. It holds main, not the rain branch |

## 2. Done in this thread

1. Moving Earth public spec correction and ME-014 carried-test repair: closed 23 Dec, on main.
2. **Rain, each step reviewed by GPT:** source proof PASS → dated preview PASS (`fb345302`) → unattended assessment rev 2 PASS (`2f9915f1`) → one live NASA download from a temporary Worker PASS, cleaned up (`ed631214`) → alert-proof plan rev 3 PASS (`86c84c43`).
3. **Bridge Programme:** full spec rev 2 read by both reviewers, direction agreed, filed as ME-052 / SPEC-026 in v83.

## 3. Rain: what is proved and what is not

- **Proved:** NASA's file decodes exactly; a Cloudflare Worker can log in, fetch and process one real file; publishing and recovery work offline; the preview layer works on one dated half hour.
- **Not proved:** alert delivery for rain, peak memory, token renewal on the real service, successive half hours, a real outage and recovery, and delivery to the page.
- **Records:** `docs/concepts/PRECIPITATION-SOURCE-ASSESSMENT.md`, `-PREVIEW.md`, `-UNATTENDED-ASSESSMENT.md`, `-ALERT-PROOF-PLAN.md`; `reviews/2026-12-23-precip-probe-result.md`. Code `phase1/precip/`.
- **Checked today:** result rule 85/0. Health rules 80/0 with the local Cloudflare runtime part skipped (tool not installed here); 87/0 with it earlier on 24 Dec.
- **Private, never in Git:** `_source-data/precip-imerg-proof-2026-12-23/` and `_source-data/precip-rainprobe-2026-12-23/` on the Mac.
- **NASA tokens:** Chad reported both deleted. The alert test needs none.

## 4. Rain alert test: the day itself

Governing plan: `docs/concepts/PRECIPITATION-ALERT-PROOF-PLAN.md` rev 3. The table explains it for Chad and changes nothing in it.

| Step | Claude | Chad |
|---|---|---|
| Before | Return checks: branch, main, pins, Cloudflare and UptimeRobot as they are, contacts for Down **and** Up | Says the go. Mac awake, online, Claude app open |
| Setup, about 15 min | Uploads the unarmed test Worker, creates two TEST monitors, reads both back Up after two polls | Nearby in case a sign-in is needed. Then confirms phone in hand, sound on |
| Test, 1 h 45 | Sets the start 5–10 min ahead, then leaves it alone | **Phone only. Six alerts; a screenshot of each when seen** |
| Clean-up, about 10 min | Saves logs, deletes the monitors then the Worker, reads both accounts back | Sends the six screenshots |

Alerts are due soon after minutes **0, 15, 35, 50, 55 and 75**. UptimeRobot looks about every five minutes, so each can lag. Results are read at minute **105**. The six matching emails keep their own times and can be read afterwards. Window: 08:00 to 18:00. One run, no repeat.

**The Mac must stay awake for setup and clean-up,** because Claude works through its browser. The test itself runs on Cloudflare and UptimeRobot and does not need the Mac.

### After it, before rain is live (each its own go; no dates set)
1. GPT reviews the alert result.
2. Build the real feed with its two health checks; GPT reviews.
3. Chad creates two dedicated NASA tokens and enters them in Cloudflare himself. Claude never types them.
4. An unattended run over successive half hours, with failure and recovery. **Length not decided.** Renewal normally begins at 30 days left of 60, so seeing it happen naturally takes about a month; an earlier deliberate renewal would need its own reviewed step. Raise this when the feed is planned.
5. Page release candidate, GPT review, Chad's exact Approve line.

## 5. Bridge Programme and night sky

- **Vision:** a bridge across scattered knowledge about Earth and beyond. Small steps are the method, never the ceiling.
- **Proposed question:** "What is changing our night sky, who makes those decisions, what benefits and harms are documented, and what futures remain possible?"
- **Private documents, never in the public repository:** the full spec rev 2, the agreed direction and GPT's read-in. They are in GPT's folder; the first two are also in the Claude Project under `claude/concepts/`. Read the agreed direction first: it holds the interpretation rules.
- **Suggested first step, unselected:** Stage A, documents only. Reuse map, one worked example (Hermanus/Makhanda as a paper check), minimum record formats, private-saving options with costs, and an owner-time allowance. It needs no accounts, downloads or Mac time.
- **Owner decisions still open:** where private investigations are saved; public or private; funding; and whether the "bias is chucked" rule should treat attributed, disputed records inside an investigation differently from sources shown as fact.
- **Waiting on Chad, whenever he likes:** his Augrabies account in his own words, and any original photos.

## 6. Order

One active deliverable at a time. Chad has said he is happy with either. **Claude's suggestion:** start night-sky Stage A on paper while he travels, and pause it for the rain test on a morning he picks once he is back. Selecting either is his decision.

## 7. Carried and raise only

- **Raise, don't act:** the organic-soil version check, **due about 25 Dec** (records-only read, on his go); ATAP only after 15 Jan 2027, drafted to him first; the second copy of the Unified Workspace bundle; the ME-017 question in the backlog.
- **Untested, not passed (ME-014):** real phone and touch, Safari, Firefox, screen readers, true zoom. This now includes the rain preview.
- Animals suite stays 133/1 (A22, explained). C1 public and Sun B stay blocked.
- **Travel:** Chad is away until 27 Dec. A missing OpenSky or receiver feed is expected, not a fault.

## 8. Access and method notes

- **Standing access and approval rules** are unchanged: previous handover §2 and `docs/WORKING-RULES.md`. Production needs Chad's own "Approve: …" line naming the exact commit. Secrets, tokens and passwords are typed only by Chad.
- **Mac folders used:** `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`; read-only this session: `~/Documents/Codex/2026-12-23/new-chat`. Grants do not carry to a new thread.
- **Browser:** Chad signs in himself where a site asks. Cloudflare's secret boxes cannot be filled by Claude's tools.
- **Lessons:** Cloudflare refuses a Worker whose entry file also exports a plain value. A single-firing timer failed on 23 Nov. UptimeRobot's free alerts fire once, with no reminder. Read shared documents from the exact Mac file and check their hash.
- **Kept, not cleaned:** review packets for the rain steps in the Mac's `_review/`, and the three rain branches, until rain closes.

## 9. Next: orient and HOLD

Read in, run the bounded checks, report, then wait for Chad to say which one starts.
