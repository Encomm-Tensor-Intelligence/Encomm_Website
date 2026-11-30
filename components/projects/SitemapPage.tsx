"use client";

import Link from "next/link";
import { MarketingHeader } from "@/components/marketing/MarketingPage";
import { SiteFooter } from "@/components/site/SiteFooter";
import { LocalizedSkipLink } from "@/components/ui/LocalizedSkipLink";
import { architectCopy } from "@/content/architect";
import { marketingPages, serviceSlugs } from "@/content/marketing-pages";
import { projectsCopy } from "@/content/projects";
import { useLanguage } from "@/lib/i18n";

export function SitemapPage() {
  const { language } = useLanguage();
  const t = projectsCopy[language].sitemap;
  const root = `/${language}`;
  const groups = [
    { title: t.company, links: [[t.home, root], [t.architect, `${root}/architect`], [t.projects, `${root}/projects`], [t.about, `${root}/about`], [architectCopy[language].partnerships.index, `${root}#partnerships`]] },
    { title: t.capabilities, links: serviceSlugs.map((slug) => [marketingPages[language].services[slug].eyebrow, `${root}/services/${slug}`]) },
    { title: t.legal, links: [[t.privacy, `${root}/privacy`], [t.terms, `${root}/terms`], [t.cookies, `${root}/cookies`]] },
  ];
  return (
    <main className="marketing-page">
      <LocalizedSkipLink />
      <MarketingHeader />
      <section className="page-shell sitemap-page" id="main-content" tabIndex={-1}>
        <div className="section-index">ENCOMM</div>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <div className="sitemap-groups">
          {groups.map((group) => (
            <div key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(([label, href]) => <Link href={href!} key={href}>{label}</Link>)}
            </div>
          ))}
        </div>
        <a className="sitemap-xml" href="/sitemap.xml">{t.xml}</a>
      </section>
      <SiteFooter />
    </main>
  );
}
