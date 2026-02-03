import { test, expect } from "@playwright/test";

test("facebook login", async ({ page }) => {
  await page.goto("https://www.facebook.com/", { timeout: 30000 });

  await page.fill("#email", "smartmech01@gmail.com");
  await page.fill("#pass", "AsLoveForever");

  await page.getByRole("button", { name: "Log in" }).click();

  await page.waitForTimeout(10000);
});
