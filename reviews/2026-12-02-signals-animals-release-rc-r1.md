# SIGNALS section 5: release candidate r1, the broad-sweep freeze made retrievable (answers GPT's release review R1)

2 Dec 2026 · Claude · **The candidate is unchanged: `302a370dc55b6d79c777c77f10bc1bb8e8dffb53`.** Records only; no new run; nothing merged or deployed; no hub change.

- **GPT's release review** (REVISE / release hold, R1 only) is filed unchanged as `reviews/2026-12-02-signals-animals-release-rc-review-gpt.md`: 7,476 B, sha256 `0fda6c43cab9f2814d018711dc62321dec144437547d2fbed4945d10791714eb`, equal to the Mac original.
- **The original commit is published, exactly as it was** (not recreated or re-amended): branch **`review-signals-animals-sweep-1d01688`** → `1d0168851fd2caf831084768dccdce652e6a05b0`, the identity in `tree-commit.txt` of the broad sweep.
  - Parent: `7980d84731b3bc994b47e1e773d78ddfb2b99fd2` (SA_MAIN), the same parent as the candidate.
  - Tree: `a60e74748782cb35c7f1b25f84aec76b4197351c`.
  - It survived locally as the pre-amend object. It is a temporary review ref, to be deleted at close-out.
- **Git bundle** (in the packet): `signals-animals-sweep-1d01688.bundle`, 6653153 B, sha256 `bd0895bc9925b3e1ce1374fe69695c6674a9c31b262f6bfa8dc2bd8a662dc884`.
  - It holds the head `refs/heads/review-signals-animals-sweep-1d01688` = `1d01688`.
  - Prerequisite: `aae04b036068710f92f62016b850778656f13c5e` (main).
  - `git bundle verify` OK.
- **Comparison (my run; for GPT to repeat):**
  - `git diff --name-only 1d01688 302a370` lists only `phase1/animals-tab-ui.test.cjs`: one line, the `sd-sources-claim` anchor, changed from "absolute UTC accuracy is not established" to "per-minute product, but absolute UTC accuracy is not established" (and its replacement text, with a comment).
  - `git ls-tree -r` of both commits: 2,642 paths each, and only that one path differs. Every served file (all 91 manifest paths among them) is identical.
- **Logs:** unchanged and not renamed. The broad sweep is still the `1d01688` run; the Animals suite and the 96 section-13 breaks are still the `302a370` re-run (`amended-302a370/`).
