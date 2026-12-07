import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industryModules } from "../../../../data/industry/learning-modules";
import { LocalizedCopy as Copy } from "../../../i18n/localized-copy";
import { CountryOverview } from "../../country-overview";
import { Power } from "../../learning-sections";
import { Lifecycle } from "../../lifecycle";
import { SupplyChain } from "../../supply-chain";
import { Technology } from "../../technology";
import styles from "../../industry-learning.module.css";

type Props = { params: Promise<{ sector: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industryModules.map(({ slug }) => ({ sector: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector } = await params;
  const entry = industryModules.find(({ slug }) => slug === sector);
  return entry ? { title: entry.title.en, description: entry.intro.en } : {};
}

const sections = {
  technology: Technology,
  "supply-chain": SupplyChain,
  "project-lifecycle": Lifecycle,
  "power-market-finance": Power,
  "country-ecosystems": CountryOverview,
};

export default async function LearningPage({ params }: Props) {
  const { sector } = await params;
  const entry = industryModules.find(({ slug }) => slug === sector);
  if (!entry) notFound();
  const Content = sections[entry.slug];
  const moduleNav = <nav className={styles.pathNav} aria-label="Industry Map">
    <Link href="/industry"><Copy en="Industry Map" zh="产业图谱" /></Link>
    {industryModules.map(({ slug, title }) => <Link key={slug} href={`/industry/learn/${slug}`} aria-current={slug === sector ? "page" : undefined}><Copy {...title} /></Link>)}
  </nav>;

  return <main className={styles.page}>
    <header className={styles.intro}>
      <h1><Copy {...entry.title} /></h1>
      <p><Copy {...entry.intro} /></p>
    </header>
    {entry.slug !== "technology" && entry.slug !== "supply-chain" && entry.slug !== "project-lifecycle" && entry.slug !== "power-market-finance" && moduleNav}
    <Content />
  </main>;
}
