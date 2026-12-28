# Development, deployment, and releases

Use the [README](../README.md#local-development) for setup, the
[handover](../PROJECT_HANDOVER.md) for module ownership, and
[Project Status](../PROJECT_STATUS.md) for operational limitations.

## Prepare a release

1. Check the working tree, fetch `origin` and tags, and compare local `main`
   with `origin/main`. Fast-forward a clean local `main` when needed. Create a
   dedicated branch from the verified baseline.
2. Compare the latest release tag with the baseline and review merged PRs.
   Recommend a patch for compatible fixes, a minor for additive capabilities,
   or a major for breaking changes to supported interfaces. Record workflow
   migrations such as renamed skill invocations in the [changelog](../CHANGELOG.md).
   Mark pending notes as unreleased until the release is approved.
3. Run the [repository baseline](../AGENTS.md#validation-baseline) and
   [Chromium smoke](../web/tests/browser/README.md). Check any affected skills
   and focused feature suites. Review the diff, commit and push the branch, and
   open a PR against `main` with scope, version rationale, validation, and
   known operational limits.
4. Verify hosted Pipeline validation, Website validation, and Browser smoke
   against the PR head. Review the Vercel preview when available. Wait for
   explicit release approval before merging or tagging.

## Merge and tag after approval

Merge the accepted PR, fetch `origin/main`, and fast-forward local `main`.
Verify a clean working tree and compare GitHub's recorded PR merge SHA with
the fetched history. If other changes landed, identify the approved merge
commit and review the release scope before tagging. Check the hosted validation
and deployment for the release commit.

After confirming the release version is unused locally and remotely, create
and push an annotated tag on that exact commit. Replace the three placeholders
in these commands with the approved version, annotation, and verified merge SHA.

```powershell
git tag -a <version> <merged-sha> -m "<release annotation>"
git push origin refs/tags/<version>
git ls-remote origin "refs/tags/<version>" "refs/tags/<version>^{}"
```

The peeled remote tag must match the verified merge SHA. Clean up the merged
release branch locally and remotely after confirming the approved changes are
on `main`. Keep historical tags and unrelated branches and worktrees.

## Inspect deployment and maintain published content

Vercel Git integration builds the Next.js project rooted at `web/` and
deploys merged `main`. A Git tag identifies a release commit. Inspect the
deployment's source SHA in Vercel and check the affected public routes.
Track CI and deployment results separately.

- Follow the [website publishing workflow](WEBSITE_PUBLISHING_WORKFLOW.md)
  for weekly content and adapter registration. Weekly publication can proceed
  without a new application release tag.
- Follow the [project status review runbook](PROJECT_STATUS_REVIEW.md) for
  batches and checkpoint reconciliation.
- Follow the [Subscribe runbook](SUBSCRIBE_MVP.md) for Neon, Resend, cron,
  production acceptance, and recovery. Static release validation uses isolated
  tests and committed data.
