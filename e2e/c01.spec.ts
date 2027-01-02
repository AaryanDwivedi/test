import { expect, test } from "@playwright/test";

const CATEGORIES = ["health", "money", "study"];

test("GET /api/tips returns all 6 tips in a wrapped object", async ({ request }) => {
  const response = await request.get("/api/tips");
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body)).toBe(false);
  expect(Object.keys(body)).toEqual(["tips"]);

  const tips: Array<Record<string, unknown>> = body.tips;
  expect(Array.isArray(tips)).toBe(true);
  expect(tips).toHaveLength(6);

  for (const tip of tips) {
    expect(Object.keys(tip).sort()).toEqual(["category", "id", "text"]);
    expect(typeof tip.id).toBe("string");
    expect(typeof tip.text).toBe("string");
    expect(typeof tip.category).toBe("string");
  }

  expect(new Set(tips.map((tip) => tip.id)).size).toBe(6);

  for (const category of CATEGORIES) {
    expect(tips.filter((tip) => tip.category === category)).toHaveLength(2);
  }
});
