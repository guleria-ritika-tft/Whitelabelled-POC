export const tftData = {
  freightTracking: {
    trackingNumber: "TFT-00123",
    carrierDHL: "dhl" as const,
    carrierFEDEX: "fedex" as const,
    noneEnteredTrackingNumber: "(none entered)",
  },
  carrierManagement: {
    statusInactive: "inactive" as const,
    carrierRow1: "1" as const,
    carrierRow2: "2" as const,
  },
  toast: {
    carrier0updated: "0 carrier(s) updated.",
    carrier1updated: "1 carrier(s) updated.",
    carrier2updated: "2 carrier(s) updated.",
  },
};
