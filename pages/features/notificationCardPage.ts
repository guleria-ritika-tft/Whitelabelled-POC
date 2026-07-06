import { Page, expect } from "@playwright/test";

export class NotificationCardPage {
  constructor(private page: Page) {}

  async openNotificationCard() {
    await this.page.getByTestId("feature-notifications").click();
    await expect(this.page.getByTestId("feature-detail")).toBeVisible();
  }

  async toggleNotifications(channel: "email" | "sms" | "push", check: boolean) {
    const checkbox = this.page.getByTestId(`notif-${channel}-checkbox`);
    if (check) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  async selectFrequency(frequency: "instant" | "daily" | "weekly") {
    await this.page.getByTestId(`freq-${frequency}-radio`).check();
  }

  async savePreferences() {
    await this.page.getByRole("button", { name: "Save Preferences" }).click();
  }

  async expectNotifications(message: string) {
    const toast = this.page.getByTestId("notifications-toast"); // Notification preferences saved.
    // await expect(toast).toContainText("Notification preferences saved.");
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(message);
  }
}
