import Link from "next/link";
import { getIndustryCompanies } from "../../data/industry/industry-map";
import { supplySectors } from "../../data/industry/supply-sectors";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { IndustryChapterFigure } from "./industry-chapter-figure";
import { IndustryChapterShortcuts } from "./industry-chapter-shortcuts";
import { IndustryModuleImage } from "./industry-module-image";
import styles from "./industry-chapter.module.css";

const companies = new Map(getIndustryCompanies().map(company => [company.id, company]));

export function SupplyChain() {
  return <>
    <IndustryChapterShortcuts label="Supply chain sections / 供应链章节" chapters={supplySectors} />
    <figure className={styles.reference}>
      <a className={styles.diagramLink} href="/editorial/industry/industry-and-supply-chain-overview.png">
        <IndustryModuleImage module="supply-chain" />
      </a>
      <figcaption className={styles.caption}>
        <Copy en="User-supplied conceptual illustration. Select the image to open it at full size." zh="用户提供的概念示意图。选择图片可查看全尺寸。" />
      </figcaption>
    </figure>

    {supplySectors.map(sector => <section id={sector.id} className={styles.chapter} aria-labelledby={sector.id + "-heading"} tabIndex={-1} key={sector.id}>
      <header className="context-sr-only">
        <h2 id={sector.id + "-heading"}><Copy {...sector.title} /></h2>
        <p><Copy {...sector.question} /></p>
      </header>
      <IndustryChapterFigure title={sector.title} illustration={{
        file: `supply-chain-${sector.id}`,
        width: 1672,
        height: 941,
        alt: sector.illustrationAlt,
      }} />
      <div>
        <h3><Copy en="Key activities" zh="主要活动" /></h3>
        <ul className={styles.cardGrid} role="list">
          {sector.activities.map(activity => <li className={styles.infoCard} key={activity.en}><Copy {...activity} /></li>)}
        </ul>
      </div>
      <div>
        <h3><Copy en="Key companies" zh="代表企业" /></h3>
        <ul className={styles.cardGrid} role="list">
          {sector.companies.map(({ id, role }) => {
            const company = companies.get(id);
            if (!company) throw new Error("Missing supply-chain company profile: " + id);
            return <li key={id}><Link className={styles.companyCard} href={"/companies/" + id}>
              <strong translate="no">{company.name}</strong>
              <span><Copy {...role} /></span>
            </Link></li>;
          })}
        </ul>
      </div>
    </section>)}
    <div>
      <Link href="/companies"><Copy en="Browse the company directory" zh="浏览企业目录" /></Link>
      <ol className={styles.referenceList}><li><Link href="/industry/uk#uk-chain"><Copy en="Read the complete chain in the UK guide" zh="阅读英国指南的完整产业链" /></Link></li></ol>
    </div>
  </>;
}
