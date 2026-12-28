# FOWT Research Digest

An independent, bilingual intelligence platform for floating offshore wind, connecting engineering, research, technology, projects and industry developments.

[Live Website](https://fowt-digest-oegd.vercel.app/) · [Changelog](CHANGELOG.md)

## Key Features

- **Evidence-based intelligence** — traceable sources and transparent editorial assessments.
- **Weekly briefings** — selected engineering developments and academic research.
- **Connected industry knowledge** — linking technologies, companies and projects.
- **Transparent selection** — deterministic scoring, ranking and candidate records where available.
- **Bilingual experience** — English and Simplified Chinese.
- **Responsive design** — desktop and mobile, with light and dark themes.

## Explore the Platform

| Section | Description |
|---|---|
| [Engineering](https://fowt-digest-oegd.vercel.app/engineering) | Weekly industry news, contracts, technology and engineering developments |
| [Research](https://fowt-digest-oegd.vercel.app/archive) | Selected academic papers and research trends |
| [Industry Map](https://fowt-digest-oegd.vercel.app/industry) | Technology, supply chain, project lifecycle, power markets and country ecosystems |
| [Projects](https://fowt-digest-oegd.vercel.app/projects) | Project status, milestones, participants, readiness and future watchpoints |
| [Companies](https://fowt-digest-oegd.vercel.app/companies) | Source-backed company developments and historical timelines |
| [Digital & AI](https://fowt-digest-oegd.vercel.app/digital-ai) | Digital engineering, AI applications and emerging workflows |
| [Search](https://fowt-digest-oegd.vercel.app/search) | Global search across intelligence records |
| [Subscribe](https://fowt-digest-oegd.vercel.app/subscribe) | Email subscriptions for news, research and company briefings |

## Codex Skills

Repository-specific skills support research, content development, data maintenance, website design and Git health checks.

Open Codex in the repository and invoke a skill using its name and a task.

| Skill | Purpose | Example Prompt |
|---|---|---|
| [fowt-news](.agents/skills/fowt-news/SKILL.md) | Weekly engineering news | `$fowt-news Prepare this week's Engineering Briefing.` |
| [fowt-paper](.agents/skills/fowt-paper/SKILL.md) | Weekly academic research | `$fowt-paper Prepare this week's Research Digest.` |
| [fowt-company-intelligence](.agents/skills/fowt-company-intelligence/SKILL.md) | Company research and historical timelines | `$fowt-company-intelligence Update the Vestas timeline for 2026.` |
| [fowt-project-intelligence](.agents/skills/fowt-project-intelligence/SKILL.md) | Individual project research and assessment | `$fowt-project-intelligence Review and update Hywind Tampen.` |
| [fowt-project-status-review](.agents/skills/fowt-project-status-review/SKILL.md) | Portfolio-wide project status review | `$fowt-project-status-review Run the default incremental review.` |
| [fowt-industry-map](.agents/skills/fowt-industry-map/SKILL.md) | Industry knowledge and learning modules | `$fowt-industry-map Update the mooring and anchoring chapter.` |
| [fowt-digest-ui](.agents/skills/fowt-digest-ui/SKILL.md) | UI design and responsive visual consistency | `$fowt-digest-ui Review the Projects page on desktop and mobile.` |
| [fowt-git-health-check](.agents/skills/fowt-git-health-check/SKILL.md) | Pre-development Git and release readiness | `$fowt-git-health-check Check repository health before starting development.` |

All skills are maintained in `.agents/skills/`.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, TypeScript |
| Research Pipeline | Python, OpenAlex |
| Data | Version-controlled intelligence records |
| Deployment | Vercel |
| CI/CD | GitHub Actions |
| Subscriptions | Neon, Resend, Vercel Cron |

Live subscription delivery remains unverified.

## Quick Start

```bash
cd web
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Documentation

| Document | Purpose |
|---|---|
| [START_HERE.md](START_HERE.md) | Getting started |
| [AGENTS.md](AGENTS.md) | Development and validation rules |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | Current project status |
| [PROJECT_HANDOVER.md](PROJECT_HANDOVER.md) | Architecture and module ownership |
| [Publishing Workflow](docs/WEBSITE_PUBLISHING_WORKFLOW.md) | Weekly content publication |
| [Release Workflow](docs/RELEASE_WORKFLOW.md) | Version and release management |
| [CHANGELOG.md](CHANGELOG.md) | Release history |
