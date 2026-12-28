# Project Status Review readiness assessment

> Historical readiness assessment. Use the [current review runbook](PROJECT_STATUS_REVIEW.md)
> for the skill name, helper commands, checkpoints, and publication workflow.

Baseline is published Phase 8 at `82f336daa4b8645cef926aba5c113e9b0398a809`. The current inventory has **48 projects, 17 Completed and 31 Partial** by latest review. All 17 with a completed review also have Completed as their latest outcome at this snapshot. Six Partial projects already have findings for all six readiness areas. The remaining 25 have narrower latest checks. The review counts describe public-source coverage, independent of lifecycle and readiness.

**Ready to implement a lightweight manual Skill.** The existing data is sufficient for editorial work and publication. A recurring workflow needs explicit open tasks, retry timestamps and a durable checkpoint for checks that produce no publication. Start with a human-led pilot over one four-project batch.

## What exists and what is missing

| Capability | Available today | Minimum recurring addition |
| --- | --- | --- |
| Incremental review | Canonical project/source IDs, six areas, explicit evidence references, dated review scope and inspections, and an appendable change ledger. | Read previous findings and select a defined gap or milestone. Keep accepted claims and review history when a targeted check leaves them unaffected. |
| Prioritization | Lifecycle, latest review outcome, last completed review, findings, uncertainties and watchpoints. Most gap text is prose. | Derive the inventory from the dataset. Keep a small set of explicit gap tasks and ranking rules. |
| Freshness | Event dates, source publication dates, inspection dates, review dates and displayed last Completed date are distinct. | Track latest attempted check and latest successful inspection per gap/source or readiness area alongside the two review dates. A newer narrow check refreshes only its scope. |
| Open evidence | Review limitations, area boundaries and project watchpoints. | Stable gap IDs with named source or register, trigger and state. Treat private terms and future documents separately from an obtainable record. |
| Source retry | Inspection material distinguishes public originals, stored records and unavailable links. | Record attempt result, consecutive failures and next due date. Measure latest successful and failed attempts directly by access date. The display adapter selects an inspected source from review order and excludes unavailable attempts, so it is unsuitable as a retry ledger. |
| No change | The schema can hold a substantive review without change entries. | Record a no-change targeted check in local state and schedule its next check. Append a no-change review only after a genuine reportable assessment with actual scope and sources. |
| Interruption | Git and isolated worktrees support recovering a diff. | Atomically checkpoint after each project and record base SHA, processed gaps, run state and any resulting commit. Treat validated and published as different states. |
| Validation and publication | Existing project and evidence validators, cross-dataset checks, pipeline tests, browser tests, build and Git workflow. The evidence validator checks shape and references. | Add a base-to-candidate scope and history check. Editorial verification still determines whether each source proves its claim and whether a review is complete. |

The evidence validator requires each Completed entry to cover all six areas and the five editorial coverage categories in a single review, with at least one directly inspected public source, a finding in each area, a summary and limitations. A funding announcement, article, or review label alone does not establish a legal or project milestone. Compare signed or otherwise authoritative instruments to preserve the distinction between an application, a grant, condition discharge, a contract, FID, finance close and physical execution. [Public-evidence implementation](PROJECTS_PUBLIC_EVIDENCE_IMPLEMENTATION.md) · [Evidence validator](../web/scripts/validate-project-public-evidence.js) · [Display adapter](../web/data/project-public-evidence-adapter.ts)

## Minimum implementation

1. **Independent entry point.** Create `.agents/skills/project-status-review/SKILL.md` in the implementation phase. It should define manual invocation, optional project IDs and limits, prioritization, source confirmation, checkpoint/resume, validation, and an explicit publication mode. Reuse the existing [Project Intelligence skill](../.agents/skills/fowt-project-intelligence/SKILL.md) as the editorial standard for each case.
2. **One small read-only CLI.** A Node script under `web/scripts/` can derive the inventory, summarize coverage and calculate dues from the JSON, policy and state. A separate mode in the same CLI can verify that the diff touches only selected project records and authorized files and preserves earlier reviews and ledger entries. Keep editorial changes explicit and human-reviewed.
3. **One compact policy and gap seed file.** Track cadence defaults and only the active named tasks or exceptions by canonical ID. Common lifecycle policy applies to the rest of the 48 projects. Use the inventory below as the seed to check against, avoiding a second hand-maintained 48-project catalogue. Keep this data outside the website.
4. **One persistent local state file.** Use an ignored, explicit location shared by audit worktrees. Retain the last successful and last attempted inspection per task/source, next due date, and an active run checkpoint. Write by a temporary file and atomic rename, with one active writer. No-change or inaccessible results survive routine worktree cleanup. For multiple operators later, agree on a shared state location or reviewed handoff.

