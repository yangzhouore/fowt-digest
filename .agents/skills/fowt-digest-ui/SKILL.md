---
name: fowt-digest-ui
description: Design, implement, or review the FOWT Digest website UI using its approved typography, theme, layout, responsive filters, and accessible navigation. Use for visual refinements, frontend components, and rendered UI acceptance in this repository.
---

# FOWT Digest UI

Different layouts, one consistent visual language. Make the site minimal, clean,
modern, technical, and evidence-led. Help readers scan a dense briefing, compare
records, and follow sources. Use typography, alignment, spacing, and quiet
dividers to communicate hierarchy.

## Activation and sources

For FOWT Digest frontend design, implementation, or visual review, follow the
UI skill link in the repository's `AGENTS.md` or ask Codex to read this file at
`.agents/skills/fowt-digest-ui/SKILL.md`. Read the relevant design system sections and
the owning route or component before proposing changes.

| Authority | Use |
| --- | --- |
| [Repository rules](../../../AGENTS.md) | Scope, evidence boundaries, Git, and validation |
| [Design System v1.7](../../../docs/DESIGN_SYSTEM_V1_7.md) | Approved roles, interaction intent, and specialist layouts |
| [Shared CSS](../../../web/app/globals.css) | Type, spacing, surfaces, focus, and placeholders |
| [Shell CSS](../../../web/app/app-shell.css) | Theme values, gutters, navigation, and breakpoints |
| [Responsive filters](../../../web/app/responsive-filters.tsx) | Shared mobile disclosure, selections, and compact controls |

Use the rendered implementation to confirm current values and states. If a
documented rule and the interface disagree, identify the discrepancy and
resolve it within the requested scope. Reuse shared tokens and components
before adding styles. Keep route-specific rules for genuine layout needs.

## Scope of presentation changes

Preserve intelligence content, data, original citations and links, canonical
identities, selection, ranking, filter semantics, route behavior, and
subscription behavior. Keep the distinction between confirmed facts, editorial
interpretations, readiness, and watchpoints visible. Preserve source text and
ordinals during localization. Use existing shell and form patterns before
adding wrappers, controls, or new abstractions. For review-only work, report
rendered evidence and recommendations for approval.

## Typography

Use `--font-primary`: Geist, Inter, ui-sans-serif, system-ui, -apple-system,
Segoe UI, PingFang SC, Microsoft YaHei, sans-serif. Use the existing local
fallbacks. Reserve monospace for technical flows and machine-readable content.

| Role | Size | Line height | Weight or use |
| --- | ---: | ---: | --- |
| Caption and metadata | 12 px | 1.4 | 500–650, with verified contrast |
| Small UI | 14 px | 1.45 | Regular or semibold |
| Body | 16 px | 1.6 | Regular |
| Lead | 18 px | 1.6 | Regular or medium |
| Compact title | 18 px | 1.3 | 600 |
| Card title | 20 px | 1.3 | 600 |
| Section title | 24 px | 1.2 | 600, sentence case |
| Page title | 36 px, 1.85 rem at 720 px and below | 1.13 | 500–600 |
| Long reading | Inherit the body role | 1.68 | Regular |

Keep one page heading and a logical section hierarchy. Apply the type role that
matches the job of the text while keeping the semantic heading order. Let
headlines, labels, and Chinese text wrap. Prioritize readable source names,
dates, and evidence links over decorative typography.

## Color and contrast

| Token | Light | Dark |
| --- | --- | --- |
| `--canvas` | `#F8FAFC` | `#0F172A` |
| `--surface` | `#FFFFFF` | `#172338` |
| `--ink` | `#0F172A` | `#F1F5F9` |
| `--accent` | `#2563EB` | `#93C5FD` |
| `--muted` | `#64748B` | `#A8B6CA` |
| `--border` | `#E2E8F0` | `#34445B` |
| `--control-border` | `#64748B` | `#8192AB` |
| `--selected` | `#DBEAFE` | `#233F66` |

Use Canvas behind the page, Surface for grouped content, Ink on Selected, and
Accent for links, focus, and meaningful emphasis. Pair Project readiness and
lifecycle colors with the original text labels. Use the existing state
classes and `--pi-*` tokens for readiness, including the neutral Unknown state.
Use category tints only where an existing category label carries that meaning.

Verify at least **4.5:1** for normal text and placeholders against the actual
background in both themes. Search fields inherit the global theme-aware
`::placeholder` rule at full opacity. Measure the tinted shell search field
and the archive Surface separately. Check readable labels and visible control
boundaries alongside the text contrast.

## Layout and surfaces

- Center the shell at **1328 px** maximum and ordinary main content at
  **1040 px** maximum. Shell main and footer inline padding is
  `clamp(14px, 2vw, 24px)`.
- Use the route's established reading width. Companies uses **740 px**, Search
  **760 px**, Subscribe **42 rem**, and the homepage briefing up to **1088 px**.
- Align section headings, controls, and records to their column. Use
  `--page-header-inset` (**32 px**) for ordinary header top spacing. Use the
  shared section rhythm (**32 px** block padding by default, with existing
  mobile and page overrides).
