// fixtures/index.ts
import { test as base, expect, Page } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { vendors, VendorConfig } from "../config/vendors.config";
import { loginAsVendor } from "../utils/loginHelper";

const tft = vendors.find((v) => v.vendorName === "TFT");
const amazon = vendors.find((v) => v.vendorName === "Amazon");
const walmart = vendors.find((v) => v.vendorName === "Walmart");

if (!tft) throw new Error("TFT vendor not found in config");
if (!amazon) throw new Error("Amazon vendor not found in config");
if (!walmart) throw new Error("Walmart vendor not found in config");

// defined shape of all fixtures
export type TestOptions = {
  tftPage: Page;
  amazonPage: Page;
  walmartPage: Page;
};

export const test = base.extend<TestOptions>({
  tftPage: async ({ page }, use) => {
    await loginAsVendor(page, tft);
    await use(page);
  },

  amazonPage: async ({ page }, use) => {
    await loginAsVendor(page, amazon);
    await use(page);
  },

  walmartPage: async ({ page }, use) => {
    await loginAsVendor(page, walmart);
    await use(page);
  },
});

export { expect };

//   tftPage: async ({ page }, use) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.goto();
//     await loginPage.expectLogin();
//     await loginPage.login(tft.username, tft.password);
//     await loginPage.expectDashboard(tft.vendorName);
//     await use(page);
//   },
//   amazonPage: async ({ page }, use) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.goto();
//     await loginPage.expectLogin();
//     await loginPage.login(amazon.username, amazon.password);
//     await loginPage.expectDashboard(amazon.vendorName);
//     await use(page);
//   },
//   walmartPage: async ({ page }, use) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.goto();
//     await loginPage.expectLogin();
//     await loginPage.login(walmart.username, walmart.password);
//     await loginPage.expectDashboard(walmart.vendorName);
//     await use(page);
//   },
