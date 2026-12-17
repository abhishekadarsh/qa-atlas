import { expect, test } from "@playwright/test";
test("learner can open homepage and switch language", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { name: /Don't just test software/i })).toBeVisible();
  await page.getByRole("link", { name: "हिंदी" }).first().click();
  await expect(page).toHaveURL(/\/hi$/);
  await expect(page.getByRole("heading", { name: /अपना लर्निंग पाथ चुनें/ })).toBeVisible();
});
test("learner can open first Playwright lesson", async ({ page }) => {
  await page.goto("/en/automation/playwright-intro");
  await expect(page.getByRole("heading", { name: "Meet Playwright" })).toBeVisible();
  await expect(page.getByText("THE TESTING LOOP")).toBeVisible();
});