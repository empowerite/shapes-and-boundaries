import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  timeout: 60_000,
  workers: 2,
  reporter: [["list"]],
  expect: { timeout: 15_000 },   // the page is large, and a CI machine is slow
  use: { baseURL: "http://localhost:4173", trace: "on-first-retry" },
  retries: process.env.CI ? 1 : 0,   // a test that passes only the second time is reported as flaky
  webServer: { command: "python3 -m http.server --directory dist 4173", url: "http://localhost:4173", reuseExistingServer: !process.env.CI, stdout: "ignore", stderr: "ignore" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "phone", use: { ...devices["iPhone 15"] } },
  ],
});
