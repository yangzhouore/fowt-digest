import Link from "next/link";
import { getIndustryMap, industryCompanyCount, industryRoleLabels, resolveProjectCompanyId } from "../../data/industry/industry-map";
import { getCompanyProfileHref } from "../../data/connected-context-adapter";
import { getProjectBySlug } from "../../data/project-adapter";
import { categoryLabelsZh, crossCutting, lifecycleStages, supplyTiers, systemTopics } from "../../data/industry/learning-content";
import { countryEcosystemsPath } from "../../data/industry/learning-modules";
import { powerFlows, powerGlossary, powerTopics } from "../../data/industry/learning-power";
import { assertUKGuide } from "../../data/industry/uk-guide-validator";
import ukGuideData from "../../data/industry/uk-system-guide.json";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import styles from "./industry-learning.module.css";

function UKTopic({ number }: { number: number }) {
  return <Link href={`/industry/uk#uk-topic-${String(number).padStart(2, "0")}`}><Copy en="UK guide evidence" zh="英国指南依据" /></Link>;
}

export function Technology() {
  return <div className={styles.cards}>{systemTopics.map((topic) => {
    const projects = topic.projects.flatMap(slug => getProjectBySlug(slug) ?? []);
    const companies = new Map<string, string>();
    for (const project of projects) {
      for (const relation of project.relationships) {
        if (!topic.roles.includes(relation.role) || !relation.sourceIds.length) continue;
        const href = getCompanyProfileHref(resolveProjectCompanyId(relation.id, relation.industryCompanyId));
        if (href && !companies.has(href)) companies.set(href, relation.companyName);
      }
    }
    return <section className={styles.panel} key={topic.title.en}>
      <h2><Copy {...topic.title} /></h2>
      <dl className={styles.facts}>
        <dt><Copy en="What it is" zh="是什么" /></dt><dd><Copy {...topic.what} /></dd>
        <dt><Copy en="What it does" zh="有什么作用" /></dt><dd><Copy {...topic.purpose} /></dd>
        <dt><Copy en="Types and approaches" zh="类型与方法" /></dt><dd><Copy {...topic.types} /></dd>
      </dl>
      <details>
        <summary><Copy en="Related companies and projects" zh="相关企业与项目" /></summary>
        {companies.size > 0 && <ul>{[...companies].map(([href, name]) => <li key={href}><Link href={href} translate="no">{name}</Link></li>)}</ul>}
        {!companies.size && <p><Copy en="See the project record for its documented participants." zh="项目记录中列有已记录的参与方。" /></p>}
        <ul>{projects.map(project => <li key={project.id}><Link href={`/projects/${project.slug}`} translate="no">{project.name}</Link></li>)}</ul>
        <p><UKTopic number={topic.topic} /></p>
      </details>
    </section>;
  })}</div>;
}

const categories = getIndustryMap().flatMap(stage => stage.categories);

export function SupplyChain() {
  return <>
    <section className={styles.section}>
      <h2><Copy en="From materials to project delivery" zh="从原材料到项目交付" /></h2>
      <ol className={styles.flow} role="list">
        {supplyTiers.map(tier => <li key={tier.title.en}><strong><Copy {...tier.title} /></strong><div><Copy {...tier.items} /></div></li>)}
      </ol>
      <p className={styles.caption}><Copy en="These tiers explain what gets delivered. Contracts can combine tiers or connect them directly." zh="这些层级用于解释交付内容。合同可以合并多个层级，也可直接跨层签订。" /></p>
    </section>
    <section className={styles.panel}>
      <h2><Copy en="Services across the chain" zh="贯穿供应链的服务" /></h2>
      <ul>{crossCutting.map(service => <li key={service.en}><Copy {...service} /></li>)}</ul>
      <p><Link href="/industry/uk#uk-chain"><Copy en="Read the complete chain in the UK guide" zh="阅读英国指南的完整产业链" /></Link></p>
    </section>
    <section className={styles.section}>
      <h2><Copy en="Explore the existing industry categories" zh="浏览现有产业类别" /></h2>
      <p><Copy en={`The directory brings together ${industryCompanyCount} companies and institutions across ${categories.length} categories and ${Object.keys(industryRoleLabels).length} roles. A company can appear in several categories with one profile.`} zh={`企业目录收录 ${industryCompanyCount} 家企业和机构，覆盖 ${categories.length} 个类别及 ${Object.keys(industryRoleLabels).length} 种角色。同一企业可出现在多个类别中，但只有一份档案。`} /></p>
      <div className={styles.cards}>{categories.map(category => <details className={styles.panel} key={category.id}>
        <summary><Copy en={category.title} zh={categoryLabelsZh[category.id] ?? category.title} /> ({category.companies.length})</summary>
        <ul>{category.companies.slice(0, 3).map(company => <li key={company.id}><Link href={`/companies/${company.id}`} translate="no">{company.name}</Link></li>)}</ul>
        <p><Link href="/companies"><Copy en="Open Companies to filter by category" zh="打开企业目录并按类别筛选" /></Link></p>
      </details>)}</div>
    </section>
  </>;
}

