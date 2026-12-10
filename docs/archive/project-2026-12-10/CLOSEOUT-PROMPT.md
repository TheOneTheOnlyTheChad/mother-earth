# CLOSE-OUT AND HANDOVER (Chad's copy-paste prompt for ending a workstream thread)

Saved 30 Nov 2026, after the Moon close-out. Paste the block below at the end of a thread and fill in the last line.

```
CLOSE-OUT AND HANDOVER

Fully close out this workstream and prepare the next-thread handover. Do the work yourself, cleanup included. Tell me up front only what needs me at the Mac, and warn me before anything long.

1. RELEASE RECORD
- Confirm the approved release is live. Record the reviewed, approved, merged and deployed commits (they must match), the served-file check against the reviewed manifest (manifest sha first, then status, bytes and sha per file), the live check after the page settles, the rollback command and the hub version (touched or not).
- List every unresolved finding, verification gap and testing limit as carried, not resolved.

2. RECORDS
- File any outstanding GPT reviews unchanged in reviews/, with sha256 matching the Mac copy.
- Update the checklist (new revision number), STATUS, START-HERE (live line, lessons learned, current handover pointer), HANDOVER, REGISTER and Sources as they apply. Make the revision and commit references agree across every record.
- Update the project memory with anything durable.

3. SAVE AND SYNC
- Recheck main with ls-remote, then commit and push the records (docs only).
- Mirror every changed file to the Mac project folder, preserve-first: old copies go to _sync-preserved/<tag>/ before overwriting. Hash-check after.
- Update the Project copies of the changed docs.

4. CLEANUP: do it, don't hand it to me
- Branches: delete completed or merged branches locally and on GitHub, after confirming each tip is in main on full history (fetch --depth=1000). Use the GitHub branches page in the browser pane if the proxy refuses. Leave branches of other workstreams or with unique work, and list them.
- Mac (Mother Earth folder and Downloads): remove redundant downloads, transfer archives, temporary files and superseded review copies once the retained originals are hash-verified. Prune _sync-preserved of files byte-identical to git and keep the unique ones. Ask once for delete permission on the folders needed. If it's refused, move things to _to_delete/ or the Trash and tell me. Don't empty the Trash.
- Keep source data, checkpoints, provenance and review evidence.
- Project: check space against the limit. Remove superseded handovers and other docs already safe in GitHub yourself, reading each before deleting. Never remove the current handover, checklist or close-out. Report the size before and after.
- Container: remove worktrees and scratch, and leave the working tree clean.
- Report what was cleaned (counts and sizes), what remains and why.

5. ACCESS (carry into the handover verbatim)
You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

6. HANDOVER
Save a detailed handover in reviews/ and as the Project copy claude/HANDOVER-<workstream>.md. It supersedes the previous handover, so remove the previous Project copy (the repo keeps history). Include:
- Roles: Chad owns and approves; Claude implements, tests, deploys only after approval, verifies and keeps records; GPT reviews independently. Plus my talk style.
- Current main, release commits, live state and verification evidence.
- Exact folders, files, branches and review packets to read, in order.
- Decisions made, permissions granted, unresolved findings and testing limits.
- Every checklist item with its status: done, closed, deferred or remaining.
- Access, tools and browser surfaces, and any real blockers.
- Test setup for a fresh container, and suites with known baseline exceptions.
- What was cleaned up and what was kept on purpose.
- The next agreed action and its boundaries.
End with a complete copy-and-paste opening message for the next thread, as one block.

7. SELF-CHECK BEFORE HANDING OVER
Reread the handover against the repo. Every commit, sha, path, revision number and file count must be checked, not recalled. Fix any mismatch, then give me the bottom line, the cleanup report and the opening message.

8. THE NEXT THREAD
It reads in, establishes current main and a clean tree, runs the served-manifest check, checks access, and reports to me when oriented. It must not deploy, download data, run broad tests or start an assessment or feature just because it got a handover. One item at a time, the next only on my go.

Current programme: [e.g. Moon closed and accepted]. Next: [e.g. Sun and Parker, only on my word].
```
