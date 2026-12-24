import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.BASE_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ baseURL: origin });
  page.setDefaultTimeout(5000);
  const errors = [];
  const external = new Set();
  const anchors = new Set();
  const targets = new Set();
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  const image = await page.request.get("/opengraph-image");
  assert.equal(image.status(), 200);
  assert.match(image.headers()["content-type"], /image\/png/);
  const sitemap = await page.request.get("/sitemap.xml");
  const paths = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)]
    .map(match => new URL(match[1]).pathname);
  assert(paths.includes("/") && paths.includes("/id"));
  assert.equal(new Set(paths).size, paths.length);
  for (const lang of ["en", "id"]) {
    const prefix = lang === "en" ? "" : "/id";
    const feed = await page.request.get(prefix + "/rss.xml");
    assert.equal(feed.status(), 200);
    const xml = await feed.text();
    assert(xml.includes(`<language>${lang}</language>`));
    for (const path of paths.filter(path => path.startsWith(prefix + "/notes/"))) {
      assert(xml.includes(path + "</guid>"));
    }
  }
  for (const path of paths) {
    const response = await page.goto(path);
    assert.equal(response.status(), 200, path);
    assert.equal(new URL(page.url()).pathname, path);
    const lang = path.startsWith("/id") ? "id" : "en";
    assert.equal(await page.locator("html").getAttribute("lang"), lang, path);
    assert.equal(await page.locator("h1").count(), 1, path);
    if (path.endsWith("/products/halimisoc")) {
      const previews = page.locator('main a[href^="/halimisoc/"] img');
      assert.equal(await previews.count(), 2);
      for (const preview of await previews.all()) {
        await preview.scrollIntoViewIfNeeded();
        await preview.evaluate(img => img.decode());
        assert(await preview.evaluate(img => img.naturalWidth > 0 && img.srcset.includes("w")));
      }
    }
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    assert.equal(new URL(canonical).pathname, path);
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"), canonical);
    for (const locale of ["id", "en"]) {
      const alt = await page.locator(`link[hreflang="${locale}"]`).getAttribute("href");
      const expected = (locale === "id" ? "/id" : "") + path.replace(/^\/id(?=\/|$)/, "");
      assert.equal(new URL(alt).pathname, expected.replace(/\/$/, "") || "/", alt);
      assert(paths.includes(new URL(alt).pathname), alt);
    }
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(raw => JSON.parse(raw));
    if (/\/(notes|products|research)\//.test(path)) {
      const trail = schemas.find(s => s["@type"] === "BreadcrumbList").itemListElement;
      assert.equal(trail.at(-1).item, canonical);
      assert.deepEqual(trail.map(item => item.position), [1, 2, 3]);
    }
    if (path.includes("/products/")) {
      const app = schemas.find(s => s["@type"].includes("SoftwareApplication"));
      assert.equal(app.url, canonical);
      assert.equal(app.inLanguage, lang);
      assert.equal(app.name, await page.locator("h1").textContent());
    }
    if (/\/(notes|products)\//.test(path)) {
      const cover = await page.locator('meta[property="og:image"]').getAttribute("content");
      assert.equal(cover, canonical + "/cover");
      const png = await page.request.get(new URL(cover).pathname);
      assert.equal(png.status(), 200, cover);
      assert.match(png.headers()["content-type"], /image\/png/);
    }
    if (path.includes("/notes/")) {
      assert(await page.locator("article aside nav a").evaluateAll(links =>
        links.length > 0 && links.every(link => document.getElementById(decodeURIComponent(link.hash.slice(1))))), path);
      assert(schemas.some(data =>
        data["@type"] === "Article" && data.mainEntityOfPage === canonical));
    }
    for (const id of await page.locator("[id]").evaluateAll(nodes => nodes.map(n => n.id))) {
      targets.add(path + "#" + id);
    }
    for (const url of await page.locator("a[href]").evaluateAll(links => links.map(link => link.href))) {
      const { pathname: href, origin: host, hash, protocol } = new URL(url);
      if (protocol === "mailto:") continue;
      if (host !== origin) {
        assert.equal(protocol, "https:", url);
        external.add(url.split("#")[0]);
        continue;
      }
      if (hash) anchors.add(href + decodeURIComponent(hash));
      if (/\.(svg|png|pdf|txt|xml)$/.test(href)) {
        assert.equal((await page.request.get(href)).status(), 200, href);
        continue;
      }
      assert(paths.includes(href), `${path} -> ${href}`);
    }
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 360, 768, 820, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, path);
    }
  }

  for (const anchor of anchors) assert(targets.has(anchor), "Broken fragment " + anchor);
  if (process.env.CHECK_EXTERNAL === "1") {
    const broken = [];
    for (const url of external) {
      try {
        const result = await page.request.get(url, { timeout: 10000 });
        if ([404, 410].includes(result.status())) broken.push(url);
        else if (!result.ok()) console.warn("Unverified", result.status(), url);
        await result.dispose();
      } catch (error) {
        console.warn("Unverified", url, error.message.split("\n")[0]);
      }
    }
    assert.deepEqual(broken, []);
  }
  await page.goto("/");
  await page.locator('main a[href="/contact"]').first().click();
  await page.waitForURL("**/contact");
  assert.equal(await page.locator('header a[hreflang="id"]:visible').getAttribute("href"), "/id/contact");
  const menus = page.locator("header nav summary");
  await menus.first().click();
  await menus.nth(1).click();
  assert.equal(await page.locator("header details[open]").count(), 1);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("header details[open]").count(), 0);
  assert(await menus.nth(1).evaluate(node => node === document.activeElement));
  await page.getByRole("link", { name: "Indonesia", exact: true }).click();
  await page.waitForURL("**/id/contact");
  await page.setViewportSize({ width: 768, height: 850 });
  await page.locator("header summary:visible").click();
  await page.locator('header details[open] a[href="/id/notes"]').click();
  await page.waitForURL("**/id/notes");
  assert.equal(await page.locator("header details[open]").count(), 0);
  await page.setViewportSize({ width: 1280, height: 850 });
  await page.goto("/notes");
  await page.locator('header a[aria-current="page"]').first().waitFor({ state: "attached" });
  const theme = page.locator("header select:visible");
  await theme.selectOption("dark");
  await page.reload();
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), "rgb(20, 21, 22)");
  await theme.selectOption("light");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  await theme.selectOption("system");
  await page.getByRole("searchbox").fill("tablet");
  const articles = page.locator('main li a[href^="/notes/"]');
  assert.equal(await articles.count(), 1);
  await page.getByLabel("Year", { exact: true }).selectOption("2025");
  await page.getByText("No articles match these filters.").waitFor();
  await page.getByRole("button", { name: "Clear filters" }).click();
  assert.equal(await articles.count(), paths.filter(path => path.startsWith("/notes/")).length);
  await page.getByLabel("Topic", { exact: true }).selectOption("web");
  await page.getByLabel("Type", { exact: true }).selectOption("report");
  await articles.click();
  await page.waitForURL("**/notes/tablet-navigation");
  const download = page.waitForEvent("download");
  await page.getByText("Download PDF").click();
  assert.equal((await download).suggestedFilename(), "tablet-navigation-en.pdf");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  async function checkCopy(name, expected) {
    await page.getByRole("button", { name }).click();
    await page.getByRole("button", { name, exact: true }).waitFor({ state: "hidden" });
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), expected);
  }
  await checkCopy("Copy code", await page.locator("#article-body pre").textContent());
  await checkCopy("Copy link", await page.locator('link[rel="canonical"]').getAttribute("href"));
  assert.match(await page.getByText("Share article").getAttribute("href"), /^mailto:\?subject=/);
  await page.locator("article summary").click();
  await checkCopy("Copy BibTeX", await page.locator("article details pre").textContent());
  await page.locator("article aside nav a").last().click();
  await page.waitForURL(/#section-/);
  await page.goto("/brand");
  const logo = page.waitForEvent("download");
  await page.getByText("Download SVG").click();
  assert.equal((await logo).suggestedFilename(), "halimi-research.svg");
  await page.goto("/contact");
  await checkCopy("Copy email", (await page.locator('main a[href^="mailto:"]').first().getAttribute("href")).slice(7));
  await page.keyboard.press("Control+k");
  const finder = page.getByRole("dialog", { name: "Search site" });
  await finder.getByRole("searchbox").fill("zz-no-match");
  await finder.getByText(/No results/).waitFor();
  await finder.getByRole("searchbox").fill("atenechat server");
  await finder.getByRole("link", { name: "AteneChat Server" }).click();
  await page.waitForURL("**/products/atenechat-server");
  await page.getByText(/Java · License AGPL-3.0/).waitFor();
  await page.setViewportSize({ width: 375, height: 800 });
  await page.getByRole("button", { name: "Search site" }).click();
  await finder.getByRole("searchbox").fill("Cybersecurity");
  await finder.getByRole("link", { name: "Cybersecurity", exact: true }).click();
  await page.waitForURL("**/research/cybersecurity");
  await page.locator('main a[href="/products/halimisoc"]').click();
  await page.waitForURL("**/products/halimisoc");
  for (const preview of await page.locator('main a[href$=".png"]').all()) {
    await preview.click();
    const modal = page.getByRole("dialog");
    await modal.getByText("100%").click();
    await modal.getByText("Fit to screen").click();
    await page.keyboard.press("Escape");
    assert.equal(await modal.count(), 0);
  }
  const pipeline = page.locator('details[name="pipeline"]');
  assert.equal(await pipeline.count(), 7);
  for (const step of (await pipeline.all()).slice(1)) {
    await step.locator("summary").click();
    assert(await step.locator("p").isVisible());
  }
  await page.goto("/id/timeline");
  const milestones = page.locator('details[name="milestones"]');
  await milestones.first().locator("summary").click();
  assert(await milestones.first().locator("p").isVisible());
  assert.equal(await milestones.last().locator("p").isVisible(), false);
  assert.deepEqual(errors, []);
  const missingPage = await browser.newPage({ baseURL: origin });
  missingPage.setDefaultTimeout(5000);
  missingPage.on("pageerror", error => errors.push(error.message));
  for (const path of ["/notes/missing", "/id/products/missing", "/fr/about", "/id/missing"]) {
    const id = path.startsWith("/id/");
    for (const width of [360, 768, 1024, 1440]) {
      await missingPage.setViewportSize({ width, height: 800 });
      assert.equal((await missingPage.goto(path)).status(), 404, path);
      await missingPage.locator(id ? "html[lang=id]" : "html[lang=en]").waitFor();
      assert.match(await missingPage.locator("h1").innerText(), id ? /Halaman tidak ditemukan/ : /Page not found/);
      await missingPage.evaluate(() => document.fonts.ready);
      assert.equal(await missingPage.evaluate(() => document.documentElement.scrollWidth), width);
    }
    await missingPage.keyboard.press("Tab");
    await missingPage.keyboard.press("Enter");
    await missingPage.waitForURL(origin + (id ? "/id" : "/"));
    await missingPage.goto(path);
    await missingPage.locator(id ? 'main a[href="/id/notes"]' : 'main a[href="/notes"]').click();
    await missingPage.waitForURL(origin + (id ? "/id/notes" : "/notes"));
  }
  assert.deepEqual(errors, []);

  const plain = await browser.newPage({ javaScriptEnabled: false, baseURL: origin });
  await plain.goto("/notes");
  assert.equal(await plain.locator("main input:visible, header select:visible").count(), 0);
  assert(await plain.locator('main a[href^="/notes/"]').count() > 0);
  for (const path of ["/contact", "/id/contact"]) {
    await plain.goto(path);
    assert(await plain.locator('main a[href^="mailto:"]').evaluate(link =>
      link.checkVisibility({ opacityProperty: true, visibilityProperty: true })));
  }
  console.log(`${paths.length} pages checked at 6 widths, navigation and no-JS checks passed`);
} finally {
  await browser.close();
}
