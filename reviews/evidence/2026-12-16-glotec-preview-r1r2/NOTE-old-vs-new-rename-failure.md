# Note on the exploratory rename-failure helper (added 16 Dec, after GPT's rev 2 recheck)

`old_builder_rename_failure.py` is valid only for the reviewed rev 1 builder (`d35429db`), which calls `os.replace` directly:
`reviewed-builder-rename-failure.txt` (that run alone) shows its orphan payload. The helper does **not** test the rev 2 builder:
rev 2 captures `_replace = os.replace` at import, so patching `os.replace` afterwards injects nothing. A rev 2 line exiting 0
appeared only in the Mac packet's `old-vs-new-rename-failure.txt`; it is not recovery evidence. The valid evidence for the
builders' failure handling is `builder_write_controls.py` (rev 2: 10 cases; rev 3: 17 cases, `../2026-12-16-glotec-preview-r2b/`).
