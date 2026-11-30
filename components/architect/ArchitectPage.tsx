"use client";

import { ArchitectFilm } from "./ArchitectFilm";
import { ResearchCollaboration } from "./ResearchCollaboration";
import { MarketingHeader } from "@/components/marketing/MarketingPage";
import { SiteFooter } from "@/components/site/SiteFooter";
import { LocalizedSkipLink } from "@/components/ui/LocalizedSkipLink";
import { architectCopy } from "@/content/architect";
import { useLanguage } from "@/lib/i18n";

export function ArchitectPage() {
  const { language } = useLanguage();
  const t = architectCopy[language];
  return (
    <main className="marketing-page architect-page">
      <LocalizedSkipLink />
      <MarketingHeader />
      <section className="page-shell architect-page-hero" id="main-content" tabIndex={-1}>
        <div className="section-index">{t.page.kicker}</div>
        <h1>{t.page.titleLead} <em>{t.page.titleAccent}</em></h1>
        <p>{t.page.intro}</p>
        <ArchitectFilm />
      </section>
      <section className="page-shell architect-flow">
        <div className="section-index">{t.flow.index}</div>
        <h2>{t.flow.title}<br /><em>{t.flow.accent}</em></h2>
        <div className="architect-steps">
          {t.flow.steps.map(([kicker, body, alt], i) => (
            <article key={kicker}>
              <img src={`/media/architect/architect-step-${i + 1}.webp`} alt={alt} width="1280" height="720" loading="lazy" />
              <div><span>{kicker}</span><p>{body}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="page-shell architect-principles">
        {t.principles.items.map(([title, body]) => (
          <article key={title}><h3>{title}</h3><p>{body}</p></article>
        ))}
      </section>
      <section className="page-shell">
        <div className="architect-limits">
          <h2>{t.limits.title}<br /><em>{t.limits.accent}</em></h2>
          <div>
            {t.limits.items.map(([title, body]) => (
              <article key={title}><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </div>
        <ResearchCollaboration />
        <div className="architect-closing">
          <span>{t.cta.status}</span>
          <h2>{t.cta.title}<br /><em>{t.cta.accent}</em></h2>
          <p>{t.cta.body}</p>
          <a href="mailto:info@encomm.ai">{t.cta.button} ↗</a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
