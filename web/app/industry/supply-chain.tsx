import Link from "next/link";
import { getIndustryMap, industryCompanyCount, industryRoleLabels } from "../../data/industry/industry-map";
import { categoryLabelsZh, crossCutting, supplyTiers } from "../../data/industry/learning-content";
import { bilingual as b } from "../../data/industry/learning-modules";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { IndustryChapterShortcuts } from "./industry-chapter-shortcuts";
import { IndustryModuleImage } from "./industry-module-image";
import styles from "./industry-chapter.module.css";

const tiers = { id: "delivery-tiers", title: b("From materials to project delivery", "从原材料到项目交付"), category: "supply_chain" };
const services = { id: "cross-cutting-services", title: b("Services across the chain", "贯穿供应链的服务"), category: "technology" };
const directory = { id: "industry-categories", title: b("Explore the existing industry categories", "浏览现有产业类别"), category: "policy" };
const categories = getIndustryMap().flatMap(stage => stage.categories);

export function SupplyChain() {
  return <>
    <IndustryChapterShortcuts label="Supply chain sections / 供应链章节" chapters={[tiers, services, directory]} />
    <figure className={styles.reference}>
      <a className={styles.diagramLink} href="/editorial/industry/industry-and-supply-chain-overview.png">
        <IndustryModuleImage module="supply-chain" />
      </a>
      <figcaption className={styles.caption}>
        <Copy en="User-supplied conceptual illustration. Select the image to open it at full size." zh="用户提供的概念示意图。选择图片可查看全尺寸。" />
      </figcaption>
    </figure>

    <section id={tiers.id} className={styles.chapter} aria-labelledby="delivery-tiers-heading" tabIndex={-1}>
      <header>
        <h2 id="delivery-tiers-heading"><Copy {...tiers.title} /></h2>
        <p><Copy en="These tiers explain what gets delivered. Contracts can combine tiers or connect them directly." zh="这些层级用于解释交付内容。合同可以合并多个层级，也可直接跨层签订。" /></p>
      </header>
      <ol className={styles.cardGrid} role="list">
        {supplyTiers.map(tier => <li className={styles.infoCard} key={tier.title.en}>
          <strong><Copy {...tier.title} /></strong>
          <p><Copy {...tier.items} /></p>
        </li>)}
      </ol>
    </section>

    <section id={services.id} className={styles.chapter} aria-labelledby="cross-cutting-services-heading" tabIndex={-1}>
      <h2 id="cross-cutting-services-heading"><Copy {...services.title} /></h2>
      <ul className={styles.cardGrid} role="list">
        {crossCutting.map(service => <li className={styles.infoCard} key={service.en}><Copy {...service} /></li>)}
      </ul>
      <div>
        <h3><Copy en="Technical references" zh="技术参考" /></h3>
        <ol className={styles.referenceList}>
          <li><Link href="/industry/uk#uk-chain"><Copy en="Read the complete chain in the UK guide" zh="阅读英国指南的完整产业链" /></Link></li>
        </ol>
      </div>
    </section>

    <section id={directory.id} className={styles.chapter} aria-labelledby="industry-categories-heading" tabIndex={-1}>
      <header>
        <h2 id="industry-categories-heading"><Copy {...directory.title} /></h2>
        <p><Copy en={`The directory brings together ${industryCompanyCount} companies and institutions across ${categories.length} categories and ${Object.keys(industryRoleLabels).length} roles. A company can appear in several categories with one profile.`} zh={`企业目录收录 ${industryCompanyCount} 家企业和机构，覆盖 ${categories.length} 个类别及 ${Object.keys(industryRoleLabels).length} 种角色。同一企业可出现在多个类别中，但只有一份档案。`} /></p>
      </header>
      <div className={styles.cardGrid}>
        {categories.map(category => <details className={styles.infoCard} key={category.id}>
          <summary className={styles.categorySummary}><Copy en={category.title} zh={categoryLabelsZh[category.id] ?? category.title} /> ({category.companies.length})</summary>
          <ul>{category.companies.slice(0, 3).map(company => <li key={company.id}><Link href={`/companies/${company.id}`} translate="no">{company.name}</Link></li>)}</ul>
          <p><Link href="/companies"><Copy en="Open Companies to filter by category" zh="打开企业目录并按类别筛选" /></Link></p>
        </details>)}
      </div>
    </section>
  </>;
}
