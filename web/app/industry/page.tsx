import type { Metadata } from "next";
import Link from "next/link";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { countryEcosystemsPath, industryModules } from "../../data/industry/learning-modules";
import { lifecycleSectors } from "../../data/industry/lifecycle-sectors";
import { powerSectors } from "../../data/industry/learning-power";
import { supplySectors } from "../../data/industry/supply-sectors";
import { IndustryChapterShortcuts } from "./industry-chapter-shortcuts";
import { IndustryModuleImage } from "./industry-module-image";
import { TechnologyShortcuts } from "./technology-shortcuts";
import styles from "./industry-learning.module.css";

export const metadata: Metadata = {
  title: "Industry Map",
  description:
    "Learn how floating offshore wind works, who delivers it, how projects progress and how four countries organise the industry.",
};

const moduleColors = {
  technology: "software",
  "supply-chain": "supply_chain",
  "project-lifecycle": "project",
  "power-market-finance": "standards",
  "country-ecosystems": "policy",
} satisfies Record<(typeof industryModules)[number]["slug"], string>;

export default function IndustryPage() {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <h1><Copy en="Industry Map" zh="产业图谱" /></h1>
        <p><Copy en="From technology to commercial operation. Explore how the system works, who delivers it and how projects earn revenue in different countries." zh="从技术原理到商业运营，了解系统如何工作、谁负责交付，以及不同国家的项目如何取得收入。" /></p>
      </header>
      <nav className={styles.moduleShortcuts} aria-label="Industry modules / 产业图谱模块">
        {industryModules.map(({ slug, title }) => (
          <a className={`briefing-category ${styles.modulePill}`} data-category={moduleColors[slug]} href={`#${slug}`} key={slug}>
            <Copy {...title} />
          </a>
        ))}
      </nav>
      <ol className={styles.grid} role="list">
        {industryModules.map((module) => {
          const href = `/industry/learn/${module.slug}`;
          const image = <IndustryModuleImage module={module.slug} />;
          const hasChapterShortcuts = module.slug === "technology" || module.slug === "supply-chain" || module.slug === "project-lifecycle" || module.slug === "power-market-finance";
          return (
            <li className={styles.card} id={module.slug} tabIndex={-1} aria-labelledby={`${module.slug}-title`} key={module.slug}>
              {hasChapterShortcuts ? (
                <h2 id={`${module.slug}-title`}>
                  <Link className={styles.cardFigureLink} href={href} aria-labelledby={`${module.slug}-link-label`}>
                    {image}
                    <span className="context-sr-only" id={`${module.slug}-link-label`}><Copy {...module.title} /></span>
                  </Link>
                </h2>
              ) : (
                <>
                  {image}
                  <h2 id={`${module.slug}-title`}>
                    <Link className={`briefing-category ${styles.modulePill}`} data-category={moduleColors[module.slug]} href={href}>
                      <Copy {...module.title} />
                    </Link>
                  </h2>
                </>
              )}
              <p><Copy {...module.intro} /></p>
              {module.slug === "technology" && <TechnologyShortcuts pathname={href} />}
              {module.slug === "supply-chain" && <IndustryChapterShortcuts
                label="Supply chain sections / 供应链章节"
                chapters={supplySectors}
                pathname={href}
              />}
              {module.slug === "project-lifecycle" && <IndustryChapterShortcuts
                label="Project lifecycle sectors / 项目生命周期板块"
                chapters={lifecycleSectors}
                pathname={href}
              />}
              {module.slug === "power-market-finance" && <IndustryChapterShortcuts
                label="Power, market and finance sectors / 电力、市场与融资板块"
                chapters={powerSectors}
                pathname={href}
              />}
              {!hasChapterShortcuts && (
                <ul className={styles.topics} role="list">
                  {module.topics.map((topic) => <li key={topic.en}><Copy {...topic} /></li>)}
                </ul>
              )}
            </li>
          );
        })}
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
