// import { test, expect } from "@playwright/test";
import { test, expect } from "../fixtures/index";
import { vendors } from "../config/vendors.config";
import { LoginPage } from "../pages/loginPage";
import { StoreInventoryPage } from "../pages/walmart/storeInventoryPage";
import { RollbackPricingPage } from "../pages/walmart/rollbackPricing";
import { walmartData } from "../testdata/walmart.data";

const walmart = vendors.find((v) => v.vendorName === "Walmart");
if (!walmart) throw new Error("Walmart vendor not found in config");

test.describe("Walmart - Vendor Specific Features @walmart", () => {
  // test.beforeEach(async ({ walmartPage }) => {
  //   const loginPage = new LoginPage(walmartPage);
  //   await loginPage.goto();
  //   await loginPage.expectLogin();
  //   await loginPage.login(walmart.username, walmart.password);
  //   await loginPage.expectDashboard(walmart.vendorName);
  // });

  // verify Walmart features visible, others not
  test("show only Walmart features on dashboard", async ({ walmartPage }) => {
    const storePage = new StoreInventoryPage(walmartPage);
    await storePage.open();
    await storePage.expectWalmartFeatures();
  });

  // Store Inventory
  test.describe("Store Inventory @store", () => {
    test("should search with state filter Texas", async ({ walmartPage }) => {
      const storePage = new StoreInventoryPage(walmartPage);
      await storePage.open();
      await storePage.fillStoreNumber(walmartData.storeNo1099);
      await storePage.selectState(walmartData.stateTX);
      await storePage.searchStore();
      await storePage.expectToastVisible(walmartData.storeNo1099);
    });

    test("search with low stock only checked", async ({ walmartPage }) => {
      const storePage = new StoreInventoryPage(walmartPage);
      await storePage.open();
      await storePage.fillStoreNumber(walmartData.storeNo3300);
      await storePage.toggleLowStockOnly(walmartData.true);
      await storePage.searchStore();
      await storePage.expectToastVisible(walmartData.storeNo3300);
    });

    test("search with no store number entered", async ({ walmartPage }) => {
      const storePage = new StoreInventoryPage(walmartPage);
      await storePage.open();
      await storePage.searchStore();
      await storePage.expectToastVisible(walmartData.none);
    });
  });

  // Rollback Pricing
  test.describe("Rollback Pricing @rollback", () => {
    test(" apply percent discount and confirm modal", async ({
      walmartPage,
    }) => {
      const rollbackPage = new RollbackPricingPage(walmartPage);
      await rollbackPage.open();
      await rollbackPage.fillProductId(walmartData.productIdWAL9981);
      await rollbackPage.selectDiscountType(walmartData.percent);
      await rollbackPage.fillDiscountValue(walmartData.value15);
      await rollbackPage.applyRollback();
      await rollbackPage.expectModalVisible(walmartData.productIdWAL9981);
      await rollbackPage.confirmModal();
    });

    test("cancel modal and not apply rollback", async ({ walmartPage }) => {
      const rollbackPage = new RollbackPricingPage(walmartPage);
      await rollbackPage.open();
      await rollbackPage.fillProductId(walmartData.productIdWAL5555);
      await rollbackPage.applyRollback();
      await rollbackPage.expectModalVisible(walmartData.productIdWAL5555);
      await rollbackPage.cancelModal();
      // toast should NOT appear after cancel
      await expect(
        walmartPage.getByTestId("feature-detail").locator(".toast"),
      ).toBeHidden();
    });

    test.only("apply rollback with no product id entered", async ({
      walmartPage,
    }) => {
      const rollbackPage = new RollbackPricingPage(walmartPage);
      await rollbackPage.open();
      await rollbackPage.applyRollback();
      await rollbackPage.expectModalVisible(`"${walmartData.none}"`);
      await rollbackPage.confirmModal();
    });
  });
});
