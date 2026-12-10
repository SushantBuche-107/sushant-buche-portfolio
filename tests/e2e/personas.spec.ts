import { expect, test } from "@playwright/test";

test("recruiter can identify the developer and reach contact, resume, and projects", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const hero = page.getByRole("region", { name: /Sushant Buche/ });
  await expect(hero.getByText(/years of experience building APIs/)).toBeInViewport();
  await expect(hero.getByRole("link", { name: "Contact" })).toBeInViewport();
  await hero.getByRole("link", { name: "View resume" }).click();
  await expect(page.locator(".resume-sheet")).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".resume-sheet")).toBeVisible();
  await expect(page.getByRole("banner")).toHaveCount(0);
  await page.emulateMedia({ media: "screen" });
  await page.goBack();
  await hero.getByRole("link", { name: "View projects" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Case studies");
});

test("hiring manager follows two case studies, the timeline, and a direct article", async ({
  page,
}) => {
  for (const slug of ["agentflow", "portfolio-platform"]) {
    await page.goto("/projects/" + slug);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: /architecture/i }).first()).toBeVisible();
  }
  await page.goto("/experience");
  await expect(page.getByRole("list", { name: "Career overview" })).toContainText("July 2023");
  await expect(page.getByRole("list", { name: "Career overview" })).toContainText(
    "Associate Software Developer Level II",
  );
  await page.goto("/blog/finance-flow-ledgers");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/finance/i);
});

test("developer navigates contents, copies code, searches, and reads RSS", async ({
  page,
  context,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/blog/finance-flow-ledgers");
  await page.getByRole("link", { name: "Jump to table of contents" }).click();
  await expect(page).toHaveURL(/#article-contents$/);
  await page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Follow one payment" })
    .click();
  await expect(page).toHaveURL(/#follow-one-payment$/);
  const example = await page.locator("pre").first().textContent();
  expect(example?.trim()).toBeTruthy();
  await page.getByRole("button", { name: "Copy code", exact: true }).first().click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(example);
  await page.goto("/blog?category=FinTech");
  await expect(page.getByRole("status").getByText("1 post", { exact: true })).toBeVisible();
  await page.getByRole("searchbox", { name: "Search posts" }).fill("! @ # $ %");
  await expect(page.getByText(/No posts match/)).toBeVisible();
  await page.reload();
  await expect(page.getByRole("searchbox", { name: "Search posts" })).toHaveValue("! @ # $ %");
  const feed = await request.get("/rss.xml");
  expect(feed.ok()).toBeTruthy();
  expect(await feed.text()).toMatch(/<rss version="2.0"/);
});

test("industry clients reach a concept and can get to the contact form", async ({ page }) => {
  for (const [domain, title] of [
    ["AgriTech", "Crop Advisory Lab"],
    ["FinTech", "Ledger and Expense Dashboard"],
    ["InsurTech", "Claims Review Station"],
  ]) {
    await page.goto("/projects");
    await page
      .getByRole("group", { name: "Project domain shortcuts" })
      .getByRole("button", { name: domain })
      .click();
    await page.getByRole("link", { name: title, exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "What I’d measure", exact: true }),
    ).toBeVisible();
  }
  await page.goto("/contact");
  await expect(page.getByRole("link", { name: "Send a message to arrange a call" })).toBeVisible();
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("#contact-name")).toBeFocused();
  await page.locator("#contact-email").fill("broken-email");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("#contact-email")).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#contact-email-error")).toHaveAttribute("role", "alert");
});

test("slow connection presents the text before the 3D and reduced motion keeps the poster", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 200_000,
    uploadThroughput: 93_750,
  });
  await page.route(/HeroScene-.*\.js$/, (route) => route.abort());
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("img", { name: /workspace/ })).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/skills");
  await expect(page.getByRole("region", { name: "Technology orbit" })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("extreme viewports and missing routes remain readable", async ({ page }) => {
  for (const width of [320, 2560]) {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ["/", "/contact", "/blog/finance-flow-ledgers"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width + 2,
      );
    }
  }
  await page.goto("/unknown-page");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
});
