// import { test, expect } from "@playwright/test";
import { test, expect } from "../fixtures/index";
import { vendors } from "../config/vendors.config";
import { LoginPage } from "../pages/loginPage";
import { PrimeOrdersPage } from "../pages/amazon/primeOrdersPage";
import { FBAInventoryPage } from "../pages/amazon/fbaInventoryPage";
import { AdsDashboardPage } from "../pages/amazon/adsDashboardPage";
import { amazonData } from "../testdata/amazon.data";

const amazon = vendors.find((v) => v.vendorName === "Amazon");
if (!amazon) throw new Error("Amazon vendor not found in config");

test.describe("Amazon - Vendor Specific Features @amazon", () => {
  // test.beforeEach(async ({ page }) => {
  //   const loginPage = new LoginPage(page);
  //   await loginPage.goto();
  //   await loginPage.expectLogin();
  //   await loginPage.login(amazon.username, amazon.password);
  //   await loginPage.expectDashboard(amazon.vendorName);
  // });

  // verify Amazon features visible, others not
  test("show only Amazon features on dashboard", async ({ amazonPage }) => {
    const primeOrdersPage = new PrimeOrdersPage(amazonPage);
    await primeOrdersPage.open();
    await primeOrdersPage.expectAmazonFeatures();
  });

  // Prime Orders
  test.describe("Prime Orders @prime", () => {
    //these are more flaky tests so want more retries on it
    test.describe.configure({ retries: 3 });

    test("show orders table by default", async ({ amazonPage }) => {
      const primeOrdersPage = new PrimeOrdersPage(amazonPage);
      await primeOrdersPage.open();
      await primeOrdersPage.expectOrdersTableVisible();
    });

    test("search by order id", async ({ amazonPage }) => {
      const primeOrdersPage = new PrimeOrdersPage(amazonPage);
      await primeOrdersPage.open();
      await primeOrdersPage.fillOrderId(amazonData.PrimeOrdersID);
      await primeOrdersPage.searchButton();
      await primeOrdersPage.expectOrdersTableVisible();
    });

    test("filter by shipped status", async ({ amazonPage }) => {
      const primeOrdersPage = new PrimeOrdersPage(amazonPage);
      await primeOrdersPage.open();
      await primeOrdersPage.filterByStatus(amazonData.shippedStatus);
      await primeOrdersPage.searchButton();
      await primeOrdersPage.expectOrdersTableVisible();
    });

    test("filter prime only orders", async ({ amazonPage }) => {
      const primeOrdersPage = new PrimeOrdersPage(amazonPage);
      await primeOrdersPage.open();
      await primeOrdersPage.togglePrime(amazonData.toggleTrue);
      await primeOrdersPage.searchButton();
      await primeOrdersPage.expectOrdersTableVisible();
    });
  });

  //FBA Inventory
  test.describe("FBA Inventory @inventory", () => {
    test("check stock for East warehouse and show toast", async ({
      amazonPage,
    }) => {
      const fbaPage = new FBAInventoryPage(amazonPage);
      await fbaPage.open();
      await fbaPage.fillSKU(amazonData.FBAInventory.fillSKU4521);
      await fbaPage.selectWarehouseRegion(amazonData.FBAInventory.west);
      await fbaPage.checkStock();
      await fbaPage.expectToastVisible(amazonData.FBAInventory.fillSKU4521);
    });

    test("check stock with no SKU entered", async ({ amazonPage }) => {
      const fbaPage = new FBAInventoryPage(amazonPage);
      await fbaPage.open();
      await fbaPage.checkStock();
      await fbaPage.expectToastVisible(amazonData.none);
    });
  });

  //Ads Dashboard
  test.describe("Ads Dashboard @dashboard", () => {
    test("should generate report for Summer Sale campaign", async ({
      amazonPage,
    }) => {
      const adsPage = new AdsDashboardPage(amazonPage);
      await adsPage.open();
      await adsPage.expectAdsConsoleLinkVisible();
      await adsPage.fillDateRange(amazonData.startDate, amazonData.endDate2026);
      await adsPage.selectCampaign(amazonData.primeDay);
      await adsPage.generateReport();
      await adsPage.expectToastVisible(amazonData.primeDay);
    });

    test("should generate report for Holiday campaign", async ({
      amazonPage,
    }) => {
      const adsPage = new AdsDashboardPage(amazonPage);
      await adsPage.open();
      await adsPage.fillDateRange(amazonData.startDate, amazonData.endDate);
      await adsPage.selectCampaign(amazonData.holiday);
      await adsPage.generateReport();
      await adsPage.expectToastVisible(amazonData.holiday);
    });
  });
});
