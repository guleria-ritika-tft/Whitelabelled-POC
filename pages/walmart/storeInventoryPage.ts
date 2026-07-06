import { Page, expect } from "@playwright/test";

export class StoreInventoryPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-store-inventory").click();
    await expect(this.page.getByTestId("feature-detail")).toBeVisible();
  }

  async fillStoreNumber(storeNumber: string) {
    await this.page
      .getByRole("textbox", { name: "Store Number" })
      .fill(storeNumber);
  }

  async selectState(state: "AR" | "TX" | "CA") {
    await this.page.getByTestId("state-select").selectOption(state);
  }

  async toggleLowStockOnly(check: boolean) {
    const checkbox = this.page.getByTestId("low-stock-checkbox");
    if (check) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  async searchStore() {
    await this.page.getByTestId("search-store-button").click();
  }

  async expectToastVisible(storeNumber: string) {
    const toast = this.page.getByTestId("store-toast");
    await expect(toast).toBeVisible();
    await expect(toast).toHaveText(
      `Inventory loaded for store ${storeNumber}.`,
    );
  }

  async expectWalmartFeatures() {
    await expect(
      this.page.getByTestId("feature-store-inventory"),
    ).toBeVisible();
    await expect(
      this.page.getByTestId("feature-rollback-pricing"),
    ).toBeVisible();
    await expect(this.page.getByTestId("feature-prime-orders")).toHaveCount(0);
    await expect(this.page.getByTestId("feature-freight-tracking")).toHaveCount(
      0,
    );
  }
}
