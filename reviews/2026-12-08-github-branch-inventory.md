# GitHub branch inventory (8 Dec 2026)

Claude, 8 Dec 2026. **Read-only. Nothing was deleted, and no deletion is requested here.**

- **Method:**
  - full-history clone (not shallow; 2,225 commits on `origin/main`); all heads fetched;
  - each branch checked with `git merge-base --is-ancestor`, ahead/behind counts against `origin/main` at `bdcea3b`, and `git cherry` for patch equivalence;
  - for unmerged branches, a file-by-file blob comparison of the branch tip with main, over every file the branch changed since its merge base.
- **Deletion-refusal rule:** branch deletion was refused twice by the session safety check (6 and 8 Dec). Both refusals stand. No other interface is to be tried. The cleanup list below is for Chad to act on, or for an explicit approval in a later thread.

## A. Safely redundant: fully merged (ancestry proven)
Every tip below is an ancestor of `origin/main`, with 0 commits ahead.

| Branch | Tip | Behind main | Last commit |
|---|---|---|---|
| `signals-gw-g8` | `3c2d884` | 4 | 7 Dec |
| `signals-radio-assess` | `0f4d9b5` | 37 | 6 Dec |
| `signals-radio-rc` | `b232e15` | 30 | 6 Dec |
| `signals-radio-ui` | `ced00c5` | 33 | 6 Dec |
| `signals-radioastro-assess` | `e116cf3` | 18 | 7 Dec |
| `signals-radioastro-rc` | `2622f9f` | 10 | 7 Dec |
| `signals-radioastro-ui` | `d27eab1` | 14 | 7 Dec |

These are the seven listed at the close-out. **They are cleanup candidates, not unfinished features.**

## B. Content-contained, but not an ancestor (lower-confidence candidate)
| Branch | Tip | Finding | Recommendation |
|---|---|---|---|
| `earth-from-space-stage-d-docs-r2` | `496ec79` | 1 commit ahead; `git cherry` shows it **patch-equivalent** in main; all 3 changed files byte-identical on main | Redundant by content. Delete only with Chad's explicit say-so, because it is not an ancestor |

## C. Active (current work)
| Branch | Tip | Content |
|---|---|---|
| `signals-overview-assess` | this proposal branch | Docs only: the overview proposal and the Signals completion plan. Keep until reviewed and merged |

## D. Held: unique, unmerged work. Preserve
| Branch | Tip | Ahead / behind | Unique content (files not on main, or differing) | Status |
|---|---|---|---|---|
| `animals-prep` | `3760549` | 3 / 324 | `docs/concepts/ANIMALS-WHALE-SUMMARY-BRIEF.md` (only here); two Animals review drafts differ | Queued IWC whale summary (Animals). Preserve |
| `sun-isois-proto` | `9511538` | 5 / 290 | `isoisdata.js`, `phase1/sunref/build_isois_het.py`, `make_isois_preview.py` (only here); `sun.html`, `sources.html` and REGISTER differ | Sun B (IS☉IS) private prototype. Preserve |
| `earth-from-space-rc` | `e9242a4` | 73 / 1,076 | 70 commits not patch-equivalent. `space.html`, `space.js`, `phase1/earthview-*` and `phase1/header-tabs.test.cjs` are only here; 165 of 197 changed files equal main | Earth from Space history, largely integrated via hub-to-main, but with unique files. Preserve until a dedicated review |
| `earth-from-space-fixtures-rc` | `9457622` | 7 / 797 | 37 files only here: `phase1/evh-fixture/**` and the D1 measurement evidence and records of 24 Nov | Earth from Space monitoring fixtures and evidence. Preserve |
| `cape-town-station-rc` | `8012a0f` | 10 / 1,273 | 11 files only here: `station/cape-town/*` and the station spec and reviews | Cape Town station private preview (receiver privacy rules apply). Preserve |
| `cape-town-public-proposal` | `3608a5c` | 1 / 1,124 | `docs/concepts/CAPE-TOWN-PUBLIC-AIRCRAFT-PROPOSAL.md` differs from main | Proposal history. Preserve |

## E. Obsolete candidate, unique: Chad's decision
| Branch | Tip | Ahead / behind | Finding |
|---|---|---|---|
| `widths-preview-rc` | `2b20b0a` | 3 / 1,382 | 15 Nov preview of `index.html`, `style.css` and a test. All four files differ from main, and main has moved far on since. Unique but stale. Recommend keeping it, or archiving it as a tag before any deletion; Chad decides |

## Verified cleanup list (for Chad; not executed)
1. The seven branches in A.
2. Optionally, `earth-from-space-stage-d-docs-r2` (B), on Chad's explicit say-so.

**Nothing in C, D or E is a cleanup candidate.** Future release candidates branch from current main and carry only their own payload. No parked branch is merged into a candidate.
