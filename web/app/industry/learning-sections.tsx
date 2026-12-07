import Link from "next/link";
import { bilingual as b } from "../../data/industry/learning-modules";
import { powerSectors } from "../../data/industry/learning-power";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { IndustryChapterFigure } from "./industry-chapter-figure";
import { IndustryChapterShortcuts } from "./industry-chapter-shortcuts";
import styles from "./industry-chapter.module.css";

const overviewImage = {
  file: "power-market-and-finance-overview",
  width: 1672,
  height: 941,
  alt: b(
    "Conceptual overview linking floating wind generation, power sales, project revenue, investment, costs and risks.",
    "概念示意图将浮式风电发电、售电、项目收入、投资、成本及风险联系起来。",
  ),
};

export function Power() {
  return <>
    <IndustryChapterShortcuts label="Power, market and finance sectors / 电力、市场与融资板块" chapters={powerSectors} />
    <IndustryChapterFigure illustration={overviewImage} title={b("Power, Market & Finance", "电力、市场与融资")} />
    <p className={styles.principle}>
      <Copy
        en="The overview uses illustrative cost shares. The guide below explains the difference between revenue support (CfD) and a measure of lifetime cost (LCOE)."
        zh="总览中的成本占比仅用于示意。下文将分别介绍收入支持机制（CfD）与全寿命成本指标（LCOE）。"
      />
    </p>
    {powerSectors.map(sector => (
      <section id={sector.id} className={styles.chapter} aria-labelledby={`${sector.id}-heading`} tabIndex={-1} key={sector.id}>
        <header>
          <h2 className="context-sr-only" id={`${sector.id}-heading`}><Copy {...sector.title} /></h2>
          <IndustryChapterFigure title={sector.title} illustration={{
            file: sector.id,
            width: 1672,
            height: 941,
            alt: sector.illustrationAlt,
          }} />
        </header>
        <p className={styles.principle}><Copy {...sector.overview} /></p>
        <div className={styles.principle}>
          <h3><Copy en="How it works" zh="运作方式" /></h3>
          <p><Copy {...sector.mechanism} /></p>
        </div>
        <div>
          <h3><Copy en="Key concepts" zh="关键概念" /></h3>
          <dl className={styles.cardGrid}>
            {sector.concepts.map(([title, description]) => (
              <div className={styles.infoCard} key={title.en}>
                <dt><Copy {...title} /></dt>
                <dd><Copy {...description} /></dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.principle}>
          <h3><Copy en="Key participants" zh="主要参与方" /></h3>
          <p><Copy {...sector.participants} /></p>
        </div>
        <div className={styles.principle}>
          <h3><Copy en="Key outcome" zh="主要成果" /></h3>
          <p><Copy {...sector.outcome} /></p>
        </div>
        <div>
          <h3><Copy en="Related projects and companies" zh="相关项目与企业" /></h3>
          <ul className={styles.cardGrid} role="list">
            {sector.projects.map(({ href, label, note }) => (
              <li key={href}>
                <Link className={styles.companyCard} href={href}>
                  <strong><Copy {...label} /></strong>
                  <span><Copy {...note} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3><Copy en="Further reading" zh="延伸阅读" /></h3>
          <ol className={styles.referenceList}>
            {sector.references.map(({ href, label }) => (
              <li key={href}><Link href={href}><Copy {...label} /></Link></li>
            ))}
          </ol>
        </div>
      </section>
    ))}
  </>;
}
