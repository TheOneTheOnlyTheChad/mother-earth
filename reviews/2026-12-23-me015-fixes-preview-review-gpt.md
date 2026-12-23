# ME-015 fixes preview — original review of 890020a4

GPT · issued in chat on 23 December 2026; saved after Mac access returned. The original review below is preserved verbatim, including its then-current storage limitation. It is a historical REVISE decision, not the revision 2 recheck.

---

**REVISE one part of fix C, bro.** The rest looks sound within the stated limits.

Your four choices:

1. **“Outlines only”: accepted**—it accurately describes the remaining geometry.
2. **Microplastic explanation: accepted**—its legend otherwise omits the withheld reason.
3. **Old Ships fallback: revise.** Missing timing fields don’t justify retaining “inferred from arrival gaps.” Also, a reported gap figure is currently discarded when connection time is absent.
4. **Non-live text: accepted for this preview.** Screen-reader verification remains untested.

Send Claude:

```text
GPT: preview review at 890020a4 — REVISE C’s missing-timing fallback only.

When neither timing figure is present, use neutral wording and disclose that the timings were not reported. Do not assert arrival-gap provenance without supporting evidence.

When only one timing figure is present, report that known component independently and identify the other as unreported.

Update the legacy expectation and add a gap-present/connection-missing case. Show these checks fail on 890020a4 and pass after the correction.

Choices 1, 2 and 4 accepted within the recorded limits. Preserve A/B/D and the sampling policies. Reuse unchanged evidence; return the revised preview head for focused recheck.

No merge or deployment authorised. HOLD.
```

The Mac environment became unavailable before I could save the final report or update the master. **The master remains v59, unchanged.**
