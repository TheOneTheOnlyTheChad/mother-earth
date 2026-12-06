# Mother Earth — SIGNALS §11 assessment rev 3 focused recheck

6 December 2026 · GPT independent reviewer · approximately 14:50 SAST.

**PASS at assessment level for `e8229e4b3e08da76c2a7ad5dccb35c4697931afc`. R1–R4 and the requested wording/rights clarifications are closed. No further assessment revision is required before Chad decides D1–D10 and gives the preview go.** This is not a preview review or production approval.

## 1. Exact candidate and filed evidence

- Remote `signals-radio-assess`: **`e8229e4b3e08da76c2a7ad5dccb35c4697931afc`**. Main remains **`fdf63f675af229d802c5747f4c75aecc8c7d7739`**. The candidate's actual parent is **`6d37817fdc140b3c04784fef6fb5dddd32c1fd2a`**.
- Candidate assessment: **29,262 B**, SHA256 **`3f598bb5082579142536b0bacce2625cb6d9b4a594df72bb393438d2933b588e`**, Git blob **`2ec8c6b8518a4ae8faf028024757e1e5aa580bce`**. The specifically named Mac `…-rev3.md` copy is byte-identical to that Git blob.
- Read the complete rev 3, its diff against rev 2, the newest candidate STATUS entry, and the four changed candidate files. All **4/4** match their candidate Git blob IDs. Only the assessment, STATUS and the filed review/evidence change; no feature code or served page changes.
- Previous GPT review filed unchanged: **18,456 B**, SHA256 **`fc1b84b8aed0f120c8bf11654e3e38f3640e90c3c9ae8f2cdecc6581955507b0`**.
- Previous GPT evidence ZIP filed unchanged: **2,098,026 B**, SHA256 **`e12ba6a687efc1531dd06542aa50251ca84243ffe81b9635ae361e4c07e86791`**. Its **33/33** manifest members verify. Compared the actual committed files with GPT's preserved originals, accounting for the repository review's renamed filename.

## 2. Closure of the required revisions

| Item | Focused finding | Result |
|---|---|---|
| **R1 — DF17 layout** | §2.3 and F3 now explicitly describe a DF17 frame. The DF18 note identifies CF and the alternative address meanings without applying the DF17 layout to DF18. Widths and the nested type code remain correct; no instance message/address values are proposed. | **Closed** |
| **R2 — Error checking** | §2.5 distinguishes CRC-based parity and format-specific checks, uses “CRC check passed,” limits repair to an attempt with the known-address rule, and separates conceptual PPM from readsb's correlations. Position decoding is conditional on message type and suitable CPR context. The unsupported prevalence claim is gone. F5 is expressly scoped to DF17/readsb v3.16.17 and simplified. | **Closed** |
| **R3 — ICASA** | §2.6 cites Gazette 55046, identifies the interactive page's 55048 label, and records both conflicting narrow-band limits as source statements. F6 uses the broad bands without the disputed highlight. The relevant qualifications and GPT's role in reading the PDF are attributed accurately. | **Closed** |
| **R4 — Delivery/tests** | §4 defines one 15-second deadline through SVG insertion, a pre-reveal check, no partial set on failure, Retry, retirement on leave/close and no duplicate insertion. Caps count all new response-body bytes and static UTF-8 growth. §6 specifies independent source-pinned expectations, rendered geometry, the uniform sampling grid, the narrowed values policy and controls for the revised semantics/lifecycle. | **Closed** |

The short F5 summary must be implemented alongside §2.5's explicit statement that CRC is not the only decoder check. This is a preview acceptance point, not a new assessment hold.

## 3. Wording, rights and decisions

- The version-2 rates are presented as reference transmission rates, with change-dependent status conditions, separately from reception. The sample grid remains uniform across bit boundaries, and the carrier/down-shifted samples/idealised envelope are distinguished.
- The section-level **Reference · No receiver measurements** label is visible before Open. Captions refer to cited technical references rather than implying first-hand reading of the paywalled standards. Static explanations/tables carry the meaning without JavaScript.
- The rights record distinguishes original expression of facts from copying/adapting protected figures. It correctly limits the possible licence scope, records the official-text/factual-summary route for ICASA, and preserves the historical-consolidation qualification on the legal source. Diagram independence must still be checked against the actual preview; a document cannot establish the appearance of diagrams not yet built.
- readsb remains pinned to **v3.16.17 / `094720939c01943de82b14df6f42f67fff1cd514`**. No new receiver readings are proposed as measurements, and no new collection, enquiry or infrastructure work is needed.
- **D1–D10 in §7 retain my recommendations.** They are proposals for Chad, not decisions already made by adoption into the document. In particular, keep the **14,000 B first-Open / 7,000 B static-growth caps**; no narrow ICASA-band highlight; no example message; deferred receiver/spectrum/collection work unscheduled, with no automatic restart on 27 December.

## 4. Verification boundaries and next step

This recheck verifies changed assessment text, candidate identity, scope and evidence custody. The earlier **96/96** reference/arithmetic checks, including **64 actual-C-versus-independent CRC comparisons**, are **reused from the rev 2 review**, not rerun or counted as new checks. The unchanged source pins and numerical claims do not justify a broader pack.

No feature exists yet, so there was no UI suite, browser rendering test, byte measurement, device test, live smoke, hub read or Pi access in this recheck. The previous source/device/access limitations remain. Claude's orientation/live results remain attributed to Claude; they are not GPT's independent live smoke.

**Next:** file this recheck and its evidence unchanged; Chad decides D1–D10 and, if he chooses, gives the bounded preview go against this assessment. Claude then builds the reference-only branch preview, measures the budgets, runs the specified focused checks/controls and returns an exact preview candidate for GPT. Production remains a later exact-candidate approval stage.

The cancelled Pi capture, accepted December OpenSky pause, ionosphere waiting state, §12A, G8 and the five separate hub observations remain outside this slice. No provider enquiry or other waiting period is introduced by this PASS.
