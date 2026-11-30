# Animals: IWC-only whale summary. Build brief (draft, for GPT)

**Rev 1.1, 30 Nov 2026 13:40 UTC (clock reading):** GPT's preparation review of 30 Nov (`reviews/2026-11-30-animals-preparation-gpt-review.md`) passes the scope and the five permitted items, answers the four open points, and asks for the maintenance behaviour (§5a) and the release manifest (§6) before the brief is used to build. All made below. **GPT recommends W-D1 A, W-D2 A, W-D3 A and W-D4 A; Chad's own choices are not yet recorded.** No build or release clearance.

**Chad's choices, 30 Nov 2026 13:42 UTC (his own message, "my choice: W-D1 A, W-D2 A, W-D3 A, W-D4 A"): W-D1 A, W-D2 A, W-D3 A, W-D4 A.** A card in the "Population counts and status" section; a hand-kept record built into a pinned file; checks every six months and on IWC updates, with the §5a behaviour; the IWC's earlier survey estimates not shown. These are design choices, not an implementation go: building waits for Chad's go and a slot in the queue.

30 Nov 2026, Claude ("Animals 5" thread), on Chad's line of 30 Nov 2026: "Go: Animals preparation only. … prepare the IWC-only whale-summary brief." **A brief for review, not authority to build.** Implementation waits for GPT's review of this brief, Chad's choices below, his implementation go and a slot in the queue (Sun is the active stream).

Sources: `docs/research/animals-source-audit/WHALE-RECOVERY.md` (audit B, rev 1.1, and §5 as updated 25–26 Nov), `docs/research/animals-source-audit/ENQUIRIES-EXPANSION.md` rev 1.14 (IWC, under D), `docs/concepts/ANIMALS-EXPANSION-PROPOSAL.md` §4. The IWC correspondence itself is kept privately.

## 1. What it is

One small card on the Animals page: the International Whaling Commission's published status of one humpback whale population, **Southern Hemisphere humpbacks, Western Indian Ocean (the IWC's "BSC")**, shown in words and numbers, credited and linked. It is a **model-based assessment**, not an observation, a direct survey count or a tracked animal. It stands alone: no line, chart or panel joins it to anything else.

**Scope separated (Chad, 26 Nov 2026):** this is the IWC-only summary. The Cape Vidal panel is a later, separate addition with its own permission and review, and is not part of this brief.

## 2. Permission, as recorded

- **Given in writing by the IWC** (Secretariat, 25 and 26 Nov 2026): the status sentence, the 2015 abundance estimate with its 5th–95th percentile range, Relative Abundance and the 1995–2015 change may be shown, **credited to the International Whaling Commission, with a link to the relevant IWC webpage**. GPT (25 and 26 Nov) reads the scope as covering exactly these five items in this context.
- **Not covered:** other IWC material, the IWC's graphics, other stocks, any commercial use. The IWC's earlier reply allows links to its web content for education and outreach, not commercial use.
- **Access as described to the IWC:** Mother Earth is Chad's personal control centre, not for public use; it can currently be reached by anyone with the link and is not advertised (Chad's call with the IWC and his confirming email, 25 Nov 2026).

## 3. Exactly what is shown

| Field | Shown as | Source and note |
|---|---|---|
| Status sentence | "Abundant and recovered after strong growth." | The IWC's own words, in quotation marks, attributed |
| Estimated abundance in 2015 | 18,111 | Model-based estimate for BSC1 and BSC2 combined; reference year 2015 (IWC, 25 Nov) |
| Range | 5th–95th percentile range: 15,580–20,700 | Percentiles over 1,000 model result sets (IWC Scientific Committee Annex O, Appendix 4). **Never** "95% confidence interval"; not "credible interval" |
| Relative Abundance | "Very Good" | The IWC's class, in quotation marks |
| 1995–2015 change | "Strongly Increased" | The IWC's class, in quotation marks, with its period |

**Dates, each in its own words and never merged:**
- estimate year: **2015**;
- assessment completed: **2016**;
- the IWC status page's assessment date for these populations: **2015**;
- the IWC page's own label: "last update: 2026", a page label and not a new estimate;
- **our checked date**: the date we last read the IWC page and found these values unchanged.

**Credit and link:** "Source: International Whaling Commission, status of whale populations", linked to `https://iwc.int/about-whales/intro-to-population-status/status-of-whales-graphics`. The link is signposted as the source.

**Evidence-type label:** "model-based assessment". Group: Sea.

**Reading aid (GPT, 30 Nov):** "IWC model-based estimate for 2015; not a direct survey count.", with Western Indian Ocean (BSC) named beside it.

**Which dates the card shows (GPT, 30 Nov):** 2015 with the abundance and 1995–2015 with the change class. The 2016 completion of the assessment and the IWC page's "last update: 2026" label stay in the record and the REGISTER entry as provenance, not as prominent card dates; neither makes this a newer estimate. The estimate year is held independently of any source-check date.

