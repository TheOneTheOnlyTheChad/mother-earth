# SIGNALS C5 assessment rev 2.1 — narrow R5 closure

12 December 2026 (SAST). **PASS at assessment level. R5 is closed; R1–R4 remain closed. Chad’s requested batched saves are acceptable.**

## Reviewed identity

- Branch: `signals-c5-assessment`.
- Exact head: `69964c3445b74cb819771d8aa71a1bb3440cf5bf`, independently confirmed on the remote.
- Remote main remains `9cb17b1bd8ba563cc15d6936be70e4741d397068`.
- Assessment: 52,233 B, sha256 `f0e682c5cec9f7241b8cf1a397d2f265347bc0ffc31ec75c02bf2682e4447515`; the Mac and Git copies are byte-identical.
- Prior recheck and ZIP are filed byte-identically to my originals. Original assessment evidence remains byte-identical to the checked rev 1 packet. The revision changes documentation and filed review records only.

## R5 closure and batching decision

Section 5 now requires a durable Mac checkpoint before each request; an in-page `started` state immediately before fetch; a completed outcome, byte count and SHA256 checkpointed before preparing the next request; and an unknown-outcome stop when receipts or state disappear. There is no automatic replacement request. This closes the remaining recovery finding.

The earlier recommendation to verify each kept Mac file before starting the next request was a conservative sequence, not an intrinsic scientific requirement. Chad explicitly requested batched saves. I accept that variation under rev 2.1’s replacement contract:

1. Fetch the three named responses sequentially, retaining their bytes in the original tab. Enforce each body acceptance ceiling, hash it, and durably record the outcome before proceeding.
2. Confirm the deliberate repeat (#3) matches #1, then offer the three retained responses as a save batch. Per-file saving remains the fallback.
3. Hash every saved Mac file against its checkpointed page hash; copy privately and byte-compare before reporting acquisition complete or beginning science checks.
4. A save retry reoffers retained bytes; it must not silently repeat the provider fetch. Inspect partial downloads/Mac files before reoffering saves. If the tab’s bytes are lost, report it: any new fetch needs Chad’s explicit go and a separate record.

This trades some resilience to tab loss for fewer save prompts, within Chad’s stated preference. It does not increase the planned acquisition list or permit automatic refetching. If loss occurs during saving, step 5’s inspection of the tab, download state, Mac files and durable checkpoint governs; a hash receipt proves fetch completion, not successful disk retention.

No further assessment revision is required for batching. D1–D9 are supported as revised, with all planning caps and science checks carried forward. The UI remains unbuilt and untested; an assessment PASS is not implementation certification.

## Next authorized decision

Ready for Chad’s separate acquisition go naming this assessment head and the three requests: padded II.MBAR.00.BHZ waveform ≤1,048,576 B, response XML ≤200,000 B, and one intentional waveform repeat ≤1,048,576 B. Total accepted response-body ceiling **2,297,152 B**, excluding wire overhead. Use Chrome with Chad at the Mac; fetch sequentially and offer saves together as specified.

After acquisition, report strict input, response, timing, crop, clipping and association checks to Chad and GPT before seeking the later website-build go. No build, merge, deployment or provider contact is authorized by this PASS. C1 remains protected and unchanged.

## Scope and evidence

Fresh GPT checks: rev 2→2.1 assessment diff, §5 recovery/save procedure, exact remote heads, Mac/Git assessment identity, filed recheck/ZIP identities, unchanged original evidence and docs-only changed-path list. The two prior nonblocking notes are also corrected: “pre-arrival” wording and separate accounting of retry traffic.

No source waveform/response was requested, no account was used, and no new source reading, TauP computation, UI suite, browser acquisition test, build or live verification was performed. This is a narrow procedural closure; earlier scientific evidence and qualified limits remain as recorded in the preceding reviews.
