import { Page, expect } from "@playwright/test";

export class PrimeOrdersPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-prime-orders").click();
    await expect(this.page.getByTestId("feature-detail")).toBeVisible();
  }

  async fillOrderId(orderId: string) {
    await this.page.getByRole("textbox", { name: "Order ID" }).fill(orderId);
  }

  async filterByStatus(status: "all" | "pending" | "shipped" | "delivered") {
    await this.page.getByTestId("order-status-select").selectOption(status);
  }

  async togglePrime(check: boolean) {
    const checkbox = this.page.getByTestId("prime-only-checkbox");
    if (check) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  async searchButton() {
    await this.page.getByRole("button", { name: "Search" }).click();
  }

  async expectOrdersTableVisible() {
    await expect(this.page.getByTestId("orders-table")).toBeVisible();
  }
  async expectAmazonFeatures() {
    await expect(this.page.getByTestId("feature-prime-orders")).toBeVisible();
    await expect(this.page.getByTestId("feature-fba-inventory")).toBeVisible();
    await expect(this.page.getByTestId("feature-ads-dashboard")).toBeVisible();
    await expect(this.page.getByTestId("feature-freight-tracking")).toHaveCount(
      0,
    );
    await expect(this.page.getByTestId("feature-store-inventory")).toHaveCount(
      0,
    );
  }
}
