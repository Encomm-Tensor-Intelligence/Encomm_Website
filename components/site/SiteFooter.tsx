"use client";

import { FaGithub, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { company } from "@/content/company";
import { footerCopy } from "@/content/footer";
import { useLanguage } from "@/lib/i18n";

export function SiteFooter({ onContact, isHome = false }: { onContact?: () => void; isHome?: boolean }) {
  const { language } = useLanguage();
  const t = footerCopy[language];
  const capabilities = t.capabilities;
  const localeRoot = `/${language}`;
  const localizedPath = (path: string) => `${localeRoot}${path}`;

  return (
    <footer className="mega-footer">
      <div className="footer-lead">
        <div>
          <span>{language === "el" ? "ENCOMM / ΕΠΙΧΕΙΡΗΣΙΑΚΟ AI" : "ENCOMM / ENTERPRISE AI"}</span>
          <h2>{t.footer.statement}</h2>
          <p>{t.footer.statementBody}</p>
        </div>
        {onContact ? (
          <button type="button" onClick={onContact}>
            {t.footer.contact}<span aria-hidden="true">↗</span>
          </button>
        ) : (
          <a href={`${localeRoot}#contact`}>
            {t.footer.contact}<span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      <div className="footer-directory">
        <div className="footer-identity">
          <a className="footer-brand" href={isHome ? "#top" : localeRoot} aria-label="ENCOMM">
            <img src="/encomm-logo-opt.webp" alt="" width="48" height="34" />
            <strong>ENCOMM</strong>
          </a>
          <p><i aria-hidden="true">⌖</i> {language === "el" ? company.addressEl : company.addressEn}</p>
          <small>
            {t.footer.registeredName}<br />
            {t.footer.gemi} {company.gemi} · {t.footer.vat} {company.vat}
          </small>
        </div>

        <div className="footer-column">
          <span>{t.footer.capabilities}</span>
          {capabilities.map((item) => (
            <a href={localizedPath(item.href)} key={item.number}>{item.title}</a>
          ))}
        </div>

        <div className="footer-column">
          <span>{t.footer.work}</span>
          <a href={localizedPath("/architect")}>ARCHITECT</a>
          <a href={localizedPath("/projects")}>{t.footer.projects}</a>
          <a href={localizedPath("/services/erp-ecommerce-integrations")}>{t.footer.integrations}</a>
          <a href={isHome ? "#method" : `${localeRoot}#method`}>{t.footer.method}</a>
          {onContact ? (
            <button type="button" onClick={onContact}>{t.footer.contact}</button>
          ) : (
            <a href={`${localeRoot}#contact`}>{t.footer.contact}</a>
          )}
          <div className="footer-support">
            <span>{t.footer.support}</span>
            <a href={`mailto:${t.contactEmail}`}>{t.contactEmail}</a>
          </div>
        </div>

        <div className="footer-column">
          <span>{t.footer.company}</span>
          <a href={localizedPath("/about")}>{t.footer.about}</a>
          <a href={isHome ? "#partnerships" : `${localeRoot}#partnerships`}>{t.footer.partnerships}</a>
          <a href={isHome ? "#thinking" : `${localeRoot}#thinking`}>{t.footer.thinking}</a>
          <a href={localizedPath("/privacy")}>{t.footer.privacy}</a>
          <a href={localizedPath("/terms")}>{t.footer.terms}</a>
          <a href={localizedPath("/cookies")}>{t.footer.cookies}</a>
        </div>
      </div>

      <div className="footer-accreditation">
        <a
          className="elevate-card"
          href="https://registry.elevategreece.gov.gr/company/encomm-tensor-intelligence-%ce%b9-%ce%ba-%ce%b5/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="elevate-mark" aria-hidden="true">EG</span>
          <span>
            <small>{t.footer.elevateEyebrow}</small>
            <strong>{t.footer.elevateTitle}</strong>
          </span>
          <i aria-hidden="true">↗</i>
        </a>
      </div>

      <div className="footer-bottom">
        <div className="footer-legal">
          <span>© 2026 ENCOMM</span>
          <a href={localizedPath("/sitemap")}>{t.footer.sitemap}</a>
          <span>{t.footer.powered}</span>
          <a href={isHome ? "#top" : "#"}>{t.footer.top}</a>
        </div>
        <p>{t.footer.line}</p>
        <div
          className="footer-socials"
          aria-label={language === "el" ? "Κοινωνικά δίκτυα της ENCOMM" : "ENCOMM social media"}
        >
          <a href="https://github.com/Encomm-Tensor-Intelligence" target="_blank" rel="noreferrer" aria-label={language === "el" ? "Η ENCOMM στο GitHub" : "ENCOMM on GitHub"} title="GitHub">
            <FaGithub aria-hidden="true" />
          </a>
          <span aria-disabled="true" aria-label={`LinkedIn — ${t.footer.socialSoon}`} title={t.footer.socialSoon}>
            <FaLinkedinIn aria-hidden="true" />
          </span>
          <span aria-disabled="true" aria-label={`X — ${t.footer.socialSoon}`} title={t.footer.socialSoon}>
            <FaXTwitter aria-hidden="true" />
          </span>
          <span aria-disabled="true" aria-label={`YouTube — ${t.footer.socialSoon}`} title={t.footer.socialSoon}>
            <FaYoutube aria-hidden="true" />
          </span>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">ENCOMM</div>
    </footer>
  );
}
