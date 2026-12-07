import Link from "next/link";
import { countryEcosystemsPath } from "../../data/industry/learning-modules";
import { powerFlows, powerGlossary, powerTopics } from "../../data/industry/learning-power";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import styles from "./industry-learning.module.css";

function UKTopic({ number }: { number: number }) {
  return <Link href={`/industry/uk#uk-topic-${String(number).padStart(2, "0")}`}><Copy en="UK guide evidence" zh="英国指南依据" /></Link>;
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