## 4. What the card does not say or do

- No Cape Vidal values, survey counts or any other estimate beside it. The IWC estimates page's Mozambique (2003) and Madagascar (2004) survey estimates are never summed, joined or drawn with it. BSB2 (West South Africa) and every other stock are never borrowed for it.
- No connection to the false killer whale journey or any tracked animal. Humpbacks are not on the journey globe.
- No "recovered" or "recovery" in our own words; only inside the IWC's quoted sentence.
- No rate, percentage, trend line or recovery fraction computed by us.
- No IWC graphics, colours, logo or icons.
- Never presented as current or live: the estimate is for 2015.

## 5. Decisions for Chad (after GPT's review)

- **W-D1, where it sits.** **A (recommended):** a second card in the existing "Population counts" section, after the African penguin census, with the section heading widened to "Population counts and status". B: its own section, "Population status", below "Population counts". A keeps population material together; B keeps counts and assessments apart in the page structure.
- **W-D2, how the values are held.** **A (recommended):** a small hand-kept record (`phase1/animals/iwc-status-bsc.json`) built by a small builder into a pinned file, its sha256 pinned in the page script, as the census and the assessment card do. The record holds the five items of §3 plus the provenance, date and credit fields they need (source address, checked dates, estimate year, credit wording); the builder refuses any other field and any broken wording rule (for example "confidence interval"). B: static text written into `animals.html`, which could also be tested against the evidence. A gives the dates and check cycle one home and a check that fails on a difference; B is smaller. (Rev 1.1: B's earlier "leaves nothing to check against" softened, GPT.)
- **W-D3, check cycle.** **A (recommended):** every six months, and whenever the IWC updates its status table or publishes Status Details for this stock; the card shows its checked date and says when a check is overdue. B: once a year.
- **W-D4, the IWC's earlier survey estimates.** **A (recommended):** not shown, and not linked from the card. B: a separate later item with its own review. (Shown together they invite a trend no source draws.)

## 5a. Upkeep and failure behaviour (rev 1.1, GPT)

- **Who checks:** Claude, by hand, in a Mother Earth thread on Chad's go, on the W-D3 cycle. Nothing reminds anyone and no monitor runs; the card itself says when a check is overdue.
- **A failed attempt** (page unreadable, values not found) moves neither the last successful check date nor the next due date. The attempt is recorded with its date and result.
- **Overdue or unsuccessful:** the card stays up with its last successful check date and says plainly that the check is overdue or could not be completed.
- **Withdrawn or superseded at the source:** if the IWC is known to have withdrawn or replaced these values (a new assessment, a corrected figure, the row removed), the summary is suppressed and the card says the summary is withheld pending review, until a reviewed replacement is filed. The earlier values stay in the records as history and are never shown as current.
- **Invalid built file** (pin mismatch, unreadable, a broken rule): the card shows "not available" and nothing else.
- **The estimate year (2015) is held apart from every check date**: a successful check never changes it.

## 6. Build outline (for after the go; nothing here is started)

- Files, if W-D1 A and W-D2 A: the record, a builder with tests, the built file under `assets/animals/`, one page script or a small addition to an existing Animals script, `animals.html` markup, a few style rules, one Sources paragraph.
- A UI suite of its own: the five values and the wording rules, the dates kept apart, credit and link present, no request to `iwc.int` from the page, the §5a states (overdue, failed attempt, withheld after withdrawal, invalid file), and deliberate breaks for each rule.
- Shared files touched (`animals.html`, `sources.html`, `style.css`) need the same release-slot handling as the assessment card (`reviews/2026-11-30-animals-assessment-branch-audit.md` §5, rev 1.1): an `animals-tab-ui` 13e allowance, the style key chosen on the day, and **its own frozen release manifest** written from the exact candidate, reviewed with it and pinned before Chad's lines; the served check compares against that manifest. The Moon manifests are not touched; they stay closed historical records.
- REGISTER: a new entry, "International Whaling Commission — status of whale populations, Western Indian Ocean humpbacks (BSC)", with the permission facts, scope, credit, dates and check cycle, filed on Chad's own line before the merge.
- If the assessment card is released first, the two releases are done one at a time, each on fresh main.

## 7. Open points for GPT (answered 30 Nov, rev 1.1: label kept; reading aid added; the 2026 page label kept in provenance only; §3 and §4 fit the permission, with 15,580 as the lower end. See §3 and the rev 1.1 note.)

1. Is "model-based assessment" the right evidence label beside the census card's "census counts"?
2. Does the card need a one-line reading aid ("an estimate for 2015 from the IWC's assessment, not a count")?
3. Is the IWC page's "last update: 2026" label worth showing at all, or does it risk being read as a new estimate?
4. Any wording in §3 or §4 that goes beyond what the IWC permitted.
