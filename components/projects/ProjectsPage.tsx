"use client";

import { MarketingHeader } from "@/components/marketing/MarketingPage";
import { SiteFooter } from "@/components/site/SiteFooter";
import { LocalizedSkipLink } from "@/components/ui/LocalizedSkipLink";
import { projectsCopy } from "@/content/projects";
import { useLanguage } from "@/lib/i18n";

export function ProjectsPage() {
  const { language } = useLanguage();
  const t = projectsCopy[language];
  const root = `/${language}`;
  return (
    <main className="marketing-page projects-page">
      <LocalizedSkipLink />
      <MarketingHeader />
      <div className="page-shell projects-page-inner" id="main-content" tabIndex={-1}>
        <section className="projects-page-hero">
          <div className="section-index">{t.page.kicker}</div>
          <h1>{t.page.title}<br /><em>{t.page.accent}</em></h1>
          <p>{t.page.body}</p>
        </section>
        <section id="architect" className="projects-tier">
          <h2 className="architect-tier-label">{t.page.flagshipLabel}</h2>
          <a className="architect-flagship" href={`${root}${t.flagship.href}`}>
            <img src="/media/architect/architect-overview-poster.webp" alt="" width="1280" height="720" />
            <div>
              <span>{t.flagship.label}</span>
              <small>{t.flagship.status}</small>
              <h3>{t.flagship.title}</h3>
              <p>{t.flagship.body}</p>
              <strong>{t.flagship.link} ↗</strong>
            </div>
          </a>
        </section>
        <section id="live" className="projects-tier">
          <h2 className="architect-tier-label">{t.page.liveLabel}</h2>
          <div className="project-grid">
            {t.live.map((project, index) => (
              <a
                id={project.id}
                className={`project-card project-card-${index + 1}`}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                key={project.id}
              >
                <div className="project-card-top">
                  <span>{project.number}</span>
                  <i><b />{t.liveChip}</i>
                </div>
                <div className="project-preview">
                  <img src={project.image} alt={project.alt} width="1265" height="712" loading="lazy" />
                  <span aria-hidden="true">
                    ENCOMM / {language === "el" ? "ΕΝΕΡΓΟ" : "LIVE"} {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="project-card-copy">
                  <p>{project.label}</p>
                  <h3>{project.title}<i aria-hidden="true">↗</i></h3>
                  <span>{project.body}</span>
                  <strong>{t.visit}<i aria-hidden="true">↗</i></strong>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section id="in-development" className="projects-tier">
          <h2 className="architect-tier-label">{t.page.devLabel}</h2>
          <div className="architect-dev">
            {t.inDevelopment.map((project) => (
              <article id={project.id} key={project.id}>
                <span>{t.devChip}</span>
                <h3>{project.title}</h3>
                <p>{project.body}</p>
              </article>
            ))}
          </div>
        </section>
        <div className="architect-actions projects-back">
          <a href={`${root}/architect`}>{t.page.backToArchitect}</a>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
