import { test, expect } from "playwright/test";
import { createRequire } from "node:module";

const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");

test("mobile search, navigation and image dialog", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/id/notes");
  await page.locator('header nav a[aria-current="page"]').first().waitFor({ state: "attached" });
  await page.getByRole("button", { name: "Cari di situs" }).click();
  await page.locator("#site-search").fill("HalimiSOC");
  await page.getByRole("dialog").getByRole("link", { name: "HalimiSOC", exact: true }).click();
  await expect(page).toHaveURL(/\/id\/products\/halimisoc$/);
  await page.locator('a[href$="rules.png"]').click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.locator("main nav").first().getByRole("link", { name: "Produk" }).click();
  await expect(page).toHaveURL(/\/id\/products$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test("desktop article filters and section anchors", async ({ page }) => {
  await page.goto("/notes");
  await page.locator('header nav a[aria-current="page"]').first().waitFor({ state: "attached" });
  await page.getByRole("searchbox").fill("tablet");
  await page.locator('main a[href="/notes/tablet-navigation"]').click();
  await page.locator("aside nav a").first().click();
  await expect(page).toHaveURL(/#section-/);
  await expect(page.locator("main h2:target")).toHaveCount(1);
});

test("bookmarks, reading preferences and resume survive navigation", async ({ page }) => {
  await page.goto("/notes/tablet-navigation");
  await page.locator("header nav a[aria-current]").first().waitFor({ state: "attached" });
  await page.getByRole("button", { name: "Bookmark", exact: true }).click();
  await page.getByLabel("Text size").selectOption("22");
  await expect(page.locator("#article-body")).toHaveCSS("font-size", "22px");
  await page.getByRole("button", { name: "Reading mode" }).click();
  await expect(page.locator("body > header")).toBeHidden();
  await page.getByRole("button", { name: "Exit reading mode" }).click();
  await expect(page.locator("body > header")).toBeVisible();
  await page.locator("#article-body h2").nth(1).evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  const fraction = () => page.locator("#article-body").evaluate(el => {
    const rect = el.getBoundingClientRect();
    return (80 - rect.top) / rect.height;
  });
  const before = await fraction();
  expect(before).toBeGreaterThan(0);
  await page.waitForFunction(() => Number(localStorage.getItem("hr-en-position-tablet-navigation")) > 0);
  await page.goto("/notes");
  const library = page.locator("main details");
  await library.locator("summary").click();
  const links = library.locator('a[href="/notes/tablet-navigation"]');
  await expect(links).toHaveCount(2);
  await links.first().click();
  await page.getByRole("button", { name: "Resume reading" }).click();
  await expect.poll(fraction).toBeCloseTo(before, 1);
  await expect(page.getByLabel("Text size")).toHaveValue("22");
  await page.goto("/notes");
  await library.locator("summary").click();
  await library.getByRole("button", { name: "Clear history" }).click();
  await expect(links).toHaveCount(1);
  await links.click();
  await page.getByRole("button", { name: "Remove bookmark" }).click();
  await expect(page.getByRole("button", { name: "Resume reading" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Bookmark", exact: true })).toBeVisible();
});

test("localized company profile", async ({ page }) => {
  await page.goto("/id/press");
  const download = page.waitForEvent("download");
  await page.getByText("Unduh profil (PDF)").click();
  expect((await download).suggestedFilename()).toBe("halimi-research-id.pdf");
});

test.describe("Chromium baselines", () => {
  test("search interaction latency", async ({ page }) => {
    await page.goto("/notes");
    await page.addScriptTag({ path: "node_modules/web-vitals/dist/web-vitals.iife.js" });
    await page.evaluate(() => window.webVitals.onINP(({ value }) => {
      window.searchINP = value;
    }, { reportAllChanges: true, durationThreshold: 16 }));
    await page.getByRole("button", { name: /Search site/ }).click();
    await page.locator("#site-search").pressSequentially("tablet");
    await page.getByRole("dialog").getByRole("link").first().waitFor();
    await page.getByRole("dialog").getByRole("button", { name: "Close" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.waitForFunction(() => Number.isFinite(window.searchINP), null, { timeout: 5000 });
    console.log("Synthetic INP (ms)", await page.evaluate(() => window.searchINP));
  });
  for (const [name, path, width, colorScheme] of [
    ["home", "/", 1280, "light"],
    ["research", "/id/research/cybersecurity", 390, "dark"],
    ["product", "/products/halimisoc", 1280, "light"],
    ["notes", "/id/notes", 390, "light"],
  ]) {
    test("visual " + name, async ({ page }) => {
      await page.setViewportSize({ width, height: 850 });
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await page.locator("main a img").evaluateAll(images => Promise.all(images.map(img => img.decode())));
      await expect(page).toHaveScreenshot(name + ".png");
    });
  }

  for (const colorScheme of ["light", "dark"]) {
    test("accessibility " + colorScheme, async ({ page }) => {
      test.setTimeout(120000);
      await page.emulateMedia({ colorScheme });
      for (const path of ["/", "/about", "/id/contact", "/id/notes", "/notes/tablet-navigation",
        "/products", "/id/products/halimisoc", "/products/atenechat-server", "/research/cybersecurity",
        "/id/timeline", "/brand", "/id/missing", "/press", "/id/mission", "/responsible-ai",
        "/legal", "/id/methodology", "/collaboration"]) {
        await page.goto(path);
        await page.addScriptTag({ path: axe });
        const violations = await page.evaluate(async () => {
          const { violations } = await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"] },
          });
          return violations.map(v => [v.id, v.nodes.map(n => n.target)]);
        });
        expect.soft(violations, path).toEqual([]);
      }
    });
  }
});
