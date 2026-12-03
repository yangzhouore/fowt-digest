import { technologyChapters } from "../../data/industry/technology-chapters";
import { IndustryChapterShortcuts } from "./industry-chapter-shortcuts";

const chapterColors: Record<string, string> = {
  "wind-turbine": "technology",
  "floating-platform": "policy",
  "mooring-anchoring": "project",
  "power-cables": "supply_chain",
  "electrical-systems": "standards",
  "system-integration": "software",
};

export function TechnologyShortcuts({ pathname = "" }: { pathname?: string }) {
  return <IndustryChapterShortcuts
    label="Technology sections / 技术章节"
    chapters={technologyChapters.map(({ id, title }) => ({ id, title, category: chapterColors[id] }))}
    pathname={pathname}
  />;
}
