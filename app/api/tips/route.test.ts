import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/tips", () => {
  it("returns 200 with all 6 tips, 2 per category", async () => {
    const response = GET();
    expect(response.status).toBe(200);

    const { tips } = await response.json();
    expect(tips).toHaveLength(6);
    for (const category of ["health", "money", "study"]) {
      expect(tips.filter((tip: { category: string }) => tip.category === category)).toHaveLength(2);
    }
  });

  it("gives every tip exactly id, text and category", async () => {
    const { tips } = await GET().json();
    for (const tip of tips) {
      expect(Object.keys(tip).sort()).toEqual(["category", "id", "text"]);
    }
  });
});
