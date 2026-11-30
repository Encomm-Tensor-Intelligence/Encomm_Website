import { describe, expect, it } from "vitest";
import { projectsCopy } from "@/content/projects";

function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
  }
  return typeof value;
}
describe("projects content", () => {
  it("has matching EN and EL structures, including navigation, header and sitemap", () => {
    expect(shape(projectsCopy.en)).toEqual(shape(projectsCopy.el));
  });
  it("avoids restricted claims and terms", () => {
    expect(JSON.stringify(projectsCopy)).not.toMatch(/validated|certified|proven|TRL|guarantee|ADR|protocol|hash|benchmark/i);
  });
  it.each(["en", "el"] as const)("has unique project IDs in %s", (language) => {
    const t = projectsCopy[language];
    const ids = [t.flagship.id, ...t.live.map((item) => item.id), ...t.inDevelopment.map((item) => item.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });
});
