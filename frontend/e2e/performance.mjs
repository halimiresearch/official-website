import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright";

const origin = process.env.BASE_URL || "http://127.0.0.1:3000";
mkdirSync("lighthouse-results", { recursive: true });
for (const [name, path] of [["home", "/"], ["product", "/id/products/halimisoc"]]) {
  const file = "lighthouse-results/" + name + ".json";
  execFileSync("bunx", [
    "lighthouse@13.9.1", origin + path, "--quiet", "--chrome-flags=--headless",
    "--only-categories=performance,seo", "--output=json", "--output-path=" + file,
  ], { stdio: "inherit", env: { ...process.env, CHROME_PATH: process.env.CHROME_PATH || chromium.executablePath() } });
  const { categories, audits, runtimeError } = JSON.parse(readFileSync(file, "utf8"));
  if (runtimeError) throw new Error(runtimeError.message);
  const bytes = audits["resource-summary"].details.items.find(i => i.resourceType === "script").transferSize;
  const limits = [
    ["performance", categories.performance.score, 0.8, "min"],
    ["SEO", categories.seo.score, 0.95, "min"],
    ["LCP ms", audits["largest-contentful-paint"].numericValue, 2500, "max"],
    ["CLS", audits["cumulative-layout-shift"].numericValue, 0.1, "max"],
    ["JS KiB", bytes / 1024, 200, "max"],
  ];
  for (const [metric, value, limit, direction] of limits) {
    console.log(name, metric, value, direction, limit);
    if (!Number.isFinite(value) || (direction === "min" ? value < limit : value > limit)) process.exitCode = 1;
  }
}
