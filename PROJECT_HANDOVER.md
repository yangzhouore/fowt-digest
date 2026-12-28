# Project Handover

Use this optional module map after reading [AGENTS.md](AGENTS.md),
[START_HERE.md](START_HERE.md), and [PROJECT_STATUS.md](PROJECT_STATUS.md).
For product state and operational follow-up, use Project Status.

## Repository layout

| Area | Location |
| --- | --- |
| Deterministic Research pipeline | [pipeline/](pipeline/) |
| App Router pages and route handlers | [web/app/](web/app/) |
| Committed intelligence and adapters | [web/data/](web/data/) |
| Subscribe server modules and SQL | [web/subscribe/](web/subscribe/) |
| Local workflow tooling | [tools/](tools/) |
| Website validators, Node tests, and portfolio review CLI | [web/scripts/](web/scripts/) |
| Repository skills and portfolio review policy | [.agents/skills/](.agents/skills/) |
| Durable references and audits | [docs/](docs/) |

## Routes and owning modules

| Area | Route groups | Main code and records |
| --- | --- | --- |
| Home and presentation | `/`, `/briefings`, `/explore`, `/about`, `/methodology` | [Root layout](web/app/layout.tsx), [app shell](web/app/app-shell.tsx), [header](web/app/site-header.tsx), [briefing week projection](web/app/briefing-weeks.ts), [localisation](web/app/i18n/) |
| Engineering | `/engineering`, `/engineering/[slug]`, `/engineering/[slug]/candidates` | [Pages and filters](web/app/engineering/), [briefing adapter](web/data/engineering-briefing-adapter.ts), [editions](web/data/briefings/), [source registry](web/data/engineering-source-registry.json) |
| Research | `/archive`, `/weekly/[slug]`, `/weekly/[slug]/candidates`, `/papers/[slug]` | [Archive](web/app/archive/), [digest adapter](web/data/digest-adapter.ts), [editions](web/data/digests/), [candidate adapter](web/data/research-candidate-adapter.ts), [candidate pools](web/data/research-candidates/) |
| Industry Map | `/industry`, `/industry/learn/[sector]`, `/industry/uk`, `/industry/[country]` | [Pages](web/app/industry/), [learning modules](web/data/industry/learning-modules.ts), [company and role registry](web/data/industry/industry-map.ts), [country guide registry](web/data/industry/country-guides.ts) |
| Projects | `/projects`, `/projects/[slug]` | [Pages](web/app/projects/), [project data](web/data/projects/), [project adapter](web/data/project-adapter.ts), [public evidence adapter](web/data/project-public-evidence-adapter.ts) |
| Company Intelligence | `/companies`, `/companies/[company-id]` | [Pages and filters](web/app/companies/), [event catalogue](web/data/context/company-events.json), [company adapter](web/data/company-intelligence-adapter.ts), [category labels](web/data/company-news-categories.ts) |
| Digital & AI | `/digital-ai`, `/digital-ai/signals/[slug]` | [Pages and guide components](web/app/digital-ai/), [committed context and Signals](web/data/digital-ai/), [Digital & AI adapter](web/data/digital-ai-adapter.ts) |
| Global Search | `/search` | [Page and results](web/app/search/), [index construction](web/data/global-search-adapter.ts), [query and ranking](web/data/global-search.ts) |
| Subscribe | `/subscribe`, `/subscribe/confirm`, `/subscribe/manage` | [Pages and forms](web/app/subscribe/), [Subscribe API](web/app/api/subscribe/route.ts), [weekly API](web/app/api/subscribe/weekly/route.ts) |

The [connected-context adapter](web/data/connected-context-adapter.ts) and
[context navigation helpers](web/data/context-navigation.ts) join committed
project, company, and Engineering records. [Project–Engineering
links](web/data/context/project-engineering-links.json) are maintained as
reviewed references. [Project company entries](web/data/industry/project-company-entries.json)
map reviewed relationship IDs to profiles or reference entries when an existing
project role lacks a direct company ID.

Global Search builds browser search documents from existing adapters.
Company Intelligence, Search, and Subscribe use the canonical Industry company
IDs. Company events can link projects and preserve historical names independently
of current identity.

## Research and publication

- [OpenAlex query construction](pipeline/openalex_query.py),
  [client](pipeline/openalex_client.py), and [collector](pipeline/openalex_collector.py)
  handle source retrieval.
- [Orchestration](pipeline/orchestrator.py) and [run storage](pipeline/run_storage.py)
  coordinate local runs and diagnostics.
