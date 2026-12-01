# Final candidate test runners (A `752eb0c`, C `bd81e54`)

Filed 1 Dec 2026 at GPT's request (round 2 recheck, A2 note): the exact runner scripts and their summaries for the final candidate runs.

- The **clean-tree guard is in these runners** (line 2: `git status --porcelain --untracked-files=no` must be empty, else "DIRTY TREE: refusing to run"), **not in the individual suite scripts**. GPT has not independently tested that the guard rejects a dirty tree.
- In `rcC`, the WISPR builder test and the six WISPR breaks were appended after the main block. They run in the same invocation, after the guard has passed.
- These scripts used container paths (`/home/claude/...`, `/tmp/sunin`, `/tmp/wispr`, `/mnt/user-data/uploads/...`) and local servers on ports 8899 (A tree) and 8896 (C tree). They are kept as a record, not as a portable runner.
