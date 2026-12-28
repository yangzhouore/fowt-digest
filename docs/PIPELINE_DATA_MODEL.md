# Research Pipeline Data Model

Research uses local JSON run artifacts and a small committed website contract.
See the [pipeline architecture](PIPELINE_ARCHITECTURE.md) for execution order,
collection failure handling, and publication commands.

## Local run artifacts

Each run stores files under `pipeline/data/runs/<run_id>/`. Keep the run ID,
source identifiers, and provenance together when tracing a paper. Downstream
contracts are validated by the stage modules and [pipeline tests](../pipeline/tests/).

| Artifact | Implemented contract |
| --- | --- |
| `raw_openalex.json` | Query and page wrappers retain raw responses. Candidate provenance identifies the query, page, and result position. |
| `run_summary.json` | Collection status, record budget and cap, query/page outcomes, and errors. The collector and publisher both use collection diagnostics as a completeness gate. |
| `candidates.json`, `normalised.json` | Candidates carry source IDs, query details, and raw indexes. Normalised papers carry stable `paperId`, `candidateIds`, `sourceIdentifiers`, metadata, and `rawSources`. Rejections retain reasons and provenance. |
| `deduplicated_papers.json`, `deduplication_result.json` | Canonical records merge source references and candidate IDs. The result retains duplicate groups and merge evidence. Matching uses DOI, OpenAlex ID, and exact normalised title plus publication date where available. |
| `classified_papers.json`, `classification_result.json` | Records gain deterministic relevance classification, reason, and evidence basis. The result records classification counts. |
| `ranked_papers.json`, `ranking_result.json` | Records gain `selectionScore`, `rank`, and `selected`. The result records the score model, counts, and selection limit. |
| `weekly_digest.json`, `weekly_digest_result.json` | Assembly emits the selected ranked records in order and a separate summary of input and selected counts. |

See the [normaliser](../pipeline/normaliser.py), [deduplicator](../pipeline/deduplicator.py),
[classifier](../pipeline/relevance_classifier.py), [ranker](../pipeline/ranker.py),
and [digest assembly](../pipeline/weekly_digest.py) for exact field shapes.

## Committed website records

- The digest envelope has `schemaVersion` (`pipeline-data-0.1`), `runId`,
  `sourceName`, `weekStart`, `weekEnd`, `generatedAt`, and `selectedPapers`.
  The publisher copies it to `web/data/digests/<weekEnd>.json`. The
  [digest validator](../web/scripts/validate-static-digests.js) and
  [adapter](../web/data/digest-adapter.ts) enforce the edition and paper
  contracts, including registration, dates, unique IDs and slugs, and array order.
- The separately reviewed [candidate pool](../web/data/research-candidates/)
  records each available ranked candidate with compact provenance, classification,
  scoring, and selection state. Its [adapter](../web/data/research-candidate-adapter.ts)
  registers each pool and distinguishes retained evidence from reconstruction.
  See [selection transparency](SELECTION_TRANSPARENCY.md) for reconciliation
  between the digest and its pool.
- Preserve optional metadata and original source text. Older digests can lack a
  score or candidate pool. The reader shows the information the edition retained.

Approval happens through repository review. The [original data-model design](archive/PIPELINE_DATA_MODEL_DESIGN.md)
retains the proposed AI assessment, writing, review, and approval-state records
for historical reference.
