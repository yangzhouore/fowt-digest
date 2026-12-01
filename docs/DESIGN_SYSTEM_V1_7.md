# Design System v1.7

Floating Wind Digest is a weekly intelligence publication. The visual character
is clean, technical, editorial, premium, quiet, and evidence-led. Use hierarchy,
legible metadata, and accessible navigation to make source-backed work easier
to read and verify.

## Tokens

| Token | Light | Dark |
| --- | --- | --- |
| Canvas | `#F8FAFC` | `#0F172A` |
| Surface | `#FFFFFF` | `#172338` |
| Ink | `#0F172A` | `#F1F5F9` |
| Accent | `#2563EB` | `#93C5FD` |
| Muted | `#64748B` | `#A8B6CA` |
| Border | `#E2E8F0` | `#34445B` |
| Selected | `#DBEAFE` | `#233F66` |

Use **4, 8, 12, 16, 24, 32, 48 and 64 px** for new shared spacing. Keep
existing optical adjustments where changing them would alter a product layout.
Use **12 px** corners on major cards and panels, **8 px** on compact cards
and controls, and **4 px** on small labels and keycaps. Square boundaries
are suitable for dense data. Use a **1 px** Border for quiet separators.
Where a control depends on its edge for identification, use the functional
Control Border (`#64748B` in light, `#8192AB` in dark). Use Ink on Selected
and reserve Accent for focus, interaction and meaningful emphasis. Honor
reduced motion and use **150–200 ms** transitions where appropriate.

## Typography

The primary stack is Geist, Inter, ui-sans-serif, system-ui, -apple-system,
Segoe UI, PingFang SC, Microsoft YaHei, sans-serif. Use locally available fonts.
Let meaningful labels and both languages wrap. Reserve monospace for code,
technical flows and machine-readable material.

| Visual role | Size | Line height | Weight |
| --- | --- | --- | --- |
| Caption or metadata | 12 px | 1.4 | 500–650 |
| Small UI | 14 px | 1.45 | Regular or semibold as needed |
| Body | 16 px | 1.6 | Regular |
| Lead | 18 px | 1.6 | Regular or medium |
| Card title | 18–20 px | 1.3 | Generally 600–700 |
| Section title | 24 px | 1.2 | 600 |
| Page title | 36–44 px on desktop | 1.13 | Medium or semibold |
| Approved editorial or guide display | 48–64 px for new uses | 1.08–1.15 | As appropriate to the guide |

Use the visual role that fits the content while keeping the semantic heading
order. Use approximately 1.65–1.7 line height for long reading. Project
profile titles wrap at a 30 px minimum and rise to 44 px. Existing Industry
display sizing, the guide composition, paper-reader rhythm, dense tables,
Project lifecycle visualizations and homepage editorial layout remain valid
exceptions. The homepage retains its existing story size and uses the primary
sans stack.

## Controls and focus

Use 14 px UI text, compact corners, a 1 px boundary where needed and a 44 px
minimum target where practical. Keep existing native control semantics,
including label and disclosure behavior. Use a visible **2 px Accent outline**
with a 2–3 px offset for keyboard focus on links, buttons, fields, selects and
disclosures. A compound field may outline its entire container. Use an inset
outline where an external outline would be clipped.

## Interactive surface rule

Rainbow border communicates linked/navigation-capable surfaces. Keep a
standard Border at rest and show rainbow when the primary destination link is
hovered, active or keyboard focused. Rainbow does not replace keyboard focus
indication. Keep a visible **2 px Accent outline** on keyboard focus. Secondary
controls on a card keep their own focus indication.

Static information panels must not use rainbow interaction. Confirmed facts,
editorial interpretation, technical configuration, lifecycle and readiness
information use typography, spacing, quiet edges and semantic status colors.
Project state labels pair the original text with distinct colors in both
themes. Verify normal-text WCAG AA contrast on Canvas and Surface.

## Shell and navigation

- Keep the wordmark, small floating-wind mark, language controls, and
  Preferences in the top bar. The desktop Search entry links to `/search`.
  Search remains in both the sidebar and mobile menu. Theme changes apply to
  the complete shell and content.
- Keep Briefing, Explore, Search, and Subscribe in the primary navigation.
  Projects, Companies, Industry, and Digital & AI form the Explore group.
- At wide widths use the sidebar. Below 960px use one non-modal navigation
  disclosure. Reassess this breakpoint if the reading column or utility controls
  no longer fit. Check 320px, 390px, both sides of the breakpoint, and desktop.
- Use the Selected surface for route-family membership. Use `aria-current="page"`
  only for a link whose destination is the current page.
- Keep one main landmark per route, real links, visible keyboard focus, and a
  single document scroll. The mobile menu closes after link activation and
  returns focus to its trigger when dismissed with Escape.
- The footer provides Engineering and Research archives, Methodology, and
  About. Keep specialist content within its existing reading widths.

## Content surfaces

Prefer readable lists, headings, and quiet dividers. Use a Surface with a
border for a lead or grouped content when it clarifies hierarchy. Preserve
original headlines, metadata, and citations when localizing surrounding UI.
Avoid decorative gradients, glassmorphism, excessive shadows, decorative
animation, generic SaaS dashboard widgets, fake actions, and arbitrary colors.

## Editorial images

The homepage masthead presents the briefing title, date range, and edition
counts. Verified editorial imagery belongs within the Engineering Lead Story.

Images require reviewed provenance. Attach an approved image to an exact
canonical item or entity. Record what it depicts, the original source, credit,
reuse terms, and descriptive English and Simplified Chinese alt text. Keep
image credit separate from the story citation. Prefer optimized committed local
assets with known dimensions and responsive loading. Use a stable frame, and
crop only when the crop preserves essential context.

Without a verified image, use a complete text-first presentation. Exclude
scraped images, AI depictions of actual events, and unsourced stock used as
evidence. The homepage registry lives in `web/app/editorial-images.ts` and
keys each record by edition slug and briefing item ID. Commit approved
derivatives under `web/public/editorial/`. The first selected Engineering item
remains the lead regardless of image availability.
