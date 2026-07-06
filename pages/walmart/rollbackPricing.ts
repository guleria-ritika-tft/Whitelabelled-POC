import { Page, expect } from "@playwright/test";

export class RollbackPricingPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-rollback-pricing").click();
    await expect(this.page.getByTestId("feature-detail")).toBeVisible();
  }

  async fillProductId(productId: string) {
    await this.page.getByTestId("product-id-input").fill(productId);
  }

  async selectDiscountType(type: "percent" | "fixed") {
    await this.page.getByTestId(`discount-${type}-radio`).check();
  }

  async fillDiscountValue(value: string) {
    await this.page.getByTestId("discount-value-input").fill(value);
  }

  async applyRollback() {
    await this.page.getByTestId("apply-rollback-button").click();
  }

  // modal methods
  async expectModalVisible(productId: string) {
    await expect(this.page.getByTestId("modal-overlay")).toBeVisible();
    await expect(this.page.getByTestId("modal-title")).toHaveText(
      "Apply Rollback Pricing",
    );
    await expect(this.page.getByTestId("modal-body")).toHaveText(
      `Apply rollback to product ${productId}?`,
    );
  }

  async confirmModal() {
    await this.page.getByTestId("modal-confirm-button").click();
    await expect(this.page.getByTestId("modal-overlay")).toBeHidden();
  }

  async cancelModal() {
    await this.page.getByTestId("modal-cancel-button").click();
    await expect(this.page.getByTestId("modal-overlay")).toBeHidden();
  }
}
