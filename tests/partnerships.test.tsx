import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Partnerships } from "@/components/site/Partnerships";
import { architectCopy, researchLabs } from "@/content/architect";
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

describe.each(["en", "el"] as const)("Partnerships in %s", (language) => {
  it("renders the academic partners in order with their complete details", async () => {
    window.history.replaceState({}, "", `/${language}`);
    await act(async () => root.render(
      <LanguageProvider initialLanguage={language} followStoredPreference={false}>
        <Partnerships />
      </LanguageProvider>,
    ));
    const section = container.querySelector("section#partnerships");
    expect(section).not.toBeNull();
    const cards = section!.querySelectorAll(".partnerships-card");
    expect(cards).toHaveLength(3);
    expect(researchLabs.map((lab) => lab.id)).toEqual(["ionian", "auth", "auth-security"]);
    researchLabs.forEach((lab, index) => {
      expect(cards[index]?.textContent).toContain(architectCopy[language].partnerships.chipAcademic);
      expect(cards[index]?.textContent).toContain(lab.university[language]);
      expect(cards[index]?.textContent).toContain(lab.department[language]);
      expect(cards[index]?.textContent).toContain(lab.field[language]);
    });
  });
});
