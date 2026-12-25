import { test, expect } from "@playwright/test";

test("home page shows the title and heading", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/FACTORIO WORKS/);
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveCount(1);
  await expect(heading).toHaveText("FACTORIO WORKS");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("home page still shows the title and heading", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/FACTORIO WORKS/);
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toHaveCount(1);
    await expect(heading).toHaveText("FACTORIO WORKS");
  });
});
