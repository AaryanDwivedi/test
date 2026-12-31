import { defineConfig } from "@playwright/test";

// scripts/e2e.mjs (npm run test:e2e) starts and stops the server and sets E2E_PORT.
export default defineConfig({
  testDir: "./e2e",
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: `http://localhost:${process.env.E2E_PORT ?? 3000}` },
});
