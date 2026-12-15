# SIGNALS completion programme: close-out (15 Dec 2026)

15 Dec 2026, started 19:00 SAST (first clock reading of the close-out) · Claude · **records only**. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3. Nothing is released, built, acquired, contacted or deployed by this close-out; **0 of 199 served paths change**.

This closes the SIGNALS completion programme (opened 8 Dec) under Chad's bounded-finish scope decision (`reviews/2026-12-15-signals-bounded-finish-scope-decision.md`, §5: SIGNALS completes when C1 is publicly released or carried as blocked, and C7 radar is released or deferred). C7 radar was released 15 Dec; C1 is now **carried as blocked** on Chad's word below. The master spec (`docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`, GPT rev 1) stays unchanged and the scientific authority. Plan and checklist history are kept as written.

## Chad's instruction (verbatim)
> Confirm C1 is carried as blocked, with its private protection and all public-release gates unchanged. Proceed with the records-only SIGNALS programme close-out under my approved bounded scope. Preserve the delivered, closed, deferred and blocked statuses accurately. Radar cleanup is already complete; handle only any identified remaining programme housekeeping, preserving protected previews and paused UI work. Update the current records, Project copies and handover, then return the close-out summary and hold.
> Raise the XRS recheck on or after 18 December. C1 can return for a separate release decision when its gates clear; it doesn’t hold up other specs. Unified Workspace stays paused.

## 1. Final status of every SIGNALS completion item
Delivered means released on main with Chad's Approve line. Closed and deferred items are **not delivered**.

| Item | Final status | Record |
|---|---|---|
| C0 overview, C17 ionosphere, F1 polish, S12, test debt (T1–T3, X14, Schumann 12, historical gates, sound 1c, Animals separation, overview 0d) | **delivered** (8–12 Dec) | plan §9; checklist |
| C2 §2 band overlays | **delivered** 9 Dec (merge `5d5d293`) | `reviews/2026-12-09-signals-c2-release-record.md` |
| C3 §8 Schumann long-term | **delivered** 10 Dec (`ca35c40`) | `reviews/2026-12-10-signals-c3-release-record.md` |
| C8 §4 soundscape context | **delivered** 10 Dec (`0154dae`) | `reviews/2026-12-10-signals-c8-release-record.md` |
| C13 §11 spectrum reference | **delivered** 11 Dec (`9428727`) | `reviews/2026-12-11-signals-c13-release-record.md` |
| C4 §3 wave directions | **delivered** 11 Dec (`fbafe04`) | `reviews/2026-12-11-signals-c4-release-record.md` |
| C5 §6 second station | **delivered** 12 Dec (`d3f35f3`) | `reviews/2026-12-12-signals-c5-release-record.md` |
| C7 §1 Sentinel-2 | **delivered** 13 Dec (`2dd1f03`) | `reviews/2026-12-13-signals-c7-release-record.md` |
| C6 §6 normal modes | **delivered** 13 Dec (`bf914a9`), verified 14 Dec | `reviews/2026-12-13-signals-c6-release-record.md` |
| C7 radar §1 Sentinel-1A | **delivered** 15 Dec (`99db054c`); live 199/199; GPT post-merge PASS | `reviews/2026-12-15-signals-c7r-release-record.md` |
| **C1 §10 SUVI public** | **carried as blocked** (Chad, this close-out). Protected private preview `504a4ded` on `signals-c1-build` (records head `b1201089`), Worker `mother-earth-c1-preview` `89de899b` behind Cloudflare Access, private R2: **unchanged**. Public-release gates **unchanged**: NOAA/NCEI answer (D4); XRS byte-identity check on or after 18 Dec 2026; public RC; GPT final public review; Chad's public Approve line. Returns as a **separate release decision** when its gates clear; holds up no other spec. No further SUVI downloads, no duplicate email | scope decision §3; plan §9 |
| C16 §8 Schumann amplitude (this product) | **closed by Chad**, not delivered | scope decision §3 |
| C3b §8 modes 2–3 long-term | **closed** (not selected), not delivered | scope decision §3 |
| C9, D6, C11, C12, C14 | **deferred outside the programme**, not delivered (C11 Xeno-canto and C14 MALS routes blocked, recorded) | scope decision §3 |
| C10 Watkins, C15 e-CALLISTO | **blocked backlog**: a reply or access change prompts Chad's decision, not a restart | scope decision §3 |
| V1–V4, G11, F11 | **carried into the control-centre track**, pending, evidence and release gates intact | scope decision §3 |
| §11 receiver capture | **cancelled** | plan §9 |

