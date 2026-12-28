# Website Publishing Workflow

## Purpose

The local publisher connects deterministic pipeline output to the
static Research dataset that the website reads. The pipeline owns Research
production, and committed editions are the site’s source of truth. This local
workflow is separate from [Subscribe delivery](SUBSCRIBE_MVP.md).

## Data Flow

```text
Pipeline Output
  pipeline/data/runs/<run_id>/weekly_digest.json

Website-ready Digest
  web/data/digests/<weekEnd>.json

Website Consumption
  web/data/digest-adapter.ts
  -> Homepage
  -> Weekly Digest
  -> Paper Detail
  -> Archive
```

`weekly_digest.json` is already the website-ready digest contract. Publishing
does not transform, summarise, re-rank, repair, or reinterpret paper data.

## Publishing Command

Run from the repository root:

```powershell
python -m pipeline.website_publisher pipeline\data\runs\<run_id>
```

The publisher:

- reads `pipeline/data/runs/<run_id>/weekly_digest.json`;
- validates that it is an object with a valid `weekEnd`;
- requires `run_summary.json` with the same nonempty `runId`, `success` status,
  explicit `capReached: false`, zero failed/partial query and page counts, and
  no collection errors before writing anything;
- copies it byte-for-byte to `web/data/digests/<weekEnd>.json`;
- refuses to overwrite a different existing digest unless `--overwrite` is
  passed;
- regenerates the explicit digest imports and `digestJsonFiles` registration in
  `web/data/digest-adapter.ts` from the JSON files present under
  `web/data/digests/`.

To intentionally replace an existing edition for the same `weekEnd`:

```powershell
python -m pipeline.website_publisher pipeline\data\runs\<run_id> --overwrite
```

## Publication Workflow Command

Failed, partial, capped, missing, malformed, or mismatched collection summaries
block publication, including with `--overwrite`. This also protects against old
digests generated from unsuccessful runs; older artifacts without complete
diagnostics cannot be published through this command. There is no override for
incomplete collection. Existing committed editions are not rewritten.

The workflow helper runs the accepted local publication workflow from the
repository root:

```powershell
python -m tools.publication_workflow pipeline\data\runs\<run_id>
```

The workflow command:

- publishes the existing run with `pipeline.website_publisher`;
- runs the repository validation commands in order;
- stops at the first failed validation command;
- prints a summary report.

It does not run the pipeline, select a run, commit, push, deploy, schedule
publication, or call external services beyond the local validation commands.

## Validation

After publishing directly with `pipeline.website_publisher`, run:

```powershell
python -m pytest pipeline/tests
cd web
npm.cmd run validate:data
npm.cmd run test:data
npm.cmd run lint
npm.cmd run build
cd ..
git diff --check
git status
```

`validate:data` runs the Research Digest, Engineering Briefing, Projects,
Digital & AI, Project public evidence, Connected Project Context, and Company
Intelligence validators.
Industry guide assertions run when their modules are imported during the build;
their focused Node and browser suites are additional local acceptance checks.
See [Project Status](../PROJECT_STATUS.md#current-validation-baseline) and the
[browser guide](../web/tests/browser/README.md) for coverage. Research validation
checks that every committed digest JSON file is registered by the static adapter
and satisfies the digest guardrails.

## Weekly Content and Project Workflows

The [OpenAlex setup notes](OPENALEX_COLLECTION_READINESS.md#running-a-complete-collection)
cover the API key and collection diagnostics. The
[pipeline architecture](PIPELINE_ARCHITECTURE.md) documents the orchestrator and
local stage contracts.

- Research: use `.agents/skills/fowt-paper/SKILL.md`, collect the exact publication
  window, classify/score/rank with the existing pipeline, and select up to the
  configured limit (weekly workflow: five). Publish the accepted digest. Retain
  or reconstruct the candidate pool separately under
  `web/data/research-candidates/<weekEnd>.json` and register it in
  `web/data/research-candidate-adapter.ts`; the publisher does not do this.
- Engineering: use `.agents/skills/fowt-news/SKILL.md`, discover registry-bounded weekly
  candidates before scoring and diversity-aware selection. Commit source
  records, candidates, diagnostics, and up to five highlights under
  `web/data/briefings/<weekEnd>.json`; register the edition in
  `web/data/engineering-briefing-adapter.ts`. There is no Engineering publisher CLI.
- Project Intelligence: use `.agents/skills/fowt-project-intelligence/SKILL.md` for
  requested project audits/batches in `web/data/projects/projects.json`. Keep
  factual identity, timelines, and relationships separate from optional sourced
  assessment/inferences, FID status, readiness gates, and watchpoints.
  Explicit evidence mappings, source inspections, completed/partial reviews and
  recorded changes live separately in `web/data/projects/public-evidence.json`.
  Project/Engineering links live in `web/data/context/project-engineering-links.json`;
  neither file is generated by the Research publisher.
- Portfolio reviews use [fowt-project-status-review](../.agents/skills/fowt-project-status-review/SKILL.md)
  and its [runbook](PROJECT_STATUS_REVIEW.md) for checkpoints, publication, and
  merge reconciliation. Company timeline updates use
  [fowt-company-intelligence](../.agents/skills/fowt-company-intelligence/SKILL.md)
  and the shared canonical event catalogue.
- Review provenance and selection consistency, run the full baseline, inspect
  the diff, and commit/push/open a PR only when authorized. Merge requires an
  explicit request after acceptance. Vercel Git integration deploys merged main.
  See the [release checklist](RELEASE_WORKFLOW.md) for a versioned release.

Reconstructed pools must be labelled as reconstructions, not original retained
weekly collections. Never pad sparse weeks or fabricate missing evidence.

## Boundaries

The publishing tool is deterministic repository tooling. It does not:

- run the website;
- run the pipeline;
- select a pipeline run;
- fetch new data;
- deploy the website;
- commit or push changes;
- generate editorial text;
- add reader-facing behavior.

The homepage week picker uses the union of registered Engineering and Research
week-end dates, newest first. The latest registered date opens by default. A
week with one track still appears and links to the other track’s archive from
its missing-edition message. `/briefings` also lists the registered dates.
