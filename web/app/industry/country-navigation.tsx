import { localizeServerContent } from "../i18n/server-content";
import Link from "next/link";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { internationalStyles } from "./international-styles";
import { countryEcosystemsPath } from "../../data/industry/learning-modules";

export function CountryNavigation({ active = "overview" }: { active?: string }) {
  return localizeServerContent(<div className="industry-international"><style>{internationalStyles}</style><nav className="country-nav" aria-label="Industry country guides">
    <Link href="/industry"><Copy en="Industry Map" zh="产业图谱" /></Link>
    <Link href={`${countryEcosystemsPath}#country-comparison`} aria-current={active === "overview" ? "page" : undefined}><Copy en="Compare countries" zh="国家比较" /></Link>
    {[["uk", "United Kingdom", "英国"], ["germany", "Germany", "德国"], ["norway", "Norway", "挪威"], ["china", "China", "中国"]].map(([slug, en, zh]) => <Link key={slug} href={`/industry/${slug}`} aria-current={active === slug ? "page" : undefined}><Copy en={en} zh={zh} /></Link>)}
    <Link href="/companies"><Copy en="Company directory" zh="企业目录" /></Link>
  </nav></div>);
}
