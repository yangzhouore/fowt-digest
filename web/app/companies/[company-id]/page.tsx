import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getCompanyIndex, getCompanyIntelligence } from "../../../data/company-intelligence-adapter";
import { LocalizedCopy as Copy } from "../../i18n/localized-copy";
import { localizeServerContent } from "../../i18n/server-content";
import { CompanyProjectCards } from "../../connected-project-context";
import { getCompanyRegions } from "../company-countries";
import { CompanyTimeline } from "../company-filters";
import styles from "../companies.module.css";

type Props = { params: Promise<{ "company-id": string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getCompanyIndex().map(({ id }) => ({ "company-id": id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const record = getCompanyIntelligence((await params)["company-id"]);
  if (!record) notFound();
  return { title: `${record.company.name} | Company Intelligence` };
}

export default async function CompanyPage({ params }: Props) {
  const record = getCompanyIntelligence((await params)["company-id"]);
  if (!record) notFound();
  const { company, news, projects, logo } = record;
  const latestDate = news[0]?.publishedDate;
  const regions = getCompanyRegions(company.countryRegion);

  return localizeServerContent(
    <main>
      <div className={styles.content}>
        <header className={styles.intro}>
          <div className={styles.profileHeading}>
            <div>
              <h1 translate="no">{company.website ? <a href={company.website}>{company.name}</a> : company.name}</h1>
              <p className={styles.meta}>{company.companyType}</p>
            </div>
            {(logo || regions.length > 0) && (
              <div className={styles.profileIdentity}>
                {logo && (
                  <Image className={styles.profileLogo} src={`/editorial/company-logos/${logo.file}`} alt=""
                    width={logo.width} height={logo.height} unoptimized
                    style={logo.file.endsWith(".svg") ? undefined : { maxInlineSize: `min(100%, ${logo.width / 2}px)` }} />
                )}
                {regions.length > 0 && (
                  <ul className={`${styles.profileRegions} ${styles.meta}`} role="list">
                    {regions.map(({ name, code }) => (
                      <li key={name}>
                        {code && <Image src={`/flags/${code}.svg`} alt="" width={20} height={15} />}
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
          <dl className={styles.stats}>
            {(!company.profilePending || news.length > 0) && <div><dt><Copy en="Retained updates" zh="收录动态" /></dt><dd>{news.length}</dd></div>}
            {latestDate && <div><dt><Copy en="Latest retained update" zh="最新收录动态" /></dt><dd><time dateTime={latestDate}>{latestDate}</time></dd></div>}
            {projects.length > 0 && <div><dt><Copy en="Related FOWT projects" zh="相关浮式海上风电项目" /></dt><dd>{projects.length}</dd></div>}
          </dl>
        </header>

        {projects.length > 0 && (
          <section className={styles.section} aria-labelledby="company-projects-heading">
            <h2 id="company-projects-heading"><Copy en="Related Projects" zh="相关项目" /></h2>
            <p className="context-meta"><Copy en="Recorded roles retain their evidence scope and history. A link does not establish a current supply contract or the same role on another project." zh="记录的角色保留其证据范围与历史。关联不代表当前供货合同，也不代表在其他项目中承担相同角色。" /></p>
            <CompanyProjectCards projects={projects} />
          </section>
        )}

        {(!company.profilePending || news.length > 0) && <CompanyTimeline news={news} />}
      </div>
    </main>,
  );
}
