//It is not used in the current POC. Tests written were for practice demo purpose as example.spec.ts added bydefault by playwright

import { test, expect } from "@playwright/test";
import { vendors } from "../config/vendors.config";
import { LoginPage } from "../pages/loginPage";

test.describe("Common Tests - all vendors", () => {
  for (const vendor of vendors) {
    test.describe(vendor.vendorName, () => {
      test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.expectLogin();
        await loginPage.login(vendor.username, vendor.password);
        // await loginPage.expectDashboard(vendor.vendorName);
      });

      test("should show correct vendor badge", async ({ page }) => {
        await expect(page.getByTestId("vendor-badge")).toHaveText(
          vendor.vendorName,
        );
      });

      test("should show all common features for all the vendors", async ({
        page,
      }) => {
        await expect(page.getByTestId("feature-profile")).toBeVisible();
        await expect(page.getByTestId("feature-notifications")).toBeVisible();
        await expect(page.getByTestId("feature-support")).toBeVisible();
      });

      test("should logout successfully", async ({ page }) => {
        await page.getByRole("button", { name: "Log Out" }).click();
        await expect(page.getByTestId("login-screen")).toBeVisible();
      });
    });
  }

  // Outside the loop — runs once, not 3 times
  test("invalid credentials - shows error", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login("wronguser", "wrongpassword");
    await loginPage.expectLoginError();
  });
});
