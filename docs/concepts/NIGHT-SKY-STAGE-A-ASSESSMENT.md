# Night sky: Stage A assessment

**ME-052 / SPEC-026, Stage A · rev 1 · 24 December 2026 · Claude · documents only, for GPT's review**

Chad selected Stage A on 24 December. Nothing is built, deployed, bought or scheduled. This is the public-safe half. The owner's own record, the mapping to the private programme documents and the owner-time notes are in a private companion.

| Pinned | |
|---|---|
| Main (branch base) | `b43b68b6e263af92e5fab780c62064044bb652f4` |
| Rain (ME-002) | `precip-unattended-assessment` at `638ca557…`, untouched. **CHRISTMAS HOLD, `T0 = null`** |
| Served files | None changed. Manifest in force `100717bc…6842` |

## 1. In short

- **A useful first investigation can be built from what we hold plus one open study.** It needs no feed, account or new server. Expected extra cost is $0.
- **The story is different from "too many dots".** In the study, 60,000 faint satellites add almost no light to the sky. A few thousand giant mirrors add a lot. Number, brightness and who decides all matter.
- **One plan is now an approval.** The US regulator approved a one-million-satellite constellation on 25 November 2026. Approved is still not launched.
- **We have a record few would expect:** our hub has kept dated counts of catalogued objects since 5 November.
- **The biggest gap is the sky itself.** We hold no reading of how dark any sky is from the ground.
- **"70%" must not be published as a general figure.** Section 3 says what it probably was.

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
| **Provider work** | A pattern for asking and for recording exact permission | **Nothing for this subject.** The enquiry records we hold were about other data; none asks about sky brightness, satellite brightness or licences |

**Sources that are really one source**

- Our orbital layers and CelesTrak both start from US Space Force tracking.
- The ESO press release, the ESO statement and the study are one institution and one analysis.
- The study's satellite counts and its list of planned constellations come from Jonathan McDowell's public lists.
- So agreement inside any of these groups is not independent confirmation.

## 3. The projection we half-remembered

**What was in the earlier discussion:** two sources, named without links. Both were found again on 24 December by repeating the same two searches. The study's main text was read directly, abstract to conclusions, and so were the two ESO pages. The S&P page blocked our browser and was read only through a summary. Pages were read, not saved; no dataset was downloaded.

**No source we can reach says the sky or the satellite count will rise by 70%.** Two real figures could be behind the memory:

| Candidate | What it says | Why it is not a headline |
|---|---|---|
| **The study, section 3.4** | 5,000 mirror satellites, a company plan for 2030, would add light worth **0.7 times** the natural dark sky | Only for long exposures on high-resolution spectrographs. For light scattered across the sky, the same scenario adds **20 to 30%** |
| **Our own Weight of Life spec** (SPEC-023) | Poultry is roughly **70%** of all bird biomass | A share, not an increase. It belongs to ME-008 |

GPT is asked to check his own conversation for a third candidate. Until then the figure stays unpublished.

