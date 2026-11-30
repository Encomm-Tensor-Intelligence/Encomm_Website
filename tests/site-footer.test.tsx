import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/components/site/SiteFooter";
import { footerCopy } from "@/content/footer";
import { LanguageProvider } from "@/lib/i18n";

let container: HTMLDivElement;
let root: Root;
beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});
afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  window.history.replaceState({}, "", "/");
});

describe.each(["en", "el"] as const)("SiteFooter in %s", (language) => {
  it("keeps the four directory columns and localized links in their correct groups", async () => {
    window.history.replaceState({}, "", `/${language}/about`);
    await act(async () => root.render(
      <LanguageProvider initialLanguage={language} followStoredPreference={false}>
        <SiteFooter />
      </LanguageProvider>,
    ));
    const t = footerCopy[language].footer;
    const columns = container.querySelectorAll(".footer-directory > div");
    expect(columns).toHaveLength(4);
    expect(columns[0]?.className).toBe("footer-identity");
    expect(columns[1]?.querySelector(":scope > span")?.textContent).toBe(t.capabilities);
    expect(columns[2]?.querySelector(":scope > span")?.textContent).toBe(t.work);
    expect(columns[3]?.querySelector(":scope > span")?.textContent).toBe(t.company);
    const work = columns[2]!;
    for (const text of ["ARCHITECT", t.projects, t.integrations, t.method, t.contact, t.support, "info@encomm.ai"]) {
      expect(work.textContent).toContain(text);
    }
    for (const text of [t.about, t.privacy, t.terms, t.cookies]) expect(work.textContent).not.toContain(text);
    for (const text of [t.about, t.partnerships, t.thinking, t.privacy, t.terms, t.cookies]) expect(columns[3]?.textContent).toContain(text);
    const companyLinks = columns[3]!.querySelectorAll("a");
    expect(companyLinks[1]?.textContent).toBe(t.partnerships);
    expect(companyLinks[1]?.getAttribute("href")).toBe(`/${language}#partnerships`);
    expect(container.querySelector(`.footer-legal a[href="/${language}/sitemap"]`)?.textContent).toBe(t.sitemap);
    expect(container.querySelector('.footer-socials a[href="https://github.com/Encomm-Tensor-Intelligence"]')).not.toBeNull();
    expect(work.querySelector(`a[href="/${language}#contact"]`)).not.toBeNull();
    expect(work.querySelector(`a[href="/${language}#method"]`)).not.toBeNull();
  });
});

it("uses the homepage contact callback and local anchors", async () => {
  const onContact = vi.fn();
  await act(async () => root.render(<LanguageProvider followStoredPreference={false}><SiteFooter onContact={onContact} isHome /></LanguageProvider>));
  const buttons = container.querySelectorAll<HTMLButtonElement>(".footer-lead button, .footer-column button");
  expect(buttons).toHaveLength(2);
  await act(async () => { buttons.forEach((button) => button.click()); });
  expect(onContact).toHaveBeenCalledTimes(2);
  expect(container.querySelector('.footer-column a[href="#method"]')).not.toBeNull();
  expect(container.querySelector('.footer-brand[href="#top"]')).not.toBeNull();
  expect(container.querySelector('.footer-column a[href="#partnerships"]')).not.toBeNull();
});
