# Changelog

This log records repository releases. Edition-specific coverage and provenance
are recorded in [weekly publication records](docs/weekly/). The
[Git tag history](https://github.com/yangzhouore/fowt-digest/tags) identifies
earlier release commits.

## Unreleased

Proposed version **v1.8.0**. Since v1.7.1, the manual portfolio review workflow
has added planning, checkpointed batches, and guarded PR publication with
post-merge reconciliation. That additive capability warrants a minor release.
The release also changes two Codex invocation names. Saved prompts using those
names need the updates below.

- Portfolio review supports incremental, targeted, and resumable full reviews.
  Reviewed updates to the project evidence catalogue preserve prior review and
  change history. [Review runbook](docs/PROJECT_STATUS_REVIEW.md)
- Engineering and Research editions are registered for December 13, 20, and
  27. See each edition record for coverage and candidate provenance.
  [December 13](docs/weekly/2026-12-13.md),
  [December 20](docs/weekly/2026-12-20.md),
  [December 27](docs/weekly/2026-12-27.md)
- All seven Codex skills use the `fowt-` prefix under `.agents/skills/`.
  Update saved invocations from `$company-intelligence` to
  `$fowt-company-intelligence` and from `$project-status-review` to
  `$fowt-project-status-review`. The portfolio review CLI and its checkpoint
  location stay compatible. [Skill inventory](PROJECT_HANDOVER.md#repository-skills)
- Onboarding, data contracts, publishing, and release instructions reflect
  the current implementation. [Start Here](START_HERE.md)

## v1.7.1

Published the December 6 Engineering and Research edition.
[Tagged source](https://github.com/yangzhouore/fowt-digest/tree/v1.7.1)

## v1.7.0

Introduced the weekly briefing, archive, and site-wide search release baseline.
[Tagged source](https://github.com/yangzhouore/fowt-digest/tree/v1.7.0)
