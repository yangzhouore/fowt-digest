# M11 - Digital & AI Signals Design

The original milestone introduced 14 source-backed Signals and two visual
impact maps. The current `/digital-ai` route integrates Signals into one guide
with practical workflows, energy pathways, and evidence. Use the
[unified guide implementation](../web/app/digital-ai/design/UNIFIED_GUIDE_IMPLEMENTATION.md)
for the current presentation. The Signal scope, taxonomy, provenance, and
caution policy below still apply.

## 1. Product Purpose

Digital & AI Signals track source-backed developments at the intersection
of floating offshore wind, offshore wind infrastructure, energy engineering and
applied digital systems.

Engineering answers: what happened in offshore wind. Digital & AI answers:
which digital, AI, automation, software and data-infrastructure developments
could materially change offshore wind engineering, operations, infrastructure or
energy systems.

The section must not become a generic AI news feed. Every signal must
state its direct connection to offshore wind, wind-energy infrastructure, or a
closely relevant engineering or energy-system workflow.

## 2. User Value

Readers should quickly understand which digital and AI developments may matter
for FOWT engineering, operations, projects, supply chains and grid integration.
The value is not volume; it is filtering noisy AI claims into credible,
traceable, sector-relevant signals.

## 3. Inclusion / Exclusion Rules

Include a signal only when it has:

- a clear offshore wind, floating wind, wind-energy infrastructure, grid, port,
  inspection, engineering, or energy-systems connection;
- evidence for that connection in the stored source record, not only an editor's
  interpretation or a generic renewable-energy adjacency;
- a source-backed factual event, research output, deployment, partnership,
  standard, funding decision, pilot, product release, or infrastructure decision;
- enough provenance to identify source, date, publisher and claim boundary.

Exclude:

- generic AI product launches with no wind or energy-infrastructure link;
- data-centre stories with no credible connection to renewable energy supply,
  grid flexibility, offshore wind procurement, or energy infrastructure;
- AI, robotics or software stories that mention climate, energy or renewables
  generally but do not identify a wind, grid, offshore, port, inspection,
  forecasting, engineering or energy-infrastructure use case;
- vendor marketing claims that cannot be tied to a deployment, pilot, technical
  method, customer, project, standard, or source-backed use case;
- stock, financial, opinion, podcast-only, social-media-only, or unsourced items;
- inferred relationships between companies, projects and technologies.

## 4. Topic Taxonomy

The initial taxonomy is accepted with tighter boundaries:

- AI for Engineering: AI or machine-learning methods used in design,
  simulation, reliability, loads, siting, control, forecasting, or analysis.
- Digital Twin: asset, project, grid, port, vessel, or system twins that support
  engineering decisions, operations, monitoring, or lifecycle management.
- Autonomous O&M / Robotics: autonomous inspection, subsea robotics, drones,
  condition monitoring, defect detection, remote operations and repair support.
- Industrial Software / Digital Engineering: engineering platforms, simulation,
  PLM, CAD/CAE, data integration, cybersecurity or industrial data systems used
  in wind-energy infrastructure.
- Smart Grid / Forecasting: wind forecasting, grid integration, flexibility,
  storage coordination, power-market operations and transmission-relevant
  digital systems.
- AI Infrastructure / Data Centres: data-centre and compute-infrastructure
  signals only when linked to offshore wind procurement, renewable energy
  matching, grid capacity, curtailment, flexibility, siting, or energy-system
  impacts.

This taxonomy is intentionally small for MVP implementation. New categories
should be added only when a repeated, source-backed signal type cannot fit these
groups without distortion.

## 5. Source Strategy

Prefer authoritative and primary sources:

- government, regulators, seabed authorities, grid operators and system
  operators;
- standards, certification, classification and technical bodies;
- offshore wind developers, project owners, utilities and transmission owners;
- turbine OEMs, floating-platform companies and major supply-chain suppliers;
- ports, fabrication yards, installation contractors and vessel operators;
- industrial software, robotics, sensor, forecasting and grid-technology
  vendors when a claim is tied to a concrete sector use case;
- universities, labs, peer-reviewed research and trusted preprint/dataset
  records when technically relevant;
- industry associations and reputable offshore wind, energy and engineering
  trade press for discovery and secondary confirmation.