**The projection that is usable:** O. R. Hainaut, European Southern Observatory, *Large or bright satellite constellations*, [arXiv 2604.09427 v2](https://arxiv.org/abs/2604.09427), 29 May 2026, CC BY 4.0. ESO says it is peer-reviewed and accepted by *Astronomy & Astrophysics*.

| Scenario | Status on 24 Dec 2026 | Scattered light added | Diffuse light added | Other main effect |
|---|---|---|---|---|
| About 60,000 satellites, faint | Partly in orbit, partly planned | about 0.01 to 0.02% | 0.03 to 0.2% | Under 1% of a telescope image lost |
| 1 million, faint | **Approved in the US, 25 Nov** | 0.1 to 0.2% | 0.6 to 1.5% | 6 to 16% of an image lost; up to 28% at worst times |
| 5,000 giant mirrors | Company plan for 2030; one demonstration satellite approved 9 Jul | 20 to 30% | see the 0.7 above | About 130 as bright as Venus |
| 50,000 giant mirrors | Company plan for 2035 | 200 to 300% | about 7 times | About 1,300 as bright as Venus |

*Percentages are of a natural dark sky. Figures run from overhead to 30° above the horizon.*

**Its assumptions travel with every number:**

- Observatories in Chile, about an hour and a half after sunset.
- "Faint" means too faint for the naked eye. The author says that may be optimistic.
- No mirror points at the observatory. Mirror quality and some orbits are assumed.
- Optical astronomy only. Radio, debris and re-entry pollution are outside it.

**For GPT to weigh:**

- The table and text differ slightly: 27 to 37% against 20 to 30%, and 270 to 370% against 200 to 300%. We use the text and abstract.
- About 2,000 visible satellites is given for one brightness in the text and a fainter one in a figure caption. We do not use it.
- ESO runs telescopes affected by this and answered the regulator's consultation. We say so beside the result.

**A second projection, held back:** S&P Global expects eight operators to grow from 10,859 satellites (March 2026) to 51,699 "in the next few years". That is about 4.8 times. It names no year, and we have not read the full page or its terms.

## 4. The worked investigation

> What is changing our night sky, who makes those decisions, what benefits and harms are documented, and what futures remain possible?

### Five kinds of number, never mixed

| Kind | Example | Status |
|---|---|---|
| **Observed or catalogued** | 32,828 objects in our query on 24 Dec; 19,832 payloads, working or not | Held |
| **Approved** | 1 million satellites, 25 Nov 2026 | Reported by ESO; the order itself not read |
| **Proposed** | More than 1.7 million across all plans, as the study counted them; that total includes the million since approved | Published |
| **Projected** | Light added under each scenario | Published model |
| **Our reading** | Fainter design may matter as much as fewer satellites | Hypothesis, open |

**What our own count shows.** From 5 November to 24 December, payloads in the query went from 19,675 to 19,832, up 157. Debris moved up and down between 10,076 and 10,228. The query drops elements older than ten days, so counts can move without anything being launched or lost. Seven weeks is too short for a trend, and the difference is not a launch count.

### What can be linked, and what cannot

| Link | Verdict | Why |
|---|---|---|
| Our count → the study | **Supported** | The study finds total number is one of two things that matter. We hold no brightness, the other one |
| The study → the approval | **Supported** | The scenario modelled as a proposal was approved later. Same institution at both ends |
| Night lights → sky brightness | **Refused** | One is light going up; the other is light seen looking up |
| Owner's record → satellites changed that sky | **Refused** | One recollection and no reading. It is kept as what was seen and why it matters |
| Payloads minus "active" → dead satellites | **Refused** | Different sources, dates and populations |

### Answers so far

- **What is changing?** The number of objects, the brightness of some designs, and light from the ground. We hold evidence for the first and a study of the second. For the third we have pictures, not yet a trend.
- **Who decides?** For the two proposals ESO calls the most extreme, the US Federal Communications Commission. ESO says decisions like this need international mechanisms. **Not held:** the order and its conditions, other countries' licences, and who governs lighting on the ground.
- **Benefits documented?** Our own layers are proof of some: fires, night lights, Earth pictures. Broadband is described by S&P. **Not held:** measured benefit, or who receives it.
- **Harms documented?** Losses to optical astronomy, by scenario. ESO also names debris, launch and re-entry pollution, and effects on living things; the study does not measure them.
- **Contrary evidence?** The study itself: large numbers can be managed if satellites stay faint and the total stays below about 100,000. Operators have already made some satellites darker.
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
| **1. Find** | Sees what we hold, what is linked out and what is missing | Eight pieces of evidence and five named gaps |
| **2. Look closer** | Opens one and sees what was counted, when, by whom and its limits | The study, with its assumptions beside the number |
| **3. Explore** | Uses the right view for it | Four futures; our count over time; the orbital globe; night lights |
| **4. My questions** | Writes a question, idea or conclusion, each labelled as what it is | "Who speaks for people outside the country that gives the licence?" |
| **5. Keep it** | Saves one file and opens it later, exactly as it was | Newer evidence is offered beside it, never swapped in |

**"Why linked?" is on every connection,** including the refused ones.

### An illustrative first view

![Illustration of the first view](night-sky-stage-a/first-view-desktop.png)

[Phone width](night-sky-stage-a/first-view-phone.png) · [source](night-sky-stage-a/first-view-illustration.html). A drawing for discussion, not a build.

- **One picture for everyone:** the natural sky as 100 drops of light, and what each future adds.
- **Three depths, one truth.** *Look* is for a child or a first glance. *Understand* adds how it works. *Check* gives the source, assumptions and exact figures. No depth may say something another contradicts.
- **Status is on every row:** some up, approved, company plan.
- **Strong results are shown plainly,** next to what we gain and what we don't know.
- Large text, words as well as colour, and no motion needed. Not tested with children, older readers or assistive tools.

## 6. The smallest set of records

Four are enough. A worked example with real content is in [`investigation-example.json`](night-sky-stage-a/investigation-example.json) (8,435 bytes).

| Record | Must say |
|---|---|
| **Evidence** | What it is; **what was counted or measured**; when; source and exact version; its state (observed, catalogued, approved, proposed, modelled, forecast, recollection); limits; how far we read it. A projection must carry its assumptions |
| **Link** | Which two pieces; the claim; supported or refused; the reason; where it stops |
| **Statement** | One of: observation, question, hypothesis, projection, finding. A finding must name its evidence and its review state |
| **Investigation** | The question, the exact records used, the view, open gaps, conclusion, version and parent |

**Original observations** are evidence with the state "recollection" or "measured by me". They keep the person's own words, the date only as precisely as known, and stay private unless the owner chooses otherwise. Photographs are optional. Nothing is measured from them.

**When something changes,** the old record stays and the new one points to it. Statements that relied on it are marked for another look. The 25 November approval is the live example: the study is unchanged, and the scenario's status is not.

`check_example.py` checks the example and catches six deliberate mistakes, including a finding built on a refused link and a private record made public. It checks this packet only; it is not product code.

## 7. Saving, export, backup and restore

| Option | How it works | Extra cost | Main weakness |
|---|---|---|---|
| **A. One file you keep** | "Keep this" saves a file; "Open" reads it back | $0 | You must keep it. Phone saving untested |
| **B. A private folder on the Mac** | The same files, filed and hashed in a private project folder | $0 | One disk until a second copy exists |
| **C. A protected online store** | A locked area on our hub, opened by signing in | $0 expected at this size, not metered | New sign-in, writing and recovery code to build, test and maintain. Our C1 preview proves private *reading* only |
| **D. The browser's memory** | Saves a draft as you type | $0 | Can vanish. **Never the only copy** |

**Recommended: A with B, and D only for drafts.** C becomes worthwhile when the same investigation is needed on several devices.

- **Export:** the file holds the records, notes and hashes, plus a readable summary. It leaves out bytes we may not share and says so. Private records are excluded from a shared copy unless chosen one by one.
- **Backup:** two copies on different disks. The second disk is already an open item for other material.
- **Restore test:** delete the working copy, open the backup on another machine, and compare hashes. Missing outside evidence is named, not replaced.

## 8. Costs

| | Estimate | Basis |
|---|---|---|
| New services, first build | **$0 a month** | Static page and local files |
| Investigation file | 8 to 50 KB each | The example is 8 KB; the upper figure is a guess for a longer one |
| Counts already kept by the hub | about 3 MB a year | Calculated: 585 rows and 435 KB in seven weeks |
| Upkeep | Two source checks a quarter, plus one before any release | The study's published version, and the approval's status |
| Owner time | One sitting for the decisions below, one look at a preview, then the usual approval | Allowance, not measured |
| Option C later | $0 expected; build and upkeep are the real cost | To be measured if selected |

**Retention.** Keep the hub's counts as they are. They cannot be recreated later. For anything online, decide how long it is kept before the first save.

**Future funding stays in the plan.** The parts that would need it are an online store, ground sky readings, source upkeep, and use beyond the owner. Paying must never change what the evidence says. No model, price or spending is selected.

## 9. Smallest useful first build (proposed, not selected)

**One page, one investigation, saved to one file.**

- **In:** the first view with working *Look*, *Understand* and *Check*; eight evidence cards; five links with reasons; our dated count chart from a frozen file; questions and notes; save, open and restore.
- **New files:** `night-sky.html`, one script, one stylesheet, and `assets/night-sky/` for the investigation and the frozen counts.
- **Changed later, at release only:** one link from the orbital card, Sources and REGISTER, and the release manifest. No hub, collector or globe change.
- **Proposed limits:** script 30 KB, style 8 KB, data 40 KB, at most four requests, nothing loaded from other sites.

| It is accepted when | Shown by |
|---|---|
| Every number shows what was counted, its date and its state | A card with any of these removed is refused |
| Every scenario shows its assumptions | A projection without them does not draw |
| Links explain themselves, and refused ones stay refused | A finding on a refused link is blocked |
| A saved file reopens exactly | Hashes match on a second machine after the first copy is deleted |
| A changed source is noticed | One altered record marks its statements for another look |
| Private stays private | A shared copy with a private record in it fails |
| It works by keyboard, without colour and at 390 px | Tests, with device checks named as untested until done |
| A child, a parent and an older reader can each say what one row means and one thing it does not | A short sit-down the owner arranges; not a formal study |

**Left for later:** live updating, online saving, public contributions, accounts, sky-reading data, brightness on the globe, other countries' licences, trends in night lights, any view past 2035, and school or professional versions. Wildlife and livestock stay with ME-008. The wider connected control centre remains the destination.

## 10. Research to select later

| Needed | Likely source | Why |
|---|---|---|
| **The approval and its conditions** | [FCC document](https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf), linked by ESO | We hold only a report of it |
| **Satellites over the years** | One source with type and working status, such as Jonathan McDowell's lists | A true "what changed", with terms to check |
| **How dark the sky is** | Ground sky-brightness measurements, ideally in South Africa | The largest gap |
| **The study's final version, code and data** | The journal and the author's public code | Pin the published numbers |
| **Other decisions** | International and national filings; South African law protecting astronomy areas | A lead from general knowledge, not checked |
| **Measured benefits, and effects on life and air** | Independent studies, not operators alone | Balance, and harms ESO names but does not measure |

None is started. No provider has been contacted.

## 11. Decisions for Chad, after GPT's review

| | Question | Recommendation |
|---|---|---|
| **D1** | Is this the first build? | Yes, as a branch preview |
| **D2** | Where do investigations live first? | A file you keep, plus a private Mac folder |
| **D3** | Lead with the four futures? | Yes. It surprises, and it is fair |
| **D4** | Read the FCC approval first? | Yes. One document, before any wording on who decides |
| **D5** | May disputed or interested sources appear inside an investigation if labelled? | Yes, labelled with their interest. The working rule on bias would need your wording; it is not changed here |
| **D6** | Does your own record appear in the first build? | Private copy only |

## 12. Record facts reconciled on this branch

- **Backlog:** v83 adopted unchanged, then corrected in place. Stage A is recorded as selected. The head count, the adoption note and the leftover "58 fixes" are fixed.
- **Carried into the backlog, not new work:** the organic-soil check cadence, the other yearly and before-rebuild source checks, and the Moon texture count of 1 → 9 → 17.
- **PROJECT-INDEX and START-HERE** now point to the current handover, rain hold, v83 and this packet.
- The rain branch keeps its own copies. Its v83 is now one step behind this branch, so whichever is merged second must take the newer one.

## 13. Limits of this packet

- The S&P page was read as a summary. The FCC order, the study's appendices and code, and image reuse terms were not read.
- Two extra public lookups were made to recover sources already used in our discussion. If that is wider than intended, sections 3 and 4 can be set aside without affecting the rest.
- The hub's count table was read once, without changing it.
- The first view is an illustration. No reader has tried it.

**HOLD** for GPT's review, then Chad's decisions.
