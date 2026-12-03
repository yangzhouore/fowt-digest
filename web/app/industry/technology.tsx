import Link from "next/link";
import { technologyChapters } from "../../data/industry/technology-chapters";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { TechnologyChapterFigure } from "./technology-chapter-figure";
import { TurbineOverviewFigure } from "./turbine-overview-figure";
import styles from "./technology.module.css";

type Chapter = (typeof technologyChapters)[number];

const chapterColors: Record<string, string> = {
  "wind-turbine": "technology",
  "floating-platform": "policy",
  "mooring-anchoring": "project",
  "power-cables": "supply_chain",
  "electrical-systems": "standards",
  "system-integration": "software",
};

function Considerations({ chapter }: { chapter: Chapter }) {
  return <div>
    <h3><Copy en="Key engineering considerations" zh="关键工程要点" /></h3>
    <ul className={styles.cardGrid} role="list">
      {chapter.considerations.map(({ title, text }) => <li className={styles.infoCard} key={title.en}>
        <strong><Copy {...title} /></strong>
        <p><Copy {...text} /></p>
      </li>)}
    </ul>
  </div>;
}

export function Technology() {
  return <>
    <nav className={styles.chapterGrid} aria-label="Technology sections / 技术章节">
      {technologyChapters.map(chapter => <a
        className={`briefing-category ${styles.chapterCard}`}
        data-category={chapterColors[chapter.id]}
        href={`#${chapter.id}`}
        key={chapter.id}
      >
        <Copy {...chapter.title} />
      </a>)}
    </nav>
    <TurbineOverviewFigure />
    {technologyChapters.map(chapter => <section id={chapter.id} className={styles.chapter} aria-labelledby={`${chapter.id}-heading`} key={chapter.id} tabIndex={-1}>
      <header className="context-sr-only">
        <h2 id={`${chapter.id}-heading`}><Copy {...chapter.title} /></h2>
        <p><Copy {...chapter.intro} /></p>
      </header>
      <TechnologyChapterFigure illustration={chapter.illustration} title={chapter.title} />
      <div className={styles.principle}>
        <h3><Copy en="How it works" zh="工作原理" /></h3>
        <p><Copy {...chapter.how} /></p>
      </div>
      <div className={styles.chapterDetails}>
        <div>
          <h3><Copy en="Main types and components" zh="主要类型与部件" /></h3>
          <dl className={styles.cardGrid}>
            {chapter.components.map(item => <div className={styles.infoCard} key={item.title.en}>
              <dt><Copy {...item.title} /></dt>
              <dd><Copy {...item.text} /></dd>
            </div>)}
          </dl>
        </div>
        <Considerations chapter={chapter} />
      </div>
      <div className={styles.references}>
        <h3><Copy en="Technical references" zh="技术参考" /></h3>
        <ol className={styles.referenceList}>
          <li><Link href={`/industry/uk#uk-topic-${String(chapter.topic).padStart(2, "0")}`}><Copy en="UK guide evidence" zh="英国指南依据" /></Link></li>
          <li><a href={chapter.visual.view}><Copy {...chapter.visual.label} /></a> · {chapter.visual.publisher}</li>
          {chapter.visual.source !== chapter.visual.view && <li><a href={chapter.visual.source}><Copy en="Publisher’s technical notes" zh="发布方技术说明" /></a></li>}
        </ol>
        {chapter.visual.note && <p className={styles.caption}><Copy {...chapter.visual.note} /></p>}
      </div>
    </section>)}
  </>;
}
