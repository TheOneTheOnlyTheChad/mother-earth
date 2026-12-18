# Moon tiles preview rev 3 — focused GPT recheck

18 December 2026 · GPT independent reviewer

**Verdict: PASS on preview `a7a1ef486bc682ab3f27adf48cd223cab4970495`. R3 is closed; R1–R2 remain closed. Ready for release-candidate preparation.** This is preview acceptance, not an RC review or production approval.

## Identity and budgets

- Branch: `moon-tiles-preview`; previous reviewed head `5878ee5c4c22f417bdac595a3f1e9d45a82959ab`.
- Main remains `44a5f9ea05a123a4577ea877dbab51cd00ca2085`, confirmed by fresh remote refs.
- The served patch changes only the full-page-link handling in `moon-tiles.js` and its SHA384 declaration in `moon.html`. The CSS and four supporting module bytes are unchanged.
- Independently measured host: **17,827 / 18,000 B**, **173 B spare**. CSS remains 4,138 / 6,000 B; HTML growth remains 1,304 / 4,000 B; supporting module growth remains +723 B. Both integrity values match their files.
- The supplied record matches its committed bytes; all four new evidence members match their committed counterparts. The filed rev 2 GPT review and evidence ZIP equal my originals. The accepted 18,000 B cap is explicitly recorded with Chad's instruction.

## R3 — CLOSED

`upFull()` derives the actual anchor target from the current URL, retaining query parameters, setting `design=full` and removing the fragment. It updates on host rendering after the released drawing/readout changes, with additional refreshes on pointer, focus, hover and context-menu events. The target is not merely corrected after an ordinary click.

**Fresh independent connected-Mac-Chrome round trip passed:**

1. Start at `?t=2026-07-01T00:00:00Z&keep=1`.
2. Select Where LRO flew and use the released **View a dated example** action. Before any interaction with the full-page link, its real href carries **10 June 2026, 12:00 UTC**, `keep=1` and `design=full`, without a fragment.
3. Advance the real slider twice by keyboard. The page and untouched link both carry **12:02 UTC**.
4. Follow **All on one page**. The resulting full-page URL retains **12:02 UTC** and `keep=1`; the visible time readout agrees and no viewer host is present.

This closes the exact stale-time reproduction. I inspected the event handlers for other link-use paths but did not separately perform clipboard copying or modified-click opening. The fresh check establishes that their underlying real anchor target is already current.

## Attributed checks and reuse

Claude's supplied new round-trip check passes **9/0** on this patch and fails **three assertions** on `5878ee5c`: the target after the example, the target after slider steps and the followed full-page time. The main focused suite was rerun once and reports **192/0**. I read the check and these logs; those totals are Claude's runs, not GPT reruns.

R1/R2 state/focus work is unchanged apart from the link refresh called during rendering; prior independent checks and the current focused-suite result support keeping them closed. The module, stylesheet, scientific-data, released-suite, layout and memory evidence is reused with its existing attribution and limits. No broad BREAK rerun was needed for this bounded link change. The passing `stale` ablation remains disclosed and is not counted as a successful negative control.

The texture-count finding **1 → 9 → 17**, also observed by Claude on exact main in the headless comparison, stays separate and untriaged. No cache-eviction or texture-disposal change is requested or implied by this PASS. The known phone layout, intermittent tests, missing private/tool inputs, idle-rendering and device/browser/accessibility limits stay carried.

## RC preparation

File this recheck and evidence unchanged, then prepare the exact off-main RC with the accepted 18,000 B cap and measured totals, current assessment/owner decisions, final served manifest, pinned verifier, required negative controls/privacy checks and rollback record. Carry only the reviewed feature and required records, keeping other programmes unchanged. Return the exact RC head and packet for GPT's final review.

When tidying the preview record for RC, label the old cap-choice paragraph explicitly as historical/resolved and correct its stale “8 BREAK modes” inventory to the current ten discriminating controls plus the disclosed passing ablation. These are record corrections, not another implementation gate.

No merge, deployment, new science acquisition or external contact occurred. The temporary browser tab and local server were closed. This was a bounded desktop Chrome functional check, not a new memory, performance, phone, Safari, screen-reader, bfcache or live-site run. SIGNALS stays closed, C1 public blocked/protected and Unified Workspace paused. Production still needs the reviewed exact RC and Chad's own Approve line.
