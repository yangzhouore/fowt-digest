import { technologyChapters } from "../../data/industry/technology-chapters";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import styles from "./technology.module.css";

const chapterColors: Record<string, string> = {
  "wind-turbine": "technology",
  "floating-platform": "policy",
  "mooring-anchoring": "project",
  "power-cables": "supply_chain",
  "electrical-systems": "standards",
  "system-integration": "software",
};

export function TechnologyShortcuts({ pathname = "" }: { pathname?: string }) {
  return <nav className={styles.chapterGrid} aria-label="Technology sections / 技术章节">
    {technologyChapters.map(chapter => <a
      className={`briefing-category ${styles.chapterCard}`}
      data-category={chapterColors[chapter.id]}
      href={`${pathname}#${chapter.id}`}
      key={chapter.id}
    >
      <Copy {...chapter.title} />
    </a>)}
  </nav>;
}
