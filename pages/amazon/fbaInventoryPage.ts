import { Page, expect } from "@playwright/test";

export class FBAInventoryPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-fba-inventory").click();
    await expect(this.page.getByTestId("feature-detail")).toBeVisible();
  }

  async fillSKU(sku: string) {
    await this.page.getByRole("textbox", { name: "SKU" }).fill(sku);
  }

  async selectWarehouseRegion(region: "east" | "west") {
    await this.page.getByTestId(`region-${region}-radio`).check();
  }

  async checkStock() {
    await this.page.getByRole("button", { name: "Check Stock" }).click();
  }

  async expectToastVisible(sku: string) {
    const toast = this.page.getByTestId("fba-toast");
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(`Stock for ${sku}: 128 units available.`);
  }
}
