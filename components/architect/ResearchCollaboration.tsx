"use client";

import { architectCopy, researchLabs } from "@/content/architect";
import { useLanguage } from "@/lib/i18n";

export function ResearchCollaboration() {
  const { language } = useLanguage();
  const t = architectCopy[language].research;
  return (
    <div className="architect-research" data-reveal>
      <div className="section-index">{t.index}</div>
      <h2>{t.title}<br /><em>{t.accent}</em></h2>
      <p>{t.body}</p>
      <div className="architect-labs">
        {researchLabs.map((lab) => (
          <article key={lab.id}>
            <strong>{lab.university[language]}</strong>
            <p className="research-department">{lab.department[language]}</p>
            <p className="research-field">{lab.field[language]}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
