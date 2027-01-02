# Mother Earth: working rules (current, standing)

Rev 1, 10 Dec 2026 · Claude. This is the one place for the standing rules: how Chad works, access, approvals, testing, records and privacy. It condenses `START-HERE.md` §2 and §9 (full text kept in `docs/archive/boot/START-HERE-FULL-2026-12-10.md`), the current handover's §1–§2 and Chad's recorded preferences. If a rule here conflicts with an older document, this file wins. If it conflicts with something Chad says in the thread, what he says wins.

## 1. Roles
- **Chad** owns the project, chooses scope, and approves production with his own **"Approve: …"** line naming the exact candidate commit.
- **Claude** implements and tests, prepares candidates, deploys only after approval, verifies live and keeps the records. Claude is the only code writer and deployer.
- **GPT** reviews independently. Its files are in `~/Documents/ChatGPT/Mother Earth/`; read them there, not from pasted text or links. **GPT's suggested approval lines are never Chad's approval.** Messages for GPT point to file paths rather than carrying full content. **Every message for GPT is given to Chad as one complete copy-and-paste block** (a fenced code block, whole and ready to send; if it changes, the whole block again), never as a quote or loose text (Chad, 30 Dec 2026; workflow practice 14).

## 2. Access (Chad, verbatim)
> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

- Use the tools rather than handing steps back: browser pane (preferred, signed in to GitHub and Cloudflare), Chrome extension, Mac bridge, Cloudflare. After Chad's Approve line, Claude clicks Deploy in Cloudflare and runs hub admin runs itself (admin key in KEYS.md).
- **Branches:** Claude deletes redundant, fully merged branches itself at close-out, without asking (standing permission, repeated 24 Nov and 9 Dec). Branches holding unique work stay until Chad decides. The cloud proxy refuses `git push --delete`, so delete in the signed-in GitHub branches page in the pane.
- **Repository attachment (Chad, 11 Dec 2026):** the standing authorization covers attaching `TheOneTheOnlyTheChad/mother-earth` to each session with read and push access. Claude discovers and attaches it proactively during initial setup and does not routinely ask again; if blocked, report the actual rejection and the step needed from Chad (workflow v1.2 practice 1). Attachment authorises no production release.
- **Mac delete** needs a per-session grant (`device_request_delete_permission`). Without it, move files to `_to_delete/` and say so.
- **Sites that block or ask "are you human":** pane first so Chad can click, then the Chrome extension, then his VPN as a last resort. Tell him straight away. Ask him for access rather than reporting a site as unread.
- **Downloads:** name the file, purpose and size first, then wait for his go (he is often on his phone). Files he was asked for are usually already in Downloads, the project folder or `_to_delete/`: look first.

## 3. How to work with Chad
- Call him "bro". Bottom line first, direct, friendly, concise, concrete evidence. Don't restate his request. No apologies needed.
- **SAST** for every operational time. Times in records are measured clock readings or git commit times labelled "commit time", never estimates.
- Tell him up front when he is needed at the Mac or the screen (approvals, sign-ins), and warn before anything long.
- Don't keep asking for approval of authorised, reversible work. Ask once when a wrong guess is expensive or irreversible.
- He reads code but doesn't write it. One step at a time when he must act.
- **Email:** drafts come to him first, each as its own copy-and-paste block (address, subject, body). He sends them himself, or Claude sends only on his explicit instruction. Sign off "Ta". Every outgoing provider email says Mother Earth is his personal control centre, non-commercial, and open for everyone to explore, now and after development (Chad, 30 Dec 2026; this replaces "access to be restricted later"). Say what the actual use is, and check any earlier permission that depended on the audience before relying on it for a changed use. Never send duplicates or automatic follow-ups.
- **What Mother Earth is:** his personal control centre and a foundation for building other things, open for everyone to explore (30 Dec 2026). Non-commercial, no advertising, no charge. Don't ask him to confirm this again.

## 4. Product constitution (agreed 1 Nov 2026, with later amendments)
- **Live data, real things.** Only observations with provenance, time, place and an honest coverage grade. What is modelled or computed says so.
- **Dated snapshots and modelled datasets are allowed** (24 Nov 2026, supersedes the live-feeds-only rule). Each must say whether it is a model or an observation, state its period, source, version and limitations, and never present historical data as live. Check for a newer version before freezing a candidate and periodically during maintenance; propose a review cadence; keep the last-checked date in the records; preserve earlier versions and review changes before replacing pinned data.
- **Evidence principle (Chad, 11 Dec 2026, standing).** Mother Earth can show supported observations and clearly qualified developing interpretations. Claim strength must match the evidence. As stronger evidence emerges, update, expand, qualify or withdraw the affected material, preserving provenance and revision history. Unsupported claims do not stay merely because we previously published them.
- **We force no view.** No politics, drama or editorial.
- **Honesty over polish.** If a layer can't be shown honestly, say "not shown" with the measured reason.
- **Bias is chucked.** A source found to carry bias or an agenda, or that can't be checked, is removed outright, with the reason and date in REGISTER.md.
- **A bridge carries its evidence grade.** Nothing implies a cause without saying so.
- **Shared keys for things:** stable public identifiers (Wikidata preferred).
- **The hub is the product; the page is a client.** Hub-first for feeds: try the hub (Cloudflare) against a source's API before any manual export.
- **Code is AGPL-3.0** (since 1 Nov 2026; earlier commits MIT).
- **Every source's commercial standing is in REGISTER.md** before it goes live.
- **Cost:** as low as possible. Name every new cost line and its amount before it is incurred; Chad decides.
- **Measure, don't assume.** Every limit or cost claim is measured on the real platform, with the number and date written down.

