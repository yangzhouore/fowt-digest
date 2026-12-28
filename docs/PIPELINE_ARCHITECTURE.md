# Pipeline Architecture

## Implemented Scope

The local Python pipeline produces deterministic OpenAlex Research Digest data.
It does not use AI classification, scoring, writing, or review. The website
consumes committed static JSON; it never executes the pipeline.

`pipeline/orchestrator.py::run_weekly_pipeline` sequences the existing stages.
It is a Python function, not a scheduler or a publication command. Date windows,
timestamps, and selection limits are explicit inputs. Collection uses OpenAlex
publication dates; historical reconstructions use current upstream metadata and
must be labelled accordingly.

## Stages and Contracts

| Module | Responsibility | Run outputs |
| --- | --- | --- |
| `openalex_query.py`, `openalex_client.py`, `openalex_collector.py` | Build queries, retrieve and retain raw pages and collection diagnostics | `raw_openalex.json`, `run_summary.json` |
| `normaliser.py` | Map successful raw works, reconstruct available abstracts, retain rejection reasons/provenance | `candidates.json`, `normalised.json` |
| `deduplicator.py` | Exact deterministic matching and provenance-preserving merging | `deduplicated_papers.json`, `deduplication_result.json` |
| `relevance_classifier.py` | Keyword-based Relevant / Possibly Relevant / Not Relevant classification | `classified_papers.json`, `classification_result.json` |
| `ranker.py` | Compute `research_selection_score_v1`, rank and select eligible papers | `ranked_papers.json`, `ranking_result.json` |
| `weekly_digest.py` | Copy selected ranked records without rewriting or re-selection | `weekly_digest.json`, `weekly_digest_result.json` |

Outputs are flat files under `pipeline/data/runs/<run_id>/`, managed by
`run_storage.py`. The orchestrator returns stage results without adding new
writing, review, approval, or publication-state artifacts.

The 100-point Research score uses relevance (35), technical specificity (25),
research value (15), venue quality (10), metadata quality (10), and recency (5).
Ranking uses total score descending, relevance classification, publication date
descending, then stable paper ID. Selection excludes Not Relevant records and
respects the configured limit; the weekly skill uses up to five. There is no
journal-impact-factor input, LLM score, or Research diversity balancing.

See the [pipeline data model](PIPELINE_DATA_MODEL.md) for stage shapes and
[selection transparency](SELECTION_TRANSPARENCY.md) for scoring and reconstruction rules.

## Failure Handling

The HTTP client reads `OPENALEX_API_KEY` from the process environment and sends
it as an Authorization bearer header to HTTPS `api.openalex.org` only. The
header is not forwarded on redirects; query URLs and retained collection
diagnostics contain no added key. HTTP 401/403 messages identify key setup as
the next action; these authentication errors are not retried.

Both collection and orchestration accept a positive integer `run_record_limit`
(default 200 raw records, including overlaps between queries). Set an explicit
larger limit for a weekly run; the actual value is recorded as `runRecordLimit`.
The limit is checked after a full page is retained and may be exceeded by that
page. Reaching any configured limit still blocks publication. No unlimited or
publication-override option is provided.

Collection completeness gates orchestration and publication:

| Collection diagnostics | Overall status | Publishable |
| --- | --- | --- |
| `success`, uncapped, no failed/partial queries or pages | `completed` after all stages | Yes |
| `failed` | `failed` | No |
| `partial_success`, including the run record cap | `partial_success` | No |

The orchestrator returns an explicit `publishable` boolean. Non-complete runs
retain raw pages and `run_summary.json`, stop before normalization, and return
null `weeklyDigest` and `weeklyDigestResult` with only the collection stage.
The cap remains available for diagnostic runs but has no publication override.
A complete collection with zero results is valid; a malformed response without
a results array is a failed page, not an empty successful response. Completeness
uses collector diagnostics, not record count.

Collection records failed requests/pages and retries transient failures. The
normaliser reads successful pages and records rejected candidates/metadata with
raw provenance. Downstream stages reject malformed contracts rather than
silently repairing them. Local JSON writes use atomic replacement; multi-output
stages retain rollback handling where implemented. Check collection diagnostics
and coverage before accepting an edition; a completed run does not establish
complete global research coverage.

## Publication Boundary

`python -m pipeline.website_publisher pipeline\data\runs\<run_id>` copies an
existing digest byte-for-byte and refreshes explicit digest registration. A
different existing edition requires `--overwrite` to replace it.

`python -m tools.publication_workflow pipeline\data\runs\<run_id>` publishes
that existing digest and runs the accepted validation baseline, stopping on the
first failure. Neither command collects new papers, approves content, commits,
pushes, schedules, or deploys. Approval is a repository review process, not an
implemented per-record approval state machine.

Research candidate pools and their adapter registration are separate reviewed
static artifacts. The publisher leaves these artifacts to the separate review
workflow. See the [publishing guide](WEBSITE_PUBLISHING_WORKFLOW.md).

## Repository Responsibilities

- `pipeline/`: deterministic Research data production and tests.
- `tools/`: local publication/validation helper.
- `web/`: committed intelligence, adapters, validators, Next.js presentation,
  and the isolated Subscribe subsystem.
- `.agents/skills/`: repository procedures, indexed in the [handover](../PROJECT_HANDOVER.md#repository-skills).
- [CI](../.github/workflows/ci.yml): pipeline tests, website validation and build,
  Chromium smoke, and whitespace checks for PRs and pushes to `main`. Manual
  dispatch is supported.

Engineering Briefing, Industry, Projects/Project Intelligence, Company
Intelligence, and Digital & AI use curated website datasets. Engineering has
its own deterministic selection helper and source registry.
Project Intelligence separates source-backed facts from editorial inferences,
FID status, qualitative readiness gates, and watchpoints. Methodology explains
these distinctions. English/Simplified Chinese interface state and Light/Dark
theme remain local presentation concerns; source records are not rewritten.

Vercel Git integration deploys committed `main`. Global Search derives its
index from committed intelligence and ranks in the browser. Subscribe alone uses
server-side persistence, email, and scheduling. Its Vercel Cron invokes delivery
from committed data. Research collection and publication remain local. See the
[Subscribe runbook](SUBSCRIBE_MVP.md) for setup and production acceptance.

The [historical data-model design](archive/PIPELINE_DATA_MODEL_DESIGN.md)
records proposed AI editorial stages. The current pipeline ends at deterministic
digest assembly before local publication and repository review.
