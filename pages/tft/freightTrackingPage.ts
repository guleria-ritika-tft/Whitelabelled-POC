import { Page, expect } from "@playwright/test";

export class FreightTrackingPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-freight-tracking").click();
    await expect(this.page.locator(".feature-detail")).toBeVisible();
  }

  async fillTrackingNumber(trackingNumber: string) {
    await this.page
      .getByRole("textbox", { name: "Tracking Number" })
      .fill(trackingNumber);
  }

  async selectCarrier(carrier: "fedex" | "ups" | "dhl") {
    await this.page.getByTestId(`carrier-${carrier}-radio`).check();
  }

  async trackShipment() {
    await this.page.getByRole("button", { name: "Track Shipment" }).click();
  }

  async expectTrackingTableVisibility() {
    await expect(this.page.getByTestId("tracking-results-table")).toBeVisible();
  }

  async expectFreightToastVisibility(trackingNo: string, carrier: string) {
    const toast = this.page.getByTestId("freight-toast");
    await expect(toast).toBeVisible();
    // await expect(toast).toHaveText(`Tracking "${trackingNo}" via ${carrier}`); //Tracking "tft" via FEDEX
    // await expect(toast).toHaveText(trackingNo);
    // await expect(toast).toHaveText(carrier.toUpperCase());
  }

  async expectTFTVendorFeaturesVisibleOnDashboardOnly() {
    await expect(
      this.page.getByTestId("feature-freight-tracking"),
    ).toBeVisible();
    await expect(this.page.getByTestId("feature-carrier-mgmt")).toBeVisible();
    await expect(this.page.getByTestId("feature-prime-orders")).toHaveCount(0);
    await expect(this.page.getByTestId("feature-store-inventory")).toHaveCount(
      0,
    );
  }
}
