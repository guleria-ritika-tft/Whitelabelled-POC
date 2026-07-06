import { Page, expect } from "@playwright/test";

export class CarrierManagementPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-carrier-mgmt").click();
    await expect(this.page.getByTestId("feature-detail")).toBeVisible();
  }

  async filterByStatus(status: "all" | "active" | "inactive") {
    await this.page.getByTestId(`carrier-status-filter`).selectOption(status);
  }

  async selectCarrierRow(row: "1" | "2" | "3") {
    await this.page.getByTestId(`carrier-row-checkbox-${row}`).check();
  }

  async updateSelected() {
    await this.page.getByRole("button", { name: "Update Selected" }).click();
  }

  async expectToastVisible(expectedText: string) {
    const toast = this.page.getByTestId("carrier-toast");
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(expectedText); //2 carrier(s) updated.
  }
}
