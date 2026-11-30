"use client";

import { architectCopy, researchLabs } from "@/content/architect";
import { useLanguage } from "@/lib/i18n";

export function Partnerships() {
  const { language } = useLanguage();
  const t = architectCopy[language].partnerships;

  return (
    <section className="partnerships page-shell" id="partnerships">
      <div className="partnerships-heading" data-reveal>
        <div className="section-index"><span>06</span> {t.index}</div>
        <h2>{t.title}<br /><em>{t.accent}</em></h2>
        <p>{t.body}</p>
      </div>
      <div className="partnerships-grid">
        {researchLabs.map((lab) => (
          <article className="partnerships-card" key={lab.id} data-reveal>
            <span className="partnerships-chip">{t.chipAcademic}</span>
            <h3>{lab.university[language]}</h3>
            <p className="partnerships-department">{lab.department[language]}</p>
            <p className="partnerships-field">{lab.field[language]}</p>
          </article>
        ))}
      </div>
      <p className="partnerships-more" data-reveal>{t.more}</p>
    </section>
  );
}
