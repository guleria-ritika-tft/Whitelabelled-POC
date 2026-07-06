import { Page } from "@playwright/test";
import { VendorConfig } from "../config/vendors.config";
import { LoginPage } from "../pages/loginPage";

// single reusable login helper
export async function loginAsVendor(page: Page, vendor: VendorConfig) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.expectLogin();
  await loginPage.login(vendor.username, vendor.password);
  await loginPage.expectDashboard(vendor.vendorName);
}
