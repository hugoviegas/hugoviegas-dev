import { describe, expect, it } from "vitest";
import core from "../snapshot/core.json";
import details from "../snapshot/details.json";
import { projectDetailSchema, projectSchema } from "../schema";

// The Wolves Village docs must stay valid when published and in progress.
describe("Wolves Village snapshot docs", () => {
  const card = core.projects.find((p) => p.id === "wolves-village");
  const detail = details.projectDetails.find((p) => p.id === "wolves-village");

  it("passes the published schemas", () => {
    expect(projectSchema.safeParse(card).success).toBe(true);
    expect(projectDetailSchema.safeParse(detail).success).toBe(true);
  });

  it("is marked in progress in both languages and links nowhere", () => {
    expect(card?.liveUrl).toBe("");
    expect(card?.githubUrl).toBe("");
    for (const lang of ["en", "ptBR"] as const) {
      const status = detail?.[lang].sections.find((s) => s.id === "status");
      expect(status?.items.length).toBeGreaterThan(0);
      expect(JSON.stringify(detail?.[lang])).not.toMatch(/github\.com|https?:\/\//);
    }
  });

  it("has a caption for each bundled screen, in both languages", () => {
    for (const lang of ["en", "ptBR"] as const) {
      expect(detail?.[lang].sections.find((s) => s.id === "screens")?.items).toHaveLength(6);
    }
  });
});