const ukGuide: unknown = ukGuideData;
assertUKGuide(ukGuide);
const lifecycleTopic = ukGuide.topics.find(topic => topic.number === 3)!;
const lifecycleEn = lifecycleTopic.content.en.find(block => block.type === "table")!.rows;
const lifecycleZh = lifecycleTopic.content.zh.find(block => block.type === "table")!.rows;

export function Lifecycle() {
  return <>
    <section className={styles.section}>
      <h2><Copy en="Seven stages at a glance" zh="七个阶段一览" /></h2>
      <p><Copy en="Real projects run workstreams in parallel and revisit decisions as new information arrives." zh="实际项目的多条工作线会并行推进，获得新信息后也会重新审视已作出的决定。" /></p>
      <ol className={styles.timeline} role="list">
        {lifecycleStages.map((stage, index) => <li key={stage.id}><a href={`#${stage.id}`}><span aria-hidden="true">{index + 1}</span><Copy {...stage.title} /></a></li>)}
      </ol>
    </section>
    <div className={styles.cards}>{lifecycleStages.map((stage) => <section id={stage.id} className={`${styles.panel} ${styles.section}`} key={stage.id}>
      <h2><Copy {...stage.title} /></h2>
      <dl className={styles.facts}>
        <dt><Copy en="What happens" zh="主要活动" /></dt><dd><Copy {...stage.what} /></dd>
        <dt><Copy en="Main participants" zh="主要参与方" /></dt><dd><Copy {...stage.who} /></dd>
        <dt><Copy en="Typical deliverables" zh="典型交付物" /></dt><dd><Copy {...stage.output} /></dd>
      </dl>
      <details>
        <summary><Copy en="Steps in the original lifecycle" zh="原生命周期中的步骤" /></summary>
        <ul>{lifecycleEn.slice(stage.rows[0], stage.rows[1]).map((row, index) => <li key={row[0]}><Copy en={row[0]} zh={lifecycleZh[stage.rows[0] + index][0]} /></li>)}</ul>
      </details>
      <p><UKTopic number={stage.topic} /></p>
    </section>)}</div>
    <div className={styles.pathNav}>
      <Link href="/industry/uk#uk-topic-03"><Copy en="Read all 17 steps and their decision criteria" zh="阅读全部 17 个步骤及决策条件" /></Link>
      <Link href="/projects"><Copy en="Explore project stages and evidence" zh="浏览项目阶段与依据" /></Link>
    </div>
  </>;
}

export function Power() {
  return <>
    {powerFlows.map(flow => <section className={styles.panel} key={flow.title.en}>
      <h2><Copy {...flow.title} /></h2>
      <p><Copy {...flow.note} /></p>
      <ol className={styles.flow} role="list">{flow.steps.map(step => <li key={step.en}><Copy {...step} /></li>)}</ol>
    </section>)}
    <div className={styles.cards}>{powerTopics.map(topic => <section className={styles.panel} key={topic.title.en}>
      <h2><Copy {...topic.title} /></h2><p><Copy {...topic.text} /></p><p><UKTopic number={topic.topic} /></p>
    </section>)}</div>
    <section className={styles.section}>
      <h2><Copy en="Plain-language glossary" zh="术语简释" /></h2>
      <dl className={`${styles.cards} ${styles.glossary}`}>{powerGlossary.map(entry => <div className={styles.panel} key={entry.term}>
        <dt>{entry.term}</dt><dd><Copy {...entry.text} /></dd>
      </div>)}</dl>
    </section>
    <Link href={`${countryEcosystemsPath}#country-comparison`}><Copy en="Compare country-specific ownership and revenue rules" zh="比较各国的资产所有权与收入规则" /></Link>
  </>;
}
