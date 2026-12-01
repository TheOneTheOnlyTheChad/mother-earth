# Mother Earth — independent live check of Sun additions A/C

1 December 2026 · GPT reviewer

**PASS. Temperature, visible-hour highlights and the dated WISPR still are live. No rollback recommended.** The independent served check matched **71/71 files**, and the desktop visual check confirms the image and its explanatory text are readable. The only correction identified here is the B enquiry record.

## Release identity and records

Read the actual release record from GitHub, `reviews/2026-12-01-sun-additions-ac-release-record.md`; the Mac project mirror did not yet contain it. Observed main at `b458855`, after release merge `c9c565a910539006de0768cce1699b747e91ef91` and the records follow-ups.

Independently verified:

- The release merge's complete Git tree equals reviewed candidate `bd81e5453e026dd1b1ee4b0279ef7721687128bf`.
- All 71 served-file Git blobs are unchanged between that merge and observed main. The intervening changed paths are records/evidence only.
- GPT's release recheck and live verifier were filed unchanged. Their SHA256 values match the Mac originals: review `05c6c1c8cc40b31da8e591e801bf84e864990e13d6590d69c3ae3de9700d4a8e`; verifier `dc72771df70175278c7f3a598189cf438c87da9ab213103b5d16cbcfa75bc9f9`.
- The release record quotes Chad's approval naming the reviewed C candidate and page-only scope. GPT did not merge, push or deploy anything during this check.

## Independent live file check

Executed the exact unchanged verifier in Chrome through a temporary localhost report page. The report page only displayed the verifier's output; it did not alter the expected tables. Direct shell access to github.io timed out, so the browser supplied the network route. The temporary tabs and server were closed afterwards.

| Item | Observed result |
|---|---|
| Target | C, candidate `bd81e5453e026dd1b1ee4b0279ef7721687128bf` |
| Reviewed manifest SHA256 | `be759658fbcbeefcd1e37ed9cbcf509d0e6ed383fdf2ae59072934a127cb4692` |
| Start | **1 December 2026, 04:43:26.987 SAST** |
| End | **1 December 2026, 04:43:52.567 SAST** |
| Outcome | **71 checked; 71 matched; no failures** |
| HTTP results | All 71 returned 200 |

Expected bytes and hashes came from the embedded reviewed manifest, never from regenerated live content. This is an independent third successful check in addition to Claude's two recorded passes. The table above preserves GPT's observed run summary; it is not presented as another byte-identical copy of Claude's saved run report.

## Live desktop behaviour and visual inspection

- Opened the live Sun page at **22 December 2024 12:30 UTC**, a supported historical sample. All four chart cursors had no hidden attribute and computed display `inline`, with nonzero selected-hour widths.
- Temperature read **182,754 K** with “published hourly value; temperature’s within-hour support not verified”.
- Scrolling to WISPR loaded the fixed **24 December 2024 11:50:47 UTC** image at 960 × 1024, ready state `1`, URL ownership state `released`.
- Visually inspected the live desktop image and caption in Chrome. Streamers are visible; the north arrow and “Sun (off the edge)” label are legible; the caption carries the date, processing description and NASA/NRL/JHUAPL credit. No screenshot is supplied as a deliverable.
- Advancing the historical position by one real slider step left WISPR's text unchanged. Its fixed date did not follow the selected hour.
- Reference → Recent → Reference worked. Recent showed the actual hub picture, file updated at **04:00 SAST on 1 December**, retrieved at **04:08 SAST**, with its observation-time caveat retained.
- Opened a supported **1 December 2026 00:00 UTC** current-position sample. The drawing said “Predicted position”; all four measurement cursors had the hidden attribute and computed display `none`, no measurement arc remained, and the readout explicitly said historical measurements were not attached to it.
- Read the live hub `/status`: `collector_version` remains **0.6.25**.

This was a bounded desktop Chrome live check. It does not add real-phone, Safari, screen-reader or hardware-graphics validation, a performance measurement, or a new broad regression sweep. Scientific caveats, NRL current-release equivalence and other previously accepted limits remain carried.

## B enquiry: recipient and date resolved from Sent mail

Read the relevant Gmail Sent search results and the replacement message's actual **To, Date and Subject headers**. No email was sent or modified by GPT.

| Message | Recipient | Sent time, SAST | Evidence/status |
|---|---|---|---|
| Original enquiry | `cjjoyce@princeton.edu` | **30 November 2026, 19:36:30** | Sent message plus Chad's supplied “User unknown” bounce: delivery failed |
| Replacement enquiry | `dmccomas@princeton.edu` | **30 November 2026, 22:18:21** | Gmail Sent message headers confirm recipient and time |

Both have the subject “IS☉IS hourly proton data — small chart and derived JSON on a personal site”. The replacement is addressed to Professor David McComas, not to the failed Colin Joyce mailbox, and it was sent on **30 November**, not 1 December. Sent status alone is not proof of destination delivery or permission; this check did not establish whether a reply has since arrived.

**Required records-only correction:** update the release record §5 and any matching STATUS/HANDOVER/enquiry statements to those recipient/date facts, remove the “to be confirmed by Chad” discrepancy, and keep public-use permission unresolved until there is supporting evidence. Chad need not answer the same recipient question again. Do not change the live page or its manifest for this records correction.

B remains outside the A/C release and private. The overall Sun close-out still needs B's disposition; Animals remains next in Chad's agreed sequence. This check recommends no additional product change or rollback.
