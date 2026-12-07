import Link from "next/link";
import { bilingual as b } from "../../data/industry/learning-modules";
import { lifecycleSectors } from "../../data/industry/lifecycle-sectors";
import { assertUKGuide } from "../../data/industry/uk-guide-validator";
import ukGuideData from "../../data/industry/uk-system-guide.json";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { IndustryChapterFigure } from "./industry-chapter-figure";
import { IndustryChapterShortcuts } from "./industry-chapter-shortcuts";
import styles from "./industry-chapter.module.css";

const overviewImage = {
  file: "project-lifecycle-overview",
  width: 1672,
  height: 941,
  alt: b(
    "Seven-stage project lifecycle from development and permitting through financing, construction, installation, operation and decommissioning.",
    "项目生命周期七阶段示意图，涵盖开发、许可、融资、建造、安装、运营和退役。",
  ),
};

const legacyAnchors: Record<string, string> = {
  manufacturing: "engineering",
  operations: "decommissioning",
};

const ukGuide: unknown = ukGuideData;
assertUKGuide(ukGuide);
const lifecycleTopic = ukGuide.topics.find(topic => topic.number === 3)!;
const lifecycleEn = lifecycleTopic.content.en.find(block => block.type === "table")!.rows;
const lifecycleZh = lifecycleTopic.content.zh.find(block => block.type === "table")!.rows;

export function Lifecycle() {
  return <>
    <IndustryChapterShortcuts label="Project lifecycle sectors / 项目生命周期板块" chapters={lifecycleSectors} />
    <IndustryChapterFigure illustration={overviewImage} title={b("Project Lifecycle", "项目生命周期")} />
    <p className={styles.principle}>
      <Copy
        en="The seven-stage illustration gives a broad view. The five sectors below group the work for easier reading. On real projects, surveys, design, permitting, procurement and other workstreams often overlap."
        zh="示意图概述了七个阶段。下方将工作归纳为五个板块，便于阅读。在实际项目中，勘测、设计、审批、采购等工作往往交叉推进。"
      />
    </p>
    {lifecycleSectors.map(sector => (
      <section id={sector.id} className={styles.chapter} aria-labelledby={`${sector.id}-heading`} tabIndex={-1} key={sector.id}>
        <header id={legacyAnchors[sector.id]}>
          <h2 className="context-sr-only" id={`${sector.id}-heading`}><Copy {...sector.title} /></h2>
          <IndustryChapterFigure illustration={sector.illustration} title={sector.title} />
        </header>
        <p className={styles.principle}><Copy {...sector.overview} /></p>
        <div>
          <h3><Copy en="Key activities" zh="主要活动" /></h3>
          <dl className={styles.cardGrid}>
            {sector.activities.map(({ title, description }) => (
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
          <h3><Copy en="Key deliverables" zh="主要交付物" /></h3>
          <p><Copy {...sector.deliverables} /></p>
        </div>
        <div>
          <h3><Copy en="Related companies & projects" zh="相关企业与项目" /></h3>
          <ul className={styles.cardGrid} role="list">
            {sector.examples.map(({ href, label, description }) => (
              <li key={href}>
                <Link className={styles.companyCard} href={href}>
                  <strong><Copy {...label} /></strong>
                  <span><Copy {...description} /></span>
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
        <details>
          <summary><Copy en="Steps in the original lifecycle" zh="原生命周期中的步骤" /></summary>
          <ul>
            {sector.rows.map(index => (
              <li key={index}><Copy en={lifecycleEn[index][0]} zh={lifecycleZh[index][0]} /></li>
            ))}
          </ul>
        </details>
      </section>
    ))}
    <p><Link href="/industry/uk#uk-topic-03"><Copy en="Read all 17 steps and their decision criteria" zh="阅读全部 17 个步骤及决策条件" /></Link></p>
  </>;
}
