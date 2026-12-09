import { expect, test } from "@playwright/test";

test("route heroes keep their headings and controls usable", async ({ page }, testInfo) => {
  test.skip(!["chromium-mobile-small", "chromium-desktop"].includes(testInfo.project.name));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Sushant Buche");
  await page.getByRole("button", { name: "Say hello to the mascot" }).click();
  await expect(page.getByText("The mascot says hello.")).toBeAttached();
  await expect(page.locator("canvas")).toHaveCount(0);

  await page.goto("/projects");
  await page
    .getByRole("group", { name: "Project domain shortcuts" })
    .getByRole("button", { name: "FinTech" })
    .click();
  await expect(page).toHaveURL(/category=FinTech/);
  await expect(page.getByText("2 of 16 projects", { exact: true })).toBeVisible();

  await page.goto("/blog");
  await expect(page.getByText(/Latest note/)).toBeVisible();
  await page
    .getByRole("group", { name: "Blog categories" })
    .getByRole("button", { name: "FinTech" })
    .click();
  await expect(page.getByRole("status").getByText("1 post", { exact: true })).toBeVisible();

  await page.goto("/blog/finance-flow-ledgers");
  await page.getByRole("link", { name: "Jump to table of contents" }).click();
  await expect(page).toHaveURL(/#article-contents$/);

  await page.goto("/lost-page");
  await page.getByRole("button", { name: "Check the map" }).click();
  await expect(page.getByRole("status")).toHaveText("Found a trail back home.");
});
