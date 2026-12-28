---
name: fowt-git-health-check
description: Audit FOWT Digest before development or cleanup. Verify Git synchronization, branches, worktrees, stashes, release tags, CI, deployment, Codex skills, and workflow checkpoints.
---

# FOWT Git health check

Use this skill to assess whether a FOWT Digest checkout is ready for new work.
Follow [AGENTS.md](../../../AGENTS.md) and report findings before any cleanup.
Fetch remote references without pruning. Obtain explicit approval before
deleting refs, removing worktrees, switching or synchronizing branches as part
of cleanup, resetting files, or discarding stashes, checkpoints, or ignored data.

## Checkout and branches

1. Record the current branch and commit, staged and unstaged changes, untracked
   files, and stashes. Inspect stash dates and file summaries without applying
   them. Use `git worktree list --porcelain` to enumerate registered checkouts.
2. Run `git fetch --no-prune --no-prune-tags origin` and compare
   `main...origin/main` with `git rev-list --left-right --count`. Use
   `git ls-remote --heads origin` to identify live remote branches and stale
   tracking refs. Enumerate local and remote branches, tracking relationships,
   divergence from upstream and `origin/main`, and worktree assignments.
3. Establish merged status through ancestry. For branches with commits absent
   from `origin/main`, inspect the unique commits, patch-equivalence when
   relevant, and open or merged PRs. Distinguish abandoned branches from
   unfinished work using evidence beyond commit age.
4. Check each linked worktree with `git --no-optional-locks -C <path> status`.
   Inspect untracked and ignored paths and look for in-progress Git operations.
   Use `git worktree prune --dry-run --verbose` to identify stale registrations.
   Record unreadable paths. Build artifacts, local pipeline runs, test evidence,
   and editorial assets can exist outside Git even in a clean checkout.

## Release, deployment, and workflow state

- Use the [changelog](../../../CHANGELOG.md) to identify the current release.
  Verify the local tag type, the live remote tag object and peeled commit, and
  the commit's reachability from `origin/main`. Check the approved release
  commit when recorded. Keep the release tag distinct from the current main tip.
- Check GitHub Actions for the exact fetched `origin/main` SHA and report
  Pipeline validation, Website validation, and Browser smoke. Check Vercel's
  deployment status for the same SHA. When available, verify representative
  public routes separately. Report queued, failed, or inaccessible checks
  accurately. See the [release checklist](../../../docs/RELEASE_WORKFLOW.md).
- Check which repository-scoped skills Codex discovers and enables for this
  checkout, using the picker or the app-server `skills/list` endpoint when
  available. Compare with the [repository inventory](../../../PROJECT_HANDOVER.md#repository-skills)
  and the frontmatter in `.agents/skills/`. If runtime discovery is unavailable,
  describe the result as a filesystem check.
- Inspect review state under Git's common directory, including
  `project-status-review/state.json` if present. Check the original worktree,
  pending tasks, backlog, publication state, and any PR receipt using the
  [review runbook](../../../docs/PROJECT_STATUS_REVIEW.md#checkpoint-and-recovery).
  A published receipt and leftover worktree edits can coexist. Compare the
  affected files with the recorded merge before deciding whether work remains.
  Preserve receipts and do not resume, reconcile, or edit state during a check.

## Report

Summarize the verified baseline and classify findings as **blocking**,
**non-blocking**, or **safe to clean up after approval**. Explain which
findings affect starting new work and which affect only cleanup. Keep unique
commits, stashes, untracked assets, ignored data, and active checkpoint
dependencies in the preservation plan. Recommend the smallest synchronization
and cleanup steps in order, and report any checks that could not be completed.
End with **READY FOR NEW DEVELOPMENT** only when no blocker remains.
