import { expect, it } from "vitest";
import sitemap from "@/app/sitemap";

it("includes both localized ARCHITECT, projects and HTML sitemap pages", () => {
  const urls = sitemap().map((entry) => new URL(entry.url).pathname);
  for (const locale of ["en", "el"]) {
    for (const page of ["architect", "projects", "sitemap"]) {
      expect(urls).toContain(`/${locale}/${page}`);
    }
  }
});
