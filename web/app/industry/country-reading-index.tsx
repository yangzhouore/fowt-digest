import { bilingual as b } from "../../data/industry/learning-modules";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";

const themes = [
  { title: b("Market Overview", "市场概况"), topic: 18 },
  { title: b("Policy & Regulation", "政策与监管"), topic: 4 },
  { title: b("Industrial Capabilities", "产业能力"), topic: 5 },
  { title: b("Infrastructure", "基础设施"), topic: 15 },
  { title: b("Commercial Model", "商业模式"), topic: 13 },
  { title: b("Projects & Companies", "项目与企业"), topic: 19 },
  { title: b("Challenges & Outlook", "挑战与展望"), topic: 21 },
];

export function CountryReadingIndex({ country }: { country: string }) {
  return <nav className="uk-chapter-nav" aria-label="Country guide themes / 国家指南主题">
    {themes.map(({ title, topic }) => (
      <a key={topic} href={`#${country}-topic-${String(topic).padStart(2, "0")}`}><Copy {...title} /></a>
    ))}
  </nav>;
}
