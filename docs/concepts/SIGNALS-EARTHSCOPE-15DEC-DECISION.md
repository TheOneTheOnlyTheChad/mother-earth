# SIGNALS C5/C6: the EarthScope 15 December decision (minimum, for Chad)

10 Dec 2026 · Claude · **docs only. Nothing was downloaded, requested from a data service, or created (no account).** Pages were read directly in the browser pane on 10 Dec, between 06:48:02 and 06:52:06 SAST (clock readings taken before and after the reads). Times SAST.

## 1. The one decision

**Do you want C5 (a second seismic station) and C6 (Earth's normal modes) kept possible without ever needing an EarthScope account?**

- **No, an account later is fine (recommended):** do nothing before 15 Dec. C5 and C6 stay tracked as remaining items. When either is assessed, acquisition uses whichever route is open then: the anonymous AWS open-data bucket (documented on 10 Dec as needing no account), or a free EarthScope account that you create and sign into yourself. Nothing is lost by waiting except possibly that one sign-up.
- **Yes:** give a go before 15 Dec for one bounded anonymous download through EarthScope's service, which needs the station(s) and windows chosen first (§4, option B). That means choosing stations without the usual assessment and GPT review, which the workflow normally puts first.

The rest of this note is the evidence behind that question.

## 2. What EarthScope says now (read 10 Dec)

| Page | What it says |
|---|---|
| Notice of 1 Oct 2026, https://ngf.earthscope.org/news/user-authentication-for-nsf-ngf-data-and-product-downloads | Authentication will be required for **all data and product downloads from 15 Dec 2026**; anyone may register; browsing and metadata searches stay open. |
| User limits, https://docs.earthscope.org/user-limits/ (undated) | Anonymous access to services that allow it (example given: fdsnws-dataselect) is limited to **1 GiB per day per IP**; a free account raises it to 1 TiB; station metadata needs no account. It points bulk users to S3 and describes the sponsored AWS bucket as needing **nothing: free from anywhere, no account**. |
| Open data on AWS, https://docs.earthscope.org/sponsored-open-data (undated) | Bucket `earthscope-geophysical-data` (us-east-2), anonymous access with `--no-sign-request`; networks include **II, IU and GT** (the GSN). Objects hold **all channels of one station for one UTC day**. Licence as declared by the network owner, else CC BY 4.0. |

**Reading:** the notice and the undated docs do not line up exactly. The notice says every download will need authentication from 15 Dec; the limits page still describes anonymous dataselect, and the AWS page still documents anonymous bucket access. **Which anonymous routes survive 15 Dec is not settled by these pages.** A free account works whatever happens. Section 6's rev 2 record had already corrected "any later acquisition needs an account" for the same reason (the AWS route); this note keeps that correction and adds the uncertainty about after 15 Dec.

**Correction to the plan:** plan §2 C5 says that after 15 Dec "acquisition needs a free EarthScope account". That is too strong given the AWS page; it is corrected to "may need" in plan rev 1.32.

## 3. What the released section 6 already has

The released seismic section (II.SUR.00.BHZ, Türkiye M7.8) is built from retained bytes and needs **no account and no network call to EarthScope**. 15 Dec affects only *new* acquisitions (C5, C6).

## 4. Options with sizes (computed, not downloaded)

| Option | Route | What it would fetch | Size | Needs |
|---|---|---|---|---|
| **A (recommended)** | none now | nothing | 0 | nothing before 15 Dec |
| B | anonymous fdsnws-dataselect, **before 15 Dec** | C5: one more GSN BHZ window for the same event (about 80 min); optionally C6: several days of LHZ at one station | C5 about 0.2 MB per station (section 6's 60 min BHZ was 155,648 B; 80 min padded estimated about 0.2 MB). C6 **estimate** about 0.2 MB per station-day (86,400 samples at about 2.2 B/sample, scaled from the BHZ compression; long-period data may compress differently), so about 1 MB for five days | your go this week, plus station and window choices made without an assessment |
| C | AWS anonymous bucket, any time it stays open | whole station-day objects | about 22.6 MB per station-day (II.SUR 2023-037, listed on 2 Dec, not downloaded): C5 about 23 MB; C6 five days about 113 MB per station (estimate from one day) | your download go at the time; larger files |
| D | free EarthScope account, after 15 Dec | exact windows as in B | as B | you create the account and sign in yourself; token use set up when the item starts |

## 5. What stays true whatever you choose

- C5 and C6 stay on the tracked list (plan §9, START-HERE §6) until released or closed or deferred by you.
- No account is created and no download made without your words.
- Sizes are announced again before any download (file, purpose, size).

## Sources
- https://ngf.earthscope.org/news/user-authentication-for-nsf-ngf-data-and-product-downloads (notice dated 1 Oct 2026; read directly 10 Dec)
- https://docs.earthscope.org/user-limits/ (read directly 10 Dec)
- https://docs.earthscope.org/sponsored-open-data (read directly 10 Dec)
- Section 6 record: `docs/concepts/SIGNALS-SECTION6-ASSESSMENT-AND-PROPOSAL.md` rev 2 (§3, retained-file sizes, AWS listing)
