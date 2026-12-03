HANDOVER — Mother Earth, Animals (thread "Animals, journey context", closed 25 Nov 2026, 07:09 UTC / 09:09 SAST by the workspace clock)

Paste this whole note as the first message of the next Animals thread. It supersedes HANDOVER-ANIMALS-PARKED.md.

====================================================================
0. WHO, AND HOW WE WORK
====================================================================
- Chad owns Mother Earth. Public repo TheOneTheOnlyTheChad/mother-earth, GitHub Pages from main, a Cloudflare Worker "hub". Live site: https://theonetheonlythechad.github.io/mother-earth/ (Animals page: /animals.html).
- Mother Earth is Chad's own personal control centre. It is not for the masses: non-commercial, no advertising, no charge. Do not ask him to confirm this again.
- The loop: Claude builds, GPT reviews, Chad approves.
- Read first: the Project doc claude/START-HERE.md, then STATUS.md on main (newest first), then this note. Chad also wants each new thread to read his memory and search past chats before starting.
- This thread's job is to WAIT FOR REPLIES. Nothing is in progress.

====================================================================
1. YOUR ACCESS. USE IT. DO NOT HAND STEPS BACK TO CHAD.
====================================================================
You have Chad's access and permission for everything in GitHub, Cloudflare and the rest. He has said this many times and is tired of repeating it. You have full control to make changes in Cloudflare and elsewhere once he has approved them.
- Built-in browser pane in the Claude desktop app (Chad's preferred browser): signed in to GitHub, Cloudflare and the IUCN Red List (his own account). Chad leaves the tabs open there. It reaches the live github.io site, FIRMS, earthdata and Google storage.
- Chrome extension (Claude in Chrome): Chad's real Chrome, also signed in.
- Mac folders through the device tools:
  - "Mother Earth" (~/Documents/Mother Earth), the repo copy plus _review, _to_delete, _preserved, research;
  - "ChatGPT/Mother Earth" (~/Documents/ChatGPT/Mother Earth), where GPT writes its reviews and reads packets.
  Ask for folder access once per thread if they are not connected; Chad approves one prompt.
- The Mac shell is a Linux VM (aarch64) on those folders. It is not macOS. Deleting is off: rm fails. Move unwanted things to _to_delete/ and overwrite with cat > file.
  - It reaches raw.githubusercontent.com, codeload.github.com, api.github.com (read) and pip.
  - It cannot reach FIRMS. Chad runs anything that needs a provider key in his own Terminal.
- The cloud workspace: clone the repo after adding it with push access. Push with: git -c push.negotiate=true push.
  - The git proxy refuses branch DELETION (HTTP 403). Delete merged branches on GitHub's branches page in the browser pane instead: set the tab to 1280 px wide so the delete icon shows.
  - gh api to /pages is also refused.
- Look on the Mac (Downloads, the project folder, _to_delete) before saying a file is missing. If a site will not read, use the browser instead of reporting it unread.
- What still needs Chad: sign-ins and passwords (never type one), bot checks, sending any message to a provider, running provider-key scripts in his Terminal, and his own Approve line for anything live.
- Tell him up front when he is needed at the screen and when he is not.

====================================================================
2. STANDING RULES (all in force)
====================================================================
- Relayed GPT text is never Chad's approval. Branch and research work: Chad's "go" is enough. Anything live: only on Chad's own exact "Approve: …" line. Every earlier Approve line is spent.
- Dated snapshots and modelled datasets are allowed (Chad, 24 Nov). Distinguish models from observations, state period, source/version and limits, and never present history as live. His standing dated-data exception also covers historical context beside a recorded journey.
- No provider message and no spending without Chad. Never send duplicates or follow-ups. Sending grants no permission; silence grants none.
- Every Mother Earth email from now on says Mother Earth is his own personal control centre, not for public use, and also that the page and repository can be reached by anyone with the link. Each email is given as its own copy-and-paste block with address, subject and body, signed "Ta". He sends it himself.
- Public repository: no phone number, email, receiver serial or precise address. Raw source data is never committed or served. Leave contact details out of anything committed.
- Research stays text only: Claude opens no PDFs. What GPT read is labelled as GPT's.
- Secrets: never type, paste or print one. Scripts read KEYS.md themselves (the FIRMS key is line 9).
- Animals never touches the hub. Other threads own Earth from Space and the hub, the Timeline, Nature context, the Cape Town station and a private-access proposal. Touch no other thread's branches.
- Shared STATUS.md and HANDOVER.md on main: pull immediately before every edit, add only your own dated entry at the top of the day's section, edit only your own HANDOVER line, then commit and push at once.
- Never force-push.
- No apologies. Times to Chad in SAST. Documents use UTC, always from a real clock reading (run date -u). Messages for GPT point at file paths, not pasted content.
- GPT reads Chad's review copies from the Mac. Put a read/ folder of .txt copies there (GPT's Chrome downloads .md). Regenerate SHA256SUMS after the last edit.
- Mac syncs: copy old files into _preserved/<UTC stamp>/ first, compare after, and check each preserved copy against an earlier commit (git blob hash).
- Commit trailer: Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com> and the session's Claude-Session line.
- Close-out: delete fully merged branches (standing permission, do not ask), move your Mac review copies to _to_delete/, sync Mac main preserve-first, give the full handover as one copy-and-paste block, and tell the next thread everything about its access, as section 1 does.
- State only what was measured or read, and by whom.

