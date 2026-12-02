import type { Metadata } from "next";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { CountryOverview } from "./country-overview";
import { CountryNavigation } from "./country-navigation";

export const metadata: Metadata = {
  title: "Industry Map",
  description:
    "Compare the UK, Germany, Norway and China floating wind supply chains, project development, permissions, electricity and money.",
};

export default function IndustryPage() {
  return (
    <main className="industry-page">
      <header className="industry-hero">
        <h1><Copy en="Industry Map" zh="产业图谱" /></h1>
        <p><Copy en="Compare how the UK, Germany, Norway and China develop floating offshore wind, from supply chains and approvals to electricity markets." zh="比较英国、德国、挪威和中国如何发展浮式海上风电，涵盖供应链、项目审批和电力市场。" /></p>
      </header>
      <CountryNavigation />
      <CountryOverview />
    </main>
  );
}
