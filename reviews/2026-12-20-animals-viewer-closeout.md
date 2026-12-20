# Animals viewer close-out and thread close-out (20 Dec 2026)

20 Dec 2026, about 17:14 SAST (clock reading) · Claude. Records only. Checklist from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3. Handover: `reviews/2026-12-20-handover-animals-closeout.md`. Release record: `docs/concepts/ANIMALS-VIEWER-RC.md` §9 (release) and §10 (close-out).

**Chad (20 Dec), verbatim:**
> GPT’s post-release review is PASS at `6d1d495e`. File his review/evidence unchanged and adopt the refreshed master backlog (62,266 B), including ME-014.
> Proceed with the agreed full close-out: records, scoped cleanup, preserve-first Mac mirror sync, Project pointers and handover. Retire only the three Animals branches after final recovery/ancestry checks; keep the other 13.
> Return the final records head, branch inventory, 214-path pin check and synchronization results. Prepare the new-thread opener to read in, check, report and HOLD. No next backlog item is selected.

## 1. What closed
- **Animals viewer (option B; D1(a)–D9(a), D10 revised, D11(a)) released and verified.** An optional host on `animals.html` (`animals-viewer.js` 10,879 B, `animals-viewer.css` 2,002 B, SRI bootstrap +753 B; key `?v=202612201500`): six tiles choose what the inspector shows beside the globe, the study text moves to one reading view, live regions, status and replay keep working; `?design=full` is the released page and the fallback. Journeys, corridor, census, assessment card, sources and data unchanged.
- **Release:** merge `b31b86b7244fa605b5d697ca9da1d25e448818d6` of RC `289449623b4eb2233d18163d241ed58d58690d62` (served candidate `7290e919`), on Chad's line "Approve: 289449623b4eb2233d18163d241ed58d58690d62 — release the Animals viewer with the reviewed served bytes unchanged."; Pages run `50639362191` (16:47:39). Claude's pinned verifier **214/214 with manifest_ok**, every status 200.
- **GPT post-release review: PASS, no rollback** (`reviews/2026-12-20-animals-viewer-post-release-review-gpt.md`). GPT audited the retained 214 rows against the manifest (same order, every path, size and hash) and ran a native Chrome functional smoke 16:57:28–16:58:38 (six tiles, zebra switch to replay-ready, Play/Pause, `?design=full` restored). **Provenance qualification carried:** the retained raw report was rebuilt from the pinned rows plus the run metadata; its hash equals the hash recorded in the page, but GPT did not capture that original in-page hash, so it is not an independently captured raw export.
- **Device smoke:** all deferred by Chad (real-phone touch/rotation, Safari/Firefox, screen reader, physical wheel/trackpad, true browser zoom): **untested, not passed**, in ME-014.
- **Accepted scope closed.** No data, journey, corridor, census or accessibility fix is selected by closing it.

## 2. Filed and adopted (unchanged; sha256 equal to the Mac originals)
| File | Repo path | Bytes | sha256 |
|---|---|---|---|
| GPT post-release review | `reviews/2026-12-20-animals-viewer-post-release-review-gpt.md` | 7,829 | `def3fe91fa3f2b97417677fdfe6adceb1c68a903835a69a0e730c2178f55c281` |
| Its evidence zip (own `SHA256SUMS-GPT.json` 20/20 OK) | `reviews/evidence/2026-12-20-animals-viewer-post-release-review-gpt/ANIMALS-VIEWER-POST-RELEASE-REVIEW-EVIDENCE-2026-12-20.zip` | 89,543 | `0eb1fcacccd89b1ee5decfb99fece95c62113cab8188d0c6a08d738c6538ecd3` |
| GPT master backlog | `docs/BACKLOG.md` | 62,266 | `a29a0d1af71f744c822132cebdf8d0b3371b61ebdcae4bb40213a143883004fb` |

The master records ME-046 released with post-release PASS awaiting this close-out, and ME-014 with Chad's actual Animals deferral (untested). After this close-out nothing is selected (HOLD).

## 3. Branches (recovery-checked, then retired)
Evidence: `reviews/evidence/2026-12-20-animals-closeout/` (`heads-before.txt` 16 heads, `recovery-checks.txt`, `recovery-after.txt`, `heads-after.txt` 13 heads).

| Retired | Old tip | Kept recovery ref | Ancestor | Outside kept |
|---|---|---|---|---|
| `animals-layout-assessment` | `eff29b6b4970872de76ceded0ae2d7a336f74875` | `main` `6d1d495e` | yes | 0 |
| `animals-viewer-preview` | `ead1bb750818c98b88a46b50cbc41829370e0c95` | `main` `6d1d495e` | yes | 0 |
| `animals-viewer-rc` | `289449623b4eb2233d18163d241ed58d58690d62` | `main` `6d1d495e` | yes | 0 |

- Checked from a fresh `git ls-remote` and fetch at 17:09:48 SAST; deleted about 17:10–17:11 SAST on GitHub's branches page in the built-in browser pane (each searched by exact name, single row confirmed, that row's Delete button clicked); re-proven after deletion at 17:11:22: every old tip is still an ancestor of main, with `git show` of each. No bundle needed: all three tips are inside main.
- **Kept:** `animals-prep` (the queued IWC brief, distinct) and every other head. **Observed: 13 heads including main**, every kept head at its pre-retirement sha (13/13). Restore a name with `git push origin <sha>:refs/heads/<name>`.

## 4. Mac and Project
- `_review/` cleanup: `reviews/evidence/2026-12-20-animals-closeout/mac-review-cleanup.md` (212 files, 63,648 KB; 190 Git-identical; 22 unique metadata files retained in `_review/_retained-2026-12-20-animals/`, 22/22 equal; packets moved to `_to_delete/2026-12-20-animals-review-packets/`).
- Governing pointers updated: `START-HERE.md`, `docs/PROJECT-INDEX.md`, `HANDOVER.md` (which still pointed at the Timeline handover; corrected), `STATUS.md`, the new handover.
- Mac mirror and Project copies: synced to final main and hash-checked after the records commit; results are in the close-out reply (a file cannot hold its own commit).

## 5. Carried (unchanged)
- F1–F7 of the Animals layout assessment; the bootstrap comment's word "preview"; the legacy Animals suites' early stops with the host on; tab-ui's existing 13f.
- ME-014: all Animals device/browser smoke untested (with the Tides, Timeline, Sun WP4 and cross-site deferrals).
- C1 public blocked; Sun B / IS☉IS blocked (ME-003); Unified Workspace paused (pause checkpoint on `uw-stage2d-earth`).
- Raise only: the NOAA XRS recheck (due now; C1 gate); the organic-soil check around 25 Dec; ATAP only after 15 Jan 2027, drafted to Chad first.

## 6. HOLD
No next task is selected. The next thread reads in, runs bounded checks, reports and HOLDS.
