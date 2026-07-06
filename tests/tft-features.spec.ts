// import { test, expect } from "@playwright/test";
import { test, expect } from "../fixtures/index";
import { FreightTrackingPage } from "../pages/tft/freightTrackingPage";
import { CarrierManagementPage } from "../pages/tft/carrierManagementPage";
import { LoginPage } from "../pages/loginPage";
import { vendors } from "../config/vendors.config";
import { tftData } from "../testdata/tft.data";

const tft = vendors.find((v) => v.vendorName === "TFT");
if (!tft) throw new Error("TFT vendor not found in config");

test.describe("TFT Vendor Specific Features @tft", () => {
  // test.beforeEach(async ({ page }) => {
  //   const loginPage = new LoginPage(page);
  //   await loginPage.goto();
  //   await loginPage.expectLogin(); //assertion
  //   await loginPage.login(tft.username, tft.password);
  //   await loginPage.expectDashboard(tft.vendorName);
  // });

  //Verifying TFT vendor features visible only, not others
  test("should show only TFT features on dashboard", async ({ tftPage }) => {
    const freightTrackingPage = new FreightTrackingPage(tftPage);
    await freightTrackingPage.expectTFTVendorFeaturesVisibleOnDashboardOnly();
  });

  //Freight Tracking
  test.describe("Freight Tracking @freight", () => {
    test("Fill Freight Tracking Panel with DHL and show results", async ({
      tftPage,
    }) => {
      const freightTrackingPage = new FreightTrackingPage(tftPage);
      await freightTrackingPage.open();
      await freightTrackingPage.fillTrackingNumber(
        tftData.freightTracking.trackingNumber,
      );
      await freightTrackingPage.selectCarrier(
        tftData.freightTracking.carrierDHL,
      );
      await freightTrackingPage.trackShipment();
      await freightTrackingPage.expectTrackingTableVisibility();
      await freightTrackingPage.expectFreightToastVisibility(
        tftData.freightTracking.trackingNumber,
        tftData.freightTracking.carrierDHL,
      );
    });

    test("should track with no tracking number entered", async ({
      tftPage,
    }) => {
      const freightPage = new FreightTrackingPage(tftPage);
      await freightPage.open();
      await freightPage.selectCarrier(tftData.freightTracking.carrierFEDEX);
      await freightPage.trackShipment();
      await freightPage.expectTrackingTableVisibility();
      await freightPage.expectFreightToastVisibility(
        tftData.freightTracking.noneEnteredTrackingNumber,
        tftData.freightTracking.carrierFEDEX,
      );
    });
  });

  //Carrier Management
  test.describe("Carrier Management @carrier", () => {
    test("Fill Carrier Management Panel", async ({ tftPage }) => {
      const carrierManagementPage = new CarrierManagementPage(tftPage);
      await carrierManagementPage.open();
      await carrierManagementPage.filterByStatus(
        tftData.carrierManagement.statusInactive,
      );
      await carrierManagementPage.selectCarrierRow(
        tftData.carrierManagement.carrierRow2,
      );
      await carrierManagementPage.updateSelected();
      await carrierManagementPage.expectToastVisible(
        tftData.toast.carrier1updated,
      );
    });

    test("should select multiple carriers and update", async ({ tftPage }) => {
      const carrierPage = new CarrierManagementPage(tftPage);
      await carrierPage.open();
      await carrierPage.selectCarrierRow(tftData.carrierManagement.carrierRow1);
      await carrierPage.selectCarrierRow(tftData.carrierManagement.carrierRow2);
      await carrierPage.updateSelected();
      await carrierPage.expectToastVisible(tftData.toast.carrier2updated);
    });

    test("should update with no carriers selected shows 0", async ({
      tftPage,
    }) => {
      const carrierPage = new CarrierManagementPage(tftPage);
      await carrierPage.open();
      await carrierPage.updateSelected();
      await carrierPage.expectToastVisible(tftData.toast.carrier0updated);
    });
  });
});