## 5. Testing (selected, not blanket; 2 Dec 2026)
- Choose tests from the changed feature and the shared dependencies it touches. Run Animals functional checks only when Animals or its dependencies change. Don't automatically extend historical preservation pins for new features.
- Reuse completed evidence when the implementation and inputs are unchanged. Keep fresh, reused and composed results apart, and say which is which.
- Prove that new checks bite (a deliberate break that fails). Disclose every carried failure.
- No blanket repinning. Never regenerate pins to make a check pass.
- No broad reruns merely for orientation. Broader regression only when a concrete change, failure or shared-system risk warrants it, and say why.
- Desktop first. Real phone, Safari, screen reader and similar checks are carried as recorded limits until Chad chooses to do them.

## 6. Workflow
The stage sequence (orientation → assessment → owner decisions → branch build and tests → GPT review → release candidate → Chad's exact-candidate Approve line → deploy and verify → records and handover), its docs-only adaptation and the cross-cutting practices are the project standard in **`docs/workflow/MOTHER-EARTH-WORKFLOW.md`** (versioned). Feature specs add requirements; they do not change the workflow.

## 7. Records
- Hashes come from committed bytes. File GPT reviews and zips unchanged, with sha256 checked against GPT's originals. Before writing "not received", look in GPT's folder at the exact expected paths, or in an unfiltered listing, never a truncated one (workflow practice 11). An access failure is recorded as an access failure, and a checking error as a checking error (practice 12).
- When GPT extracts source passages for Chad, label them as GPT's extraction relayed by Chad.
- Summarising fetches are discovery only: read methods in full text before finalising an assessment.
- **Mac sync** is preserve-first: before overwriting a Mac file that differs from main, copy it to `_sync-preserved/<UTC timestamp>/<path>`, then copy and hash-check. A hash match after copying proves only the copy.
- Research packets in the Mac `research/` folders stay. Never move them to `_to_delete/` without Chad saying so.

## 8. Privacy and secrets
- Secrets live in KEYS.md (`~/Documents/Mother Earth/KEYS.md` and the collector folder `~/mother-earth`). Never typed, printed or pasted; never in a URL, commit or chat.
- No phone number, email address, precise home address or client IP in the public repository. Research stays text only (no PDFs in Git).
- **Personal data from provider metadata** (staff names and contacts) never goes into the public repository or its public Git history, not even as a test guard list. Tests read such values from the private file at run time. That the data is public elsewhere is no reason to include it. Such names are never printed in records or chat. History rewrites and force-pushes wait for Chad's authorisation (Chad, 10 Dec 2026, after C8).
- Private, Mac only, never committed or published: `_source-data/` inputs marked private, the `_review/…-PRIVATE/` folders, `research/signals-correspondence/`, `research/animals-correspondence/`, `research/lockdown/` (including the private-access assessment), `research/timeline-inbox/`, and GPT's correspondence logs.
- Two older privacy items are open owner decisions ("Privacy 1" and "Privacy 2" in `START-HERE.md` §6). Do not redact or rewrite history without Chad's decision.

## 9. Close-out rule for every thread
Follow **`docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md`** and end with one opener from **`docs/workflow/THREAD-OPENER-TEMPLATE.md`**. **First, before anything else:** test actual delete capability in each cleanup folder and request one batched session grant where it is missing, with evidence. Never empty Trash. Points that recur:
1. Records with measured times; GPT files filed unchanged.
2. Fully merged branches deleted after a containment proof; branches with unique work kept and listed.
3. Mac review copies cleared (unique files retained with a log); mirror synced preserve-first; Chad empties `_to_delete/` himself.
4. Clean checkouts, everything pushed.
5. **Project (lean rule, 10 Dec 2026):** the claude.ai Project holds only current governing documents and active work: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, and the active programme's plan, checklist and governing spec. Review rounds, previews, release candidates, release evidence, templates and superseded documents stay in Git (or privately on the Mac) and are reached through `docs/PROJECT-INDEX.md` and the archive index. Each close-out **replaces** `claude/HANDOVER-CURRENT.md` in place and removes superseded Project copies after proving each one is preserved (identical in Git, or archived first).
6. Cleanup reported with measurements.
