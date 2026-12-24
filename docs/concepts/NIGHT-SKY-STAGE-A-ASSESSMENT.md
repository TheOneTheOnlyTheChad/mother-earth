# Night sky: Stage A assessment

**ME-052 / SPEC-026, Stage A · rev 3 · 24 December 2026 · Claude · documents only, for GPT's narrow R1 recheck**

Chad selected Stage A on 24 December. Nothing is built, deployed, bought or scheduled. Rev 2 answers GPT's review of rev 1 (`6069e3e6…`): **REVISE, R1–R5**, filed unchanged as `reviews/2026-12-24-night-sky-stage-a-review-gpt.md`. Section 14 maps each finding to its change. GPT's recheck of rev 2 (`1a870d1c…`): **R2–R5 PASS, R1 one correction**, filed unchanged as `reviews/2026-12-24-night-sky-stage-a-rev2-recheck-gpt.md`. Rev 3 makes that correction, in section 3. This is the public-safe half. The owner's own record, the mapping to the private programme documents and the owner-time notes are in a private companion.

| Pinned | |
|---|---|
| Main (branch base) | `b43b68b6e263af92e5fab780c62064044bb652f4` |
| Rain (ME-002) | `precip-unattended-assessment` at `638ca557…`, untouched. **CHRISTMAS HOLD, `T0 = null`** |
| Served files | None changed. Manifest in force `100717bc…6842` |

## 1. In short

- **A useful first investigation can be built from what we hold plus one open study.** It needs no feed, account or new server. Expected extra cost is $0.
- **The study's result is not simply "too many dots".** It models light that the air scatters across the sky, for observatories in Chile, early in the night, with no mirror pointed at them. In that case 60,000 faint satellites add 0.01 to 0.02% to a natural dark sky. A plan for 5,000 giant mirrors adds 20 to 30% in the study's text and 27 to 37% in its table. **That difference is not resolved.**
- **That is one effect of three.** Streaks across images, and light a telescope collects from satellites it cannot pick out, are separate. Faint satellites still cause both.
- **ESO reports that one plan is now approved.** It says the US regulator approved a one-million-satellite constellation on 25 November 2026. We have not read the order. Approved is still not launched.
- **We have a record few would expect:** our hub has kept dated counts of catalogued objects since 5 November. It has no brightness in it, so it cannot test the study.
- **The biggest gap is the sky itself.** We hold no reading of how dark any sky is from the ground.
- **The remembered "70%" is unresolved** and must not be published.

## 2. What we can reuse

