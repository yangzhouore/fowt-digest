import Image from "next/image";
import Link from "next/link";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";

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

export function CountryGuideNavigation({ active }: { active: (typeof countries)[number]["slug"] }) {
  return <nav className="country-guide-switcher" aria-label="Industry country guides / 各国行业指南">
    <CountryGuideCards active={active} />
  </nav>;
}
