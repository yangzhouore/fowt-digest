import type { Metadata } from "next";
import Link from "next/link";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { countryEcosystemsPath, industryModules } from "../../data/industry/learning-modules";
import { TurbineSystemImage } from "./turbine-overview-figure";
import styles from "./industry-learning.module.css";

export const metadata: Metadata = {
  title: "Industry Map",
  description:
    "Learn how floating offshore wind works, who delivers it, how projects progress and how four countries organise the industry.",
};

export default function IndustryPage() {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <h1><Copy en="Industry Map" zh="产业图谱" /></h1>
        <p><Copy en="From technology to commercial operation. Explore how the system works, who delivers it and how projects earn revenue in different countries." zh="从技术原理到商业运营，了解系统如何工作、谁负责交付，以及不同国家的项目如何取得收入。" /></p>
      </header>
      <ol className={styles.grid} role="list">
        {industryModules.map((module, index) => (
          <li className={styles.card} key={module.slug}>
            {module.slug === "technology" && (
              <figure className={styles.cardFigure}>
                <TurbineSystemImage sizes="(max-width: 650px) calc(100vw - 96px), 600px" />
                <figcaption className={styles.caption}>
                  <Copy en="User-supplied AI-generated illustration · not to scale" zh="用户提供的 AI 生成插图 · 未按比例绘制" />
                </figcaption>
              </figure>
            )}
            <p className={styles.caption}>{String(index + 1).padStart(2, "0")}</p>
            <h2><Link href={`/industry/learn/${module.slug}`}><Copy {...module.title} /></Link></h2>
            <p><Copy {...module.intro} /></p>
            <ul className={styles.topics} role="list">
              {module.topics.map((topic) => <li key={topic.en}><Copy {...topic} /></li>)}
            </ul>
            <figure className={styles.reference}>
              <a className={styles.sourceLink} href={module.reference.url}><Copy {...module.reference.title} /></a>
              <figcaption className={styles.caption}>{module.reference.credit}</figcaption>
            </figure>
          </li>
        ))}
      </ol>
      <div className={styles.pathNav}>
        <Link id="country-comparison" href={`${countryEcosystemsPath}#country-comparison`}><Copy en="Country comparison" zh="国家比较" /></Link>
        <Link href="/companies"><Copy en="Company directory" zh="企业目录" /></Link>
      </div>
      <details className={styles.legacy}>
        <summary><Copy en="Looking for the earlier UK chapter links?" zh="寻找原英国章节链接？" /></summary>
        <div className={styles.pathNav}>
          {[["chain", "Complete chain", "完整产业链"], ["machine", "Machine", "机器"], ["develop", "Development", "开发"], ["power", "Power and money", "电力与资金"], ["actors", "UK actors", "英国主体"], ["risks", "Risks", "风险"]].map(([id, en, zh]) => (
            <Link id={`uk-${id}`} href={`/industry/uk#uk-${id}`} key={id}><Copy en={en} zh={zh} /></Link>
          ))}
        </div>
      </details>
    </main>
  );
}