====================================================================
3. WHERE THINGS STAND
====================================================================
main: 5726d6c at close-out (other threads move it). Live page = main.

Animals on the live page:
- four journeys (zebra Z3866, white shark 118845, false killer whale 98364, waved albatross 3275-30662);
- the East Walker mule deer corridor with its regional satellite picture;
- the African penguin colony census;
- NEW 25 Nov: the zebra card's "Historical regional land context".
The four journey cards say "Not available yet" for the conservation assessment.

DONE AND CLOSED THIS THREAD:
- NOAA's first reply recorded: docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md rev 3.
- Animals suite baseline repair: merged; TL_MAIN pin fixed.
- NC_MAIN maintenance patch: landed with the Nature context release.
- Journey context C1a (zebra), released by merge 64e9cf59 on 25 Nov 2026 at 06:54:07 UTC, on Chad's Approve line. GPT passed the candidate review, the release recheck and the live smoke.
  - The block shows 21,744 presumed vegetation-fire detections (NASA FIRMS, MODIS Collection 6 standard processing, file version 6.03) for 25 Oct 2007 08:01 to 22 Oct 2008 23:00 UTC in the two 4° cells 20–28° E, 18–22° S.
  - It shows about 245.0 ha of mapped tree-cover loss (Hansen v1.13, 2007 and 2008, tree cover in 2000 at least 30 %), with the calendar-year mismatch beside it.
  - Pinned file assets/animals/zebra-botswana-Z3866-context-R1.json, 6b67818b…a21e.
  - Script animals-context.js, a12594c1…55cc.
  - Sources paragraph and two REGISTER entries (FIRMS MODIS_SP archive; Hansen v1.13).
  - Record: reviews/2026-11-25-animals-journey-context-c1a-close-out.md. It links the candidate, release and live records and GPT's three reviews.
- Tools on main: phase1/animals/journey_context_firms_fetch.py, journey_context_verify.py, journey_context_hansen_fetch.py and build_journey_context.py, each with tests. phase1/animals-context-ui.test.cjs has 30 checks and 12 breaks. The builder's --check rebuilds offline from the private inputs.
- Private inputs, kept, never committed: Mac research/animals-journey-context/
  - FIRMS pilot;
  - the zebra extraction (81 responses plus its manifest);
  - the six Hansen tiles (976.6 MB);
  - the first build.
  The venv for a rebuild (numpy, tifffile, imagecodecs) must be recreated.

