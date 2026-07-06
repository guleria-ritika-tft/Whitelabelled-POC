import { Page, expect } from "@playwright/test";

export class DashboardPage {
  constructor(private page: Page) {}

  //verify a vendor feature is visible on dashboard
  async expectFeatureVisibility(featureId: string) {
    await expect(this.page.getByTestId(`feature-${featureId}`)).toBeVisible();
  }

  //verfiy a vendor feature is not visible (belongs to another vendor)
  async expectFeatureNotVisible(featureId: string) {
    await expect(this.page.getByTestId(`feature-${featureId}`)).toHaveCount(0);
  }
}
