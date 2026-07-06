# Whitelabelled POC – Playwright Automation Framework

## Overview

This is a Proof of Concept (POC) automation framework built using **Playwright with TypeScript** for a **white-labeled web application**. The application follows a white-label architecture where a single codebase is shared across multiple vendors — each vendor has different branding, features, and configurations.

Since no real white-labeled website was publicly available, a **static HTML file** (`app/whitelabel-demo.html`) has been used to simulate the white-label portal. This HTML file replicates the core white-label behavior:

- Single login screen for all vendors
- Vendor-specific dashboard with different features per vendor
- Common features shared across all vendors
- All elements have `data-testid` attributes for stable locators

---

## Vendors & Features

| Vendor  | Username     | Password | Vendor-Specific Features                   |
| ------- | ------------ | -------- | ------------------------------------------ |
| TFT     | tft_user     | tft123   | Freight Tracking, Carrier Management       |
| Amazon  | amazon_user  | amz123   | Prime Orders, FBA Inventory, Ads Dashboard |
| Walmart | walmart_user | wal123   | Store Inventory, Rollback Pricing          |

**Common Features (all vendors):** Profile, Notifications, Support

---

## Prerequisites

- Node.js >= 18
- npm
- VS Code (recommended)

---

## Setup & Installation

```bash
# 1. Clone the repository
git clone https://github.com/guleria-ritika-tft/Whitelabelled-POC.git

# 2. Navigate to project folder
cd Whitelabelled-POC

# 3. Install dependencies
npm install

# 4. Install Playwright browsers
npx playwright install

# 5. Create .env file in project root (see .env.example)
cp .env.example .env
```

---

## Environment Variables

Create a `.env` file in the project root:

```
PROFILE_NAME=Your Name
PROFILE_EMAIL=your.email@example.com
```

> `.env` is gitignored and should never be committed. See `.env.example` for reference.

---

## Running Tests

The `webServer` in `playwright.config.ts` automatically starts `http-server` on `app/` at port 3000 before tests run — no need to manually start any server.

```bash
# Run all tests
npx playwright test

# Run with UI mode (recommended for watching tests)
npx playwright test --ui

# Run in headed mode (visible browser)
npx playwright test --headed

# Run on specific browser only
npx playwright test --project=chromium

# View HTML report after run
npx playwright show-report
```

### Run by Tags

```bash
# Smoke tests only
npx playwright test --grep @smoke

# Regression tests
npx playwright test --grep @regression

# TFT vendor tests only
npx playwright test --grep @tft

# Amazon vendor tests only
npx playwright test --grep @amazon

# Walmart vendor tests only
npx playwright test --grep @walmart

# Common feature tests only
npx playwright test --grep @common
```

### Run by Specific Feature

Run tests for a specific feature only, regardless of vendor:

| Command                                     | Feature                         |
| ------------------------------------------- | ------------------------------- |
| `npx playwright test --grep @profile`       | Profile feature only            |
| `npx playwright test --grep @notifications` | Notifications feature only      |
| `npx playwright test --grep @support`       | Support feature only            |
| `npx playwright test --grep @prime`         | Prime Orders (Amazon) only      |
| `npx playwright test --grep @inventory`     | FBA Inventory (Amazon) only     |
| `npx playwright test --grep @dashboard`     | Ads Dashboard (Amazon) only     |
| `npx playwright test --grep @freight`       | Freight Tracking (TFT) only     |
| `npx playwright test --grep @carrier`       | Carrier Management (TFT) only   |
| `npx playwright test --grep @store`         | Store Inventory (Walmart) only  |
| `npx playwright test --grep @rollback`      | Rollback Pricing (Walmart) only |

### npm Scripts

```bash
npm run test              # run all tests
npm run test:smoke        # run @smoke tests
npm run test:regression   # run @regression tests
npm run test:tft          # run @tft tests
npm run test:amazon       # run @amazon tests
npm run test:walmart      # run @walmart tests
```

---

## Folder Structure

