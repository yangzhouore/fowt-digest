import { localizeServerContent } from "../i18n/server-content";
import Image from "next/image";
import Link from "next/link";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { internationalStyles } from "./international-styles";
import { countryEcosystemsPath } from "../../data/industry/learning-modules";

const countries = [
  { slug: "uk", en: "United Kingdom", zh: "英国", flag: "gb" },
  { slug: "germany", en: "Germany", zh: "德国", flag: "de" },
  { slug: "norway", en: "Norway", zh: "挪威", flag: "no" },
  { slug: "china", en: "China", zh: "中国", flag: "cn" },
] as const;

export function CountryFlag({ country }: { country: (typeof countries)[number]["slug"] }) {
  const flag = countries.find(({ slug }) => slug === country)!.flag;
  return <Image src={`/flags/${flag}.svg`} alt="" width={24} height={18} />;
}

export function CountryGuideCards({ active }: { active?: string }) {
  return <ul className="country-overview-list" role="list">
    {countries.map(({ slug, en, zh }) => <li key={slug}>
      <Link className="country-overview-card" href={`/industry/${slug}`} aria-current={active === slug ? "page" : undefined}>
        <span className="country-name country-guide-name">
          <Copy en={en} zh={zh} /><CountryFlag country={slug} />
          <span className="country-guide-arrow" aria-hidden="true">→</span>
        </span>
      </Link>
    </li>)}
  </ul>;
}

export function CountryNavigation({ active = "overview" }: { active?: string }) {
  return localizeServerContent(<div className="industry-international"><style>{internationalStyles}</style><nav className="country-nav" aria-label="Industry country guides">
    <Link href="/industry"><Copy en="Industry Map" zh="产业图谱" /></Link>
    <Link href={`${countryEcosystemsPath}#country-comparison`} aria-current={active === "overview" ? "page" : undefined}><Copy en="Compare countries" zh="国家比较" /></Link>
    {countries.map(({ slug, en, zh }) => <Link key={slug} href={`/industry/${slug}`} aria-current={active === slug ? "page" : undefined}><Copy en={en} zh={zh} /></Link>)}
    <Link href="/companies"><Copy en="Company directory" zh="企业目录" /></Link>
  </nav></div>);
}
