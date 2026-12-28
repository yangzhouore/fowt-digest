---
name: fowt-project-status-review
description: Run a bounded FOWT Digest portfolio status review, inspect public evidence, resume project checks, or publish a validated review batch when explicitly authorized.
---

# Project Status Review

Use the [review runbook](../../../docs/PROJECT_STATUS_REVIEW.md) for mode commands, recovery and publication. Read [AGENTS.md](../../../AGENTS.md) and the existing [FOWT Project Intelligence skill](../fowt-project-intelligence/SKILL.md) before editorial work. Reuse its standards for the six readiness areas, FID, lifecycle, timeline, roles, watchpoints and bilingual copy.

1. Inspect Git status and fetch origin main. Use a clean isolated checkout at the fetched commit. Keep other worktrees intact. Run the helper's plan command. A dry-run ends with the plan. To begin a live, full or single-project review, use start with the corresponding options.
2. Select up to four projects in roughly one hour. Reopen named original sources first. Bring a check forward only for a material new trigger or explicit targeting. Keep facts, inferences, private terms and upcoming events distinct. Keep publication, event, access and review dates separate. Verify regulator decisions separately from developer announcements. After a reasonable directed pass, document unavailable records and named triggers.
3. Checkpoint each source outcome. Successful checks with no material change belong in local state. Append a published review only for a substantively documented assessment. Mark Completed only when one review genuinely satisfies all six findings and five coverage categories with direct public inspection. Preserve prior reviews and ledger entries. Check for existing source IDs and milestones before appending. Maintain Chinese copy for new reader-facing text.
4. Pause at a project checkpoint when the time budget is reached. Resume in the same worktree and reconcile any unrecorded in-scope edits. Close a finished clean batch as no-change. For a changed batch inspect the complete diff, run validation, and verify the selected routes and review presentation in Chromium.
5. Report scope, sources, material changes, unresolved triggers, coverage and validation. With explicit authorization follow the runbook gate, stage only checked files and make one commit. Stop on failed validation, a moved pre-publication base, an incompatible checkpoint or a conflict.
6. Choose only the authorized delivery path. For a direct push verify the remote SHA and use `published`. For PR review push only the dedicated branch, use `create-pr` or the GitHub connector followed by `record-pr`, and report hosted checks. Leave the PR pending for manual merge. After merge use `reconcile-merge --pr NUMBER` in the original worktree. Never edit checkpoint state to close a batch.