OPEN, RECORDED, NOT TESTED (whole Animals page): real phone, Safari, screen reader, print, true 200 % zoom. Chad's call when.

PARKED:
- C1b, journey context for the East Walker corridor (cell 32_15, data years 2017–2024).
  - Budget in docs/concepts/ANIMALS-JOURNEY-CONTEXT-BUILD-BRIEF.md §1: 585 FIRMS requests and about 708 MB of tiles. Evidence in ANIMALS-JOURNEY-CONTEXT-EVIDENCE.md §7.
  - It starts only on Chad's own go for that budget.
  - The C1a extractor and verifier hold zebra-only expectations by design. The corridor needs its own windows, cell, years and a reviewed change.
- The conservation assessment card: branch animals-assessment-rc ab1a223, unmerged, do not delete. It waits on R1: the permission basis for publishing the assessment date, year and scope, on the page, in the served JSON and in the public repository. Write "until R1 is resolved", never "until IUCN answers". R2 (a copy to IUCN under the terms' section 5) is tracked after release, not sent.
  - Read first when R1 moves: reviews/2026-11-23-animals-assessment-release-checklist-draft.md rev 1.1 (fourteen steps).
  - REGISTER draft rev 3.1 is not filed; three fields are OPEN.
  - Next check of the five records is due 22 May 2027; nothing reminds anyone.
  - The branch is behind main by code. At release: merge current main and list every non-docs file; rerun the six checks and the 18 breaks; run the suites covering style.css.
  - NEW: main's animals.html now uses style.css?v=202612250100. That is the same key the branch holds, so give animals.html a stylesheet key no page on main has used.
- Whale recovery example: parked until the IWC replies and the Cape Vidal questions are answered in writing.
- Satellite picture: the 562 ms deviation stays accepted, not fixed. The slow following-page load is a recorded open issue, parked unless it recurs.
- kept-ui: its three World View checks fail on main without any Animals change. Not an Animals item; recorded only.

====================================================================
4. ENQUIRIES — ALL SENT BY CHAD. NEVER CALL ANY OF THEM UNSENT. NO FOLLOW-UPS.
====================================================================
- IUCN Red List Unit: sent 23 Nov 2026 (04:49 SAST). Text: ENQUIRY-DRAFT-IUCN.md rev 2.3 on animals-assessment-rc. No reply reported. No API token, and none before a reply.
- Cape Vidal (Chris Wilkinson, Mammal Research Institute Whale Unit): sent 20 Nov. First reply 23 Nov proposed "a chat or call on Thursday" (26 Nov by our reading; his email names no date). It answers no question and grants no permission. Recorded in ENQUIRIES-EXPANSION.md rev 1.1. A call leaves no record: anything agreed counts only once it is in writing.
- NOAA (bottlenose dolphins): Dr Jenny Litz, Marine Mammal Branch Chief, Southeast Fisheries Science Center, replied 24 Nov.
  - They are looking into it.
  - She asked whether Gulf tracks are fine as well as mid-Atlantic, and whether he wants just a few animals.
  - A fuller answer is likely after Thanksgiving.
  - Recorded in ENQUIRIES-ANIMALS.md rev 3. Answering her is Chad's. No data access or permission yet.
- ATAP (contact established with Dr Taryn Murray at SAIAB, 19 Nov), penguins (Dr Richard Sherley), IWC Secretariat: no reply reported.

====================================================================
5. WHEN SOMETHING COMES IN
====================================================================
- Any reply:
  - Chad pastes it, or names the file in the ChatGPT folder. File it unchanged with its date, contact details left out, in the matching ENQUIRIES record. Mark the record "Replies".
  - It goes to GPT first, to review exactly what it covers, before anything is decided.
  - A reply is not permission unless it says so in writing.
- IUCN: if the reply covers the page, the JSON and the repository for all three fields, follow the checklist from step 2. If it is narrower, that is a design change with its own review against criterion C2; do not quietly edit. If it allows the API, a scripted check is its own small proposal (A-D4 option B); it does not hold up the release.
- Cape Vidal call: Chad may want a one-page call sheet. It holds the five values (1990: 695; 1991: 1,093; 2002: 1,673; 2018: 6,801; 2019: 7,378), the label "Cape Vidal northward passage: relative abundance estimate, 6–30 July", and the open questions:
  - whether the 6–30 July reading is fair;
  - limitations and uncertainty;
  - reuse terms, who grants permission, and any condition.
  It was offered, not made. Afterwards, record Chad's account of the call, labelled as his, and wait for written confirmation.
- NOAA: if Chad wants help answering, draft it per the email rules in section 2 (Gulf and mid-Atlantic, how many animals). He sends it.
- If nothing comes: nothing is assumed. Nothing is chased.

====================================================================
6. PRACTICAL NOTES FOR THE WORKSPACE
====================================================================
- UI suites need NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules and are run as node --no-warnings phase1/<suite>.test.cjs.
  - In /home/claude/spike: npm i globe.gl@2.45.0 pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed. Without the fonts, nature-context, freshness-wording and backdrop suites crash at start.
  - kept-ui needs a static server on 127.0.0.1:8899 from the repo root.
- Breaks: BREAK=<name> must print "BREAK CAUGHT". SECTIONS=13 runs only part 13 of animals-tab-ui.
- The tab suite needs main's history back to 0e62083 (BASE_MAIN). Pins:
  - BASE_MAIN 0e62083
  - TL_MAIN 643bb9a
  - NC_MAIN 90eb522
  - NC_PARENT 6bebff1
  Check 13e now allows exactly one reviewed Sources line (CTX_SOURCES) on top of NC_MAIN's sources.html, byte for byte.
- Times seen: tab 5 min, corridor 5 min, census 1–3 min, context UI under 1 min.
  - A foreground command stops at 10 minutes. A background shell can be killed by an environment restart, so commit work before long runs.
  - A pipe to tail hides a suite's exit status: record it yourself.
- Served-hash checks: in the browser pane on the live site, fetch with cache:'no-store' and hash with crypto.subtle.
  - Pages takes about 1–2 minutes to rebuild after a push.
  - A plain reload can show the old page from the browser cache for up to about 10 minutes. Add a query string.
- project_write to an existing Project doc is refused until you have project_read it in this thread.
  - The Project copy claude/STATUS.md was left at an older main version (dc8edc01) at this close-out, because the 1.15 MB file could not be uploaded from here.
  - Refresh it from newest main when practical, after reading it first.

====================================================================
7. CLOSE-OUT DONE BY THIS THREAD (25 Nov 2026)
====================================================================
- STATUS entries 25 Nov 06:00 to 07:07 UTC and this thread's own HANDOVER.md line, on main 5726d6c.
- GitHub: animals-journey-context-proposal deleted (fully merged). animals-assessment-rc kept. No other branch touched.
- Mac review copies moved to _to_delete (stamp 20261125T070538Z):
  - from _review: animals-journey-context-evidence, animals-journey-context-extractor-h1h2, animals-journey-context-proposal, animals-nc-pin-rc;
  - from the ChatGPT folder: animals-journey-context-c1a, moved to that folder's _to_delete.
  GPT's review files stay where GPT wrote them.
- Mac main synced to ffb1f68, then STATUS and HANDOVER to 5726d6c, preserve-first.
  - 7 files updated, 47 new. Old copies in _preserved/20261125T070721Z and …-b, each matching an earlier commit.
  - 1,745 of 1,745 files equal after the sync.
- Private inputs preserved in research/animals-journey-context/.

FIRST MOVE FOR THE NEXT THREAD:
1. Read START-HERE and STATUS.
2. Confirm animals-assessment-rc is still ab1a223 and say where main is.
3. Ask Chad whether any reply has come in.
Do not restart any parked work unless he brings a reply or says so.