- [Normalisation](pipeline/normaliser.py), [deduplication](pipeline/deduplicator.py),
  [classification](pipeline/relevance_classifier.py), [ranking](pipeline/ranker.py),
  and [digest assembly](pipeline/weekly_digest.py) prepare Research output.
- [Website publisher](pipeline/website_publisher.py) and the
  [publication workflow](tools/publication_workflow.py) transfer and validate
  accepted output locally.

## Engineering and curated data

- Engineering collection uses the committed source registry. Its deterministic
  scoring and selection live in [engineering-selection-scoring.js](web/scripts/engineering-selection-scoring.js).
  See the [briefing contract](docs/ENGINEERING_BRIEFING_DATA_MODEL.md) for source
  records, candidates, and selected highlights.
- Use the [canonical project data](web/data/projects/projects.json) for project
  facts and editable assessments. The [public evidence dataset](web/data/projects/public-evidence.json)
  records six evidence areas, reviewed sources, review outcomes, and changes.
  Update these deliberately and use the [review runbook](docs/PROJECT_STATUS_REVIEW.md)
  for checkpointed batches.
- Company events link canonical company and project IDs. Reviewed project
  participant reference entries can receive a Company Intelligence route.
  A reference entry alone does not establish a researched timeline.

## Subscribe server modules

- Input and canonical company registry access live in [preferences](web/subscribe/preferences.ts).
  Subscription actions are in [service](web/subscribe/service.ts).
- [Runtime configuration](web/subscribe/runtime.ts), [SQL access](web/subscribe/store.ts),
  [tokens](web/subscribe/tokens.ts), and the [migration](web/subscribe/migrations/001_subscribe.sql)
  define the server and database boundary.
- [Weekly selection](web/subscribe/digests.ts), [delivery](web/subscribe/delivery.ts),
  [templates](web/subscribe/templates.ts), and [Resend client](web/subscribe/mail.ts)
  implement the delivery path. [Vercel configuration](web/vercel.json) owns the schedule.
- See the [runbook](docs/SUBSCRIBE_MVP.md) for environment, setup, and recovery.

## Validation and test locations

- Python regression tests live in [pipeline/tests/](pipeline/tests/).
- [Website validators and Node tests](web/scripts/) are registered in
  [web/package.json](web/package.json). The focused suites include
  [Company Intelligence](web/scripts/company-intelligence.test.js),
  [Global Search](web/scripts/global-search.test.js), and
  [Subscribe](web/scripts/subscribe.test.js).
- [Shared Chromium tests](web/tests/browser/) use
  [Playwright configuration](web/playwright.config.ts). The
  [Subscribe test fixture](web/tests/browser/fixtures/subscribe-services.cjs)
  provides isolated persistence and mail interception.
- [Industry Map smoke](web/tests/browser/industry-map.spec.ts) runs in the shared
  suite. [Country-guide Node tests](web/data/industry/) and their [separate local
  Chromium configuration](web/app/industry/browser.playwright.config.ts) cover
  the guide detail pages.
- Hosted validation is defined in [the GitHub Actions workflow](.github/workflows/ci.yml).

## Repository skills

Open the repository checkout in Codex and select a skill or include its
`$skill-name` in your request. Start a fresh session after changing branches
or updating skill metadata if the picker still shows the previous inventory.
Each skill's directory matches its frontmatter `name`.

| Task | Skill |
| --- | --- |
| Pre-development Git, release, and worktree health | [fowt-git-health-check](.agents/skills/fowt-git-health-check/SKILL.md) |
| Weekly Research collection and selection | [fowt-paper](.agents/skills/fowt-paper/SKILL.md) |
| Weekly Engineering source discovery and review | [fowt-news](.agents/skills/fowt-news/SKILL.md) |
| Frontend design, implementation, and visual review | [fowt-digest-ui](.agents/skills/fowt-digest-ui/SKILL.md) |
| Industry Map layout, content, and evidence | [fowt-industry-map](.agents/skills/fowt-industry-map/SKILL.md) |
| Individual project research and editorial assessment | [fowt-project-intelligence](.agents/skills/fowt-project-intelligence/SKILL.md) |
| Manual portfolio monitoring, review batches, and authorized publication | [fowt-project-status-review](.agents/skills/fowt-project-status-review/SKILL.md) · [Runbook](docs/PROJECT_STATUS_REVIEW.md) |
| Company Intelligence research and event maintenance | [fowt-company-intelligence](.agents/skills/fowt-company-intelligence/SKILL.md) |

Use the renamed skill identifiers in saved prompts and repository automations.
Portfolio review commands still use `node web/scripts/project-status-review.js`,
and the helper still reads checkpoints from Git's common directory. See the runbook
for recovery, guarded publication, and merge reconciliation.
