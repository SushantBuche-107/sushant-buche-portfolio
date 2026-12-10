import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("theme and sound preferences survive a reload", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.getByRole("button", { name: "Enable sounds" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: "Disable sounds" })).toBeVisible();
  await page.getByRole("button", { name: "Disable sounds" }).click();
});

test("search leads to a complete interactive article and accessible reading layout", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/blog");
  await page.getByRole("searchbox", { name: "Search posts" }).fill("reconciliation");
  await expect(page.getByRole("status").getByText("1 post", { exact: true })).toBeVisible();
  await page
    .getByRole("main")
    .getByRole("link", { name: /designing a finance flow/i })
    .first()
    .click();
  await expect(
    page
      .getByRole("navigation", { name: "On this page" })
      .getByRole("link", { name: "Follow one payment" }),
  ).toBeVisible();
  await page.getByRole("radio", { name: "Same key and same payload" }).check();
  await expect(
    page.getByText("Replay the saved response with no additional journal."),
  ).toBeVisible();
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze())
      .violations,
  ).toEqual([]);
});

test("reduced motion avoids loading the three.js canvas", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("img", { name: /portrait of Sushant Buche/i })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
});
