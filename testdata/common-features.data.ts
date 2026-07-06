export const commonFeaturesData = {
  name: process.env.PROFILE_NAME ?? "Anonymous name",
  email: process.env.PROFILE_EMAIL ?? "No email",
  businessAccountType: "business" as const,
  individualAccountType: "individual" as const,
  timezoneIST: "ist" as const,
  timezonePST: "pst" as const,
  true: true,
  false: false,
  instant: "instant" as const,
  toast: {
    profileSavedSuccessfully: "Profile saved successfully.",
    unableToAccessTheDashboard: "I am unable to access the dashboard.",
  },
  notifications: {
    email: "email" as const,
    push: "push" as const,
    sms: "sms" as const,
    notificationPreferenceSaved: "Notification preferences saved.",
  },
  support: {
    billingCategory: "billing" as const,
  },
};
