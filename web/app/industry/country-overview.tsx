import Image from "next/image";
import Link from "next/link";
import { countries as countryGeometry } from "../../data/industry/country-map-geometry.json";
import { countryGuides, countrySources } from "../../data/industry/country-guides";
import { bilingual as b } from "../../data/industry/learning-modules";
import ukData from "../../data/industry/uk-system-guide.json";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { localizeServerContent } from "../i18n/server-content";
import { CountryEcosystemImage } from "./industry-module-image";
import { IndustryChapterFigure } from "./industry-chapter-figure";
import { questionId } from "./country-reading-index";
import { guideStyles } from "./uk-guide-styles";
import { internationalStyles } from "./international-styles";

type Country = "uk" | "germany" | "norway" | "china";
type Cell = readonly [number, ReturnType<typeof b>];

const countries = [
  {
    slug: "uk",
    name: b("United Kingdom", "英国"),
    reviewedOn: ukData.reviewedOn,
    summary: b("Follow the developer, floating engineering, seabed and consent routes, OFTO ownership and the GB electricity/CfD business.", "追踪开发商、浮式工程、海床与许可程序、OFTO 产权以及 GB 电力／CfD 业务。"),
    distinction: b("Distinguish lease, consent, revenue support and FID. The electricity-market explanation covers Great Britain; Northern Ireland has separate arrangements.", "分清租赁、许可、收入支持与 FID。电力市场说明覆盖大不列颠，北爱尔兰另有安排。"),
    comparison: {
      permissions: b("Seabed rights from The Crown Estate / Crown Estate Scotland are separate from jurisdiction-specific consent.", "The Crown Estate／Crown Estate Scotland 海床权利不同于各辖区许可。"),
      connection: b("Traditional generator-build offshore transmission can transfer to an Ofgem-tendered OFTO; not every farm uses this route.", "传统开发商建设海上输电可移交 Ofgem 招标的 OFTO；不是每个风场均采用此程序。"),
      revenue: b("Electricity sales plus eligible two-way CfD settlement with LCCC. Coordinated network arrangements are evolving.", "售电加与 LCCC 的合资格双向 CfD 结算；协调网络安排在变化中。"),
    },
  },
  ...countryGuides,
] as const;

const industryActivity = {
  uk: [
    [15, b("Ports connect serial manufacturing, turbine integration, wet storage and tow-out.", "港口连接批量制造、风机集成、湿储与拖航。")],
    [18, b("ScotWind, INTOG and the Celtic Sea illustrate different development opportunities. An award or pipeline does not establish operating capacity.", "ScotWind、INTOG 和凯尔特海体现不同开发机会。授予结果或开发储备不能证明运行容量。")],
    [19, b("Developers integrate delivery. Ports, equipment suppliers and marine contractors handle distinct packages.", "开发商统筹交付，港口、设备供应商和海工承包商承担不同工作包。")],
  ],
  germany: [
    [15, b("Coastal ports and manufacturing support offshore wind delivery. Capability and floating project awards are separate evidence.", "沿海港口和制造体系支持海上风电交付。产业能力与浮式项目授标属于不同证据。")],
    [18, b("Nordseecluster is a fixed-bottom example. Nezzy² is floating research and demonstration.", "Nordseecluster 是固定式案例，Nezzy² 属于浮式研发与示范。")],
    [19, b("The guide maps manufacturers, coastal ports, researchers, developers and transmission operators by role.", "指南按职责列出制造商、沿海港口、研究机构、开发商与输电运营商。")],
  ],
  norway: [
    [15, b("Coastal fabrication and integration support floating work. Hywind Tampen documents concrete floater delivery.", "沿海制造与集成支持浮式项目，Hywind Tampen 记录了混凝土浮体交付。")],
    [18, b("Hywind Tampen operates for offshore loads. Utsira Nord area rights and development are separate from FID and operation.", "Hywind Tampen 已运行并服务海上负荷。Utsira Nord 区域权利及开发不同于最终投资决策和运行。")],
    [19, b("The guide records Equinor and its partners, fabrication and marine contractors, ports and power-system institutions.", "指南记录 Equinor 及其合作伙伴、制造与海工承包商、港口和电力系统机构。")],
  ],
  china: [
    [15, b("Project examples show fabrication and port integration across coastal provinces.", "项目案例展示沿海省份的制造与港口集成。")],
    [18, b("Guanlan, OceanX and Linghang have distinct recorded demonstration, installation or operating milestones.", "观澜号、OceanX 与领航号具有各自有记录的示范、安装或运行里程碑。")],
    [19, b("Developers, offshore contractors, turbine makers, research institutes and cable firms appear in different roles.", "开发商、海工承包商、风机制造商、研究机构和海缆企业承担不同职责。")],
  ],
} satisfies Record<Country, readonly Cell[]>;

