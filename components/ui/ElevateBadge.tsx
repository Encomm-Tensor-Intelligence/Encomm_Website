"use client";

import { company } from "@/content/company";
import { projectsCopy } from "@/content/projects";
import { useLanguage } from "@/lib/i18n";

export function ElevateBadge({ mobile = false }: { mobile?: boolean }) {
  const { language } = useLanguage();
  const t = projectsCopy[language].header;
  return (
    <a
      className={`header-elevate${mobile ? " header-elevate-mobile" : ""}`}
      href={company.elevateProfile}
      target="_blank"
      rel="noreferrer"
      aria-label={t.elevateAria}
    >
      <span className="header-elevate-mark" aria-hidden="true">EG</span>
      <span className="header-elevate-label">{t.elevate}</span>
    </a>
  );
}