Commercial intelligence databases may be used only for discovery or
cross-checking unless reuse rights are explicit.

## 6. Minimal Signal Data Model

Minimum useful fields:

- `id` / `slug`
- `title`
- `date`
- `topic`
- `maturity`
- `country` / `region` when supported
- `connectionToFowt`
- `shortDescription`
- `organizations`
- `technologyTags`
- `evidenceType`
- `sourceIds`

Optional later fields:

- `relatedProjectIds`
- `relatedCompanyIds`
- `notes`

Optional fields should remain `null` or absent when unsupported. The data model
must allow source-level, relationship-level and field-level provenance where a
fact is not supported by the main source alone.

Related project and company IDs should be stored only when the source explicitly
supports that relationship. Do not infer a relationship from a company's general
business area, a project's known supplier list, or a technology category.

## 7. Maturity Model

Use a restrained maturity model:

- Research / Concept
- Prototype
- Pilot / Demonstration
- Commercial Deployment
- Operational / Scaling
- Paused / Cancelled / Superseded
- Unknown

Maturity must follow source evidence. Do not upgrade a vendor claim to
commercial deployment without evidence of actual customer or asset use.

## 8. Implemented `/digital-ai` UX

The page is a static visual briefing, not a dashboard or signal feed.

Its primary hierarchy is:

```text
AI × Offshore Wind
-> How AI affects the offshore-wind lifecycle
-> How offshore wind may power AI and compute infrastructure
-> Source-backed Signal evidence
-> Original sources and provenance
```

The lifecycle map uses Develop, Design, Manufacture, Install, Operate, and
Connect. The energy map distinguishes land-based AI power, coastal compute,
offshore compute, and flexible compute/storage pathways. Emerging and
experimental concepts are explicitly qualified.

The 14 Signals remain a compact secondary evidence drawer. Filters remain
available there for:

- topic
- maturity
- region

## 9. Relationship With Existing Product Areas

- Engineering: operational, project, construction, supply-chain and technology
  news may cross-reference Digital & AI when the digital element is material.
- Research: academic AI, digital twin and control papers remain Research items;
  Digital & AI may reference them later, but should not duplicate a paper as a
  Signal unless there is a distinct industry deployment, standard, funding,
  project, policy or product event angle.
- Industry: future signals may reference existing company IDs, but should not
  modify the Industry Map or imply company involvement without source evidence.
- Projects: future signals may reference project IDs when a digital deployment
  is tied to a verified project, without changing Projects data automatically.

## 10. Implemented MVP Scope

The accepted implementation is static and small:

- a curated dataset of 14 source-backed Signal records;
- a `/digital-ai` index;
- two visual impact maps with interactive detail panels;
- lightweight filters inside the secondary evidence view;
- provenance links;
- no automatic collection;
- no scoring model.

The existing dataset remains fixed until a separately reviewed, source-backed
addition is justified. Signals must not be added merely to fill diagram nodes.

## 11. Risks

- Generic AI hype overwhelms sector relevance.
- Vendor claims overstate maturity.
- AI infrastructure and data-centre coverage drifts away from wind and grid
  infrastructure.
- Signals duplicate Engineering or Research instead of connecting them.
- Provenance becomes too thin for company, project or technology relationships.
- Commercial database restrictions limit reusable discovery.
- Rapidly changing upstream pages make source persistence difficult.

## 12. Acceptance Criteria

The Digital & AI MVP and future changes are acceptable only if:

- every item has a clear offshore wind, wind-energy infrastructure, or directly
  relevant engineering/energy-system connection;
- every important fact is source-backed;
- unknown fields remain unknown instead of inferred;
- taxonomy and maturity values are controlled;
- the UX stays static, readable and editorial;
- Engineering, Research, Industry and Projects remain independent product areas;
- no backend, database, AI summary layer, scheduler, scraper or CMS is added.

## 13. Out Of Scope

- Generic AI news
- Automatic collection or scheduled updates
- AI-written summaries or subjective AI scoring
- Backend, database, CMS or API routes
- unrelated navigation or product-area redesign
- Changes to Engineering, Research, Industry, Projects or Homepage UX
- Project/company deep integration
- Maps, GIS, financial data or market dashboards
