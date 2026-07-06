import { Page, expect } from "@playwright/test";

export class SupportCardPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-support").click();
    await expect(this.page.getByTestId("feature-detail")).toBeVisible();
  }

  async selectCategory(category: "billing" | "technical" | "account") {
    await this.page
      .getByTestId("support-category-select")
      .selectOption(category);
  }

  async writeMessage(message: string) {
    await this.page.getByTestId("support-message-textarea").fill(message);
  }

  async submitBtn() {
    await this.page.getByRole("button", { name: "Submit Ticket" }).click();
  }

  async confirmModal() {
    await this.page.getByRole("button", { name: "Confirm" }).click();
    await expect(this.page.getByTestId("modal-overlay")).toBeHidden();
  }

  async cancelModal() {
    await this.page.getByRole("button", { name: "Cancel" }).click();
    await expect(this.page.getByTestId("modal-overlay")).toBeHidden();
  }

  async expectModalVisible() {
    await expect(this.page.getByTestId("modal-overlay")).toBeVisible();
    await expect(this.page.getByTestId("modal-title")).toHaveText(
      "Ticket Submitted",
    );
  }
}