const countryFlagCodes = { uk: "gb", germany: "de", norway: "no", china: "cn" } satisfies Record<Country, string>;

function CountryFlag({ country }: { country: Country }) {
  return <Image src={`/flags/${countryFlagCodes[country]}.svg`} alt="" width={24} height={18} />;
}

function CountryMap({ country }: { country: Country }) {
  const { viewBox, path } = countryGeometry[country];
  return <svg className="country-locator" viewBox={viewBox} aria-hidden="true">
    <image href="/editorial/maps/world-land.svg" width="360" height="150" />
    <path d={path} fill="var(--accent)" fillRule="evenodd" />
  </svg>;
}
function CountryComparison({ id, title, headings, cells }: {
  id: string;
  title: ReturnType<typeof b>;
  headings: readonly ReturnType<typeof b>[];
  cells: (country: (typeof countries)[number]) => readonly Cell[];
}) {
  return <section className="country-comparison-group" aria-labelledby={id}>
    <h2 id={id}><Copy {...title} /></h2>
    <ul className="country-rows" role="list">
      {countries.map(country => <li className="country-row" key={country.slug}>
        <header>
          <h3 className="country-name"><Link href={`/industry/${country.slug}`}><Copy {...country.name} /></Link><CountryFlag country={country.slug} /></h3>
          <small className="country-review"><Copy en="Reviewed" zh="复核" /> <time dateTime={country.reviewedOn}>{country.reviewedOn}</time></small>
        </header>
        <dl>
          {cells(country).map(([number, copy], index) => <div key={number}>
            <dt><Copy {...headings[index]} /></dt>
            <dd>
              <Copy {...copy} />{" "}
              <Link href={`/industry/${country.slug}#${questionId(country.slug, number)}`}
                aria-label={`${country.name.en} · Research question ${number} / ${country.name.zh} · 研究问题 ${number}`}>
                <Copy en={`Q${number}`} zh={`问题 ${number}`} />
              </Link>
            </dd>
          </div>)}
        </dl>
      </li>)}
    </ul>
  </section>;
}


function ComparisonEvidence() {
  const ukSources = [4, 10, 13].map(n => ukData.sources.find(s => s.id === ukData.topics.find(t => t.number === n)!.sourceIds[0])!);
  return localizeServerContent(<section className="uk-chapter" id="comparison-evidence" aria-labelledby="comparison-evidence-heading">
    <header className="uk-section-intro">
      <h2 id="comparison-evidence-heading"><Copy en="Comparison evidence and dates" zh="比较依据与日期" /></h2>
    </header>
    {countries.map(country => {
      const sources = country.slug === "uk" ? ukSources : country.comparison.sourceIds.map(id => countrySources.find(source => source.id === id)!);
      return <section className="country-evidence-group" key={country.slug} aria-labelledby={`evidence-${country.slug}`}>
        <h3 className="country-name" id={`evidence-${country.slug}`}><Copy {...country.name} /><CountryFlag country={country.slug} /></h3>
        <ul className="country-overview-list" role="list">
          {sources.map(source => <li key={source.id}>
            <a className="country-overview-card country-evidence-card" href={source.url} aria-labelledby={`evidence-${country.slug}-source-${source.id}`}>
              <span className="country-evidence-title" id={`evidence-${country.slug}-source-${source.id}`} translate="no">{source.title}</span>
              <small className="uk-note">{source.publisher}{"jurisdiction" in source && <> · {source.jurisdiction}</>}<br />
                <Copy en="Document / update date" zh="文件／更新日期" />: {source.documentDate ?? <Copy en="Not established" zh="未确定" />} · <Copy en="Reviewed" zh="复核" />: <time dateTime={source.reviewedOn}>{source.reviewedOn}</time>
              </small>
              <p className="uk-note source-scope" lang="en"><Copy en="Claim scope" zh="证据范围" />: {source.claimScope}</p>
            </a>
          </li>)}
        </ul>
        {country.slug === "uk" && <p><Link href="/industry/uk#uk-topic-10"><Copy en="Read UK transmission and reform boundaries" zh="阅读英国输电与改革边界" /></Link></p>}
      </section>;
    })}
  </section>);
}

