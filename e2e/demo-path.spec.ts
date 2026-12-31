import { expect, test } from "@playwright/test";

// The one path the demo must never break. Extend it as chunks land.
test("demo path: home page renders without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  const response = await page.goto("/");
  expect(response?.ok()).toBe(true);
  await expect(page.locator("main")).toBeVisible();
  expect(errors).toEqual([]);
});
