import Link from "next/link";
import { lifecycleStages } from "../../data/industry/learning-content";
import { countryEcosystemsPath } from "../../data/industry/learning-modules";
import { powerFlows, powerGlossary, powerTopics } from "../../data/industry/learning-power";
import { assertUKGuide } from "../../data/industry/uk-guide-validator";
import ukGuideData from "../../data/industry/uk-system-guide.json";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import styles from "./industry-learning.module.css";

function UKTopic({ number }: { number: number }) {
  return <Link href={`/industry/uk#uk-topic-${String(number).padStart(2, "0")}`}><Copy en="UK guide evidence" zh="英国指南依据" /></Link>;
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
