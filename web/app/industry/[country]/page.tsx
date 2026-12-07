import { localizeServerContent } from "../../i18n/server-content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { countryGuides } from "../../../data/industry/country-guides";
import { CountrySystemGuide } from "../country-system-guide";

export const dynamicParams = false;
export function generateStaticParams() { return countryGuides.map((g) => ({ country: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params; const guide = countryGuides.find((g) => g.slug === country);
  return guide ? { title: `${guide.name.en} Floating Wind Industry Guide`, description: guide.summary.en } : {};
}
export default async function CountryIndustryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params; const guide = countryGuides.find((g) => g.slug === country);
  if (!guide) notFound();
  return localizeServerContent(<main className="industry-page"><CountrySystemGuide guide={guide} /></main>);
}