```
whitelabel-POC/
├── app/
│   └── whitelabel-demo.html        # Static HTML simulating white-label portal
│
├── config/
│   └── vendors.config.ts           # Vendor credentials, feature flags, VendorConfig interface
│
├── fixtures/
│   └── index.ts                    # Playwright fixtures (tftPage, amazonPage, walmartPage)
│                                   # Each fixture internally calls loginAsVendor helper
│
├── pages/
│   ├── loginPage.ts                # Login screen POM (goto, expectLogin, login, expectDashboard)
│   ├── features/
│   │   ├── profileCardPage.ts      # Profile feature POM (common to all vendors)
│   │   ├── notificationCardPage.ts # Notifications feature POM (common to all vendors)
│   │   └── supportCardPage.ts      # Support feature POM (common to all vendors)
│   ├── tft/
│   │   ├── freightTrackingPage.ts  # Freight Tracking POM (TFT only)
│   │   └── carrierManagementPage.ts# Carrier Management POM (TFT only)
│   ├── amazon/
│   │   ├── primeOrdersPage.ts      # Prime Orders POM (Amazon only)
│   │   ├── fbaInventoryPage.ts     # FBA Inventory POM (Amazon only)
│   │   └── adsDashboardPage.ts     # Ads Dashboard POM (Amazon only)
│   └── walmart/
│       ├── storeInventoryPage.ts   # Store Inventory POM (Walmart only)
│       └── rollbackPricing.ts      # Rollback Pricing POM (Walmart only)
│
├── testdata/
│   ├── common-features.data.ts     # Test data for common features (reads from .env)
│   ├── tft.data.ts                 # Test data for TFT specific features
│   ├── amazon.data.ts              # Test data for Amazon specific features
│   └── walmart.data.ts             # Test data for Walmart specific features
│
├── tests/
│   ├── common-features.spec.ts     # Common feature tests (Profile, Notifications, Support)
│   │                               # Loops over all vendors using loginAsVendor in beforeEach
│   ├── tft-features.spec.ts        # TFT vendor specific feature tests
│   ├── amazon-features.spec.ts     # Amazon vendor specific feature tests
│   ├── walmart-features.spec.ts    # Walmart vendor specific feature tests
│   └── example.spec.ts             # Default Playwright scaffold (not part of POC)
│
├── utils/
│   └── loginHelper.ts              # Shared loginAsVendor(page, vendor) helper function
│
├── .env                            # Environment variables (gitignored)
├── .env.example                    # Template for .env
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts            # Playwright config (baseURL, webServer, browsers, reporter)
```

---

## Framework Architecture

### Page Object Model (POM)

All UI interactions are encapsulated in Page Object classes under `pages/`. Tests never interact with the DOM directly — they call POM methods.

### Vendor Configuration

`config/vendors.config.ts` is the single source of truth for all vendor data. Adding a new vendor requires only adding an entry here — no test code changes needed.

### Login Strategy

Two approaches are used, both calling the same `loginAsVendor` helper:

| Test Type             | Approach                                                    | Reason                                                                      |
| --------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------- |
| Vendor-specific tests | Playwright Fixture (`tftPage`, `amazonPage`, `walmartPage`) | Each file is dedicated to one vendor — fixture makes intent explicit        |
| Common feature tests  | `loginAsVendor` in `beforeEach` inside loop                 | Fixtures don't support dynamic parameters — loop needs runtime vendor value |

```
fixtures/index.ts
  tftPage    → calls loginAsVendor(page, tft)    ← vendor specific specs
  amazonPage → calls loginAsVendor(page, amazon)
  walmartPage→ calls loginAsVendor(page, walmart)

utils/loginHelper.ts
  loginAsVendor(page, vendor)  ← common features spec (via beforeEach in loop)
```

### Test Data Separation

All test data is externalized to `testdata/` files. No hardcoded values in spec files. Sensitive data (name, email) is loaded from `.env` via `process.env`.

### Tags Strategy

| Tag           | Purpose                      | When to run           |
| ------------- | ---------------------------- | --------------------- |
| `@smoke`      | Basic sanity — is app alive? | Every deployment      |
| `@regression` | Full coverage                | After any code change |
| `@e2e`        | Complete user journeys       | Before release        |
| `@critical`   | Must never fail              | Always                |
| `@positive`   | Happy path, valid inputs     | Regression run        |
| `@negative`   | Invalid inputs, error cases  | Regression run        |
| `@tft`        | TFT vendor tests             | TFT-specific runs     |
| `@amazon`     | Amazon vendor tests          | Amazon-specific runs  |
| `@walmart`    | Walmart vendor tests         | Walmart-specific runs |
| `@common`     | Common feature tests         | All vendor runs       |

---

## Why Static HTML?

A real white-labeled web application was not publicly available for automation practice. The static HTML file `app/whitelabel-demo.html` was purpose-built to simulate the core white-label patterns:

- Single application, multiple vendor identities
- Vendor-specific feature visibility controlled by config
- Common features shared across all vendors
- Realistic UI interactions (forms, modals, toasts, radios, checkboxes)
- Stable `data-testid` attributes on all interactive elements

This allows the framework architecture to be demonstrated accurately without depending on a live external application.

---

## Future Enhancements

As mentioned in the SOP, the following are planned next steps:

1. **Shared Authentication State (storageState)** — Save login session once per vendor, reuse across tests to eliminate repeated login UI steps and speed up execution
2. **CI/CD Pipeline** — GitHub Actions workflow to run tests automatically on every push
3. **Parallel Execution** — Run all vendor test suites simultaneously
4. **Multiple Environments** — Support QA, UAT, Production via `.env` per environment
5. **Feature Toggle Manager** — Dynamically skip tests using `test.skip` based on `vendor.features` array
6. **Allure Reports** — Richer test reporting with history trends and failure analysis

---

## Author

Ritika Guleria