- Use spacing tokens **4, 8, 12, 16, 24, 32, 48, 64 px** for related clusters
  and section gaps. Keep established optical adjustments in specialist layouts.
- Use **1 px** quiet borders and **12 px** panel corners, **8 px** compact
  surface and control corners, and **4 px** label corners. Prefer **16–24 px**
  padding for ordinary panels and preserve the tighter inset of dense rows.
- Use lists and quiet dividers for record sequences. Use a bordered Surface
  when it clarifies a lead or a group. Keep static facts, evidence, and
  disclosures visually quiet. Avoid ornamental gradients and extra card layers.

## Controls and interaction

- Use the **14 px** UI role, **44 px** target where practical, and **8 px**
  corners for buttons, fields, and selects. Use the functional Control Border
  when the edge identifies a control. Preserve visible labels and native
  semantics, including pressed and expanded states.
- Neutral selections use Selected with Ink and an Accent edge. Category
  filters keep their tints and an inset selection indicator. Use the caption
  role and **4 px** corners for badges, metadata labels, and active filter chips.
- Use real destination links. Keep inline links discernible and reserve
  `--interactive-surface-border` for linked navigation surfaces. Use a quiet
  border at rest and rainbow on the primary link's hover, active, or
  keyboard-focus state. Static panels and secondary controls stay quiet.
- Keyboard focus needs its own visible Accent outline, independent of rainbow.
  Use `--focus-ring` (**2 px**) with a **2–3 px** offset for new controls.
  Keep established visible rings on existing surfaces. Focus a compound field
  as a group when appropriate, and inset the ring if it would otherwise clip.
- Preserve the shell's **160 ms** transition where used and honor reduced
  motion. Use Selected for the active route family and `aria-current="page"`
  for a link to the current page.

## Responsive and bilingual behavior

- Keep the desktop sidebar from **960 px** and the non-modal menu below it.
  Maintain one document scroll. Preserve menu focus return on Escape.
- At **640 px and below**, use the shared **More filters** disclosure for
  secondary controls on Companies, Projects, and Engineering. Keep available
  search, primary controls, and active selections visible. Companies keeps
  category, Projects keeps lifecycle and region, and Engineering keeps region
  visible. Preserve existing desktop filter layouts and record order.
- Hide the shell shortcut hint at **640 px and below** and on coarse,
  non-hovering pointers. Keep the desktop search shortcut available. A narrow
  search container can also hide the hint at **250 px**.
- Localize interface labels in English and Simplified Chinese. Check wrapping,
  glyphs, focus order, and result visibility at **320 px** and **390 px**.
  Keep table and diagram scrolling inside their own region.

### Annotation-driven UI changes

Apply UI annotations and visual feedback to the underlying component across
desktop, tablet, and mobile by default. A desktop preview annotation carries
the same cross-viewport scope as feedback created at any other width.

- Modify the shared component or styling wherever possible.
- Inspect responsive overrides and adapt them when necessary.
- Preserve the same design intent across screen sizes.
- Verify the affected section on desktop and mobile after implementation.
- Make viewport-specific changes only when explicitly requested.

## Specialist exceptions

| Area | Preserve |
| --- | --- |
| [Homepage](../../../web/app/homepage-briefing.css) | Week picker, Engineering and Research tracks, 18–20 px story titles, and original attribution |
| Engineering and Research | Linked edition cards, quiet story and candidate rows, and the long-form paper reader |
| Projects | Profile titles that scale from 30 to 44 px, separate facts and readiness evidence, and lifecycle visualizations |
| Companies | Compact directory rows and timelines with visible citations |
| [Industry Map and guides](../fowt-industry-map/SKILL.md) | Figure-led modules, shared chapter shortcuts, and country guides with independently scrollable evidence tables |
| [Digital & AI](../../../web/app/digital-ai/signal-reader.module.css) | Guide chapters, workflow and comparison layouts, and the Signal reader |
| Search and Subscribe | Results-list and form layouts suited to each task |

Use the [editorial image policy](../../../docs/DESIGN_SYSTEM_V1_7.md#editorial-images)
for lead images. Keep image credit separate from story citation.

## Visual acceptance checklist

- [ ] Inspect rendered pages at desktop, **390 px**, and **320 px** in both
      themes and representative English and Simplified Chinese.
- [ ] Check modified layouts around their breakpoints. Confirm headers align,
      titles wrap, and records are reachable without page-level overflow.
- [ ] Measure text and placeholder contrast on real backgrounds. Verify
      selected states, touch targets, and visible keyboard focus.
- [ ] Exercise destination links, static panels, and secondary disclosures.
      Verify the correct rainbow behavior, preserved filters, and clear states.
- [ ] Confirm record order, evidence labels, dates, source links, and relevant
      interactions against the accepted baseline.
- [ ] Capture representative before-and-after views when the task needs visual
      evidence. Run the relevant [browser checks](../../../web/tests/browser/README.md)
      and [repository validation](../../../AGENTS.md#validation-baseline).
