import { expect, test } from "@playwright/test";

test("learner can open homepage and switch language", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { name: /Don't just test software/i })).toBeVisible();
  await page.getByRole("link", { name: "हिंदी" }).first().click();
  await expect(page).toHaveURL(/\/hi$/);
  await expect(page.getByRole("heading", { name: /अपना लर्निंग पाथ चुनें/ })).toBeVisible();
});

test("language switcher preserves the current lesson route", async ({ page }) => {
  await page.goto("/en/automation/playwright-intro");
  await page.getByRole("link", { name: "हिंदी" }).first().click();
  await expect(page).toHaveURL(/\/hi\/automation\/playwright-intro$/);
  await expect(page.getByRole("heading", { name: "Playwright से परिचय" })).toBeVisible();
});

test("mobile navigation opens and closes accessibly", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const mobileNavigation = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNavigation).toBeVisible();
  await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
  await mobileNavigation.getByRole("link", { name: "Learning paths" }).click();
  await expect(page).toHaveURL(/\/en\/learning-paths$/);
  await expect(mobileNavigation).toBeHidden();
});

test("learner can open first Playwright lesson and see the testing loop", async ({ page }) => {
  await page.goto("/en/automation/playwright-intro");
  await expect(page.getByRole("heading", { name: "Meet Playwright" })).toBeVisible();
  await expect(page.getByText("THE TESTING LOOP")).toBeVisible();
});