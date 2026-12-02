import type { Metadata } from "next";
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
      <CountryNavigation />
      <CountryOverview />
    </main>
  );
}
