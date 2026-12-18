# Moon branches: preserved before retirement (18 Dec 2026)

Private recovery archive. `moon-branches-2026-12-18.bundle` is a full-history git bundle (complete, no prerequisites), 178,706,890 B, sha256 `048298daf9b784b1e0ab0f43184658dfef7d00a30b1867e03b626de9051a1041`.

| Branch | Tip | Relation to main |
| --- | --- | --- |
| moon-layout-assessment | 258f1064482fea9214e0f9ecc90baa8653afd7e3 | not an ancestor; 5 commits (assessment rev 1 to rev 2.1 and GPT's filed reviews) |
| moon-tiles-preview | ccb3254503f43e6d0568b4134e00a5ec5e842872 | not an ancestor; 4 commits (preview rev 1 to rev 3 and GPT's filed rechecks) |
| moon-tiles-rc | 455e312299fc4ac0651c914aecf23e4a2782a8ab | ancestor of main (second parent of release merge ea84d311) |

## Restore
```
git init restore && cd restore
git fetch /path/to/moon-branches-2026-12-18.bundle 'refs/heads/*:refs/heads/*'
git fsck --full
# to put a branch back on GitHub:
git push https://github.com/TheOneTheOnlyTheChad/mother-earth moon-tiles-preview
```
Verified before retirement in a fresh repository: three refs at the tips above, `git fsck --full` clean, 2,529 commits, and the 12 Moon commits present (3edc0bcf 718806b8 5d728dd6 ddeead98 258f1064 eac1aea1 5878ee5c a7a1ef48 ccb32545 671d35c0 0f40780d 455e3122).

Not in this archive: the older paused Moon proof `uw-stage2b-moon` (Unified Workspace, kept on GitHub, not retired).
