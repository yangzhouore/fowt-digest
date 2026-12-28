# Project status review v1.1

Use [fowt-project-status-review](../.agents/skills/fowt-project-status-review/SKILL.md) for portfolio batches and [fowt-project-intelligence](../.agents/skills/fowt-project-intelligence/SKILL.md) for individual research and editorial assessments. Initial gaps come from the [Phase 1–8 readiness assessment](PROJECT_STATUS_REVIEW_READINESS_2026-12-21.md). The projects and evidence data remain the source of truth for facts and review history.

## Invoke in Codex

Open a checkout containing the [repository skill](../.agents/skills/fowt-project-status-review/SKILL.md). Select the Skill or type its name with the prompt. Start a fresh session in that checkout if the picker has not refreshed.

| Mode | Prompt in Codex |
| --- | --- |
| Incremental | `$fowt-project-status-review Run the default incremental review.` |
| Dry-run | `$fowt-project-status-review Plan a dry-run for Ayre, Buchan, MarramWind and Bellrock.` |
| Full | `$fowt-project-status-review Begin a full portfolio review in resumable batches.` |
| One project | `$fowt-project-status-review Review project marramwind.` |
| Resume | `$fowt-project-status-review Resume the active batch in its audit worktree.` |
| Publish | `$fowt-project-status-review Publish the validated batch to origin/main. I authorize publication.` |
| Pull request | `$fowt-project-status-review Open a PR for this validated batch. Leave it for manual merge.` |
| After merge | `$fowt-project-status-review Reconcile merged PR #87 in its original worktree.` |

These are Codex prompts. The skill name uses the `fowt-` prefix. The helper
command and Git-common-directory checkpoint path retain their original names.

## Plan and record

```powershell
node web/scripts/project-status-review.js plan
node web/scripts/project-status-review.js plan --inventory
node web/scripts/project-status-review.js plan --project ayre-offshore-wind --project buchan-offshore-wind --project marramwind --project bellrock-offshore-wind
node web/scripts/project-status-review.js start --project marramwind
node web/scripts/project-status-review.js start --full
node web/scripts/project-status-review.js start --next
```

`plan` is read-only. `start` requires a clean isolated checkout at freshly fetched `origin/main`. Use `--max 2` for demanding cases or a larger explicit limit when requested. Plans also accept `--today YYYY-MM-DD` for reproducible dry-runs. Full mode retains the unselected canonical IDs. After closing each batch, use `start --next` in a clean checkout based on fetched main.

[The policy](../.agents/skills/fowt-project-status-review/review-policy.json) sets four projects and about 60 minutes. Verified triggers and overdue critical checks come before other open and routine checks. Active milestones are due after 30 days, ongoing development after 75, operating projects after 180, and quiet or closed cases after 365. A verified new trigger can bring a task forward with `--trigger <project-id>/<gap-id>`. Full and explicitly targeted modes can check cases ahead of ordinary cadence.

Inaccessible sources retry after 7, 30 and then 90 days per source. Reuse the same source ID or register URL to keep retry history together. Respect publisher access limits. Record absent future milestones as monitoring triggers and private terms as nonpublic unless disclosed.

```powershell
node web/scripts/project-status-review.js record --gap marramwind/array --source "<source-id-or-public-register>" --result no-change --reference "<document and finding>" --done
node web/scripts/project-status-review.js resume
node web/scripts/project-status-review.js no-change
```

Results are `no-change`, `material`, `unavailable`, `resolved` or `deferred`. Record each directed check and use `--done` on the last one for the gap. A deferred task records why it was closed in the current batch without asserting a source attempt. A no-change check advances the local queue. A published review date requires substantive coverage even when findings are unchanged. Latest review, latest Completed review and last material ledger change are derived separately from the records.

## Checkpoint and recovery

State lives at `<git-common-dir>/project-status-review/state.json`. Git's common directory is shared by linked worktrees and excluded from version control. The helper uses atomic replacement and an exclusive writer lock. The checkpoint records the baseline commit and original worktree, selected projects, pending and completed gaps, source checks, full-review backlog, validation fingerprint and publication state.

Use `resume` in the saved worktree. It checks HEAD and verifies the changed files, selected projects and preservation of historical reviews. Read the diff and reconcile unrecorded in-scope edits. If validation was interrupted, first verify its child processes have exited, then use `reset-validation` and rerun `validate`. If an interrupted state write left a `lock`, check its PID and ensure there is no writer before removing the lock. The previous checkpoint remains authoritative. Keep a stale batch and its diff for explicit reconciliation if the worktree or base cannot be recovered.

## Validation and publication

1. Inspect the complete diff. Keep substantive edits in selected projects' JSON records, evidence and related new Simplified Chinese entries. Use the checkpoint's exact Markdown report path for an optional report. The scope guard rejects unrelated files, removed history and duplicate records. If a valid correction needs a shared dictionary or source edit, stop for separate scope review.
2. Run `node web/scripts/project-status-review.js validate`. It runs the existing pipeline tests, website data and public-evidence validators, website tests, lint, production build, project/browser regressions and Git diff check. Inspect selected project pages for latest outcome/date, six-area findings, history, links and both languages. Log additional browser checks in the report. Validate again after edits.
3. With explicit authorization, fetch main and run `node web/scripts/project-status-review.js publish-check` before staging. Stage exactly the returned files, inspect the staged diff and make one nonempty commit. Run `node web/scripts/project-status-review.js committed` to verify that the commit is a single child of the reviewed base and matches the validated content. Fetch main and repeat `publish-check` immediately before pushing. Stop on failure or a moved base. Close unchanged batches with `no-change`.

### Direct push

Only for authorized direct publication, run `git push origin HEAD:refs/heads/main`. Compare `git ls-remote origin refs/heads/main` with the local commit, fetch main and run `node web/scripts/project-status-review.js published --commit <sha>`. Check hosted CI and deployment where available.

### PR and manual merge

Use the original isolated review worktree on a dedicated branch. After the same validation and commit gates, push only that branch with `git push -u origin HEAD`. Choose one creation method.

- Use the GitHub connector to open a PR against `main`, then run `node web/scripts/project-status-review.js record-pr --pr NUMBER` while it is open.
- With a suitable `GH_TOKEN` or `GITHUB_TOKEN` already in the environment, run `node web/scripts/project-status-review.js create-pr --title "Review project evidence"`. If creation is interrupted, check GitHub for an existing PR before retrying. Use `record-pr` to attach it. Never store tokens in checkpoints.

Check CI and report the PR link. Keep the worktree and branch unchanged. The shared checkpoint stays `pr-pending` and blocks new batches. Use GitHub's **Create a merge commit** with the reviewed base and head. Squash, rebase, extra commits, closed unmerged PRs and changed bases require separate review.

After manual merge, run `node web/scripts/project-status-review.js reconcile-merge --pr NUMBER` in the original review worktree. The helper fetches main, checks GitHub identity and merge status, rechecks validation and project history, and verifies merge parents, tree and reachability. Later commits may advance main if the reviewed paths still match. A failed check leaves state unchanged. Repeating the same successful reconciliation returns the saved receipt. Never use direct publication commands for a pending PR.

The v1.0 migration accepts only batch `2026-12-21-51f93d93` and PR #87 with its exact pinned separate validation receipt, evidence digest, authorized browser-test child and successful GitHub CI run. It preserves the original failed validation. For an older audit checkout invoke the v1.1 script by absolute path from that checkout.
