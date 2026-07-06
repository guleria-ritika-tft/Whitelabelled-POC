import { Page, expect } from "@playwright/test";

export class ProfileCardPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-profile").click();
    //assertion
    await expect(this.page.locator("#feature-detail")).toBeVisible();
  }

  async fillProfile(fullName: string, email: string) {
    await this.page.getByTestId("full-name-input").fill(fullName);
    await this.page.getByTestId("email-input").fill(email);
  }

  async selectAccountType(type: "individual" | "business") {
    await this.page.getByTestId(`acct-${type}-radio`).check();
  }

  async selectTimezone(value: "ist" | "pst" | "est") {
    await this.page.getByTestId("timezone-select").selectOption(value);
  }

  async toggleNewsletter(check: boolean) {
    const checkbox = this.page.getByRole("checkbox", {
      name: "Subscribe to newsletter",
    });

    if (check) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  async saveProfile() {
    await this.page.getByRole("button", { name: "Save Profile" }).click();
  }

  async expectToastProfile(message: string) {
    const toast = this.page.getByTestId("profile-toast");
    await expect(toast).toBeVisible();
    await expect(toast).toHaveText(message); //Profile saved successfully.
  }
}
