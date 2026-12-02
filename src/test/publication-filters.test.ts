import { describe, expect, it } from "vitest";
import { filterPublications } from "@/lib/academic";
describe("Publication filters", () => {
  it("filters by publication type", () => {
    const result = filterPublications("Working Papers", "All years");
    expect(result).toHaveLength(3);
    expect(result.every((p) => p.type === "Working Papers")).toBe(true);
  });
  it("filters by year independently", () => {
    const result = filterPublications("All types", "2023");
    expect(result).toHaveLength(2);
    expect(result.every((p) => p.year === 2023)).toBe(true);
  });
  it("combines type and year filters", () => {
    expect(filterPublications("Conference Proceedings", "2026")).toHaveLength(3);
    expect(filterPublications("Working Papers", "2018")).toHaveLength(0);
  });
});
