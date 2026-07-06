import { Page, expect } from "@playwright/test";

export class AdsDashboardPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByTestId("feature-ads-dashboard").click();
    await expect(this.page.getByTestId("feature-detail")).toBeVisible();
  }

  async fillDateRange(startDate: string, endDate: string) {
    await this.page.getByTestId("date-start-input").fill(startDate);
    await this.page.getByTestId("date-end-input").fill(endDate);
  }

  async selectCampaign(campaign: "summer-sale" | "prime-day" | "holiday") {
    await this.page.getByTestId("campaign-select").selectOption(campaign);
  }

  async generateReport() {
    await this.page.getByTestId("generate-report-button").click();
  }

  async expectToastVisible(campaign: string) {
    const toast = this.page.getByTestId("ads-toast");
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(
      `Report generated for campaign: ${campaign}`,
    );
  }

  async expectAdsConsoleLinkVisible() {
    await expect(this.page.getByTestId("ads-console-link")).toBeVisible();
  }
}
