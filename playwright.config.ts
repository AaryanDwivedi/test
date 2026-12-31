import { defineConfig } from "@playwright/test";

// The server is started and stopped by scripts/e2e.mjs (npm run test:e2e).
export default defineConfig({
  testDir: "./e2e",
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: "http://localhost:3000" },
});