const relationships = [
  {
    title: b("Industrial delivery", "工业交付"),
    description: b("Materials → components → subsystems → packages → marine delivery → project", "材料 → 部件 → 子系统 → 设备包 → 海工交付 → 项目"),
  },
  {
    title: b("Development and permissions", "开发与许可"),
    description: b("Rights, design, consent, grid, revenue and finance mature together. Authorities coordinate alongside the chain.", "权利、设计、许可、电网、收入与融资共同成熟，主管机关在产业链旁协调。"),
  },
  {
    title: b("Power and money", "电力与资金"),
    description: b("Physical electricity follows equipment and networks. Sales, support, imbalance and network payments follow separate rules.", "物理电流经过设备与网络，售电、支持、偏差及网络付款分别遵循规则。"),
  },
  {
    title: b("Project evidence", "项目依据"),
    description: b("Capability, R&D, announced plans, awarded scopes and operating assets are different evidence states. Country guides add context without rewriting project records.", "能力、研发、计划、已授予范围与运行资产是不同证据状态。国家指南增加背景，不改写项目记录。"),
  },
];

export function CountryOverview() {
  return localizeServerContent(<div className="uk-guide industry-international country-landing">
    <style>{guideStyles + internationalStyles}</style>
    <div className="country-collage">
      <IndustryChapterFigure title={b("Fabrication, port assembly and offshore operation", "制造、港口组装与海上运行")}
        illustration={{
          file: "country-ecosystems-engineering-collage",
          width: 1536,
          height: 1024,
          alt: b("Floating platform fabrication, a waterfront assembly port, and floating turbines at sea.", "浮式平台制造、港口组装与海上浮式风机。"),
        }} />
    </div>
    <section className="uk-chapter" aria-labelledby="country-overview-heading">
      <header className="uk-section-intro"><h2 id="country-overview-heading"><Copy en="Four countries at a glance" zh="四国概览" /></h2></header>
      <ul className="country-overview-list" role="list">
        {countries.map(country => (
          <li key={country.slug}>
            <Link className="country-overview-card" href={`/industry/${country.slug}`} aria-labelledby={`country-overview-${country.slug}`}>
              <figure>
                <CountryEcosystemImage country={country.slug} />
                <figcaption className="uk-note"><Copy en="User-supplied conceptual illustration. See the guide for dated evidence." zh="用户提供的概念示意图。有日期的依据详见国家指南。" /></figcaption>
              </figure>
              <h3 className="country-name" id={`country-overview-${country.slug}`}><Copy {...country.name} /><CountryFlag country={country.slug} /></h3>
              <p><Copy {...country.summary} /></p>
              <p className="uk-note"><Copy {...country.distinction} /></p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
    <div className="uk-chapter country-comparison" id="country-comparison">
      <CountryComparison id="compare-industry" title={b("Industry and project activity", "产业与项目活动")}
        headings={[b("Industrial supply chain", "产业链"), b("Development and project activity", "开发与项目活动"), b("Key participants", "主要参与方")]}
        cells={country => industryActivity[country.slug]} />
      <CountryComparison id="compare-institutions" title={b("Institutions and commercial arrangements", "制度与商业安排")}
        headings={[b("Regulation and permissions", "监管与许可"), b("Grid and transmission", "电网与输电"), b("Electricity markets and revenue", "电力市场与收入")]}
        cells={({ comparison }) => [[4, comparison.permissions], [10, comparison.connection], [13, comparison.revenue]]} />
    </div>
    <section className="uk-chapter" aria-labelledby="reading-rule-heading">
      <header className="uk-section-intro">
        <h2 id="reading-rule-heading"><Copy en="Four relationships, kept separate." zh="四种关系，分别理解。" /></h2>
      </header>
      <ul className="country-overview-list" role="list">
        {relationships.map(({ title, description }) => <li className="country-overview-card" key={title.en}>
          <h3><Copy {...title} /></h3>
          <p><Copy {...description} /></p>
        </li>)}
      </ul>
    </section>
    <section className="uk-chapter" id="country-guides" aria-label="Country guides / 国家指南">
      <div className="country-cards">{countries.map(country => <article className="country-card" key={country.slug}>
        <CountryMap country={country.slug} />
        <h3 className="country-name"><Copy {...country.name} /><CountryFlag country={country.slug} /></h3>
        <Link href={`/industry/${country.slug}`}><Copy en={`Read the ${country.name.en} guide`} zh={`阅读${country.name.zh}指南`} /> →</Link>
      </article>)}</div>
    </section>
    <ComparisonEvidence />
  </div>);
}
