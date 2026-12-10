import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";

test("crawl all published routes and verify their prebuilt metadata", async ({
  request,
  page,
}, info) => {
  test.skip(info.project.name !== "chromium-laptop", "Run the exhaustive crawl once.");
  test.slow();
  await page.emulateMedia({ reducedMotion: "reduce" });
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  );
  expect(paths.filter((path) => path.startsWith("/blog/"))).toHaveLength(15);
  expect(paths.filter((path) => path.startsWith("/projects/"))).toHaveLength(16);
  expect(await (await request.get("/robots.txt")).text()).toMatch(/Sitemap: https?:\/\//);
  expect(await (await request.get("/rss.xml")).text()).toContain("<rss version=");
  for (const path of paths) {
    const html = await readFile(`dist${path === "/" ? "" : path}/index.html`, "utf8");
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('property="og:title"');
    expect(html).toContain('name="twitter:image"');
    const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    expect(image, path).toBeTruthy();
    expect((await request.get(new URL(image!).pathname)).ok(), path).toBeTruthy();
    await page.goto(path);
    await expect(page.locator("main h1"), path).toHaveCount(1);
    await expect(page.locator("img:not([alt])"), path).toHaveCount(0);
    if (path.startsWith("/blog/") || path === "/") {
      const structured = JSON.parse(html.match(/type="application\/ld\+json"[^>]*>([^<]+)/)![1]);
      expect(structured["@graph"].map((entity: { "@type": string }) => entity["@type"])).toContain(
        path === "/" ? "Person" : "BlogPosting",
      );
    }
    if (path.startsWith("/blog/")) {
      await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
      await expect(page.getByText(/min read/i).first()).toBeVisible();
    }
  }
});

test("system theme is available prior to app initialization and sound is opt-in", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.route(/\/assets\/index-[^/]+\.js$/, (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.unroute(/\/assets\/index-[^/]+\.js$/);
  await page.addInitScript(() => {
    const original = AudioContext.prototype.createOscillator;
    document.documentElement?.setAttribute("data-sound-check", "ready");
    AudioContext.prototype.createOscillator = function () {
      document.documentElement.setAttribute("data-sound-check", "played");
      return original.call(this);
    };
  });
  await page.reload();
  const sound = page.getByRole("button", { name: "Enable sounds" });
  await expect(sound).toBeVisible();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).not.toHaveAttribute("data-sound-check", "played");
  await sound.click();
  await expect(page.locator("html")).toHaveAttribute("data-sound-check", "played");
});

test("keyboard skip link, both themes, and responsive contrast", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: /skip to/i })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      audit.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })),
    ).toEqual([]);
  }
});

test("blog categories and popular posts work with newsletter delivery disabled", async ({
  page,
}) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { name: "Popular posts" })).toBeVisible();
  await page.getByLabel("Category").selectOption({ label: "FinTech" });
  await expect(page.getByRole("status").getByText("1 post", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Subscribe" })).toBeDisabled();
});

for (const fallback of ["low-end", "no-webgl"] as const) {
  test(`3D stays unloaded for ${fallback}`, async ({ page }, info) => {
    test.skip(info.project.name !== "chromium-laptop", "Run desktop capability gates once.");
    await page.addInitScript((mode) => {
      Object.defineProperty(navigator, "hardwareConcurrency", {
        value: mode === "low-end" ? 2 : 12,
      });
      Object.defineProperty(navigator, "deviceMemory", { value: 8 });
      if (mode === "no-webgl") HTMLCanvasElement.prototype.getContext = () => null;
    }, fallback);
    const loaded: string[] = [];
    page.on("request", (request) => loaded.push(request.url()));
    await page.goto("/");
    await expect(page.getByRole("img", { name: /portrait of Sushant Buche/i })).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(loaded.filter((url) => /HeroScene|SkillsOrbitScene|wheat\.glb|draco/.test(url))).toEqual(
      [],
    );
  });
}