## 2. Release boundary
Not applicable, because nothing is released here. Last page release stays C7 radar (merge `99db054c4dc866264ea7fe92756d146de25e4e49`, Pages #1440). In force: manifest `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json` (199 paths, 32,862 B, sha256 `8e3d8f28…73f7`) and verifier `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js` (24,986 B, `bc821c13…7175`), both re-hashed this thread; `--check` on a clean export of main `7ff08e3b` gave "equal: 199 paths; added 7, changed 2, removed 0". Rollback `git revert -m 1 99db054c`. Live run not repeated (no served change; evidence reused from 15 Dec 17:30–17:32).

## Checklist (template v1.3)

### 0. Delete capability
- [x] Repository attached with push at setup (this thread, 18:53 SAST); `ls-remote` main `7ff08e3b`; `git push --dry-run` "Everything up-to-date".
- [x] Probes in `~/Documents/Mother Earth` and `~/Downloads` only, 18:53: refused (no grant yet). One batched grant requested naming both; granted. The two probe files removed after the grant. No probe in GPT's folder or `~/mother-earth`.
- [x] Trash not emptied; `_to_delete/` left for Chad.

### 1. Release boundary
- [x] Not applicable (§2 above).

### 2. Records
- [x] No new GPT review in this close-out (none expected; nothing reviewed).
- [x] STATUS entry; plan rev 2.08; checklist rev 205; START-HERE (header, §0, §2, §5, §6.1 O13, §6.2); PROJECT-INDEX; `HANDOVER.md` pointer; new handover `reviews/2026-12-15-signals-handover-programme-closeout.md`.
- [x] Private correspondence untouched and private.

### 3. Branches
- [x] **`signals-scope-decision` `4a5e23f5`**: ancestor of main `7ff08e3b`, 0 commits outside (merged by `99d0fc3e`, parents `bb30b622` and `4a5e23f5`); deleted 19:01 SAST in the GitHub branches page (browser pane). `ls-remote`: 18 branches, none named `signals-scope-decision`. Evidence `reviews/evidence/2026-12-15-signals-programme-closeout/containment.txt`. O13 resolved.
- [x] **Kept (18):** `main`; O3's seven (`animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`); O8's two C13 (`signals-c13-assessment` `45bc9f0a`, `signals-c13-ui` `4ede7af4`; not contained, Chad's decision); O9's two C1 (`signals-c1-assessment` `c20defa8`, `signals-c1-build` `b1201089`; **protected, C1 blocked**); the six paused Unified Workspace branches (`unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb`, `uw-stage2d-earth-draft` `b31991b2`).

### 4. Mac and Downloads
- [x] `_review/`: no SIGNALS working packets remain outside the retained sets. The three private SIGNALS packets (`2026-12-06-signals-iono-ui-preview-PRIVATE`, `…-r1-PRIVATE`, `2026-12-08-signals-screens-PRIVATE`; 36 files, 5,416 KB) are kept on purpose per the 8 Dec close-outs (private ionosphere material; never in the repo) and left as they are. The Unified Workspace packets (`2026-12-14-unified-workspace-*`, `2026-12-15-unified-workspace-stage2c-recheck`) and the Sun packets are untouched.
- [x] Downloads: checked by name for SIGNALS or Mother Earth files only; none to remove. Nothing deleted.
- [x] Private sources kept: `_source-data/signals-*` (including `signals-sentinel1-c7r/`, 17 entries) and the C1 sources.
- [x] Mirror synced preserve-first at the final commit (result in STATUS and the reply).

### 5. Container
- [x] Scratch paths named and removed: `/tmp/me-export` (clean export for `--check`), `/tmp/me-heads.txt`. Nothing else swept. `/tmp/code-sign` present (link to `/opt/env-runner/environment-manager`), untouched.

### 6. Project (lean)
- [x] Ten documents kept; changed ones replaced from Git, each copy hash-equal to Git (result in STATUS and the reply). `claude/HANDOVER-CURRENT.md` replaced in place.

### 7. Handover
- [x] `reviews/2026-12-15-signals-handover-programme-closeout.md`; the opener is in the reply.

## 3. What stays open (carried, not resolved here)
- **C1 public (blocked):** gates as in §1. **Raise the XRS recheck on or after 18 Dec 2026** (raise, don't act).
- **Owner decisions:** O1, O2, O3, O5, O6 (ATAP: only after 15 Jan 2027, drafted to Chad first), O7, O8, O9, O14. O13 resolved here.
- **Unified Workspace (O14):** paused and preserved; resumption is Chad's.
- **Carried, not fixed:** the C4 principal-checkbox reset; the `11fcc552` commit-message slip; `kept-ui`; the swelldir screenshot write.
- **Rechecks:** XRS (above); Digital Earth Africa RTC per REGISTER's C7 radar cadence; EarthScope access rules before any future request; others in START-HERE §6.3.

## 4. Next
None started. **Chad selects the next spec.** The next thread reads in, checks access, reports and HOLDS. Not authorised: any new programme, acquisition, provider contact, infrastructure or UI work, or Unified Workspace resumption.
