import { expect, test } from "@playwright/test";

test("learner can open homepage and switch language", async ({ page }, testInfo) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { name: /Don't just test software/i })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("qa-atlas-homepage.png"), fullPage: true });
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

test("learner can open first Playwright lesson and see the testing loop", async ({ page }, testInfo) => {
  await page.goto("/en/automation/playwright-intro");
  await expect(page.getByRole("heading", { name: "Meet Playwright" })).toBeVisible();
  await expect(page.getByText("THE TESTING LOOP")).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("qa-atlas-playwright-lesson.png"), fullPage: true });
});

test("lesson includes a practical code example, assignment and quiz feedback", async ({ page }) => {
  await page.goto("/en/automation/playwright-intro");
  await expect(page.getByRole("heading", { name: "A tiny browser test" })).toBeVisible();
  await expect(page.locator(".lesson-code")).toContainText("page.goto");
  await expect(page.getByRole("heading", { name: "Your first testing task" })).toBeVisible();
  await expect(page.getByText(/The test passes when the Example Domain heading is visible/)).toBeVisible();

  await page.getByRole("button", { name: /B A browser automation framework/ }).click();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByRole("status")).toContainText("Correct!");
});

test("localized lesson includes translated practical learning content", async ({ page }) => {
  await page.goto("/hi/automation/playwright-intro");
  await expect(page.getByRole("heading", { name: "एक छोटा browser test" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "आपका पहला testing task" })).toBeVisible();
  await expect(page.getByText(/जब Example Domain heading दिखाई देगी/)).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "लर्निंग पाथ" })).toBeVisible();
  await expect(page.getByRole("button", { name: "जवाब जाँचें" })).toBeVisible();
  await expect(page.getByText("टेस्टिंग का क्रम")).toBeVisible();
});


test("unknown lessons and lessons under the wrong school return not found", async ({ page }) => {
  await page.goto("/en/automation/not-a-real-lesson");
  await expect(page.getByRole("heading", { name: "We couldn't find that page." })).toBeVisible();

  await page.goto("/en/manual-qa/playwright-intro");
  await expect(page.getByRole("heading", { name: "We couldn't find that page." })).toBeVisible();
});


test("learner can move through the first two automation lessons", async ({ page }) => {
  await page.goto("/en/automation/playwright-intro");
  await expect(page.getByRole("link", { name: /TypeScript essentials for test automation/ })).toBeVisible();
  await page.getByRole("link", { name: /TypeScript essentials for test automation/ }).click();
  await expect(page).toHaveURL(/\/en\/automation\/typescript-fundamentals$/);
  await expect(page.getByRole("heading", { name: "TypeScript essentials for test automation" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Typed test data and an async test" })).toBeVisible();
  await expect(page.locator(".lesson-code")).toContainText("type User");
  await expect(page.getByRole("heading", { name: "Create a typed test profile" })).toBeVisible();
});

test("second automation lesson is available in Hindi and Hinglish", async ({ page }) => {
  await page.goto("/hi/automation/typescript-fundamentals");
  await expect(page.getByRole("heading", { name: "Test automation के लिए TypeScript की ज़रूरी बातें" })).toBeVisible();
  await page.goto("/hing/automation/typescript-fundamentals");
  await expect(page.getByRole("heading", { name: "Test automation ke liye TypeScript essentials" })).toBeVisible();
});


test("interactive lesson walkthrough updates the browser state step by step", async ({ page }) => {
  await page.goto("/en/automation/playwright-intro");
  await expect(page.getByRole("heading", { name: "See how a test runs" })).toBeVisible();
  await expect(page.getByText("Browser is on the checkout page.")).toBeVisible();
  await page.getByRole("button", { name: /Act/ }).click();
  await expect(page.getByText("The Pay now button was clicked.")).toBeVisible();
  await expect(page.locator(".demo-pay-button")).toHaveClass(/pay-active/);
  await page.getByRole("button", { name: /Assert/ }).click();
  await expect(page.getByText("Payment successful", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Reset/ }).click();
  await expect(page.getByText("Browser is on the checkout page.")).toBeVisible();
});


test("learner can autoplay and pause the interactive walkthrough", async ({ page }) => {
  await page.goto("/en/automation/playwright-intro");
  await expect(page.getByRole("button", { name: /Captions/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Narration off/ })).toBeVisible();
  await page.getByRole("button", { name: /Guided mode/ }).click();
  await expect(page.getByRole("button", { name: /Pause/ })).toBeVisible();
  await expect(page.getByText("The Pay now button was clicked.")).toBeVisible({ timeout: 5000 });
  await page.getByRole("button", { name: /Pause/ }).click();
  await expect(page.getByRole("button", { name: /Guided mode/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Reset/ })).toBeVisible();
});
