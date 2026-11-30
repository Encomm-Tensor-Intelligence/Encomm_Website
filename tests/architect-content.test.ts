import { describe, expect, it } from "vitest";
import { architectCopy, researchLabs } from "@/content/architect";
function shape(value: unknown): unknown {
 if (Array.isArray(value)) return value.map(shape);
 if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
 return typeof value;
}
describe("ARCHITECT content", () => {
 it("has matching language structures", () => expect(shape(architectCopy.en)).toEqual(shape(architectCopy.el)));
 it("avoids restricted claims and technical terms", () => expect(JSON.stringify(architectCopy)).not.toMatch(/validated|certified|proven|TRL|guarantee|ADR|protocol|hash|github|benchmark/i));
 it("names each partner and its department and field in both languages", () => {
  for (const lab of researchLabs) {
   for (const field of [lab.university, lab.department, lab.field]) {
    expect(field.en.trim()).toBeTruthy();
    expect(field.el.trim()).toBeTruthy();
   }
  }
  expect(new Set(researchLabs.map((lab) => lab.id)).size).toBe(researchLabs.length);
  expect(researchLabs.map((lab) => lab.id)).toEqual(["ionian", "auth", "auth-security"]);
  expect(JSON.stringify(researchLabs)).not.toMatch(/validated|certified|proven|TRL|guarantee|ADR|protocol|hash|github|benchmark/i);
 });
});
