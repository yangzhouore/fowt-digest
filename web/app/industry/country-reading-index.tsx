import { bilingual as b } from "../../data/industry/learning-modules";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import type { ReactNode } from "react";
import { CountryDeepLinks } from "./country-deep-links";

export const countrySections = [
  { id: "overview", title: b("At a Glance", "概览"), question: b("What makes this country’s floating wind ecosystem distinctive?", "这个国家的浮式风电生态有什么特点？"), numbers: [] },
  { id: "machine", title: b("Industry & Supply Chain", "产业与供应链"), question: b("Who makes, assembles and delivers a floating wind farm?", "谁负责制造、组装和交付浮式风电场？"), overview: b("Suppliers make and assemble equipment, marine contractors install it, and the developer coordinates the work. Grid operators and public authorities have separate responsibilities.", "供应商制造并组装设备，海工承包商负责安装，开发商统筹交付。电网运营商和公共机构各有独立职责。"), numbers: [1, 5, 7, 15, 16] },
  { id: "develop", title: b("Project Development & Regulation", "项目开发与监管"), question: b("What has to happen before construction can begin?", "开工前需要完成哪些工作？"), overview: b("Site rights, engineering, permits, connection and funding advance in parallel. Each decision has a different purpose, and projects must bring the work together before proceeding.", "场址权利、工程设计、许可、并网和融资并行推进。各项决定用途不同，项目须协调这些工作后才能推进。"), numbers: [2, 3, 4, 17] },
  { id: "power", title: b("Grid, Market & Finance", "电网、市场与融资"), question: b("How does electricity reach users, and how does the project earn revenue?", "电力如何送达用户，项目又如何取得收入？"), overview: b("Cables and substations carry electricity. Separate arrangements govern who owns the connection, how power is sold, and how investors decide whether to commit capital.", "海缆和变电站输送电力。接入资产归属、售电方式和资金投入决策分别遵循各自的安排。"), numbers: [6, 8, 9, 10, 11, 12, 13, 14] },
  { id: "actors", title: b("Key Players & Projects", "关键参与方与项目"), question: b("Who is doing what, and how far has each project progressed?", "谁在做什么，各项目推进到了哪一步？"), overview: b("Read each example by its date, recorded activity and delivery scope. Supplier capability, research, plans, awarded work, construction and operation describe different evidence states.", "按日期、有记录的活动及交付范围阅读各案例。供应商能力、研发、计划、授标、建设和运行属于不同证据状态。"), numbers: [18, 19] },
  { id: "risks", title: b("Challenges & Outlook", "挑战与展望"), question: b("What could slow delivery, and what evidence would show progress?", "哪些因素可能拖慢交付，什么证据能说明取得进展？"), overview: b("A project can face delays where designs, responsibilities or schedules meet. The evidence below shows where to look for constraints and which questions remain open.", "设计、责任和进度的衔接可能造成项目延误。下文说明应在何处查找制约因素，以及哪些问题仍待解答。"), numbers: [20, 21, 22] },
] as const;

export const questionId = (country: string, number: number) => `${country}-topic-${String(number).padStart(2, "0")}`;
export const defaultCountryTopics = new Set([4, 11, 18, 21]);

type Question = { number: number; title: ReturnType<typeof b> };

export function CountryReadingIndex({ country, topics, shortcuts }: { country: string; topics: readonly Question[]; shortcuts?: ReactNode }) {
  return <>
    <CountryDeepLinks country={country} />
    {shortcuts ?? <nav className="uk-chapter-nav country-reader-nav" aria-label="Country guide sections / 国家指南章节">
      {countrySections.map(section => <a key={section.id} href={`#${country}-${section.id}`}><Copy {...section.title} /></a>)}
    </nav>}
    <details className="uk-evidence country-question-index">
      <summary><Copy en="All 22 research questions" zh="全部 22 个研究问题" /></summary>
      <ol>
        {topics.map(topic => <li key={topic.number}><a href={`#${questionId(country, topic.number)}`}><Copy {...topic.title} /></a></li>)}
      </ol>
    </details>
  </>;
}

export function CountryGuideSection({ country, section, children }: {
  country: string;
  section: (typeof countrySections)[number];
  children: ReactNode;
}) {
  const id = `${country}-${section.id}`;
  return <section className="uk-chapter" id={id} aria-labelledby={`${id}-heading`}>
    <header className="uk-section-intro">
      <h2 id={`${id}-heading`}><Copy {...section.title} /></h2>
      <p className="country-guiding-question"><Copy {...section.question} /></p>
      {"overview" in section && <p><Copy {...section.overview} /></p>}
    </header>
    {children}
  </section>;
}

const formerChapterLinks = {
  machine: [
    { number: 8, label: b("Array and export cables", "阵列与送出电缆") },
    { number: 9, label: b("Substations", "变电站") },
  ],
  develop: [
    { number: 14, label: b("Financing and FID", "融资与最终投资决策") },
    { number: 15, label: b("Ports and manufacturing", "港口与制造") },
    { number: 16, label: b("Offshore installation", "海上安装") },
  ],
};

export function CountryChapterCrossLinks({ country, section }: { country: string; section: string }) {
  const links = section === "machine" ? formerChapterLinks.machine : section === "develop" ? formerChapterLinks.develop : [];
  return links.length > 0 && <ul className="country-cross-links">
    {links.map(({ number, label }) => <li key={number}><a href={`#${questionId(country, number)}`}><Copy {...label} /></a></li>)}
  </ul>;
}
