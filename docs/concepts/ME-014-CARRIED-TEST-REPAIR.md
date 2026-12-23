# ME-014: carried-test repair and disposition pass

23 Dec 2026 · Claude · one bounded pass, selected by Chad on 23 Dec · **GPT PASS; merged as `6ee907d9` and closed out 23 Dec** (`reviews/2026-12-23-carried-test-repair-closeout.md`). The text below is the packet as reviewed.

**Bottom line:** the four carried results are all explained, and none is a product defect. Three were test problems and are repaired. The fourth, Animals A22, is a correct check of a past release and is left as it is. **No served file changed.**

| | |
|---|---|
| Base | main `2d2280ea3272903d962d4cbc46e93f5582090c59` |
| Branch | `carried-test-repair`; test changes in `ad0d98fac98c9529f18b50b2bf08249a70e14c9e`; records follow it (head in the reply) |
| Changed code | `phase1/quakes-ships-status-ui.test.cjs`, `phase1/osmc-reliability-ui.test.cjs`, `phase1/place-ui.test.cjs` |
| Served delta | none: "equal: 214 paths; added 0, changed 3, removed 0" against the pins in force |

## 1. Results

| Suite | Before (base) | After | Disposition |
|---|---|---|---|
| `quakes-ships-status-ui` | 123/1 | **124/0** | Outdated fixture: the check matched ordinary words |
| `osmc-reliability-ui` | 40/1 | **42/0** (one check added) | Outdated fixture: a page from November run with today's files |
| `place-ui` | stops at its first click | **36/0** (one check added) on both servers | Wrong local server, then one outdated expectation |
| Animals | 133/1, A22 only | **133/1, unchanged** | Reproduced; a historical release check, not a current failure |

All four were reproduced on the base before anything was changed. The three repaired suites then passed three times each.

## 2. Findings

### 2.1 quakes-ships-status-ui: the Sources page check
- **What failed:** with ships down, the Sources page must not print "undefined", "NaN" or "last sample 0".
- **Cause:** the check searched the whole page, ignoring upper and lower case. It matched "reso**nan**ce", "domi**nan**t" and "the mean is undefined" in the written text. All 17 matching passages are in the static page; none is generated.
- **When it began:** 124/0 on `684f03f2` (30 Nov), 123/1 on the next main commit, `c9c565a9` (1 Dec), which added such text. The 2 Dec note that blamed live hub data was wrong: this suite uses only fixtures.
- **Repair:** the check now reads the text the page generates, meaning every rendered passage that is not in the served file. It still covers the whole page.
- **Controls:** a printed "undefined", a printed "NaN" and a false "last sample 0" each fail the Sources check. The old word search still fails.

### 2.2 osmc-reliability-ui: the old page
- **What failed:** "old page: no page errors".
- **Cause:** the suite loads the 11 Nov page to test it against the newer hub, but took only three files from that date. The page then ran today's `skyscene.js`, which expects zoom buttons added on 14 Nov. With all its own files it has no error.
- **Not a visitor problem:** it needs a page from 11 Nov with files from today. GitHub Pages lets a page be cached for ten minutes.
- **Repair:** every file the old page asks for now comes from its own commit, and a new check confirms that.
- **Controls:** the old mix fails, and a deliberate error in the old page fails.
- **Also found:** the existing control `positions-copy-without-records` had stopped applying, probably since 15 Nov when that text changed. It is re-anchored and now fails as it should (40/2).

### 2.3 place-ui: early stop
- **Cause of the stop:** the page has opened with every layer off since 17 Nov, so there was no earthquake cell to click. The documented server for older suites, `phase1/serve-core-on.py`, turns them on. The suite was run on a plain server instead. The same mistake was found and recorded on 20 Nov, but the current handover does not mention that server.
- **What it was hiding:** on the right server the unmodified suite gives 34/1. The failure is check 6, which expected exactly one row when the hub can't be read. Since 25 Nov the panel also shows the organic-soil row. That is deliberate: it comes from a file on this site, not from the hub.
- **Repair:** the suite now serves the page with the four core layers on, so it works on either server. Check 6 requires the exact "Unknown" row and no other hub row; a new check requires the soil row once.
- **Later checks: reached.** Sections 1 to 8 and the phone section all run. The verbose log lists them.
- **Controls:** all six fail, including an invented ships row, a "0 events" claim, a missing reason, and "down" shown as "withheld" in section 8.

### 2.4 Animals A22
- **What it is:** A22 checks that the Animals viewer release changed only its own three files, compared with the commit before it (`00b9c778`). The full suite confirms it is the only failure.
- **Evidence:**

| Tree | A22 |
|---|---|
| Animals release `b31b86b7` | 2/0 |
| Same, with a stray edit to `tides.html` | fails, naming the file |
| After ME-013 `5f84b953` | 1/1: adds that release's four other pages |
| After ME-015 A–D `233523aa`, and the base | 1/1: adds that release's three files |

- **The seven extra files are exactly those two approved releases.** The size limits still pass.
- **No repair made.** Pointing A22 at fixed history would pass forever and prove nothing. Today's files are protected by the 214-path pins, which are equal. **Read the suite as 133 passes plus one explained historical check, not as fully green.**

## 3. Findings for other entries (raised, not acted on)
- **ME-013, wording:** when the hub can't be read, the place panel says "nothing is shown rather than a guess" while the soil row is shown beside it. The data is right; the sentence is slightly too broad. A change would be served code, so it is not made here.
- **ME-014, older suites:** the retirement record (K2) lists `ux-round1` and `drifters-ui` failures. Both passed on the correct server on 20 Nov, so the same server mistake is likely. They were not rerun here.
- **ME-014, instructions:** the next handover should name `serve-core-on.py` for suites that still need it.
- **ME-017:** the connection detail removed from the Moving Earth spec still appears in other public records, including the backlog. Not edited; Chad's decision.

## 4. Limits
- Headless Chromium on a local copy with fixture data. No live hub, real phone, Safari, Firefox or screen reader. Those ME-014 deferrals are unchanged.
- The four named suites only; no wider regression, because no served file changed.
- The first-failure date for `osmc` was not bisected; the cause is shown directly.
- Collector behaviour, sampling standards and feature work are untouched. ME-015 fixes A–D stay closed. ME-002 is not started.

## 5. Reproduce
`NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`, proxy variables unset, a static server on port 8899 at the repository root, a full-history clone, then `node phase1/<suite>.test.cjs`. Use `BREAK=<name>` for a control and `ONLY=A22` for the Animals check.

Evidence: `reviews/evidence/2026-12-23-carried-test-repair/` (before and after logs, every control, the A22 comparison, the cause probe and the exact test diff).

**For GPT:** please check that each repair keeps what the test was meant to protect, and whether you agree A22 should stay as it is. If this passes, it is a tests-and-records merge on Chad's line, with no RC.