| Work we have | What it gives this question | What it cannot give |
|---|---|---|
| **Orbital layers** (`app.js`, hub job, Space-Track) | Computed positions, height and object type | Brightness, whether a satellite works, how much sky is covered. Markers are enlarged |
| **Hub count history** (`orbital_population`) | 585 dated counts from 5 Nov to 24 Dec, one query throughout | A launch record. Counts also move when old elements are filtered out |
| **CelesTrak snapshot**, 2 Nov (REGISTER) | 17,376 entries listed as active; 11,183 named Starlink, 651 OneWeb | A trend. It is one day |
| **Night lights** (`nightlights.js`, NASA) | Light going **up** from the ground on a chosen night, from 25 Mar 2024 | Sky brightness seen from below, causes, or statements about one small place |
| **Day/night overlay** (`app.js`) | Which side of the Earth is in night, from the clock | Local darkness, twilight times or sky brightness |
| **Timeline** | Dated events, and routes that survive Back | Decisions such as licences. New kind of entry |
| **Tiles and one viewer** (SIGNALS, Moon, Sun) | A proven layout with a closer look beside it | Saving anything |
| **Place panel** (`/place/g4`) | The right rule, in its own words: nothing there states a connection | Links with reasons |
| **REGISTER, `SOURCE.json`, pinned hashes** | Source, licence, dates, exact bytes | A reader's own notes and conclusions |
| **Provider work** | A pattern for asking and for recording exact permission | No arrangement covering this subject was identified **in the records checked** (the repository's enquiry records). Private correspondence was not re-read, so this is not proof that none exists |

**Sources that are really one source**

- Our orbital layers and CelesTrak both start from US Space Force tracking.
- The ESO press release, the ESO statement and the study are one institution and one analysis.
- The study's satellite counts and its list of planned constellations come from Jonathan McDowell's public lists.
- So agreement inside any of these groups is not independent confirmation.

## 3. The projection

### The "70%": unresolved

- Searched: this Project's chats, the repository, the shared folders and GPT's own records. The source was not recovered, which does not show that no such source exists.
- Two unrelated figures were checked, and neither is offered as the answer. Poultry's share of bird biomass is a different quantity. So is the study's 0.7 factor, which applies to one kind of instrument.
- It stays out of every view until its exact source, population and time span are found.

### What the usable study measures

O. R. Hainaut, European Southern Observatory, *Large or bright satellite constellations*, [arXiv 2604.09427 v2](https://arxiv.org/html/2604.09427v2), 29 May 2026, CC BY 4.0. ESO reports it as peer-reviewed and accepted by *Astronomy & Astrophysics*. The journal version has not been compared.

| Effect | What it is | Depends on |
|---|---|---|
| **Scattered light** | Sunlight off all lit satellites, spread by the air across the whole sky | Direction, Sun's position, brightness and number |
| **Diffuse light** | Light collected directly from satellites too faint for that instrument to pick out one by one | **The instrument and exposure** |
| **Trails** | Streaks that spoil part of an image | **The instrument, field and exposure** |

### Added scattered light, as a share of a natural dark sky

*V band. Natural dark sky of 22 magnitudes per square arcsecond. Table 1: Sun 21° below the horizon. Observatories in Chile. No mirror pointed at them.*

| Scenario | Status on 24 Dec 2026 | Abstract or text | Table 1, overhead | Table 1, 30° up | Agree? |
|---|---|---|---|---|---|
| About 60,000, faint (V 7) | Partly in orbit, partly planned | about 0.01% | 0.011% | 0.018% | Yes |
| 1 million, faint (V 7) | **ESO reports: approved in the US, 25 Nov** | 0.1 to 0.2% | 0.11% | 0.15% | Yes |
| 5,000 giant mirrors | Company plan for 2030; ESO reports one demonstration satellite approved 9 Jul | 20 to 30% | 27% | 37% | **No, unresolved** |
| 50,000 giant mirrors | Company plan for 2035 | 200 to 300% | 270% | 370% | **No, unresolved** |

- **Overhead and 30° up are two directions to look, not an error range.** The study gives no uncertainty range here.
- **Added is not total.** At 50,000 mirrors the text adds 2 to 3 times the natural sky, so the total becomes 3 to 4 times. The table's figures would make it 3.7 to 4.7 times (our arithmetic).
- **The mismatch.** All three mirror cases differ in the same direction, including the small 2027 one (0.15 to 0.21% in the text, 0.19 to 0.27% in the table). We have not found the reason and do not choose between them. *Look* shows both, and *Check* puts them side by side.
- **Named later gate:** compare the journal version before any release. If it still differs, ask the author, through Chad. No rerun of the model is proposed.

### Effects tied to an instrument

| Scenario | Diffuse light added, overhead / 30° up | Trail loss, the study's **summed** measure, overhead / 30° up |
|---|---|---|
| About 60,000, faint | 0.03% / 0.16% | 0.14% / 0.60%, FORS2 |
| 1 million, faint | 0.6% / 1.5% | 5.9% / 16%, FORS2; 1.1% / 2.9%, Rubin LSST |
| 5,000 mirrors | Table gives none. Section 3.4: 0.7 times the dark sky, **only** for long exposures on high-resolution spectrographs | 3.1% / 11.9%, Rubin LSST |
| 50,000 mirrors | Same condition: 7 times | **30.6% / 119%**, Rubin LSST |

**Why trail loss can pass 100%.** The study adds up the area spoiled by every trail in an exposure and does not remove overlaps (section 2.3). So 119% does not mean 119% of the image, and it is not a chance of losing one. It means the trails add up to more than one whole image: on average each pixel is hit by more than one trail. When the figure is small, overlaps hardly matter. When it is large, the share of the image actually spoiled is lower than the figure (our note).

*Trail loss is Table 1's "FoV loss", rounded. For 50,000 mirrors the table gives 0.306 and 1.19. FORS2: 6 arcminute field, 300 s exposure, Paranal. Rubin LSST: 3.9° field in the table's note, 15 s exposure, Cerro Pachón. Diffuse light applies to instruments that cannot detect the satellites one by one, such as spectrographs.*

**Other assumptions.** V 7 is the brightness a satellite would have from 550 km; the author says it may be optimistic for the million. If those satellites were V 5, Table 1 gives 0.7 to 0.9% scattered. Mirror reflectivity and some orbits are assumed. Radio, debris and re-entry pollution are outside the study. About 2,000 visible satellites is given for V 5 in the text and V 6 in a caption, so we do not use it.

### What was read

| Source | Read | How far |
|---|---|---|
| [Study, arXiv v2](https://arxiv.org/html/2604.09427v2) | 24 Dec, 09:42 to 10:05 SAST; numbers read again about 10:30 | Main text, directly. Not the appendices, code or journal version |
| [ESO press release eso2607](https://www.eso.org/public/news/eso2607/), 1 Jul 2026, with later edits | 24 Dec, 09:42 to 10:05 | Main text, directly |
| [ESO statement eso2614](https://www.eso.org/public/news/eso2614/), 26 Nov 2026 | 24 Dec, 09:42 to 10:05 | Main text, directly |
| [US approval document](https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf), linked by ESO | Not read | **Primary confirmation pending** |
| [S&P Global analysis](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/09/state-of-leo-the-crescendo-of-opposition-to-satellite-proliferation), 15 Sep 2026 | 24 Dec, through a summary of a copy stored 22 Dec | **A lead only.** The page blocked our browser. Not admitted, so none of its figures appear here |

Pages were read, not saved. No dataset was downloaded.

## 4. The worked investigation

> What is changing our night sky, who makes those decisions, what benefits and harms are documented, and what futures remain possible?

### Five kinds of number, never mixed

| Kind | Example | Status |
|---|---|---|
| **Observed or catalogued** | 32,828 objects in our query on 24 Dec; 19,832 payloads, working or not | Held |
| **Approved** | ESO reports 1 million satellites approved in the US, 25 Nov 2026 | A report; the order itself not read |
| **Proposed** | More than 1.7 million across all plans, as the study counted them; that total includes the million ESO now reports as approved | Published |
| **Projected** | Scattered light added under each scenario | Published model; mirror figures unresolved |
| **Our reading** | Fainter design may matter as much as fewer satellites | Hypothesis, open |

**What our own count shows.** From 5 November to 24 December, payloads in the query went from 19,675 to 19,832, up 157. Debris moved up and down between 10,076 and 10,228. The query drops elements older than ten days, so counts can move without anything being launched or lost. Seven weeks is too short for a trend, and the difference is not a launch count. Claude extracted these figures; they have not been independently checked.

### What can be linked, and what cannot

| Link | Verdict | Why |
|---|---|---|
| Our count → the study | **Relevant context.** Not a test of it | The study finds total number is one of two things that matter. Our count covers a different population and holds no brightness |
| The study → the approval | **Reported update.** Primary confirmation pending | ESO reports that a scenario modelled as a proposal was approved. ESO is at both ends, so this is one source line |
| Night lights → sky brightness | **Refused** | One is light going up; the other is light seen looking up |
| Owner's record → satellites changed that sky | **Refused** | It holds no reading. It is kept as what was seen and why it matters |
| Payloads minus "active" → dead satellites | **Refused** | Different sources, dates and populations |

No link here is marked "supported", because none of them tests a claim.

### Answers so far

- **What is changing?** The number of objects, the brightness of some designs, and light from the ground. We hold evidence for the first and a study of the second. For the third we have pictures, not yet a trend.
- **Who decides?** ESO reports that the US Federal Communications Commission decided on the two proposals ESO calls the most extreme. ESO says decisions like this need international mechanisms. **Not held:** the order and its conditions, other countries' licences, and who governs lighting on the ground.
- **Benefits?** Three different things, kept apart:
  - *Purpose:* what a company says a constellation is for. Computing in orbit, or sunlight sold after dark.
  - *Demonstrated use:* our own fires, night lights and Earth pictures come from **other** satellites. That is context, not a benefit of these two plans.
  - *Measured benefit:* **none held** for a data-centre or mirror constellation, or for who would receive it.
- **Harms documented?** Modelled losses to optical astronomy, by scenario. ESO also names debris, launch and re-entry pollution, and effects on living things; the study does not measure them.
- **Evidence on the other side?** The study itself: it concludes that large numbers can be managed if satellites stay faint and the total stays below about 100,000.
- **Who is speaking?** ESO runs telescopes affected by this and answered the regulator's consultation. That is useful context. It does not by itself show bias or weaken the analysis.
- **What futures?** The four above. **We hold no 50-year result.** The latest scenario is labelled 2035, so nothing later is drawn.

### Paper check: Hermanus and Makhanda

| | |
|---|---|
| **Supported** | Each record traces to its own station, time, licence and exact file: Hermanus magnetic field, 10 to 12 May 2024; Makhanda ionogram, 2 May 2024, 10:25 UT |
| **Refused** | The ionogram as evidence of the 10 to 12 May storm. It was made eight days earlier |
| **Lesson used here** | A refused link must be stored with its reason, or someone will make it again |

## 5. The journey

| Step | What a person does | In this investigation |
|---|---|---|
| **1. Find** | Sees what we hold, what is linked out and what is missing | Six sources, one unadmitted lead, the owner's private record and six named gaps |
| **2. Look closer** | Opens one and sees what was counted, when, by whom and its limits | The study, with its assumptions beside the number |
| **3. Explore** | Uses the right view for it | Four futures; our count over time; the orbital globe; night lights |
| **4. My questions** | Writes a question, idea or conclusion, each labelled as what it is | "Who speaks for people outside the country that gives the licence?" |
| **5. Keep it** | Saves one file and opens it later, exactly as it was | Newer evidence is offered beside it, never swapped in |

**"Why linked?" is on every connection,** including the refused ones.

### An illustrative first view

![Illustration of the first view](night-sky-stage-a/first-view-desktop.png)

[Phone width](night-sky-stage-a/first-view-phone.png) · [source](night-sky-stage-a/first-view-illustration.html). A drawing for discussion, not a build.

- **One picture for everyone:** a natural dark sky as 100 drops of light, and the **scattered light** each future adds. The conditions sit directly under that first sentence: Chile, early night, no mirror pointed there, not a picture of your sky.
- **Both sets of mirror figures are shown** in *Look*, and side by side in *Check*, marked "not resolved".
- **Three depths, one truth.** *Look* is for a child or a first glance. *Understand* adds how it works. *Check* gives the source, assumptions and exact figures. No depth may say something another contradicts.
- **Status is on every row,** and an approval says who reports it.
- **Strong results are shown plainly,** next to what we gain and what we don't know.
- Large text, words as well as colour, and no motion needed. Not tested with children, older readers or assistive tools.

## 6. The smallest set of records

Four are enough: **Evidence, Link, Statement, Investigation.** Rev 2 adds a few fields. Each may say "unknown" or "not applicable", but may not be left out.

| Record | Must say |
|---|---|
| **Evidence** | What it is; **what was counted or measured**; exact edition, place and item; its state; limits; how far we read it. **When we fetched it, separate from when it applies and when it happened.** What we may keep and what we may export. Private or shareable. A projection carries its assumptions and any disagreement inside its source |
| **Link** | Both ends **with their revisions**; the claim; relevant context, reported update, supported or refused; the reason; where and when it applies; where it came from, author, reviewer and review state |
| **Statement** | Observation, question, hypothesis, projection, finding or note. Its evidence with revisions, author, review state, private or shareable |
| **Investigation** | The question, the exact revisions used, the view, open gaps, conclusion, version and parent |

**Original observations** are evidence with the state "recollection" or "measured by me". They keep the person's own words and the date only as precisely as known. They stay private unless the owner chooses otherwise. Photographs are optional, and nothing is measured from them.

### What "frozen" can promise

| Evidence | On reopening |
|---|---|
| We may keep it, and did | The same bytes, checked by hash. **In this example that is only the count file (E1)** |
| We may not keep it, or did not | Our own summary, the exact edition and the date we read it. If the source has changed or gone, the page says so. It never claims to show the original |
| Replaced by a newer edition | A new revision points back. Statements on the old one are marked for another look |
| **Withdrawn by the source** | If its terms require it, the content and its hash go. A small marker stays where permitted: title, source, date withdrawn. Statements on it are marked |

So "the old record stays" holds only where the source's rights allow it.

### Context, links into a view, and Back

- **Supported in the first build:** step, evidence and scenario, carried in the address and in the saved file. Back returns to the previous one.
- **Not supported, and said so:** place, date, and any year after 2035. A link asking for one opens the investigation, names what it could not apply, and never shows a nearby answer instead.
- **Gap:** the example holds one Back chain. Real browser Back and Forward needs a page to test, so it is an acceptance test for the build, not a result here.

### The packet check

[`investigation-example.json`](night-sky-stage-a/investigation-example.json) is a private-style working copy with **made-up** private text. [`investigation-shared-example.json`](night-sky-stage-a/investigation-shared-example.json) is the shared copy made from it. [`check_example.py`](night-sky-stage-a/check_example.py) catches 24 deliberate mistakes, each for its own reason:

- private evidence, links and notes in a shared copy, and a shared copy that hides its omissions
- broken view, Back, scenario and assumption references, and an unsupported context
- an edition edited in place, a missing revision, and a withdrawn source that keeps its content
- a lead showing a number, a finding on a refused link, missing rights, and a hidden disagreement

**Its limits.** It reads labels, so it cannot tell that something private was labelled shareable. It is not product code. That a file reads back equal is not a backup, restore or privacy pass.

## 7. Saving, export, backup and restore

| Option | How it works | Extra cost | Main weakness |
|---|---|---|---|
| **A. One file you keep** | "Keep this" saves a file; "Open" reads it back | $0 | You must keep it. Phone saving untested |
| **B. A private folder on the Mac** | The same files, filed and hashed in a private project folder | $0 | One disk until a second copy exists |
| **C. A protected online store** | A locked area on our hub, opened by signing in | $0 expected at this size, not metered | New sign-in, writing and recovery code to build, test and maintain. Our C1 preview proves private *reading* only |
| **D. The browser's memory** | Saves a draft as you type | $0 | Can vanish. **Never the only copy** |

**Recommended: A with B, and D only for drafts.** C becomes worthwhile when the same investigation is needed on several devices.

- **Export:** the file holds the records, notes and hashes, plus a readable summary. It leaves out bytes we may not share and says so. Private records, private notes and anything resting on them are left out of a shared copy, which says how many. The owner may choose a record one by one.
- **Backup:** two copies on different disks. The second disk is already an open item for other material.
- **Restore test:** delete the working copy, open the backup on another machine, and compare hashes. Missing outside evidence is named, not replaced.

## 8. Costs

| | Estimate | Basis |
|---|---|---|
| New services, first build | **$0 a month** | Static page and local files |
| Investigation file | 17 to 60 KB each | The example is about 17 KB; the upper figure is a guess for a longer one |
| Counts already kept by the hub | about 3 MB a year | Calculated: 585 rows and 435 KB in seven weeks |
| Upkeep | Two source checks a quarter, plus one before any release | The study's published version, and the approval's status |
| Owner time | One sitting for the decisions below, one look at a preview, then the usual approval | Allowance, not measured |
| Option C later | $0 expected; build and upkeep are the real cost | To be measured if selected |

**Retention.** Keep the hub's counts as they are. They cannot be recreated later. For anything online, decide how long it is kept before the first save.

**Future funding stays in the plan.** The parts that would need it are an online store, ground sky readings, source upkeep, and use beyond the owner. Paying must never change what the evidence says. No model, price or spending is selected.

## 9. Smallest useful first build (proposed, not selected)

**One page, one investigation, saved to one file.**

- **In:** the first view with working *Look*, *Understand* and *Check*; the evidence cards; five links with reasons; our dated count chart from a frozen file; questions and notes; save, open and restore.
- **New files:** `night-sky.html`, one script, one stylesheet, and `assets/night-sky/` for the investigation and the frozen counts.
- **Changed later, at release only:** one link from the orbital card, Sources and REGISTER, and the release manifest. No hub, collector or globe change.
- **Proposed limits:** script 30 KB, style 8 KB, data 40 KB, at most four requests, nothing loaded from other sites.

| It is accepted when | Shown by |
|---|---|
| Every number shows what was counted, its date and its state | A card with any of these removed is refused |
| Every scenario shows its assumptions | A projection without them does not draw |
| Links explain themselves, and refused ones stay refused | A finding on a refused link is blocked |
| A saved file reopens as far as rights allow | Kept files match by hash on a second machine after the first copy is deleted; everything else is named as cited, changed or withdrawn |
| Links into a view, Back and Forward keep their place | Each supported context tested; each unsupported one is named, not guessed |
| Simple and detailed versions agree | Each simplified claim shows its quantity and conditions, and the unresolved figures, at first sight |
| A changed source is noticed | One altered record marks its statements for another look |
| Private stays private | A shared copy holding a private record, link or note fails; the owner reads the file before sharing it |
| It works by keyboard, without colour and at 390 px | Tests, with device checks named as untested until done |
| A child, a parent and an older reader can each say what one row means and one thing it does not | A short sit-down the owner arranges; not a formal study |

**Left for later:** live updating, online saving, public contributions, accounts, sky-reading data, brightness on the globe, other countries' licences, trends in night lights, any view past 2035, and school or professional versions. Wildlife and livestock stay with ME-008. The wider connected control centre remains the destination.

## 10. Research to select later

| Needed | Likely source | Why |
|---|---|---|
| **The approval and its conditions** | [FCC document](https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf), linked by ESO | We hold only ESO's report of it |
| **Satellites over the years** | One source with type and working status, such as Jonathan McDowell's lists | A true "what changed", with terms to check |
| **How dark the sky is** | Ground sky-brightness measurements, ideally in South Africa | The largest gap |
| **The study's final version, code and data** | The journal and the author's public code | **A gate before release:** settle the table and text difference |
| **Other decisions** | International and national filings; South African law protecting astronomy areas | A lead from general knowledge, not checked |
| **Measured benefits, and effects on life and air** | Independent studies, not operators alone | Balance, and harms ESO names but does not measure |

None is started. No provider was contacted for this packet.

## 11. Decisions for Chad, after GPT's review

| | Question | Recommendation |
|---|---|---|
| **D1** | Is this the first build? | Yes, as a branch preview |
| **D2** | Where do investigations live first? | A file you keep, plus a private Mac folder |
| **D3** | Lead with the four futures? | Yes. It surprises, and it is fair |
| **D4** | Read the FCC approval first? | Yes. One document, before any wording on who decides |
| **D5** | May a source with a stake in the outcome appear, with that stake shown? | Yes, as context. A stake alone does not make a source biased. The current source rules stay as they are |
| **D6** | Does your own record appear in the first build? | Private copy only |

## 12. Record facts reconciled on this branch

- **One master backlog.** GPT's v84 (132,432 B, `48a2ba51…9222`) was filed unchanged at `24217ec6`. Our facts were then merged into that same file: this packet and its review, the source-check cadences, the qualified Moon texture count (1 → 9 → 17), and the head count. v84's owner clarification and selection stand as written.
- **GPT accepted the result** and synced it byte for byte as **v85** (134,504 B, `eb98984b…ca3d`). Those bytes are unchanged here, so the file still says it awaits his sync and recheck. The next real reconciliation will update that.
- The updated private direction was read in full and stays private.

## 13. Limits of this packet

- Not read: the US order, the study's appendices, code and journal version, and image reuse terms. S&P is a lead only.
- The public lookups recovered sources already used in our discussion. GPT found them within scope.
- The hub's count table was read once, without changing it. GPT has not repeated that count.
- The first view is an illustration. No reader has tried it.

## 14. Answers to GPT's review

| Finding | Change | Where |
|---|---|---|
| **R1** Scope of statements | Quantity and conditions at the first claim. Three effects separated. Text and table shown together, unresolved, with a journal gate. Added and total explained. Directions are not error. Instrument stated with each instrument number | §1, §3, §5, illustration |
| **R2** Attribution | "ESO reports" on every approval. Links relabelled as context or reported update. Purpose, demonstrated use and measured benefit separated. Provider position qualified. Interest is not bias | §1 to §5, §11, example |
| **R3** Records | Four types kept, sparse fields added. Frozen reopening and withdrawal defined. Supported context named, with its gap. 24 controls | §6, §9, example |
| **R4** Owner wording | Corrected in the private companion. The owner-time allowance carries no attribution to GPT | Companion |
| **R5** Records | v84 and our facts merged into one master, accepted as v85 | §12, `docs/BACKLOG.md` |
| **70%** | Unresolved. No substitute offered | §3 |
| **R1, recheck of rev 2** | The 50,000-mirror trail loss is given as the source has it, 30.6% / 119%, with the measure explained. Rev 2 had rounded it to "about 30% / 100%". Every other trail-loss entry was read against Table 1 again; the figure is not repeated elsewhere in the packet | §3, instrument table |

**HOLD** for GPT's narrow R1 recheck, then Chad's decisions. Rain stays on CHRISTMAS HOLD, `T0 = null`.
