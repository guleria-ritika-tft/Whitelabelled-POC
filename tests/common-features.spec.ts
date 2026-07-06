import { test, expect } from "@playwright/test";
import { commonFeatures, vendors } from "../config/vendors.config";
import { LoginPage } from "../pages/loginPage";
import { ProfileCardPage } from "../pages/features/profileCardPage";
import { NotificationCardPage } from "../pages/features/notificationCardPage";
import { SupportCardPage } from "../pages/features/supportCardPage";
import { loginAsVendor } from "../utils/loginHelper";
import { commonFeaturesData } from "../testdata/common-features.data";

test.describe.configure({ mode: "parallel" });

test.describe.parallel("Common features for all vendors @smoke @common", () => {
  for (const vendor of vendors) {
    test.describe(vendor.vendorName, () => {
      test.beforeEach("Login", async ({ page }) => {
        await loginAsVendor(page, vendor);
        //   const login = new LoginPage(page);
        //   await login.goto();
        //   await login.expectLogin(); //assertion
        //   await login.login(vendor.username, vendor.password);
        //   // await loginPage.expectDashboard(vendor.vendorName);
      });

      //   PROFILE
      test.describe("Profile @profile", () => {
        test.only("1. Open Profile Card, Fill Profile details, Save Profile and Show toast", async ({
          page,
        }) => {
          const profileCard = new ProfileCardPage(page);
          await profileCard.open();
          await profileCard.fillProfile(
            commonFeaturesData.name,
            commonFeaturesData.email,
          );
          await profileCard.selectAccountType(
            commonFeaturesData.businessAccountType,
          );
          await profileCard.selectTimezone(commonFeaturesData.timezoneIST);
          await profileCard.toggleNewsletter(commonFeaturesData.true);
          await profileCard.saveProfile();
          await profileCard.expectToastProfile(
            commonFeaturesData.toast.profileSavedSuccessfully,
          ); //assertion
        });

        test("2. Switching account type to individual and timezone to pst", async ({
          page,
        }) => {
          const profileCard = new ProfileCardPage(page);
          await profileCard.open();
          await profileCard.selectAccountType(
            commonFeaturesData.individualAccountType,
          );
          await profileCard.selectTimezone(commonFeaturesData.timezonePST);

          //assertion
          await expect(page.getByTestId(`acct-individual-radio`)).toBeChecked();
        });
      });

      //   NOTIFICATIONS
      test.describe.skip("Notifications @notifications", () => {
        test("1. Open notification card and run its flow", async ({ page }) => {
          const notificationCard = new NotificationCardPage(page);
          await notificationCard.openNotificationCard();
          await notificationCard.toggleNotifications(
            commonFeaturesData.notifications.email,
            commonFeaturesData.true,
          );
          await notificationCard.toggleNotifications(
            commonFeaturesData.notifications.sms,
            commonFeaturesData.true,
          );
          await notificationCard.toggleNotifications(
            commonFeaturesData.notifications.push,
            commonFeaturesData.false,
          );
          await notificationCard.selectFrequency(commonFeaturesData.instant);
          await notificationCard.savePreferences();
          await notificationCard.expectNotifications(
            commonFeaturesData.notifications.notificationPreferenceSaved,
          );
        });

        test("2. uncheck email", async ({ page }) => {
          const notificationCard = new NotificationCardPage(page);
          await notificationCard.openNotificationCard();
          await notificationCard.toggleNotifications(
            commonFeaturesData.notifications.email,
            commonFeaturesData.false,
          );
          await expect(
            page.getByTestId("notif-email-checkbox"),
          ).not.toBeChecked();
        });
      });

      //  SUPPORT
      test.describe.skip("Support @support", () => {
        test("1. Open support card and run its flow", async ({ page }) => {
          const supportCard = new SupportCardPage(page);
          await supportCard.open();
          await supportCard.selectCategory(
            commonFeaturesData.support.billingCategory,
          );
          await supportCard.writeMessage(
            commonFeaturesData.toast.unableToAccessTheDashboard,
          );
          await supportCard.submitBtn();
          await supportCard.expectModalVisible();
          await supportCard.confirmModal();
        });
      });
    });
  }
});
