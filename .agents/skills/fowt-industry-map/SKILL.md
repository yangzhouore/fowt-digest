---
name: fowt-industry-map
description: Extend or revise the FOWT Digest Industry Map, its learning modules and chapter shortcuts, or its Country Ecosystems and country guides. Use when adding a section under /industry or applying the existing Industry patterns to new content.
---

# FOWT Digest Industry Map

Read [FOWT Digest UI](../fowt-digest-ui/SKILL.md) for shared tokens, interaction, accessibility, and responsive review. Use the current components below as examples. The older Industry milestone documents record intermediate layouts.

## Choose the entry point

| Change | Where to work |
| --- | --- |
| New top-level module on `/industry` | Add a stable slug, bilingual title and introduction in [learning-modules.ts](../../../web/data/industry/learning-modules.ts). Register its renderer in [the learning route](../../../web/app/industry/learn/%5Bsector%5D/page.tsx), its module color and optional shortcuts in [the hub](../../../web/app/industry/page.tsx), and its artwork in [IndustryModuleImage](../../../web/app/industry/industry-module-image.tsx). The registry drives static route params and metadata. |
| New subsection within a module | Extend the module's committed records and render the new section with the shared chapter components. Use the same ID for its detail-page shortcut and any shortcut exposed on the hub card. |
| Country comparison, country guide or research question | Follow [the country overview](../../../web/app/industry/country-overview.tsx), [the country reading index](../../../web/app/industry/country-reading-index.tsx), and the [UK](../../../web/app/industry/uk-system-guide.tsx) or [international](../../../web/app/industry/country-system-guide.tsx) guide. |

## Hub and shared chapter components

- **Hub** uses the standard Industry Map heading and short introduction, a row of wrapping category-tinted module pills, and one illustrated module card per row. The pills jump to focusable cards. A card's figure is the main link to the module and its accessible name carries the module title. The figure already supplies the visible title.
- **Module artwork** uses `IndustryModuleImage` and the [hub stylesheet](../../../web/app/industry/industry-learning.module.css) for a 16:9 contain frame. Keep the introduction directly below the image. Include in-card links only when they give readers distinct chapter destinations. The hub ends with its module list.
- **Chapter shortcuts** use [IndustryChapterShortcuts](../../../web/app/industry/industry-chapter-shortcuts.tsx). Pass a bilingual navigation label and ordered `{ id, title }` records. Pass `pathname` on a hub card for cross-page links. Omit it on a module page for local anchors. The shared style uses centered neutral shaded pills, three columns by default and two at 480 px and below. Technology's wrapper supplies the technology records.
- **Module pages** open with the shared heading and description. The four technical and delivery modules follow with chapter shortcuts and an overview illustration, then the chapter sequence. Each chapter uses a named `section`, stable ID, and `tabIndex={-1}` so keyboard users reach the linked heading or section. When the illustration already presents the title, retain the semantic heading with `context-sr-only`.
- **Chapter figures** use [IndustryChapterFigure](../../../web/app/industry/industry-chapter-figure.tsx) and [the chapter stylesheet](../../../web/app/industry/industry-chapter.module.css). Save approved artwork under `web/public/editorial/industry/`, pass its actual dimensions and bilingual alternative text, and keep the figure's native proportions. The image links to the original at full size and has a provenance caption. Keep source citations alongside the relevant text and link to publisher figures where reuse is uncertain.
- **Content and evidence cards** use the single-column `cardGrid` and `infoCard` patterns. Use short explanations below technical labels, quiet borders on static cards, and link to canonical company or project profiles where the source records support the relationship. Reserve the rainbow border for interactive states on linked surfaces and keep a separate visible keyboard focus outline.
- **Bilingual copy** uses committed English and Simplified Chinese fields and `LocalizedCopy`. Preserve original source titles, names, dates, claim scope and the distinction between confirmed evidence and editorial interpretation.

## Choose a module pattern

| Module | Reader path and owning files |
| --- | --- |
| **Technology & System** | Six chapters cover the turbine, floating platform, mooring and anchoring, power cables, electrical systems and integration. Lead with the chapter illustration, then how it works, types or components, engineering considerations and technical references. Use [technology.tsx](../../../web/app/industry/technology.tsx) and [technology-chapters.ts](../../../web/data/industry/technology-chapters.ts). |
| **Industry & Supply Chain** | Five sectors cover components and equipment, manufacturing and fabrication, engineering and services, installation and logistics, and development and operations. Each opens with its figure and follows with key activities and representative companies. Resolve company IDs using the committed Industry catalogue. Use [supply-chain.tsx](../../../web/app/industry/supply-chain.tsx) and [supply-sectors.ts](../../../web/data/industry/supply-sectors.ts). |
| **Project Lifecycle** | Five sectors cover development and consenting, commercial and investment, engineering and manufacturing, installation and commissioning, and operations and decommissioning. Show activities, participants, deliverables, related records and further reading. Preserve the 17 original steps and supported former anchors. Use [lifecycle.tsx](../../../web/app/industry/lifecycle.tsx) and [lifecycle-sectors.ts](../../../web/data/industry/lifecycle-sectors.ts). |
| **Power, Market & Finance** | Five sectors cover transmission and grid, electricity market and PPA, revenue support and policy, project economics, and investment and financing. Explain the mechanism, concepts, participants and outcome, with evidence links and related records. Keep physical flows, ownership and cash flows distinct. Use [learning-sections.tsx](../../../web/app/industry/learning-sections.tsx) and [learning-power.ts](../../../web/data/industry/learning-power.ts). |
| **Country Ecosystems** | Start with the collage and four illustrated links to the country guides, then comparison rows, relationship cards and dated evidence cards. Put one topic on each line within each country comparison card. Keep the source link and claim context together. Use [country-overview.tsx](../../../web/app/industry/country-overview.tsx). |

## Country guide pattern

- Use the common four-country switcher, highlight the current guide with `aria-current="page"`, then give the guide its own masthead, summary, review date and start link.
- Follow with the six chapter shortcuts and the index of 22 research questions. Keep chapter IDs and original question IDs (`{country}-topic-{NN}`) stable. [CountryDeepLinks](../../../web/app/industry/country-deep-links.tsx) opens targeted disclosures and moves focus to the appropriate section or summary.
- Show the country-specific overview, key relationships and relevant diagrams by default. Use native disclosures for detailed research and sources. Keep wide tables independently scrollable and keyboard reachable rather than forcing the overall page to scroll sideways.
- Keep industrial capability, R&D, announcements, awards, construction and operational assets distinct. Follow each guide's documented regulatory and commercial arrangements. Use the existing source records and metadata to explain the scope of each claim.

## Verify the extension

- Open the hub, the module route, and a direct chapter URL. Test hub pills, figure links, chapter jumps, focus visibility, back/forward navigation and any preserved fragment links.
- Review English and Simplified Chinese, light and dark, at 320 px, 390 px, near 960 px and desktop. Confirm the shortcut grid wraps, the full artwork is visible and the page has no horizontal overflow.
- Check [Industry Map browser coverage](../../../web/tests/browser/industry-map.spec.ts) and the [country guide acceptance commands](../../../web/tests/browser/README.md#industry-guide-acceptance). Verify all affected routes and evidence links. Follow the [repository validation baseline](../../../AGENTS.md#validation-baseline).
