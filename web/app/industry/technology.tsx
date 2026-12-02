import Link from "next/link";
import { getCompanyProfileHref } from "../../data/connected-context-adapter";
import { resolveProjectCompanyId } from "../../data/industry/industry-map";
import { technologyChapters } from "../../data/industry/technology-chapters";
import { formatRole, getProjectBySlug, relationshipContextLabel } from "../../data/project-adapter";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import styles from "./technology.module.css";

type Chapter = (typeof technologyChapters)[number];

const roleZh: Record<string, string> = {
  wind_turbine_oem: "风机整机厂",
  floating_platform_technology_provider: "平台／技术",
  mooring: "系泊",
  anchoring: "锚固",
  dynamic_cable: "动态海缆",
  export_cable: "送出海缆",
  grid_connection: "并网",
  offshore_electrical: "海上电气",
  marine_installation: "海上安装",
};

function DiagramReference({ visual }: { visual: Chapter["visual"] }) {
  return <figure className={styles.reference}>
    <div className={styles.referenceFrame}>
      <a href={visual.view}><Copy {...visual.label} /></a>
      {"note" in visual && visual.note && <p><Copy {...visual.note} /></p>}
    </div>
    <figcaption className={styles.caption}>
      <Copy en="Source" zh="来源" /> · {visual.publisher}
    </figcaption>
  </figure>;
}

function Examples({ chapter }: { chapter: Chapter }) {
  const projects = chapter.projects.flatMap(slug => getProjectBySlug(slug) ?? []);
  const companies = new Map<string, { href: string; name: string; roles: Map<string, { role: string; status: ReturnType<typeof relationshipContextLabel> }> }>();
  for (const project of projects) {
    for (const relation of project.relationships) {
      if (!chapter.roles.includes(relation.role) || !relation.sourceIds.length) continue;
      const href = getCompanyProfileHref(resolveProjectCompanyId(relation.id, relation.industryCompanyId));
      if (!href) continue;
      let company = companies.get(href);
      if (!company) {
        company = { href, name: relation.companyName, roles: new Map() };
        companies.set(href, company);
      }
      company.roles.set(`${relation.role}/${relation.status}`, { role: relation.role, status: relationshipContextLabel(relation) });
    }
  }
  return <div className={styles.examples}>
    <h3><Copy en="Real-world examples" zh="实际案例" /></h3>
    {companies.size > 0 && <ul className={styles.chips} role="list">
      {[...companies.values()].map(company => <li key={company.href}>
        <Link href={company.href} translate="no">{company.name}</Link>
        <small>{[...company.roles].map(([key, { role, status }], index) =>
          <span key={key}>{index > 0 && " · "}<Copy en={formatRole(role)} zh={roleZh[role] ?? formatRole(role)} /> (<Copy {...status} />)</span>
        )}</small>
      </li>)}
    </ul>}
    <ul className={styles.chips} role="list">
      {projects.map(project => <li key={project.id}><Link href={`/projects/${project.slug}`} translate="no">{project.name}</Link></li>)}
    </ul>
  </div>;
}

export function Technology() {
  const turbineVisual = technologyChapters[0].visual;

  return <>
    <nav className={styles.jumpLinks} aria-label="Technology sections / 技术章节">
      {technologyChapters.map(chapter => <a href={`#${chapter.id}`} key={chapter.id}><Copy {...chapter.title} /></a>)}
    </nav>
    <figure className={styles.reference} aria-labelledby="turbine-overview-heading">
      <div className={`${styles.referenceFrame} ${styles.overview}`}>
        <h2 id="turbine-overview-heading"><Copy {...turbineVisual.label} /></h2>
        <p><Copy en="Turbine, floating foundation, mooring system and subsea cables." zh="风机、浮式基础、系泊系统和海底电缆。" /></p>
        <a href={turbineVisual.view}><Copy en="Open the original RWE figure" zh="查看 RWE 原始示意图" /></a>
      </div>
      <figcaption className={styles.caption}>
        <Copy en="Source" zh="来源" /> · <a href={turbineVisual.source}><Copy en="RWE Floating Wind Virtual Classroom" zh="RWE 浮式风电虚拟课堂" /></a>
      </figcaption>
    </figure>
    {technologyChapters.map(chapter => <section id={chapter.id} className={styles.chapter} aria-labelledby={`${chapter.id}-heading`} key={chapter.id}>
      <header>
        <h2 id={`${chapter.id}-heading`}><Copy {...chapter.title} /></h2>
        <p><Copy {...chapter.intro} /></p>
      </header>
      <DiagramReference visual={chapter.visual} />
      <div className={styles.principle}>
        <h3><Copy en="How it works" zh="工作原理" /></h3>
        <p><Copy {...chapter.how} /></p>
      </div>
      <div className={styles.chapterDetails}>
        <div>
          <h3><Copy en="Main types and components" zh="主要类型与部件" /></h3>
          <dl className={styles.components}>
            {chapter.components.map(item => <div key={item.title.en}>
              <dt><Copy {...item.title} /></dt>
              <dd><Copy {...item.text} /></dd>
            </div>)}
          </dl>
        </div>
        <div>
          <h3><Copy en="Key engineering considerations" zh="关键工程要点" /></h3>
          <ul className={styles.concepts} role="list">
            {chapter.considerations.map(concept => <li key={concept.en}><Copy {...concept} /></li>)}
          </ul>
          <details className={styles.terms}>
            <summary><Copy en="Key terms" zh="术语简释" /></summary>
            <dl className={styles.components}>
              {chapter.terms.map(item => <div key={item.title.en}>
                <dt><Copy {...item.title} /></dt>
                <dd><Copy {...item.text} /></dd>
              </div>)}
            </dl>
          </details>
        </div>
      </div>
      <Examples chapter={chapter} />
      <div className={styles.references}>
        <h3><Copy en="Technical references" zh="技术参考" /></h3>
        <ul className={styles.jumpLinks} role="list">
          <li><Link href={`/industry/uk#uk-topic-${String(chapter.topic).padStart(2, "0")}`}><Copy en="UK guide evidence" zh="英国指南依据" /></Link></li>
          {chapter.visual.source !== chapter.visual.view && <li><a href={chapter.visual.source}><Copy en="Publisher’s technical notes" zh="发布方技术说明" /></a></li>}
        </ul>
      </div>
    </section>)}
  </>;
}
