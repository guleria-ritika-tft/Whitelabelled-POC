import { Page, expect } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto("/whitelabel-demo.html");
  }

  async login(username: string, password: string) {
    await this.page.getByTestId("username-input").fill(username);
    await this.page.getByTestId("password-input").fill(password);
    await this.page.getByRole("button", { name: "Log In" }).click();
  }

  async expectLogin() {
    const h1 = this.page.getByRole("heading", {
      name: "White Label Portal",
      level: 1,
    });

    await expect(h1).toBeVisible();
    await expect(h1).toContainText("White Label Portal");
    await expect(this.page).toHaveTitle(/White Label Portal Demo/);
  }

  async expectLoginError() {
    const a = this.page.getByTestId("login-error");
    await expect(a).toBeVisible();
  }

  async expectDashboard(vendorName: string) {
    await expect(this.page.getByTestId("dashboard-screen")).toBeVisible();
    await expect(this.page.getByTestId("vendor-badge")).toHaveText(vendorName);
  }
}
