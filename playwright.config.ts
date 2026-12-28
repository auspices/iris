import { defineConfig } from "@playwright/test";

const next = process.env.IRIS_NEXT === "1";
const baseURL = next ? "http://127.0.0.1:3107" : "http://127.0.0.1:6007";
export default defineConfig({
  testDir: "./tests",
  testMatch: next ? "**/next.spec.ts" : "**/stories.spec.ts",
  use: { baseURL },
  webServer: {
    command: next
      ? "npm --prefix examples/next start -- -H 127.0.0.1 -p 3107"
      : "npm start",
    url: baseURL,
    reuseExistingServer: !next && !process.env.CI,
  },
});
