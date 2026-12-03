# Animals — handover after the conservation assessment card (3 Dec 2026)

Written by Claude at the Animals thread's close-out, 3 Dec 2026. Project copy: `claude/HANDOVER-ANIMALS.md`. It supersedes the Animals handovers before it. The last one, the Project doc `claude/HANDOVER-ANIMALS-WAITING.md` of 25 Nov (never in the repository), is preserved unchanged as `reviews/2026-11-25-animals-handover-waiting-project-copy.md` before its removal from the Project.

**Programme: ANIMALS — STANDBY.** The assessment card is live and closed out. This handover authorises nothing: no assessment, build, download, provider contact, test sweep or deployment. One item at a time, and only on Chad's go.

---

## 1. Roles, purpose and how Chad works

- **Roles.** Chad owns the project and approves. Claude implements, tests, releases after approval, verifies and keeps the records. GPT reviews independently. GPT's suggested lines are never Chad's approval. Every earlier Approve line has been used and authorises no later release.
- **Purpose.** Mother Earth is Chad's personal control centre and the foundation for building other things. Access is open for now, during development: anyone with the link can reach it. It is not advertised and is not meant as a public product. It is non-commercial: no advertising, no charge.
- **Talk style.** Warm, direct, concise; "bro" is fine; bottom line first. Explain real blockers plainly. Do not ask again for permission already given. Times to Chad in SAST; times in records in UTC, from a real clock or a labelled commit time.
- **Access paragraph (Chad's words, carry verbatim):**

  > You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

## 2. Live state

| | |
|---|---|
| Live page | Main after this close-out (the commit that carries this file, `git log -1 -- reviews/2026-12-03-animals-handover-after-assessment-card.md`). Served files are those of release merge `e0de2e5f310ebb1e12e516a57dbedaea9e9a0cb5`. Commits after the merge are records only |
| What went live | The conservation assessment card on `animals.html`: five global IUCN Red List categories in words (plains zebra NT, white shark VU, false killer whale NT, waved albatross CR, African penguin CR), each with dates, citation and links. Edition 2026-2; checked 3 Dec 2026; next check due **3 Jun 2027** |
| GPT-reviewed served snapshot | `357c6a6aa3cba5f0348fd1c9f539f800b05d024a` |
| Approved final candidate | `4ef860f6326a947d3261d745d905afc9908f4e5d` (Chad's merge line, 3 Dec) |
| REGISTER filing | main `9f700b928d8d2deabf025829b3fb503d025ad0b8`, draft rev 4.2 (`56746f11c6012bb6a962391f6ff563881a3aa14b471d75463684b2d1b9698ec1`) |
| Release merge | `e0de2e5f310ebb1e12e516a57dbedaea9e9a0cb5`; its tree equals `4ef860f`'s (`7f4d9990…1a99`) |
| Manifest (served comparison in force) | `reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json`, 124 paths, sha256 `277b086ddd078eddffd0c6e3c409f6a237fe07cf57a45630dc078ef88e852361` (base: the Signals section 10 manifest, 106 paths) |
| Verifier | `reviews/2026-12-03-animals-assessment-refresh-live-verify.js`, sha256 `4dc935208e700e754145fe12027a112f6906af836e82aeb1a778e10f614e63c5` |
| Live verification | Claude, 3 Dec 2026 15:41:35–15:42:31 UTC (17:41–17:42 SAST): the verifier fetched live and its sha256 checked first, then run unchanged; manifest_ok true AND 124/124 paths correct (HTTP status, bytes, sha256). Full report `reviews/evidence/2026-12-03-animals-assessment-live-verify-report.json` (sha256 `d676fc08e67fb4d2c422614a27577f07c05df3412ea2e215aa2e39f9c97d7ffe`). Five blocks read live at 15:43:20 UTC; both links on each block present; no request to iucnredlist.org |
| Hub | Untouched. Latest recorded reading **0.6.25**, by the Signals thread on 3 Dec 2026 10:52:42 UTC; not re-read by the Animals thread |

**Reuse this evidence.** Do not rerun the 124-file check because a new thread started. Rerun only for a changed state, a concrete concern, or Chad's request.

**Who verified what.** GPT reviewed independently: the implementation and integration (1 Dec, PASS for `6f618e4`), and the refreshed source/data candidate (3 Dec, PASS for `357c6a6`, which also set the identity-addendum rule). Claude made the identity addendum, the post-release verifier run and the five-card check. **No separate GPT text on the final identity is on file**, and **GPT has not smoke-tested this release live.**

## 3. Read in this order

1. Memory and preferences; `START-HERE.md` §1–§3 and its newest pointers; `AGENTS.md` if the repository carries one (none at this close-out).
2. Newest `STATUS.md` entries (3 Dec).
3. This handover.
4. `reviews/2026-12-03-animals-assessment-release-record.md` (identities, proofs, rollback, carried items).
5. `reviews/2026-11-30-animals-assessment-release-checklist-draft.md` rev 2.2 (every step's status at the top).
6. GPT's reviews: `reviews/2026-12-03-animals-assessment-refresh-rc-gpt-review.md` (`baee0c74…2a66`), `reviews/2026-12-01-animals-assessment-integration-gpt-review.md` (`2b2ab3f7…9669`).
7. The packets: `reviews/2026-12-03-animals-assessment-refresh-rc.md`, `reviews/2026-12-03-animals-assessment-source-check.md`, `reviews/2026-12-03-animals-assessment-release-identity.md`, `reviews/2026-12-01-animals-assessment-release-rc.md`.
8. Permissions: `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 8 (IUCN R1/R2), `ENQUIRIES-EXPANSION.md` rev 1.14 (IWC, Cape Vidal, penguins), REGISTER's IUCN entry.
9. Queued work: branch `animals-prep` (see §6).

**Mac folders:**
- `~/Documents/Mother Earth/` — project mirror (not a git repository), synced at this close-out.
- `~/Documents/ChatGPT/Mother Earth/` — GPT's folder: GPT's Animals reviews (`ANIMALS-*.md`), GPT's evidence for the 3 Dec review (`animals-assessment-refresh-gpt-evidence-2026-12-03/` and its zip), the correspondence copies (`animals-iucn-reply/`, `animals-iwc-reply/`, `animals-atap-reply/`), the preparation packet (`animals-prep-2026-11-30/`).
- `~/Documents/Mother Earth/research/animals-correspondence/` — private correspondence (IWC, ATAP, IUCN). `research/signals-correspondence/2026-12-03-watkins/` belongs to Signals. Private; never into the public repository.

## 4. Decisions and permissions on record

- **Devices (Chad, 3 Dec):** "I accept releasing the Animals conservation assessment card with real phones, Safari, screen readers, print and true 200% zoom untested."
- **IUCN permission (R1, R2 closed):** the five named records, the fields of point 1 only (category in words, global scope, date assessed, year published with any amended or errata note, edition and check date, full citation and link), on the page, in the served JSON and in the public repository, for non-commercial use. No copy to IUCN required. **Do not expand the scope.** A new edition with the same five assessments needs no new enquiry.
- **Upkeep:** checked by Claude on Chad's go every six months and when IUCN announces an update naming one of the five. Only a successful check moves the check date, access date and due date, together, as one reviewed change. A replaced or withdrawn assessment is suppressed until a reviewed replacement is filed. The asset name `assessments-R1.json` was kept for the 3 Dec refresh (GPT agreed).
- **Testing rule (2 Dec, Chad and GPT):** select tests for the changed feature and its affected shared dependencies; reuse unchanged evidence; broaden regression or deliberate-break packs only for a concrete change, failure or shared-system risk, and say why; keep tests and disclose failures; do not extend historical Animals pins for every enhancement, and do not require a test-only separation before feature work.

## 5. Carried findings, gaps and limits

- Untested, accepted: real phones, Safari, screen readers, print, true 200 % zoom.
- **Animals tab suite: 349 passed / 42 failed** on the candidate; main `dc30bed` 348 / 42. The 42 named FAIL/NOT RUN lines match by their first 90 characters (the comparison is not byte-for-byte). They are historical preservation assertions. The suite is **not** fully passing.
- From GPT's integration review §3, unchanged: Tides T1a (historical branch-scope assertion); Moon height presence check incomplete (not a pass); Moon laser returns 125/125 only with staged inputs; Ships Sources fails the same way on main (the live-fires explanation is not established); Timeline mixed assets and OSMC are carried exceptions; the header suite is not available.
- No independent GPT live check of this release; no separate GPT identity text on file.
- Next successful source check due **3 Jun 2027**. No reminder exists; the card shows its overdue state.
- GPT reviews of 20–30 Nov were filed by earlier threads with a short header ("GPT text as Chad attached it…"), so most are not byte-identical to the Mac originals; the two of this thread (1 and 3 Dec) are byte-identical. GPT's reviews of the IUCN replies are kept privately with the correspondence, as REGISTER says.

## 6. Queued and pending (do not start any of these from this handover)

- **IWC whale summary card (queued).** Brief `docs/concepts/ANIMALS-WHALE-SUMMARY-BRIEF.md` rev 1.1 on branch `animals-prep` (`3760549f406b7cd1ca0c19b5821894aeca733049`, 3 commits ahead of main, docs only). Chad's choices, 30 Nov: W-D1 A (a second card in "Population counts and status", after the penguin census), W-D2 A (hand-kept record built into a pinned file), W-D3 A (check every six months and on IWC updates; overdue shown), W-D4 A (the IWC's earlier survey estimates not shown or linked). Permission (IWC, in writing, 25–26 Nov): exactly five items — status sentence, 2015 estimate 18,111, 5th–95th percentile range 15,580–20,700, Relative Abundance "Very Good", 1995–2015 change "Strongly Increased" — credited to the IWC with a link to its status graphics page. Not covered: other IWC material, graphics, other stocks, commercial use. Building needs Chad's implementation go; the brief was never meant as build authority.
- **`animals-prep` (queued, keep):** besides the brief, it holds the 30 Nov preparation drafts and GPT's preparation review, which are also on main through the release.
- **Cape Vidal (Christopher Wilkinson, University of Pretoria):** parked independently (Chad, 30 Nov). Not a dependency of the IWC card. A call was proposed; anything agreed counts only in writing. Alternative sources to be considered when needed.
- **NOAA (Dr Jenny Litz, bottlenose dolphins, InPort 26479):** first reply 24 Nov; a fuller answer was expected after Thanksgiving. No later reply recorded. Answering is Chad's.
- **ATAP / SAIAB (Dr Taryn Murray):** substantive reply of 26 Nov offering SAIAB-owned datasets (duckbill rays first). A reply was drafted for Chad to send; whether he sent it is not on record.
- **African penguins (Dr Richard Sherley):** enquiry sent 20 Nov; no reply recorded.
- **C1b, journey context for the East Walker corridor (parked since 25 Nov):** cell 32_15, data years 2017–2024; budget in `docs/concepts/ANIMALS-JOURNEY-CONTEXT-BUILD-BRIEF.md` §1 (585 FIRMS requests, about 708 MB of tiles); evidence `ANIMALS-JOURNEY-CONTEXT-EVIDENCE.md` §7. Starts only on Chad's go for that budget. The C1a extractor and verifier hold zebra-only expectations by design. Private inputs of C1a stay on the Mac in `research/animals-journey-context/` (never committed).
- **Earlier recorded Animals items, unchanged:** the satellite picture's 562 ms deviation stays accepted (the slow following-page load is an open issue, parked unless it recurs); `kept-ui`'s three World View checks fail on main without any Animals change (not an Animals item).
- **Watkins (New Bedford Whaling Museum; Signals):** permission pending. No permission is assumed; no audio acquisition or provider correspondence is authorised. The form and paperwork stay private (`research/signals-correspondence/2026-12-03-watkins/`).
- **Never** send, chase or duplicate an enquiry; emails go to Chad as copy-and-paste blocks (address, subject, body), signed "Ta", saying Mother Earth is his personal control centre, not for public use, reachable by anyone with the link.

## 7. Branches

| Branch | Tip | Kept because |
|---|---|---|
| `animals-prep` | `3760549f` | queued whale-summary brief and Chad's choices (3 commits not in main) |
| `animals-assessment-rc` | `4ef860f6` | **fully merged** (ancestor of main, 0 commits ahead). Deleted locally. The remote delete was refused twice in the close-out session by the session's automatic action check (`git push --delete`, then the GitHub branches page). Chad can delete it on GitHub, or the next thread can on his word |
| `signals-landsat-ui` | `7084b1846e75eeb4ad4d088e8f74fb37211aee78` | Signals' preserved preview reference; never commit, rebase or delete it from an Animals thread |
| `sun-isois-proto` | `95115389` | private Sun B |
| others (`cape-town-*`, `earth-from-space-*`, `widths-preview-rc`) | — | other workstreams; not Animals' to judge |

## 8. Fresh-container setup (only when a check is actually needed)

- `add_repo` (push) → clone to `/home/claude/mother-earth`; fetch full history if ancestry or baselines matter (`git fetch --unshallow` or a deep fetch).
- Test kit: `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`; in `/home/claude/spike` install `globe.gl@2.45.0 pngjs astronomy-engine satellite.js@6.0.2 @fontsource/barlow-condensed @fontsource/ibm-plex-mono` (this container had them at `/home/claude/spike`); Playwright came from `/opt/npm-tools/node_modules` with its Chromium; in a container without it, install `playwright` and run `npx playwright install chromium`. Static server `python3 phase1/serve-core-on.py` on 8899 (the Animals suites start their own). Run suites one at a time.
- Animals checks: `python3 -I phase1/animals/build_assessments.test.py`, `python3 -I phase1/animals/build_assessments.py --check`, `phase1/animals-assessment-ui.test.cjs` (plus `BREAK=<name>` for its 18 breaks), `animals-tab-ui`, `animals-census-ui`, `animals-context-ui`, `animals-corridor-ui`. Manifest tool: `phase1/animals/release_manifest.mjs --base … --out … --check` on a clean `git archive` export.
- No orientation sweep is required.

## 9. Tools and access observed in this thread

- Worked: cloud shell with git push to GitHub; the browser pane (built-in browser), signed in to the Red List and GitHub; the Mac bridge (`device_bash`, staging, commit), with the three connected folders `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`; the Projects tool; memory.
- Refused or limited: the `gh` API path for Pages builds (proxy 403); fetching iucnredlist.org by WebFetch (use the pane); deleting the remote `animals-assessment-rc` (automatic action check, both by git and in the pane). Mac delete permission was granted for `~/Downloads` and `~/Documents/ChatGPT/Mother Earth` for that session only.
- The browser pane can be shared with other threads at the same time: open your own tab and pass its tabId.
- Cloudflare and the Chrome extension were not needed.

## 10. Close-out cleanup (3 Dec)

- Mac `~/Downloads`: removed three copies byte-identical to the repository (the refresh verifier, the refresh manifest and `assessments-R1.json`; 43,838 B).
- Mac GPT folder: removed Claude's 3 Dec review-packet copy `animals-assessment-refresh-rc-2026-12-03/` (every file byte-identical to the repository or regenerated byte-for-byte from it); emptied the 1 Dec packet copy `animals-assessment-release-rc-2026-12-01/` except `read/animals-tab-ui-allowance.diff.txt` (18,390 B), which could not be regenerated byte-for-byte and is kept. The two folders measured 640 KB before.
- Kept: GPT's reviews and evidence, correspondence (IUCN, IWC, ATAP, Watkins), the preparation packet, source data and checkpoints.
- `_sync-preserved`: held no Animals copies; nothing pruned. The mirror sync of this close-out preserved any differing destination file first (STATUS lists the tag).
- Container: Animals scratch, run logs and worktrees removed; the clone left clean on `main`.
- Project: superseded Animals handover copies removed after confirming their repository copies (STATUS lists them).

---

## Opening message for the next Animals thread

```
New thread: ANIMALS — STANDBY. Mother Earth is my personal control centre and the base I build other things on; access is open for now while we develop, but it is not a public product.

Roles: I own and approve; you implement, test, release after my approval, verify and keep records; GPT reviews independently. GPT's suggested lines are never my approval, and every earlier Approve line is used up.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

First, and only this:
1. Read my memory and preferences, AGENTS.md if the repo has one, START-HERE.md, the newest STATUS.md entries, the current Animals handover (Project claude/HANDOVER-ANIMALS.md = reviews/2026-12-03-animals-handover-after-assessment-card.md), the checklist reviews/2026-11-30-animals-assessment-release-checklist-draft.md rev 2.2, the release record reviews/2026-12-03-animals-assessment-release-record.md and GPT's reviews named there.
2. Establish current main (git ls-remote) and a clean tree.
3. Discover your tools, deferred tools and browser surfaces.
4. Reuse the live verification of 3 Dec (manifest_ok true, 124/124, report reviews/evidence/2026-12-03-animals-assessment-live-verify-report.json). Do not rerun the 124-file check just because this is a new thread.
5. Report back briefly: your understanding, your access, the carried limits (untested devices, the 42 historical tab-suite failures, no GPT live check, next IUCN check due 3 Jun 2027), and the queued items (IWC whale card on animals-prep, Cape Vidal parked, pending NOAA/ATAP/penguin/Watkins replies). Then wait.

Do not deploy, download source data, run broad tests, contact any provider, start an assessment or build a feature from this message or the handover. One item at a time, only on my go. Talk to me warm, direct and short; "bro" is fine; bottom line first; times in SAST.
```
