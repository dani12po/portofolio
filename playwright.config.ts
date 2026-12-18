import { defineConfig, devices } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

// Windows QA hardening: the C: drive can be full, which breaks npm cache,
// browser downloads, temp profiles and Chrome launches. Keep every
// Playwright-managed path inside the project (D:) unless explicitly overridden.
const projectTmp = path.join(__dirname, ".tmp-qa");
fs.mkdirSync(projectTmp, { recursive: true });
process.env.TEMP = process.env.TEMP && process.env.TEMP.startsWith(__dirname) ? process.env.TEMP : projectTmp;
process.env.TMP = process.env.TMP && process.env.TMP.startsWith(__dirname) ? process.env.TMP : projectTmp;
// Always project-local: a machine-level PLAYWRIGHT_BROWSERS_PATH pointing at a
// stale install (different browser build) must not break this suite.
process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(__dirname, ".pw-browsers");

export default defineConfig({
  testDir: "./tests",
  timeout: 90_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  // One retry absorbs rare headless-Chromium crashes under memory pressure
  // on low-RAM Windows machines; genuine failures still surface after retry.
  retries: 1,
  reporter: [["list"]],
  outputDir: "artifacts/test-results",
  use: {
    baseURL: "http://localhost:3100",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "tablet",
      use: { ...devices["Desktop Chrome"], viewport: { width: 768, height: 1100 } },
    },
    {
      name: "mobile",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
      },
    },
  ],
  webServer: {
    command: "npm run start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: true,
    timeout: 180_000,
    stdout: "pipe",
    stderr: "pipe",
  },
});