Reuse `validate:data`, `test:data`, project evidence/browser tests and the `AGENTS.md` validation baseline. `validateEvidenceDataset` is already exported and accepts a fixed date for deterministic checking. `tools/publication_workflow.py` provides the accepted validation command list, while its main entry point publishes weekly research and is outside this workflow. Optional later improvements include more source-specific tests, source fingerprinting and multi-operator handoff. A scheduler, background crawler, database, website changes, new data schema and automatic eligibility or publication decisions add no value to the manual pilot. [Validation commands](../AGENTS.md#validation-baseline) · [Weekly publication tooling](../tools/publication_workflow.py)

## Proposed queue record and ordering

| Fields | Meaning |
| --- | --- |
| `gapId`, `projectId`, `area`, `question` | Stable task identity and one answerable public-evidence question. Keep completion status and lifecycle derived. |
| `sourceIds` or `register`, `caseReference`, `trigger` | Use canonical source IDs when available. Specify an exact regulator record, expected developer statement or material event. |
| `state`, `nextDueOn`, `priority` | Suggested states are open, waiting for publication, unavailable, resolved and non-public. Priority can be derived, with an explicit override and rationale for exceptional cases. |
| `lastAttemptOn`, `lastSuccessOn`, `result`, `consecutiveFailures`, `evidenceRef` | Local state, keyed by gap and source where sources have different retries. Keep public review references or source IDs as pointers. |
| Run state | Run ID, baseline SHA, selected task IDs, per-project progress and resulting commit if authorized. Record last completed stage through publication. |

Order verified new triggers and overdue critical legal or lifecycle checks first. Then take named, potentially obtainable primary records, followed by routine due checks. Within each group, use due date and canonical ID for stable ordering. Allow explicitly requested IDs to override the order. Reopening an existing Completed case creates follow-up work while retaining its historic completion date. Keep the latest attempt, latest public review and last completed review visible to the operator.

## Defaults, stopping, and recovery

- **Batch.** Four projects per invocation, or up to two if a project has multiple live regulatory instruments to reconcile. Default to about 60 minutes and one directed pass per gap across up to three primary sources. Pause at a project checkpoint when the time budget is reached.
- **Freshness.** Review commissioning, a near-term consent or active transaction every 30 days when due. Review ordinarily active development every 60–90 days, operating assets every 180 days, and quiet lease areas or closed cases on a named trigger or a 365-day docket-only check. Dates are scheduling hints for manual runs.
- **Retry.** Try a circuit of one official registry or attributable archived copy after a single delayed retry for transient failures. Respect publisher rate limits and Retry-After. If a link is inaccessible, generally schedule a 7-day retry, then 30 days after another failure, then wait 90 days or for a named republication. A permanently moved source requires a canonical replacement. Private terms and documents expected in the future go to disclosure/trigger monitoring.
- **No change.** A successful targeted check can reset its task due date without a public diff or a new completion date. A credible source that conflicts with the record opens a named reconciliation task. Retrieval failure or silence does not establish a regulatory or lifecycle outcome.
- **Resume.** Read the checkpoint and compare the worktree and base SHA. If they match, resume from the first unfinished project after rechecking any incomplete draft. If the base advanced or a commit may already have landed, reconcile against current main and review IDs before applying changes again. Freeze a batch with ownership, source or merge ambiguity instead of recasting it as a different case.
- **Publish.** Use an isolated worktree and verify that prior records are append-only and out-of-scope datasets and files are unchanged. Validate data and tests, then run lint, build, focused browser checks and diff validation before publication. Keep the verified material if publication is blocked. Require authorization for staging/commit/push, re-fetch and compare before any fast-forward to main, and verify the resulting remote ref.

## Consolidated queue snapshot

Each row lists the most actionable outstanding evidence and the next observable trigger from the latest stored assessment and relevant audit. Dates in the tables are latest recorded review dates. The snapshot reports the public record already reviewed through Phase 8.

### Completed assessments

Use the triggers to refresh these cases while retaining the last Completed date.

| Project ID | Latest review | Outstanding evidence or next check | Reopen or monitor for |
| --- | --- | --- | --- |
| `hywind-scotland` | 2026-12-09 | Commercial tariff, original FID/close and full licence conditions remain outside the reviewed record. | Operator availability, retrofit, life extension, decommissioning or a financing disclosure. |
| `hywind-tampen` | 2026-12-09 | Field allocation terms, current metrics and full conditions or contract changes remain unverified. | Operator performance, changes in field electrification/ownership, major maintenance or retirement. |
| `kincardine-offshore-wind-farm` | 2026-12-10 | Original variation texts, contractual acceptance and original FID or initial close remain unverified. Confirm 2025 failure repairs. | Unit return to service, annual accounts, 2029 PPA/debt renewal, repowering or retirement. |
| `windfloat-atlantic` | 2026-12-10 | Executed concession/production permit, tariff receipts, exact close and separate FID remain unverified. | Operating figures, revised conditions, asset-life decision or material finance disclosure. |
| `provence-grand-large` | 2026-12-10 | Individual condition discharge, full concession, private finance and precise close remain unverified. | Environmental conditions, operating availability or a major asset change. |
| `eolmed` | 2026-12-10 | Preserve inconsistent March/April/May accounts and the 9 May public FID announcement. Private close and final acceptance remain unverified. | Signed or attributable dated clarification, operating reliability, environmental and contractual disclosures. |
| `goto-offshore-wind-farm` | 2026-12-10 | Separate FID/close, full sea-area conditions, sales terms and final acceptance remain unverified. | Operator performance, retrofit or maintenance and published financing or acceptance. |
| `windfloat-pacific` | 2026-12-09 | Historic design figures and private closeout remain bounded. Successor work attribution remains unknown. | Formal revival or replacement lease, documented asset/design transfer or closeout release. |
| `culzean-demo-floating-wind` | 2026-12-10 | First power, handover, sustained operation and exact FID/close remain unverified. | Dated NEO NEXT+ or regulator first-power, handover or operating data. |
| `green-volt` | 2026-12-10 | Written Export Cable Plan approval, confirmed oilfield offtake, firm main packages and construction finance remain open. | Plan approval, lease step-through, firm orders, FID or notice to proceed. |
| `salamander-floating-wind` | 2026-12-10 | Detailed seabird compensation approval/implementation, final lease, revenue and firm contracts remain open. | Scottish written approval, seabed option conversion, revenue award, financial close or mobilization. |
| `campionwind` | 2026-12-09 | Exact relinquishment day and residual obligations or development transfers remain unverified. | Crown Estate Scotland disposition, operator closeout or asset-transfer statement. |
| `canopy-offshore-wind-ocs-p-0561` | 2026-12-10 | Historic costs, residual obligations and detailed design remain outside the closed lease record. | BOEM/court reversal, new separately numbered lease or disclosed residual obligations. |
| `invenergy-california-offshore-ocs-p-0565` | 2026-12-10 | Original settlement PDF extraction and private pre-cancellation spend/scope remain bounded. | BOEM or court reversal, new lease or documented closure/asset transfer. |
| `ossian` | 2026-12-10 | Separate export permissions, Scottish connection and Lincolnshire process, seabird conditions, final design and finance remain open. | Renewed export application/decision, compensation approval, CfD or FID. |
| `efgl` | 2026-12-10 | Exact finance close day, realised tariff, condition discharge, acceptance and long-run availability remain unverified. | Acceptance, environmental monitoring, availability, material maintenance or retrofit. |
| `pentland-floating-offshore-wind-farm` | 2026-12-21 | Final turbine scenario, separate condition discharges, Hexicon and TODA transfer completion, firm packages and construction finance remain open. | Published cap table, approved programmes, anchor trial results, package awards, FID or notice to proceed. |

### Partial reviews with targeted register work

The next four are Ayre, Buchan, MarramWind and Bellrock. After that, order named filings by expected evidentiary value and date.

| Project ID | Latest review | Outstanding evidence or next check | Reopen or monitor for |
| --- | --- | --- | --- |
| `ayre-offshore-wind` | 2026-12-09 | Match offshore array and transmission files to the regulator, then check legal owner and supplier scope. | Scottish determination/conditions, revenue award, firm award or investment decision. |
| `buchan-offshore-wind` | 2026-12-09 | Check offshore array and transmission cases separately from the onshore grant and development engineering. | Offshore determination/conditions, named firm packages, revenue award or FID. |
| `marramwind` | 2026-12-09 | Match signed letter to regulator receipt and decision. Check export and post-Shell ownership filings. | Case determination/discharge, project-company filing, commercial award or FID. |
| `bellrock-offshore-wind` | 2026-12-09 | Check April array application, August offshore transmission scoping and onshore file. Verify delivery scope separately. | Separate array, export or onshore decision, named package award or FID. |
| `cenos-offshore-wind` | 2026-12-09 | Check separate array, offshore export and onshore decisions and conditions. | Permit determinations, oilfield offtake/CfD, firm awards or FID. |
| `arven-offshore-wind` | 2026-12-09 | Check filings for both site envelopes and reconcile legal ownership from dated primary records. | Site-specific application, grid/export route, shareholder disclosure or award. |
| `stromar-offshore-wind` | 2026-12-09 | Check project vehicle shareholder register, operative filing and earlier versus current capacity envelopes. | New application, design envelope, owner disclosure or grid milestone. |
| `gulf-of-maine-research-array` | 2026-12-09 | Check Maine PUC 2022-00100 and the BOEM research lease for negotiation status, plan and operator scope. | PUC order or BOEM Research Activities Plan filing, approval, funding or pause reversal. |
| `celtic-sea-round5-gwynt-glas-pda` | 2026-12-09 | Verify case intake, legal project roles after ownership change and any own-area application. | Named case filing/decision, grid/landfall statement, support or finance disclosure. |
| `eflo-narbonnaise` | 2026-12-09 | Find Narbonnaise single authorization, grid scope and project-level revenue award terms or finance. | Prefectural decision, RTE grid milestone, signed package or FID. |
| `mediterranee-grand-large` | 2026-12-09 | Find the separate Gulf of Fos authorization, award-specific revenue terms and permits for grid works. | Prefectural decision, RTE orders, firm contracts or finance. |
| `med-wind` | 2026-12-09 | Compare separate MASE files and design envelopes by project section, including Scirocco and Grecale. | Section-specific EIA/concession, confirmed FER2 award or construction commitment. |
| `munmubaram` | 2026-12-09 | Resolve remaining electricity permits independently from EIA and transmission-use agreement. Verify firm procurement. | Korean regulator licence or auction decision, signed package, FID or close. |
| `firefly-floating-wind` | 2026-12-09 | Seek original/archived developer closeout and regulator licence disposition resolving the competing capacity figures. | Dated licence disposition, attributable closure filing or documented Bandibuli asset transfer. |

### Partial reviews with six-area coverage and a specific unresolved record

Use the exact secondary retrieval path or wait for the stated trigger. These cases already received integrated six-area reviews.

| Project ID | Latest review | Outstanding evidence or next check | Reopen or monitor for |
| --- | --- | --- | --- |
| `erebus-floating-wind-farm` | 2026-12-21 | Seek the signed Section 36 instrument via DNS/3251528 or 22/1148/NS. NRW ORML2170 is already verified. | Operative decision or written conditions/discharge, firm major packages, FID or works notice. |
| `demosath` | 2026-12-21 | Find the regulator/site instrument for the extension beyond the original two-year programme. Current sale terms and final disposition are unknown. | Operative extension, measured phase-two output, end-of-test decision or retirement. |
| `hibiki-floating-demonstrator` | 2026-12-21 | Find the commercial sea-use or operating permission for the 3 MW unit. FIT rate/term and current availability remain unverified. | Permission terms, measured operation, retrofit, life extension or retirement. |
| `haiyou-guanlan` | 2026-12-10 | Retrieve Ministry decision Huan Shen [2023] No. 8 or an official replacement, and seek separate sea-use and acceptance records. | Official republication or replacement, environmental acceptance or operating results. |
| `muir-mhor` | 2026-12-10 | Ask the public docket to resolve the 2026 export decision versus 2029 issue/start in MD-00011026. Array approval is separate. | Marine Directorate explanation or corrected licence, seabird/fisheries discharge and grid/revenue agreement. |
| `seven-seas-med` | 2026-12-10 | Seek Autorizzazione Unica, maritime concession and authoritative capacity basis for stated 250 MW versus 21 × 12 MW. | MASE or competent authority publication on authorization, concession or capacity. FER2/FID separately. |

### Partial reviews for docket monitoring

Watch the exact case or area. Bring a project forward when the named instrument or event appears.

| Project ID | Latest review | Outstanding evidence or next check | Reopen or monitor for |
| --- | --- | --- | --- |
| `broadshore-offshore-wind` | 2026-12-09 | Find site-specific post-scoping file. Keep its docket distinct from other hub projects. | Named application or decision, export route or project-level revenue decision. |
| `havbredey-offshore-wind` | 2026-12-09 | Obtain a Havbredey-specific application or determination. Neighbouring project EIAR is context. | Named filing, operative conditions or grid-route evidence. |
| `stoura-offshore-wind` | 2026-12-09 | Confirm Stoura-specific case, boundary and design rather than extrapolating from early surveys. | Post-scoping application or regulator decision, grid route or equipment selection. |
| `talisk-offshore-wind` | 2026-12-09 | Verify project-level filing, revenue and construction capital. Existing financing relates to a licence fee. | Application, route-to-market decision or explicit construction funding. |
| `celtic-sea-round5-equinor-pda` | 2026-12-09 | Track the Equinor area’s own post-award file and separate landfall/grid case. | Area-specific scoping or consent application and dated revenue or development award. |
| `celtic-sea-round5-ocean-winds-pda` | 2026-12-09 | Track this Ocean Winds area’s own post-award application and route. | Area-specific scoping or consent documentation, contracts or financial close. |
| `california-north-floating-ocs-p-0562` | 2026-12-09 | Check OCS-P 0562 specifically for a plan, title change or new status. | BOEM lease-specific COP/site-assessment filing, disposition or regulator decision. |
| `atlas-offshore-wind-ocs-p-0563` | 2026-12-09 | Check OCS-P 0563 for a plan or new disposition. The known assignment is record title. | BOEM lease-specific plan, title change, new support award or regulator action. |
| `golden-state-wind-ocs-p-0564` | 2026-12-09 | Resolve the conditional April settlement through DOI written confirmation or processed cancellation. | Signed DOI/BOEM confirmation, court action, lease status update or successor decision. |
| `utsira-nord-equinor-vargronn-area-3` | 2026-12-09 | Check the Area 3 programme and licence docket independently of state aid. | Area-specific NVE programme/licence decision or separate subsidy outcome. |
| `utsira-nord-harald-harfagre` | 2026-12-09 | Check the Area 2 programme and licence docket independently of state aid. | Area-specific NVE programme/licence decision or separate subsidy outcome. |

## Phase history and assessment checks

[Phase 1](PROJECTS_PUBLIC_SOURCE_AUDIT_2026-12-09.md) established the inventory and initial reviews. [Phase 2](PROJECTS_PUBLIC_SOURCE_AUDIT_PHASE_2_2026-12-09.md) targeted missing evidence and corrections. [Phase 3](PROJECTS_REVIEW_COMPLETION_ASSESSMENT_2026-12-09.md) separated closeout, targeted investigation and monitoring. [Phase 4](PROJECTS_REVIEW_CLOSEOUT_2026-12-10.md) and [Phase 5](PROJECTS_GROUP_A_CLOSEOUT_2026-12-10.md) completed seven closeout cases. [Phase 6](PROJECTS_GROUP_B_VERIFICATION_2026-12-10.md), [Phase 7](PROJECTS_GROUP_B_PHASE_7_2026-12-10.md) and [Phase 8](PROJECTS_GROUP_B_PHASE_8_2026-12-21.md) provide the current case-specific boundaries where they supersede the earlier assessments.

Checked the 48 unique snapshot IDs against the canonical inventory and derived latest outcomes using the display adapter’s date and ID ordering. The existing public-evidence validator and documentation link check are suitable for verifying this documentation-only assessment. No new evidence audit was conducted.
