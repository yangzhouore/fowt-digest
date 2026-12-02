import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompanyIndex, getCompanyIntelligence } from "../../../data/company-intelligence-adapter";
import { getIndustryEntryHref } from "../../../data/connected-context-adapter";
import { LocalizedCopy as Copy } from "../../i18n/localized-copy";
import { localizeServerContent } from "../../i18n/server-content";
import { CompanyProjectCards } from "../../connected-project-context";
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
  const { company, news, projects } = record;
  const latestDate = news[0]?.publishedDate;
  const industryHref = getIndustryEntryHref(company.id);

  return localizeServerContent(
    <main>
      <div className={styles.content}>
        <header className={styles.intro}>
          <nav className={styles.links} aria-label="Company navigation">
            <Link href="/companies"><Copy en="Company Intelligence" zh="企业动态" /></Link>
            {industryHref && <Link href={industryHref}><Copy en="Industry entry" zh="产业条目" /></Link>}
          </nav>
          <h1 translate="no">{company.name}</h1>
          <p className={styles.meta}>{company.companyType}{company.countryRegion && <> · {company.countryRegion}</>}{company.website && <> · <a href={company.website}><Copy en="Company website" zh="企业网站" /></a></>}</p>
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
