# FOWT Research Digest Agent Rules

## Default Reading Order

For normal milestone work, read only:

1. `AGENTS.md`
2. `START_HERE.md`
3. `PROJECT_STATUS.md`
4. the current milestone document, if one exists

Open other reference documents only when the task requires them. Do not read
`docs/archive/` unless historical context is specifically requested or needed to
resolve an ambiguity. Current milestone scope and current status override older
historical notes.

Use the [repository skill inventory](PROJECT_HANDOVER.md#repository-skills) to
choose a workflow. Open Codex in the relevant checkout so it discovers the
seven skills under `.agents/skills/`.

For UI or visual work, read [Design System v1.7](docs/DESIGN_SYSTEM_V1_7.md)
before changing presentation.
For FOWT Digest frontend design, implementation, or visual review, also read
the [FOWT Digest UI skill](.agents/skills/fowt-digest-ui/SKILL.md).

## Project Boundary

- `pipeline/` owns deterministic Research data production and runs locally.
- Keep collection, scoring, and publication in local workflows. The website
  must not generate editorial content at runtime.
- `web/` presents committed intelligence. Keep Engineering's sources and
  selection independent of Research. Preserve curated datasets, canonical
  identities, reviewed relationships, and original source attribution.
- Separate confirmed Project facts from editorial inferences, FID status,
  readiness gates, and watchpoints. Methodology explains evidence and selection
  boundaries. Language switching changes presentation only.
- Global Search derives its index from committed records and ranks matches
  deterministically in the browser.
- Subscribe alone uses server-side persistence, email, and weekly scheduling.
  It reads committed intelligence for delivery. See the
  [Subscribe runbook](docs/SUBSCRIBE_MVP.md).

Do not add backend services, databases, CMS, API routes, schedulers, AI writing,
semantic search, deployment automation, or new pipeline stages unless an
accepted milestone explicitly scopes them.

## Working Rules

Before changing files:

- inspect `git status`;
- start from the expected branch and create a feature/chore branch when asked;
- read the relevant source files and reference docs for the task;
- define the requested outcome, assumptions, tradeoffs, plan, and success
  criteria when implementation work begins.

While changing files:

- make the smallest change that satisfies the accepted scope;
- touch only files required by the task;
- preserve existing architecture, visual language, and data contracts;
- do not refactor, reformat, or clean unrelated code;
- do not invent paper metadata, research findings, engineering claims,
  summaries, limitations, scores, or editorial analysis;
- keep source facts traceable to accepted source records.

After changing files:

- run the relevant accepted validation baseline;
- inspect `git diff` and `git status`;
- report what changed, what was verified, and any remaining risk;
- commit only when explicitly requested.

## Validation Baseline

Full accepted validation is:

```powershell
python -m pytest pipeline/tests
cd web
npm.cmd run validate:data
npm.cmd run test:data
npm.cmd run lint
npm.cmd run build
cd ..
git diff --check
```

Use narrower checks only when the task explicitly does not affect the full
surface, and state what was not run.

For release acceptance, also run the [shared Chromium smoke suite](web/tests/browser/README.md)
after the build and verify hosted CI for the exact PR head. Run the focused
country-guide suite when touching guide behavior. For skill changes, verify
discovery in the updated checkout and exercise any affected helper.

## Git Discipline

Never work directly on `main` for feature or maintenance work unless the user
explicitly asks. Do not revert user changes. Do not use destructive git commands
unless explicitly requested and approved. Merge to `main` only after acceptance
passes and the user requests the merge.
Follow the [release checklist](docs/RELEASE_WORKFLOW.md) for version selection,
approval, annotated tags, and branch cleanup.
