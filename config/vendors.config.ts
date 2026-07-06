export interface VendorConfig {
  username: string;
  password: string;
  vendorId: string;
  vendorName: string;
  features: string[];
}

export const vendors: VendorConfig[] = [
  {
    username: "tft_user",
    password: "tft123",
    vendorId: "tft",
    vendorName: "TFT",
    features: ["freight-tracking", "carrier-mgmt"],
  },
  {
    username: "amazon_user",
    password: "amz123",
    vendorId: "amazon",
    vendorName: "Amazon",
    features: ["prime-orders", "fba-inventory", "ads-dashboard"],
  },
  {
    username: "walmart_user",
    password: "wal123",
    vendorId: "walmart",
    vendorName: "Walmart",
    features: ["store-inventory", "rollback-pricing"],
  },
];

// Features every vendor sees regardless
export const commonFeatures = ["profile", "notifications", "support"];
