import { defineConfig } from "playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "*.browser.mjs",
  use: {
    baseURL: process.env.BASE_URL || "http://127.0.0.1:3000",
    reducedMotion: "reduce",
    locale: "en-US",
    screenshot: "only-on-failure",
  },
  projects: ["chromium", "firefox", "webkit"].map(browserName => ({
    name: browserName,
    grepInvert: browserName === "chromium" ? undefined : /Chromium baselines/,
    use: { browserName },
  })),
  snapshotPathTemplate: "{testDir}/snapshots/{arg}{ext}",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.005, animations: "disabled" } },
  workers: 2,
  forbidOnly: true,
});
